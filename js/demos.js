"use strict";
/* Exemplos interativos da Raial Web Shop. Todos usam dados fictícios.
   Estoque e financeiro guardam os dados só neste aparelho (localStorage). Nada é enviado a servidor. */
(function () {
  var CFG = { toast: function () {} };
  var BRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0, maximumFractionDigits: 2 });
  var money = function (v) { return BRL.format(v); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function store(k, def) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function keep(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function copiar(t) {
    var ok = function () { CFG.toast("Texto copiado."); };
    function fb() { var a = document.createElement("textarea"); a.value = t; a.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); ok(); } catch (e) { CFG.toast("Não foi possível copiar."); } a.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, fb); else fb();
  }
  var body = function () { return document.getElementById("dm-body"); };
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };

  /* ===== Cardápio que vira pedido ===== */
  var CARD = { itens: [{ n: "Brigadeiro gourmet (caixa com 6)", p: 24 }, { n: "Bolo no pote", p: 12 }, { n: "Torta de limão (fatia)", p: 9 }], q: [0, 0, 0], nome: "" };
  function msgCardapio() {
    var tot = 0, linhas = [];
    CARD.itens.forEach(function (it, i) { tot += CARD.q[i] * it.p; if (CARD.q[i]) linhas.push(CARD.q[i] + "x " + it.n); });
    return { tot: tot, n: linhas.length, msg: "Olá! Quero fazer um pedido" + (CARD.nome.trim() ? ", em nome de " + CARD.nome.trim() : "") + ":\n" + linhas.join("\n") + "\nTotal: " + money(tot) + "\nPode confirmar para mim?" };
  }
  function drawCardapio() {
    var m = msgCardapio();
    body().innerHTML =
      '<span class="dm-badge">Exemplo com dados fictícios</span><h2>Cardápio da “Doces da Ana”</h2>' +
      '<p class="muted">Monte um pedido e veja a mensagem que chegaria no WhatsApp da loja.</p>' +
      CARD.itens.map(function (it, i) {
        return '<div class="dm-row"><div><b>' + esc(it.n) + '</b><span>' + money(it.p) + '</span></div><div class="dm-qty"><button type="button" data-dm="cq" data-i="' + i + '" data-d="-1" aria-label="Tirar um ' + esc(it.n) + '">−</button><output>' + CARD.q[i] + '</output><button type="button" data-dm="cq" data-i="' + i + '" data-d="1" aria-label="Adicionar um ' + esc(it.n) + '">+</button></div></div>';
      }).join("") +
      '<label class="dm-f">Seu nome (opcional)<input id="dm-nome" maxlength="40" autocomplete="off" value="' + esc(CARD.nome) + '" placeholder="Ex.: Camila"></label>' +
      '<div class="dm-row dm-tot"><b>Total</b><strong>' + money(m.tot) + "</strong></div>" +
      (m.n
        ? '<div class="dm-out" id="dm-msg">' + esc(m.msg) + '</div><div class="dm-acts"><button type="button" class="btn org sm" id="dm-cpmsg" data-dm="cp" data-t="' + esc(m.msg) + '">Copiar mensagem</button><button type="button" class="btn ghost sm" data-dm="czero">Limpar pedido</button></div><p class="dm-note">No site real, o botão abre o WhatsApp da loja já com esta mensagem pronta.</p>'
        : '<p class="dm-note">Toque no + para escolher os produtos.</p>');
  }

  /* ===== Controle de estoque ===== */
  var EK = "rwshop-demo-estoque-v1";
  var ESEED = [{ n: "Esmalte", q: 12, m: 5 }, { n: "Algodão (pacote)", q: 3, m: 4 }, { n: "Lixa descartável", q: 20, m: 8 }, { n: "Luvas (caixa)", q: 6, m: 3 }];
  var EST = null;
  function drawEstoque() {
    if (!EST) EST = store(EK, clone(ESEED));
    var baixo = EST.filter(function (x) { return x.q <= x.m; }).length;
    body().innerHTML =
      '<span class="dm-badge">Exemplo com dados fictícios</span><h2>Estoque de um estúdio de unhas</h2>' +
      '<p class="muted">Registre o que saiu e o que chegou. Recarregue a página: os números continuam, porque ficam guardados neste aparelho.</p>' +
      '<div class="dm-tiles"><div><small>Produtos</small><b>' + EST.length + '</b></div><div class="' + (baixo ? "bad" : "good") + '"><small>Para repor</small><b>' + baixo + "</b></div></div>" +
      EST.map(function (x, i) {
        var lo = x.q <= x.m;
        return '<div class="dm-row"><div><b>' + esc(x.n) + '</b><span>mínimo: ' + x.m + '</span> ' + (lo ? '<em class="dm-pill r">Repor</em>' : '<em class="dm-pill g">Ok</em>') + '</div><div class="dm-qty"><button type="button" data-dm="eq" data-i="' + i + '" data-d="-1" aria-label="Saiu um ' + esc(x.n) + '">−</button><output>' + x.q + '</output><button type="button" data-dm="eq" data-i="' + i + '" data-d="1" aria-label="Chegou um ' + esc(x.n) + '">+</button></div></div>';
      }).join("") +
      '<form id="dm-eadd" class="dm-form"><h3>Novo produto</h3><label class="dm-f">Nome<input name="n" maxlength="30" required placeholder="Ex.: Acetona"></label><div class="dm-two"><label class="dm-f">Quantidade<input name="q" type="number" min="0" max="9999" inputmode="numeric" required value="10"></label><label class="dm-f">Mínimo<input name="m" type="number" min="0" max="9999" inputmode="numeric" required value="3"></label></div><div class="dm-acts"><button class="btn org sm" type="submit">Adicionar</button><button type="button" class="btn ghost sm" data-dm="ereset">Voltar ao exemplo</button></div></form>' +
      '<p class="dm-note">Quando a quantidade chega ao mínimo, o produto ganha o aviso “Repor”.</p>';
  }

  /* ===== Painel financeiro ===== */
  var FK = "rwshop-demo-financeiro-v1";
  var FSEED = [{ d: "Vendas da semana 1", v: 620, c: "Vendas" }, { d: "Vendas da semana 2", v: 710, c: "Vendas" }, { d: "Encomenda de festa", v: 380, c: "Encomendas" }, { d: "Ingredientes", v: -340, c: "Ingredientes" }, { d: "Embalagens", v: -90, c: "Embalagens" }, { d: "Divulgação (impulsionar post)", v: -50, c: "Divulgação" }];
  var FIN = null, FREL = "";
  var PROD = [["Brigadeiro gourmet (cx 6)", 24, 9], ["Bolo no pote", 12, 4.5], ["Torta de limão (fatia)", 9, 3.2]];
  function drawFinanceiro() {
    if (!FIN) FIN = store(FK, clone(FSEED));
    var e = 0, s = 0, por = {};
    FIN.forEach(function (x) { if (x.v > 0) e += x.v; else s -= x.v; por[x.c] = (por[x.c] || 0) + x.v; });
    var arr = Object.keys(por).map(function (k) { return [k, por[k]]; }).sort(function (a, b) { return Math.abs(b[1]) - Math.abs(a[1]); });
    var mx = Math.max.apply(null, arr.map(function (x) { return Math.abs(x[1]); })) || 1;
    body().innerHTML =
      '<span class="dm-badge">Exemplo com dados fictícios</span><h2>Painel do mês de uma doceria</h2>' +
      '<p class="muted">Adicione uma entrada ou saída e veja o saldo mudar. Os lançamentos ficam guardados neste aparelho.</p>' +
      '<div class="dm-tiles t3"><div class="good"><small>Entradas</small><b>' + money(e) + '</b></div><div class="bad"><small>Saídas</small><b>' + money(s) + '</b></div><div class="' + (e - s >= 0 ? "good" : "bad") + '"><small>Saldo</small><b>' + money(e - s) + "</b></div></div>" +
      '<div class="dm-bars">' + arr.map(function (r) { return '<div><p><span>' + esc(r[0]) + '</span><b>' + (r[1] >= 0 ? "+" : "−") + money(Math.abs(r[1])) + '</b></p><i class="' + (r[1] >= 0 ? "in" : "") + '" style="width:' + Math.round(Math.abs(r[1]) / mx * 100) + '%"></i></div>'; }).join("") + "</div>" +
      '<form id="dm-fadd" class="dm-form"><h3>Novo lançamento</h3><label class="dm-f">Descrição<input name="d" maxlength="40" required placeholder="Ex.: Venda de domingo"></label><div class="dm-two"><label class="dm-f">Valor (R$)<input name="v" type="number" min="1" max="1000000" step="0.01" inputmode="decimal" required></label><label class="dm-f">Tipo<select name="t"><option value="e">Entrada</option><option value="s">Saída</option></select></label></div><div class="dm-acts"><button class="btn org sm" type="submit">Lançar</button><button type="button" class="btn ghost sm" data-dm="frel">Relatório do mês</button><button type="button" class="btn ghost sm" data-dm="freset">Voltar ao exemplo</button></div></form>' +
      (FREL ? '<div class="dm-out">' + esc(FREL) + '</div><div class="dm-acts"><button type="button" class="btn org sm" data-dm="cp" data-t="' + esc(FREL) + '">Copiar relatório</button></div>' : "") +
      '<h3 class="dm-h3">Lucro por produto</h3><div class="dm-tw"><table><thead><tr><th>Produto</th><th>Preço</th><th>Custo</th><th>Sobra</th></tr></thead><tbody>' +
      PROD.map(function (p) { return "<tr><td>" + esc(p[0]) + "</td><td>" + money(p[1]) + "</td><td>" + money(p[2]) + "</td><td><b>" + money(p[1] - p[2]) + "</b><br><small>" + Math.round((p[1] - p[2]) / p[1] * 100) + "%</small></td></tr>"; }).join("") +
      '</tbody></table></div><p class="dm-note">Custos estimados por unidade, só para o exemplo.</p>';
  }

  /* ===== IA para vender e planejar ===== */
  var IA = { tipo: "legenda", prod: "brig", tom: "acolhedor", n: 0 };
  function previsao() {
    var W = [820, 860, 790, 910, 950, 930, 1010, 1040, 1000, 1090], n = W.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
    W.forEach(function (y, i) { var x = i + 1; sx += x; sy += y; sxx += x * x; sxy += x * y; });
    var b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n, ss = 0;
    W.forEach(function (y, i) { var r = y - (a + b * (i + 1)); ss += r * r; });
    var sd = Math.sqrt(ss / (n - 2)), F = [], tot = 0;
    for (var k = 1; k <= 4; k++) { var v = a + b * (n + k); F.push({ v: v, lo: v - 1.28 * sd, hi: v + 1.28 * sd }); tot += v; }
    var ult = W.slice(-4).reduce(function (s, v) { return s + v; }, 0);
    var Wd = 360, H = 200, l = 42, r = 20, t = 14, bt = 28, ymin = 700, ymax = 1300;
    var X = function (i) { return l + (i - 1) / 13 * (Wd - l - r); }, Y = function (v) { return t + (ymax - v) / (ymax - ymin) * (H - t - bt); };
    var s = '<svg class="dm-chart" viewBox="0 0 ' + Wd + " " + H + '" role="img" aria-label="Vendas semanais e previsão das próximas 4 semanas">';
    [700, 850, 1000, 1150, 1300].forEach(function (v) { s += '<line class="g" x1="' + l + '" x2="' + (Wd - r) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/><text x="' + (l - 6) + '" y="' + (Y(v) + 3) + '" text-anchor="end">' + v + "</text>"; });
    [1, 5, 10, 14].forEach(function (i) { s += '<text x="' + X(i) + '" y="' + (H - 8) + '" text-anchor="middle">Sem ' + i + "</text>"; });
    var poly = [[X(10), Y(a + b * 10)]]; F.forEach(function (p, k) { poly.push([X(11 + k), Y(p.hi)]); }); for (var k2 = 3; k2 >= 0; k2--) poly.push([X(11 + k2), Y(F[k2].lo)]);
    s += '<polygon points="' + poly.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" fill="#ff9a1f" opacity=".2"/>';
    s += '<polyline fill="none" stroke="#b78cff" stroke-width="2.6" stroke-linejoin="round" points="' + W.map(function (v, i) { return X(i + 1).toFixed(1) + "," + Y(v).toFixed(1); }).join(" ") + '"/>';
    W.forEach(function (v, i) { s += '<circle cx="' + X(i + 1) + '" cy="' + Y(v) + '" r="3" fill="#b78cff"/>'; });
    var fl = [[X(10), Y(W[9])]].concat(F.map(function (p, k) { return [X(11 + k), Y(p.v)]; }));
    s += '<polyline fill="none" stroke="#ff9a1f" stroke-width="2.6" stroke-dasharray="2 6" stroke-linecap="round" points="' + fl.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '"/>';
    F.forEach(function (p, k) { s += '<circle cx="' + X(11 + k) + '" cy="' + Y(p.v) + '" r="3.6" fill="#0d0a14" stroke="#ff9a1f" stroke-width="2"/>'; });
    s += '<text class="lb p" x="' + X(2) + '" y="' + (Y(W[1]) + 22) + '">Vendas reais</text><text class="lb o" x="' + X(10.4) + '" y="' + (Y(F[1].hi) - 8) + '">Previsão</text></svg>';
    var pct = (tot / ult - 1) * 100;
    return s + '<div class="dm-tiles t3"><div><small>Próx. 4 semanas</small><b>' + money(Math.round(tot)) + '</b></div><div class="good"><small>Tendência</small><b>' + (pct >= 0 ? "+" : "") + pct.toFixed(0) + '%</b></div><div><small>Semana 14</small><b class="sm">' + Math.round(F[3].lo) + " a " + Math.round(F[3].hi) + "</b></div></div>" +
      '<p class="dm-note">A faixa laranja é onde as vendas devem ficar na maior parte das vezes. É uma estimativa por tendência, não uma garantia. Quanto mais histórico real, melhor.</p>';
  }
  var PR = { brig: ["brigadeiro gourmet", 24], bolo: ["bolo no pote", 12], torta: ["torta de limão", 9] };
  var TONS = { acolhedor: "Acolhedor", direto: "Direto", divertido: "Divertido" }, TIPOS = { legenda: "Legenda de post", resposta: "Resposta no WhatsApp", desc: "Descrição de produto" };
  function texto() {
    var p = PR[IA.prod], nm = p[0], N = cap(nm), pr = money(p[1]), v = IA.n % 2;
    var X = {
      legenda: { acolhedor: ["Feito com carinho para adoçar o seu dia 💜 " + N + " por " + pr + ". Peça pelo WhatsApp, o link está na bio.", "Um agrado para você, do jeito que merece 💜 " + N + ": " + pr + ". Chame no WhatsApp pelo link da bio."], direto: [N + " · " + pr + ". Encomendas pelo WhatsApp, link na bio.", N + ": " + pr + ". Pedidos abertos esta semana."], divertido: ["Quem resiste a " + nm + "? 😋 " + pr + ". Corre no link da bio e faz o seu pedido!", "Hoje o dia pede " + nm + " ✨ " + pr + ". Link da bio, bora pedir?"] },
      resposta: { acolhedor: ["Olá! Tudo bem? 💜 O " + nm + " custa " + pr + ". Posso anotar o seu pedido? Para quando você precisa?", "Oi! Que bom falar com você 💜 O " + nm + " é " + pr + ". Me diga a quantidade e a data que eu já reservo."], direto: [N + ": " + pr + ". Quantas unidades e para quando?", "Valor do " + nm + ": " + pr + ". Qual a quantidade e a data de entrega?"], divertido: ["Oi, oi! 😄 O " + nm + " sai por " + pr + ". Quantos vamos separar para você?", "Boa escolha! ✨ " + N + " por " + pr + ". Me diga quantos e para quando!"] },
      desc: { acolhedor: [N + " feito artesanalmente, com ingredientes selecionados e muito carinho. " + pr + ".", "Sabor caseiro em cada pedaço. " + N + " preparado na hora da encomenda. " + pr + "."], direto: [N + ". Artesanal. " + pr + ". Encomenda com antecedência.", N + " · feito sob encomenda · " + pr + "."], divertido: ["Prepare-se: " + nm + " que vira vício 😍 " + pr + ".", "Um pedaço de felicidade: " + nm + " por " + pr + " ✨"] }
    };
    return X[IA.tipo][IA.tom][v];
  }
  function opts(o, sel) { return Object.keys(o).map(function (k) { return '<option value="' + k + '"' + (k === sel ? " selected" : "") + ">" + esc(o[k]) + "</option>"; }).join(""); }
  function drawIA() {
    var prod = {}; Object.keys(PR).forEach(function (k) { prod[k] = cap(PR[k][0]); });
    body().innerHTML =
      '<span class="dm-badge">Exemplo com dados fictícios</span><h2>Previsão de vendas</h2>' +
      '<p class="muted">Calculada a partir de 10 semanas de vendas de uma loja fictícia.</p>' + previsao() +
      '<h3 class="dm-h3">Textos prontos para revisar</h3>' +
      '<p class="muted">Escolha o que escrever e o tom. Neste exemplo os textos vêm de modelos prontos. No projeto real, a IA escreve a partir dos seus produtos e preços, e você revisa antes de publicar.</p>' +
      '<label class="dm-f">O que escrever<select data-dm-sel="tipo">' + opts(TIPOS, IA.tipo) + '</select></label>' +
      '<div class="dm-two"><label class="dm-f">Produto<select data-dm-sel="prod">' + opts(prod, IA.prod) + '</select></label><label class="dm-f">Tom<select data-dm-sel="tom">' + opts(TONS, IA.tom) + "</select></label></div>" +
      '<div class="dm-out" id="dm-texto">' + esc(texto()) + '</div><div class="dm-acts"><button type="button" class="btn org sm" data-dm="cp" data-t="' + esc(texto()) + '">Copiar texto</button><button type="button" class="btn ghost sm" data-dm="igen">Gerar outra versão</button></div>';
  }

  var DEMOS = {
    cardapio: { t: "Cardápio que vira pedido", l: "O cliente escolhe os itens e o pedido chega pronto no seu WhatsApp, sem precisar digitar nada.", d: drawCardapio },
    estoque: { t: "Controle de estoque", l: "Entradas, saídas e aviso de produto acabando, direto no celular.", d: drawEstoque },
    financeiro: { t: "Painel financeiro", l: "Vendas, despesas, lucro por produto e relatório do mês em um só lugar.", d: drawFinanceiro },
    ia: { t: "IA para vender e planejar", l: "Estimativa de vendas por tendência e textos prontos para revisar e publicar.", d: drawIA }
  };

  var ligado = false;
  function ligar() {
    if (ligado) return; ligado = true;
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-dm]"); if (!b || !body()) return;
      var a = b.dataset.dm, i = +b.dataset.i, d = +b.dataset.d;
      if (a === "cq") { CARD.q[i] = Math.max(0, Math.min(99, CARD.q[i] + d)); drawCardapio(); }
      else if (a === "czero") { CARD.q = [0, 0, 0]; drawCardapio(); }
      else if (a === "eq") { EST[i].q = Math.max(0, Math.min(9999, EST[i].q + d)); keep(EK, EST); drawEstoque(); }
      else if (a === "ereset") { EST = clone(ESEED); keep(EK, EST); drawEstoque(); }
      else if (a === "freset") { FIN = clone(FSEED); FREL = ""; keep(FK, FIN); drawFinanceiro(); }
      else if (a === "frel") {
        var en = 0, sa = 0; FIN.forEach(function (x) { if (x.v > 0) en += x.v; else sa -= x.v; });
        FREL = "Resumo do mês\nEntradas: " + money(en) + "\nSaídas: " + money(sa) + "\nSaldo: " + money(en - sa) + "\n\nLançamentos:\n" + FIN.map(function (x) { return (x.v > 0 ? "+ " : "- ") + money(Math.abs(x.v)) + "  " + x.d; }).join("\n");
        drawFinanceiro();
      }
      else if (a === "igen") { IA.n++; drawIA(); }
      else if (a === "cp") copiar(b.dataset.t);
    });
    document.addEventListener("input", function (e) {
      if (e.target.id !== "dm-nome") return;
      CARD.nome = e.target.value;
      var m = msgCardapio(), o = $("#dm-msg"), c = $("#dm-cpmsg");
      if (o) o.textContent = m.msg; if (c) c.dataset.t = m.msg;
    });
    document.addEventListener("change", function (e) {
      var k = e.target.getAttribute && e.target.getAttribute("data-dm-sel"); if (!k || !body()) return;
      IA[k] = e.target.value; IA.n = 0; drawIA();
    });
    document.addEventListener("submit", function (e) {
      var f = e.target;
      if (f.id === "dm-eadd") {
        var n = f.n.value.trim(); if (!n) return;
        EST.push({ n: n, q: Math.max(0, +f.q.value || 0), m: Math.max(0, +f.m.value || 0) }); keep(EK, EST); CFG.toast("Produto adicionado."); drawEstoque();
      } else if (f.id === "dm-fadd") {
        var v = parseFloat(f.v.value); if (!(v > 0)) return;
        var ent = f.t.value === "e";
        FIN.push({ d: f.d.value.trim() || "Lançamento", v: ent ? v : -v, c: ent ? "Outras entradas" : "Outras despesas" }); FREL = ""; keep(FK, FIN); CFG.toast("Lançamento adicionado."); drawFinanceiro();
      }
    });
  }

  window.RWDemos = {
    init: function (o) { if (o && o.toast) CFG.toast = o.toast; ligar(); },
    existe: function (n) { return !!DEMOS[n]; },
    titulo: function (n) { return DEMOS[n].t + " | Raial Web"; },
    view: function (n, o) {
      var d = DEMOS[n];
      return '<section class="dm"><a class="dm-back" href="#inicio" data-goto="demos">' + o.arrow + 'Voltar aos exemplos</a>' +
        '<p class="eyebrow">Exemplo</p><h1>' + esc(d.t) + '</h1><p class="muted dm-lead">' + esc(d.l) + "</p>" +
        '<div class="dm-panel" id="dm-body"></div>' +
        '<div class="dm-cta"><h2>Quer um <em class="o">assim</em> para o seu negócio?</h2><p class="muted">O seu fica com as suas cores, imagens, textos e preços. Antes de começar, o valor e o prazo são combinados com você.</p><a class="btn org" href="' + o.wa + '" target="_blank" rel="noopener">Pedir um orçamento no WhatsApp</a></div></section>';
    },
    draw: function (n) { if (DEMOS[n] && body()) DEMOS[n].d(); }
  };
})();
