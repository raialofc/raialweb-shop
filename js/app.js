/* Raial Web: loja + área do desenvolvedor. Pedidos no Supabase; o modo demonstração usa só o navegador (localStorage). */
(function () {
"use strict";

/* ===== Configuração: edite aqui ===== */
var CFG = {
  sbUrl: "https://dpzzrhjcqgkhenpxdqoc.supabase.co",
  sbKey: "sb_publishable_dEWTypiX6dtPc8eIe6QcnQ_xnJYQc9G",   // chave pública: pode ficar no código, quem protege os dados é o RLS
  whats: "5511954829424",
  whatsTxt: "(11) 95482-9424",
  insta: "raial.web",
  slots: [10, 12, 14, 16, 18],   // inícios possíveis; cada um reserva um bloco de 2h (10h às 20h)
  blocoHoras: 2
};

function videoAmostra() {
  return '<section class="vamostra" id="video-exemplo"><p class="eyebrow">Vídeo de exemplo</p><h2>Um vídeo feito <em class="o">com IA</em></h2>' +
    '<p class="muted sec-head-p">Exemplo do pacote Vídeo de IA: roteiro, imagens e animação criados com IA, com direção do Kelvin Raial. O seu vídeo usa o seu negócio, o seu estilo e a sua mensagem.</p>' +
    '<div class="vframe"><video controls playsinline preload="none" poster="video/amostra.jpg?v=1" aria-label="Vídeo de exemplo feito com IA pela Raial Web"><source src="video/amostra.mp4?v=1" type="video/mp4">Seu navegador não reproduz este vídeo.</video></div></section>';
}

var DEMOS = [
  ["https://raialofc.github.io/Studio-amostra/", "App de agenda e clientes", "Para salão e serviços: agenda, clientes, caixa e página do cliente. Instala no celular."],
  ["#demo/cardapio", "Cardápio que vira pedido", "O cliente escolhe os itens e o pedido chega pronto no seu WhatsApp."],
  ["#demo/estoque", "Controle de estoque", "Entradas, saídas e aviso de produto acabando, direto no celular."],
  ["#demo/financeiro", "Painel financeiro", "Vendas, despesas, lucro por produto e relatório do mês."],
  ["#demo/ia", "IA para vender e planejar", "Estimativa de vendas e textos prontos para revisar."]
];

var LAYERS = { video: "Vídeo", convite: "Convite", site: "Site", app: "App", ia: "IA", gestao: "Gestão", auto: "Automação" };

var PRODUCTS = [
  { id: "p6", nome: "Vídeo de IA", preco: 50, aPartir: true, layers: ["video"],
    frase: "Um vídeo curto, criado com IA, para divulgar o seu negócio nas redes.",
    obs: ["Feito com IA, dirigido pelo Kelvin Raial", "Vídeo de 30 segundos a 1 minuto para Reels, Stories e WhatsApp", "Roteiro, imagens e animação inclusos", "Valor final varia com duração e complexidade"] },
  { id: "p0", nome: "Convites virtuais", preco: 150, aPartir: true, layers: ["convite"],
    frase: "Seu convite programado com IA, pronto para enviar pelo WhatsApp.",
    obs: ["Feito com IA, dirigido pelo Kelvin Raial", "Data, local e mapa do evento", "Botão para o convidado confirmar presença", "Para casamento, aniversário, chá e outros eventos", "Suas cores, fotos e textos no convite"] },
  { id: "p1", nome: "Sites", preco: 150, aPartir: true, layers: ["site"],
    frase: "Seu site programado com IA, uma vitrine aberta o dia todo.",
    obs: ["Feito com IA, dirigido pelo Kelvin Raial", "Página com seus produtos ou serviços", "Botão de pedido pelo WhatsApp", "Funciona bem no celular", "Suas cores, imagens e textos"] },
  { id: "p2", nome: "Sites & App", preco: 300, aPartir: true, layers: ["site", "app"],
    frase: "O site mais um app que instala no celular, programados com IA.",
    obs: ["Feito com IA, dirigido pelo Kelvin Raial", "Tudo do plano Sites", "Ícone na tela inicial, como um app", "Cadastro de pedidos e clientes", "Painel simples para acompanhar os pedidos", "Instala pelo navegador, sem loja de aplicativos"] },
  { id: "p3", nome: "Sites & App com IA", preco: 350, aPartir: true, layers: ["site", "app", "ia"],
    frase: "A inteligência artificial ajuda a vender e a planejar.",
    obs: ["Feito com IA, dirigido pelo Kelvin Raial", "Tudo do plano Sites & App", "Textos e respostas prontos para revisar", "Estimativa de vendas a partir do seu histórico", "Sugestões de textos para as suas redes sociais", "IA ajustada ao jeito da sua marca", "Resumo das suas vendas com dicas geradas por IA"] },
  { id: "p4", nome: "Sites & App com IA e Gestão (Financeiro + Estoque)", preco: 600, aPartir: true, layers: ["site", "app", "ia", "gestao"],
    frase: "Para enxergar quanto entra, sai e sobra.",
    obs: ["Feito com IA, dirigido pelo Kelvin Raial", "Tudo do plano com IA", "Gestão financeira: vendas, despesas e saldo", "Controle de estoque", "Painel de gestão sob medida para o seu negócio", "Relatórios de vendas, despesas e saldo", "Cadastro de produtos com entradas e saídas", "Explicação de como usar o painel"] },
  { id: "p5", nome: "Pacote FULL", preco: 0, negociar: true, layers: ["site", "app", "ia", "gestao", "auto"],
    frase: "Tudo incluso: site, app, IA, gestão de dinheiro e estoque e automação.",
    obs: ["Feito com IA, dirigido pelo Kelvin Raial", "Tudo do plano com IA e Gestão", "Avisos, lembretes e relatórios automáticos", "Automação das tarefas repetidas do seu dia", "Site, app, IA e gestão integrados em um só sistema", "Fluxo desenhado junto com você, sob medida", "Atendimento prioritário", "Ajustes e melhorias combinados após a entrega", "Valor combinado conforme o seu projeto"] }
];

var TRABALHOS = [
  "Músico(a) / Artista", "Evento / Festa", "Confeiteiro(a) / Padeiro(a)", "Designer de sobrancelhas", "Manicure / Nail designer",
  "Barbeiro(a) / Cabeleireiro(a)", "Mecânico(a)", "Clínica (saúde ou estética)", "Lojista / Comércio",
  "Restaurante / Lanchonete", "Personal trainer", "Outro"
];

var UFS = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");

var STATUS = {
  novo: { t: "Novo", c: "o" }, aceito: { t: "Falta agendar", c: "w" }, agendado: { t: "Agendado", c: "p" },
  concluido: { t: "Concluído", c: "g" }, recusado: { t: "Recusado", c: "r" }
};
var VENDIDOS = ["aceito", "agendado", "concluido"];

/* ===== Ícones ===== */
var I = {
  home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
  grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
  inbox: '<path d="M4 13l3-9h10l3 9v7H4zM4 13h5l1 3h4l1-3h5"/>',
  work: '<path d="M4 8h16v12H4zM9 8V5h6v3M4 13h16"/>',
  chart: '<path d="M4 20V4M4 20h16M8 17v-5M13 17V8M18 17v-7"/>',
  cal: '<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/>',
  video: '<path d="M3 6h13v12H3zM16 10l5-3v10l-5-3z"/>',
  convite: '<path d="M3 6h18v13H3zM3 7l9 7 9-7"/>',
  site: '<path d="M3 5h18v14H3zM3 9h18M6 7h.01M9 7h.01"/>',
  app: '<path d="M7 3h10v18H7zM11 18h2"/>',
  ia: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 16v5M16.500 18.500h5"/>',
  gestao: '<path d="M4 20h16M6 20v-7M12 20V6M18 20v-10"/>',
  auto: '<path d="M20 11a8 8 0 0 0-14-5L4 8M4 4v4h4M4 13a8 8 0 0 0 14 5l2-2M20 20v-4h-4"/>',
  check: '<path d="M4 12.500l5 5L20 6.500"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  pin: '<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12zM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z"/>',
  chat: '<path d="M4 20l1.500-4.500A8 8 0 1 1 9 18.500z"/>',
  insta: '<path d="M4 4h16v16H4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 7h.01"/>',
  lock: '<path d="M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3"/>'
};
function ic(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + I[n] + "</svg>"; }

function layersRow(p) {
  return '<ul class="layers">' + Object.keys(LAYERS).filter(function (k) { var solo = k === "convite" || k === "video"; var temSolo = p.layers.indexOf("convite") > -1 || p.layers.indexOf("video") > -1; return temSolo ? p.layers.indexOf(k) > -1 : !solo; }).map(function (k) {
    var on = p.layers.indexOf(k) > -1;
    return '<li class="' + (on ? "on" : "off") + '">' + ic(k) + "<span>" + LAYERS[k] + "</span><span class=\"sr\">" + (on ? " incluído" : " não incluído") + "</span></li>";
  }).join("") + "</ul>";
}

/* ===== Utilidades ===== */
var $ = function (s, r) { return (r || document).querySelector(s); };
function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function preco(p) { return p.negociar ? "A negociar" : (p.aPartir ? "a partir de " : "") + money(p.preco); }
function curto(p) { return p.negociar ? "A negociar" : money(p.preco).replace(",00", ""); }
function valorTxt(o) { return o.preco > 0 ? money(o.preco) : "A negociar"; }
function money(n) { return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }
function prod(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
function pad(n) { return (n < 10 ? "0" : "") + n; }
function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
function fromIso(s) { var a = s.split("-"); return new Date(+a[0], a[1] - 1, +a[2]); }
function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function br(s) { return fromIso(s).toLocaleDateString("pt-BR"); }
function weekday(s) { return fromIso(s).toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", ""); }
function isWeekend(d) { return d.getDay() === 0 || d.getDay() === 6; }
function hora(h) { return h + "h às " + (h + CFG.blocoHoras) + "h"; }
function monday(d) { var x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
function toast(t) { var el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove("on"); }, 2600); }
function trabalho(o) { return o.trabalho === "Outro" ? "Outro: " + o.outro : o.trabalho; }
function waLink(num, msg) { return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg); }

/* ===== Dados ===== */
var KEY = "raialshop-v1", memory = null;
var DEMO = "raialshop-demo", real = { orders: [], ev: [], ok: false };
var sb = null, user = null;
try { sb = window.supabase.createClient(CFG.sbUrl, CFG.sbKey); sb.auth.onAuthStateChange(function (ev, ses) { user = ses && ses.user ? ses.user.email : null; }); } catch (e) { sb = null; }
function demo() { try { return sessionStorage.getItem(DEMO) === "1"; } catch (e) { return false; } }
function fromDb(d) {
  return { id: +d.id, nome: d.nome, wpp: d.wpp, email: d.email || "", uf: String(d.uf).trim(), cidade: d.cidade, produto: d.produto, preco: +d.valor,
    trabalho: d.trabalho, outro: d.outro || "", criado: iso(new Date(d.criado)), status: d.status, pago: !!d.pago, inicio: d.inicio || "", slot: d.slot, exemplo: false };
}
function carregar() {
  return sb.from("pedidos").select("*").order("id", { ascending: false }).then(function (r) {
    if (r.error) throw r.error;
    real.orders = r.data.map(fromDb);
    return sb.from("eventos").select("tipo,detalhe,criado").gte("criado", new Date(Date.now() - 400 * 864e5).toISOString()).order("criado", { ascending: false }).limit(20000);
  }).then(function (r) { real.ev = r && !r.error ? r.data : []; real.ok = true; });
}
function mut(o, patch) {
  for (var k in patch) o[k] = patch[k];
  if (demo()) { save(); return Promise.resolve(true); }
  var db = {};
  ["status", "pago", "slot"].forEach(function (k) { if (k in patch) db[k] = patch[k]; });
  if ("inicio" in patch) db.inicio = patch.inicio || null;
  if ("preco" in patch) db.valor = patch.preco;
  return sb.from("pedidos").update(db).eq("id", o.id).then(function (r) {
    if (r.error) { toast(r.error.code === "23505" ? "Esse horário acabou de ser ocupado." : "Não foi possível salvar. Tente de novo."); real.ok = false; render(); return false; }
    return true;
  }, function () { toast("Sem conexão com o servidor."); real.ok = false; render(); return false; });
}

function nthWorkday(n) { // n>0 futuro, n<0 passado
  var d = today(), step = n > 0 ? 1 : -1, left = Math.abs(n);
  while (left) { d = addDays(d, step); if (!isWeekend(d)) left--; }
  return iso(d);
}
function seed() {
  var t = today();
  function o(num, nome, uf, cidade, p, trab, ago, status, extra) {
    var x = { id: num, nome: nome, wpp: "(11) 90000-00" + pad(num - 1000), uf: uf, cidade: cidade, produto: p, preco: prod(p).preco,
      trabalho: trab, outro: "", criado: iso(addDays(t, -ago)), status: status, pago: false, inicio: "", slot: null, exemplo: true };
    for (var k in extra) x[k] = extra[k];
    return x;
  }
  return { seq: 1010, orders: [
    o(1001, "Djavan", "AL", "Maceió", "p4", "Clínica (saúde ou estética)", 68, "concluido", { pago: true, inicio: nthWorkday(-38), slot: 10 }),
    o(1002, "Alicia Keys", "RJ", "Rio de Janeiro", "p3", "Manicure / Nail designer", 41, "concluido", { pago: true, inicio: nthWorkday(-22), slot: 14 }),
    o(1003, "Liniker", "SP", "Araraquara", "p2", "Confeiteiro(a) / Padeiro(a)", 19, "agendado", { pago: true, inicio: nthWorkday(2), slot: 10 }),
    o(1004, "Knust", "RJ", "Niterói", "p1", "Mecânico(a)", 12, "agendado", { inicio: nthWorkday(3), slot: 14 }),
    o(1005, "Cjota", "MG", "Belo Horizonte", "p2", "Barbeiro(a) / Cabeleireiro(a)", 8, "agendado", { inicio: nthWorkday(5), slot: 16 }),
    o(1006, "Luccas Carlos", "SP", "Guarulhos", "p3", "Designer de sobrancelhas", 5, "aceito", {}),
    o(1007, "Joao Gomes", "PE", "Serrita", "p5", "Músico(a) / Artista", 2, "novo", { preco: 1800 }),
    o(1008, "Xamã", "RJ", "Rio de Janeiro", "p1", "Outro", 1, "novo", { outro: "Loja de roupas e bonés autorais" }),
    o(1009, "Kawe", "SP", "São Paulo", "p2", "Personal trainer", 0, "novo", {})
  ] };
}
function load() {
  if (!demo()) return real;
  if (memory) return memory;
  try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.orders) return (memory = s); } catch (e) {}
  memory = seed(); save(); return memory;
}
function save() { if (!demo()) return; try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch (e) {} }
function order(id) { return load().orders.filter(function (o) { return o.id === id; })[0]; }
function ocupado(date, slot, ignore) {
  return load().orders.filter(function (o) { return o.id !== ignore && o.inicio === date && o.slot === slot && (o.status === "agendado" || o.status === "concluido"); })[0];
}

/* ===== Medição anônima (sem cookies, sem dados pessoais) ===== */
function track(tipo, detalhe) {
  if (!sb || demo() || user) return;
  try { sb.rpc("registrar_evento", { p_tipo: tipo, p_detalhe: detalhe || "" }).then(function () {}, function () {}); } catch (e) {}
}
function trackVisita(r) {
  if (r.indexOf("dev/") === 0) return;
  var k = "raialshop-v:" + r;
  try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, "1"); } catch (e) {}
  var src = ""; try { var q = new URLSearchParams(location.search).get("utm_source"); if (q && /^[a-z0-9_-]{1,12}$/i.test(q)) sessionStorage.setItem("raialshop-src", q.toLowerCase()); src = sessionStorage.getItem("raialshop-src") || ""; } catch (e) {}
  track("visita", r + (src ? ":" + src : ""));
}
var TITULOS = { inicio: "Raial Web | Sites, apps, convites e vídeos feitos com IA para o seu negócio", catalogo: "Catálogo e preços | Raial Web", lab: "Raial LAB: aprenda IA na prática | Raial Web",
  "dev/pedidos": "Pedidos | Raial Web", "dev/valores": "Valores | Raial Web", "dev/agenda": "Agenda | Raial Web" };
function jsonLd() {
  var d = { "@context": "https://schema.org", "@type": "ProfessionalService", name: "Raial Web", url: "https://raialshop.com.br/",
    image: "https://raialshop.com.br/img/og.jpg", telephone: "+55 " + CFG.whatsTxt, founder: { "@type": "Person", name: "Kelvin Raial" },
    description: "Sites, aplicativos, convites virtuais e vídeos desenvolvidos com IA generativa, do zero, para nano e microempreendedores e pequenos negócios.",
    address: { "@type": "PostalAddress", addressLocality: "Guarulhos", addressRegion: "SP", addressCountry: "BR" }, areaServed: "BR", sameAs: ["https://instagram.com/" + CFG.insta],
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Pacotes da Raial Web", itemListElement: PRODUCTS.map(function (p) {
      var o = { "@type": "Offer", itemOffered: { "@type": "Service", name: "Criação de " + p.nome, description: p.frase } };
      if (!p.negociar) { o.priceCurrency = "BRL"; o.priceSpecification = { "@type": "PriceSpecification", priceCurrency: "BRL", minPrice: p.preco }; }
      return o;
    }) } };
  var el = document.createElement("script"); el.type = "application/ld+json"; el.textContent = JSON.stringify(d); document.head.appendChild(el);
}

/* ===== Navegação ===== */
var LOJA = [["inicio", "Início", "home"], ["lab", "Raial LAB", "ia"], ["catalogo", "Catálogo", "grid"]];
var DEV = [["dev/pedidos", "Pedidos", "inbox"], ["dev/valores", "Valores", "chart"], ["dev/agenda", "Agenda", "cal"]];
var ui = { filtro: "todos", periodo: "30", de: "", ate: "", semana: 0 };

function liberado() { return demo() || !!user; }
function travado(r) { return r.indexOf("dev/") === 0 && !liberado(); }
function vLogin() {
  return '<div class="login"><span class="ok lock">' + ic("lock") + '</span><h1>Área do desenvolvedor</h1><p class="muted">Entre com o seu e-mail para ver pedidos, valores e agenda.</p>' +
    '<form id="login" novalidate><label>E-mail<input type="email" name="email" autocomplete="username" required></label><label>Senha<input type="password" name="senha" autocomplete="current-password" required></label><p class="err" role="alert"></p><button class="btn org full">Entrar</button></form>' +
    '<div class="demo-box"><p class="muted">Gravando um vídeo? O modo demonstração mostra pedidos fictícios, só neste aparelho, sem usar o banco de dados.</p><button class="btn ghost full" data-demo>Modo demonstração</button></div>' +
    '<a class="link" href="#inicio">Voltar à loja</a></div>';
}
function route() { var r = location.hash.slice(1); if (r.indexOf("demo/") === 0 && window.RWDemos && RWDemos.existe(r.slice(5))) return r; return LOJA.concat(DEV).some(function (x) { return x[0] === r; }) ? r : "inicio"; }

function renderNav(r) {
  var dev = r.indexOf("dev/") === 0 && !travado(r);
  var novos = load().orders.filter(function (o) { return o.status === "novo"; }).length;
  var items = dev ? DEV.concat([["inicio", "Ver loja", "home"]]) : LOJA;
  $("#nav").innerHTML = items.map(function (x) {
    var badge = x[0] === "dev/pedidos" && dev && novos ? '<em class="badge">' + novos + "</em>" : "";
    return '<a href="#' + x[0] + '"' + (x[0] === r ? ' aria-current="page"' : "") + ">" + ic(x[2]) + "<span>" + x[1] + "</span>" + badge + "</a>";
  }).join("");
  document.body.classList.toggle("dev", dev);
}

/* ===== Marca e componentes ===== */
var MONO = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="140 325 230 280" role="img" aria-label="Raial Web"><defs><linearGradient id="rp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9446e6"/><stop offset="1" stop-color="#5b21b6"/></linearGradient><linearGradient id="ro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9a1f"/><stop offset="1" stop-color="#f45d0c"/></linearGradient></defs><polygon fill="url(#rp)" points="146,330 305,330 353,373 353,457 304,498 252,442 282,441 297,428 297,400 280,383 188,383 146,347"/><polygon fill="url(#rp)" points="146,365 203,500 203,600 146,600"/><polygon fill="#5b2a9c" points="200,457 220,503 328,600 366,600"/><polygon fill="url(#ro)" points="165,383 232,437 366,600 198,455"/></svg>';
function principais(p) { return p.obs.filter(function (o) { return o !== "Feito com IA, dirigido pelo Kelvin Raial"; }); }
function capa(p) { return '<img src="img/capas/' + p.id + '.jpg" alt="" width="400" height="800" loading="lazy" decoding="async">'; }
function precoBloco(p) {
  return p.negociar ? '<p class="from mono">Valor</p><p class="price neg">A negociar</p>' :
    '<p class="from mono">' + (p.aPartir ? "A partir de" : "Valor") + '</p><p class="price">' + curto(p) + "</p>";
}
function tituloPacote(p) { var t = p.nome.split(" ("); return esc(t[0]) + (t[1] ? '<small class="sub">(' + esc(t[1].replace(/\)$/, "")) + ")</small>" : ""); }
function cardPacote(p, o) {
  o = o || {};
  var lista = '<ul class="pk-list">' + principais(p).map(function (t) { return "<li>" + ic("check") + "<span>" + esc(t) + "</span></li>"; }).join("") + "</ul>";
  var det = o.detalhe ? '<details><summary>O que está incluso</summary>' + layersRow(p) + "</details>" : "";
  var acao = o.destaque ? '<button class="btn org full lg" data-pedir="' + p.id + '">Pedir este pacote ' + ic("arrow") + "</button>" :
    '<button class="go" data-pedir="' + p.id + '" aria-label="Pedir ' + esc(p.nome) + '">' + ic("arrow") + "</button>";
  var topo = o.destaque ?
    '<div class="feat-top"><img class="ft-photo" src="img/hero.jpg?v=3" alt="Kelvin e Sol, a dupla da Raial Web, em imagem gerada por IA" width="120" height="150" loading="lazy" decoding="async"><div><span class="pk-tag">Pacote em destaque</span><p class="ft-benef">' + esc(p.frase) + "</p></div></div>" :
    '<div class="pk-img">' + capa(p) + "</div>";
  return '<article class="pk' + (o.destaque ? " feat" : "") + '" id="' + (o.prefixo || "") + p.id + '">' + topo +
    '<div class="pk-body"><h3>' + tituloPacote(p) + "</h3>" + precoBloco(p) + '<p class="dir">' + ic("ia") + "Feito com IA, dirigido pelo Kelvin Raial</p>" + (o.destaque ? "" : '<p class="frase">' + esc(p.frase) + "</p>") + lista + det + acao + "</div></article>";
}
function ordemCards() { return PRODUCTS.map(function (x, i) { return [x, i]; }).sort(function (a, b) { var pa = a[0].negociar ? Infinity : a[0].preco, pb = b[0].negociar ? Infinity : b[0].preco; return pa - pb || a[1] - b[1]; }).map(function (t) { return t[0]; }); }

/* ===== Início ===== */
function vInicio() {
  var guia = [
    ["Quero um convite para uma festa", "p0"], ["Quero divulgar o meu negócio em vídeo", "p6"], ["Quero aparecer na internet com um site", "p1"],
    ["Quero receber pedidos e clientes pelo celular", "p2"], ["Quero textos e estimativas feitos com IA", "p3"],
    ["Quero controlar dinheiro e estoque", "p4"], ["Quero tudo incluso, com automação", "p5"]
  ];
  var faq = [
    ["O que significa \"a partir de\"?", "É o valor mínimo do pacote. O valor final depende do que o seu negócio precisa e é combinado com você antes de começar."],
    ["Como faço o pedido?", "Escolha o pacote, preencha o formulário e o Kelvin Raial entra em contato pelo WhatsApp e por e-mail."],
    ["Posso pedir só um convite ou um vídeo?", "Pode. Convites virtuais e Vídeo de IA são pedidos avulsos, sem precisar de site."],
    ["Quando o trabalho começa?", "Depois que o pedido é aceito, o desenvolvedor escolhe a data de início na agenda, de segunda a sexta, das 10h às 20h."],
    ["Posso escolher cores, imagens e estilo?", "Pode. Tudo é sob medida: cores, logo, imagens, textos e funcionamento seguem o que você prefere. Ficam de fora conteúdo +18, ilegal ou enganoso e o uso da imagem de outras pessoas sem autorização."],
    ["Tudo é feito do zero?", "Sim. Cada site, app, convite ou vídeo é criado e desenvolvido do zero para o seu negócio."]
  ];
  var wa = waLink(CFG.whats, "Olá, Kelvin Raial! Vim pela Raial Web e quero saber mais.");
  return '<section class="cover">' +
    '<div class="hero-copy"><p class="live"><i></i>Pedidos abertos</p><p class="eyebrow">Sites · Apps · Convites · Vídeos, programados com IA</p>' +
    '<h1>Seu negócio do zero, <em class="o">com IA</em></h1>' +
    '<p class="lead">O Kelvin Raial dirige a inteligência artificial: dá os comandos, revisa cada entrega e você recebe site, app, convite ou vídeo sob medida para o seu negócio. Escolha o pacote, envie o pedido e combine a data direto com ele.</p>' +
    '<div class="row"><a class="btn org lg" href="#catalogo">Ver pacotes e preços</a><a class="btn ghost lg" href="' + wa + '" target="_blank" rel="noopener">' + ic("chat") + "Falar no WhatsApp</a></div>" +
    '<dl class="proofs">' +
    '<div><dd><span>' + PRODUCTS.length + '</span></dd><dt>Pacotes para escolher</dt></div>' +
    '<div><dd><small>R$</small><span>50</span></dd><dt>Plano a partir de</dt></div>' +
    '<div><dd><span>42</span><small class="u">h</small></dd><dt>Entrega dentro das primeiras 42 horas</dt></div></dl></div>' +
    '<figure class="hero-photo"><img src="img/hero.jpg?v=3" alt="Kelvin e Sol, a dupla da Raial Web, em imagem gerada por IA" width="1200" height="1500" fetchpriority="high"><figcaption>Kelvin · Sol</figcaption></figure>' +
    "</section>" +

    '<div class="ticker" aria-hidden="true"><div class="tk">' + (function () { var t = "<span>Seu negócio do zero, com IA ✦ Sites ✦ Apps ✦ Convites virtuais ✦ Vídeos feitos com IA ✦ Dirigido pelo Kelvin Raial ✦ </span>"; return t + t + t + t; })() + "</div></div>" +

    '<section class="custom purpose" id="proposito"><p class="eyebrow">Por que a Raial Web existe</p>' +
    '<h2>Criada para o nano e o <em class="o">microempreendedor</em></h2>' +
    '<div class="purpose-txt"><p>A Raial Web nasceu em Guarulhos especialmente para quem toca o próprio negócio, muitas vezes sozinho: a confeiteira que anota pedidos no WhatsApp, o barbeiro com a agenda no caderno, a dona de brechó que guarda o estoque de cabeça.</p>' +
    '<p>Quem está começando tem pouca verba e pouco tempo, e precisa de site, app, convite e vídeo como qualquer empresa. Por isso os pacotes partem de R$ 50 e crescem por camadas: você contrata o que o seu negócio usa hoje e acrescenta o resto quando precisar.</p>' +
    '<p>A IA permite entregar esse trabalho sob medida por um preço que cabe em quem começa. O Kelvin Raial dá os comandos, revisa cada entrega e fala direto com você pelo WhatsApp.</p>' +
    '<p>Outros negócios, profissionais e eventos também podem pedir. Os pacotes servem para qualquer projeto, e o valor final é combinado com você.</p></div>' +
    '<ul class="cust-grid"><li><b>Vende pelo WhatsApp</b><span>Cardápio e catálogo que viram pedido.</span></li>' +
    '<li><b>Atende com hora marcada</b><span>Agenda e cadastro de clientes no celular.</span></li>' +
    '<li><b>Controla tudo no caderno</b><span>Estoque e financeiro num painel simples.</span></li>' +
    '<li><b>Está começando agora</b><span>Site, convite ou vídeo para aparecer bem desde o primeiro dia.</span></li></ul>' +
    '<div class="row"><a class="btn org lg" href="#catalogo">Ver pacotes e preços</a></div></section>' +

    '<section class="how"><p class="eyebrow">Como funciona</p><h2>Do pedido ao <em class="o">início</em> em 3 passos</h2><ol class="steps">' +
    '<li><span class="n">01</span><b>Escolha</b><span class="d">Veja os pacotes e os preços e escolha o que serve para o seu negócio.</span></li>' +
    '<li><span class="n">02</span><b>Envie o pedido</b><span class="d">Informe seus dados e o tipo de trabalho. O Kelvin Raial entra em contato.</span></li>' +
    '<li><span class="n">03</span><b>Combine a data</b><span class="d">O pedido aceito entra na agenda, de segunda a sexta.</span></li></ol></section>' +

    '<section class="portal" id="portal" aria-labelledby="portalTitulo"><div class="portal-stage"><div class="portal-bg" role="img" aria-label="Portal grafite com o monograma R se abrindo, com luz laranja e roxa"></div><div class="portal-glow"></div><div class="portal-vig"></div>' +
    '<div class="portal-txt"><p class="eyebrow o">Raial Web</p><h2 id="portalTitulo">Dê o play no seu negócio <em class="o">com IA</em></h2><p class="portal-sub">Programado com IA e dirigido pelo Kelvin Raial: site, app, convite ou vídeo prontos para o seu negócio receber clientes.</p><a class="btn org lg" href="#pacotes" data-ir="pacotes">Ver os pacotes</a></div></div></section>' +

    '<section class="custom"><p class="eyebrow">Sob medida</p><h2>Do <em class="o">seu jeito</em>, não de um modelo pronto</h2><p class="muted sec-head-p">Cada projeto é feito para o seu negócio e combinado com você antes de começar.</p>' +
    '<ul class="cust-grid"><li><b>Suas cores e sua marca</b><span>Paleta, logo e estilo do jeito que você gosta.</span></li>' +
    '<li><b>Suas imagens</b><span>Suas fotos e produtos, ou imagens criadas com IA no estilo que você escolher.</span></li>' +
    '<li><b>Seus textos e preços</b><span>A sua forma de falar com o cliente, do seu jeito.</span></li>' +
    '<li><b>Seu jeito de trabalhar</b><span>Pedidos, estoque, agenda e relatórios seguem como o seu negócio funciona.</span></li></ul>' +
    '<p class="limits">Só não fazemos conteúdo +18, ilegal ou enganoso, nem usamos a imagem de outras pessoas sem autorização.</p></section>' +

    '<section id="pacotes"><p class="eyebrow">Pacotes</p><h2>Escolha o que o seu negócio <em class="o">precisa</em></h2><p class="muted sec-head-p">Cada pacote acrescenta uma camada. Os valores são “a partir de”; o final é combinado com você.</p>' +
    '<div class="pk-grid">' + ordemCards().map(function (p) { return cardPacote(p, { destaque: p.id === "p3", prefixo: "h-" }); }).join("") + "</div></section>" +

    '<section class="demos" id="demos"><p class="eyebrow">Exemplos</p><h2>Veja <em class="o">funcionando</em></h2><p class="muted sec-head-p">Demonstrações com dados fictícios. O seu projeto usa as suas cores, imagens e informações.</p><div class="demo-grid">' +
    DEMOS.map(function (d) { return '<a class="demo" href="' + d[0] + '"' + (d[0].charAt(0) === "#" ? "" : ' target="_blank" rel="noopener"') + "><b>" + d[1] + "</b><span>" + d[2] + '</span><i>Abrir exemplo ' + ic("arrow") + "</i></a>"; }).join("") + "</div></section>" + videoAmostra() +

    '<section class="lab-teaser"><div class="lt-img"><img src="img/lab.jpg?v=2" alt="" width="1200" height="1333" loading="lazy"></div><div class="lt-body"><p class="eyebrow o">Raial LAB · Aprenda IA na prática</p><h2>Aprenda a usar IA <em class="o">sem complicação</em></h2><p class="muted">Prompts, vídeos e IA no WhatsApp e no trabalho, aprendidos na prática.</p><span class="mono fz">Em breve</span></div></section>' +

    '<section class="guide"><p class="eyebrow">Qual pacote serve para mim</p><h2>Comece pelo que você <em class="o">quer</em></h2><div class="pick">' + guia.map(function (g) {
      var p = prod(g[1]);
      return '<button data-ir="h-' + p.id + '"><span class="q">' + g[0] + '</span><span class="r">Indicado: ' + esc(p.nome.split(" (")[0]) + '</span><span class="arrow">' + ic("arrow") + "</span></button>";
    }).join("") + "</div></section>" +

    '<section class="faq"><p class="eyebrow">Dúvidas</p><h2>Perguntas <em class="o">frequentes</em></h2>' + faq.map(function (f) { return "<details><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>"; }).join("") + "</section>" +

    '<section class="final"><p class="eyebrow o">Vamos começar</p><h2>Vamos tirar o seu negócio do <em class="o">papel?</em></h2><p class="muted">Peça pelo site ou chame no WhatsApp. O Kelvin Raial responde direto.</p><div class="row"><a class="btn org lg" href="#catalogo">Escolher o meu pacote</a><a class="btn ghost lg" href="' + wa + '" target="_blank" rel="noopener">' + ic("chat") + "Falar no WhatsApp</a></div></section>" + rodape();
}
function rodape() {
  return '<footer><a class="logo" href="#inicio" aria-label="Raial Web, início">' + MONO.replace(/rp/g, "frp").replace(/ro"/g, 'fro"').replace(/#ro\)/g, "#fro)") + '<span>Raial<br>Web</span></a>' +
    '<div class="links"><a href="https://instagram.com/' + CFG.insta + '" target="_blank" rel="noopener">@' + CFG.insta + '</a><a href="' + waLink(CFG.whats, "Olá, Kelvin Raial! Vim pela Raial Web.") + '" target="_blank" rel="noopener">WhatsApp ' + CFG.whatsTxt + "</a></div>" +
    '<p class="small">A Raial Web é feita especialmente para nano e microempreendedores e atende outros negócios também. Desenvolvido por Kelvin Raial, Guarulhos/SP. Todo o conteúdo da Raial Web é desenvolvido por Kelvin Raial com IA generativa, e as imagens do site são ilustrativas.</p>' +
    '<p class="small">Contamos visitas e cliques de forma anônima, sem cookies e sem dados pessoais. Os dados do pedido são usados só para contato.</p></footer>';
}

/* Início: contadores fixos (sem animação, valores nunca aparecem errados) e portal estático. */
var contou = false;
function iniciarInicio() {
  if (contou || route() !== "inicio") return;
  var els = document.querySelectorAll(".proofs dd span"); if (!els.length) return; contou = true;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  [].forEach.call(els, function (el) {
    var fim = parseInt(el.textContent, 10); if (!(fim > 0)) return;
    var t0 = null; el.textContent = "0";
    function passo(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / 1100);
      el.textContent = String(Math.round(fim * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(passo); else el.textContent = String(fim);
    }
    requestAnimationFrame(passo);
  });
}

/* ===== Raial LAB ===== */
function vLab() {
  var trilhas = [
    ["Imagens com IA", "Crie imagens para o seu negócio e para as redes, do pedido ao resultado final."],
    ["Vídeos com IA", "Crie um vídeo curto do roteiro à animação, usando as plataformas de IA na prática."],
    ["Planilhas com IA", "Monte planilhas, fórmulas e controles, como estoque e finanças, com ajuda da IA."],
    ["Aplicativos com IA", "Crie sites e aplicativos simples para o seu negócio, programados com IA."],
    ["Automação com IA", "Automatize tarefas repetidas do dia a dia: avisos, relatórios e rotinas."]
  ];
  return '<section class="cover lab-hero"><div class="hero-copy"><p class="eyebrow">Raial LAB · Aprenda IA na prática</p>' +
    '<h1>Aprenda a usar IA <em class="o">sem complicação</em></h1>' +
    '<p class="lead">O espaço da Raial Web para quem quer aprender inteligência artificial na prática: imagens, vídeos, planilhas, aplicativos e automação com IA, no dia a dia e no trabalho.</p>' +
    '<span class="btn ghost lg off" aria-disabled="true">Raial LAB em breve</span><p class="lab-note">As aulas estão em preparação. A entrada será liberada em breve.</p></div>' +
    '<figure class="hero-photo"><img src="img/lab.jpg?v=2" alt="Kelvin e Sol no laboratório criativo da Raial LAB, com uma tela de plataformas de IA ao fundo. Imagem gerada por IA" width="1200" height="1333" fetchpriority="high"></figure></section>' +
    '<section><p class="eyebrow">Trilhas</p><h2>O que você aprende <em class="o">fazendo</em></h2><ol class="steps trilhas">' + trilhas.map(function (t, i) {
      return '<li><span class="n">0' + (i + 1) + "</span><b>" + t[0] + '</b><span class="d">' + t[1] + '</span><span class="mono fz">Aprende fazendo</span></li>';
    }).join("") + "</ol></section>" +
    '<section class="trust"><p class="eyebrow">Quem ensina</p><h2>Direto do que é <em class="o">aplicado</em> todo dia</h2><p class="muted">O Kelvin Raial é desenvolvedor da Raial Web e estudante de graduação em Inteligência Artificial. Ele ensina o que aplica todos os dias nos projetos.</p>' +
    '<p class="muted small">As aulas estão em preparação com carinho e a entrada será liberada em breve. Valores, turmas, datas e carga horária ainda não foram definidos.</p></section>' +
    '<section class="cert"><p class="eyebrow">Certificado</p><h2>Ao concluir, você recebe seu <em class="o">certificado</em></h2><p class="muted">Quem concluir o curso recebe um certificado de conclusão de curso livre. Estamos preparando tudo com muito carinho: aulas, conteúdo e certificado. A carga horária e o formato ainda serão definidos e avisados aqui.</p><p class="muted small">Curso livre de capacitação, sem equivalência a curso técnico, graduação ou pós-graduação, e sem habilitação para o exercício de profissão regulamentada. Não é diploma e não é autorizado ou reconhecido pelo MEC.</p></section>' +
    '<section class="final"><p class="eyebrow o">Raial LAB</p><h2>O curso de IA vem <em class="o">em breve</em></h2><p class="muted">Estamos preparando as aulas. Por enquanto, veja os pacotes de sites, apps, convites e vídeos da Raial Web, feitos com IA.</p><div class="row"><a class="btn ghost lg" href="#catalogo">Ver pacotes e preços</a></div></section>' + rodape();
}

/* ===== Catálogo ===== */
function vCatalogo() {
  return '<div class="store"><p class="eyebrow">Catálogo</p><h1>Pacotes e <em class="o">preços</em></h1><p class="muted">Tudo desenvolvido do zero por Kelvin Raial, com IA generativa, sob medida: suas cores, suas imagens, do seu jeito. Valores a partir de; o final é combinado antes de começar.</p>' +
    '<div class="contacts"><a class="btn sm org" target="_blank" rel="noopener" href="' + waLink(CFG.whats, "Olá, Kelvin Raial! Tenho uma dúvida sobre o catálogo da Raial Web.") + '">' + ic("chat") + 'WhatsApp</a><a class="btn sm ghost" target="_blank" rel="noopener" href="https://instagram.com/' + CFG.insta + '">' + ic("insta") + "Instagram</a></div></div>" +
    '<nav class="quick" aria-label="Atalhos dos produtos">' + ordemCards().map(function (p) { return '<button data-goto="' + p.id + '">' + ic(p.layers[p.layers.length - 1]) + curto(p) + "</button>"; }).join("") + "</nav>" +
    '<div class="products">' + ordemCards().map(function (p) { return cardPacote(p, { destaque: p.id === "p3", detalhe: true }); }).join("") + "</div>" + videoAmostra() +
    '<p class="note">Domínio e serviços de terceiros não estão incluídos no valor. Prazo e detalhes são combinados antes do início.</p>' + rodape();
}

/* ===== Folha de pedido ===== */
function abrirPedido(id) {
  var p = prod(id), d = $("#sheet");
  d.innerHTML = '<form id="pedido" novalidate><header><div><h2 id="sheetTitle">' + p.nome + '</h2><p class="price">' + preco(p) + '</p></div><button type="button" class="close" data-close aria-label="Fechar">' + ic("x") + "</button></header>" +
    '<label>Seu nome<input name="nome" autocomplete="name" maxlength="60" required></label>' +
    '<label>Contato de WhatsApp<input name="wpp" inputmode="tel" autocomplete="tel" placeholder="(11) 90000-0000" maxlength="15" required></label>' +
    '<label>E-mail<input name="email" type="email" inputmode="email" autocomplete="email" placeholder="voce@exemplo.com" maxlength="120" required></label>' +
    '<div class="two"><label>Estado<select name="uf" required><option value="">UF</option>' + UFS.map(function (u) { return "<option>" + u + "</option>"; }).join("") + '</select></label><label>Cidade<input name="cidade" maxlength="60" required></label></div>' +
    '<label>Produto escolhido<select name="produto">' + PRODUCTS.map(function (x) { return '<option value="' + x.id + '"' + (x.id === id ? " selected" : "") + ">" + x.nome + " (" + preco(x) + ")</option>"; }).join("") + "</select></label>" +
    '<fieldset><legend>Para que tipo de trabalho?</legend><div class="chips">' + TRABALHOS.map(function (t) { return '<label class="chip"><input type="radio" name="trabalho" value="' + esc(t) + '" required><span>' + t + "</span></label>"; }).join("") + "</div></fieldset>" +
    '<label id="outroBox" hidden>Descreva o seu trabalho<textarea name="outro" rows="3" maxlength="200"></textarea></label>' +
    '<label class="consent"><input type="checkbox" name="ok" required><span>Autorizo o contato pelo WhatsApp e por e-mail sobre este pedido. Uso os seus dados só para isso.</span></label>' +
    '<p class="err" role="alert"></p><button class="btn org full">Enviar pedido</button></form>';
  d.showModal(); d.scrollTop = 0;
}
function enviarPedido(f) {
  var v = {}; new FormData(f).forEach(function (x, k) { v[k] = String(x).trim(); });
  var falta = !v.nome ? ["nome", "Informe o seu nome."] :
    (v.wpp || "").replace(/\D/g, "").length < 10 ? ["wpp", "Informe o WhatsApp com DDD."] :
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email || "") ? ["email", "Informe um e-mail válido."] :
    !v.uf ? ["uf", "Escolha o estado."] : !v.cidade ? ["cidade", "Informe a cidade."] :
    !v.trabalho ? ["trabalho", "Escolha o tipo de trabalho."] :
    v.trabalho === "Outro" && !v.outro ? ["outro", "Descreva o seu trabalho."] :
    !v.ok ? ["ok", "Marque a autorização de contato."] : null;
  if (falta) { $(".err", f).textContent = falta[1]; var campo = $('[name="' + falta[0] + '"]', f); campo.focus(); return; }
  var p = prod(v.produto), btn = $("button.full", f), outro = v.trabalho === "Outro" ? v.outro : "";
  var o = { nome: v.nome, wpp: v.wpp, email: v.email, uf: v.uf, cidade: v.cidade, produto: p.id, preco: p.preco, trabalho: v.trabalho, outro: outro, criado: iso(today()), status: "novo", pago: false, inicio: "", slot: null, exemplo: false };
  if (demo()) { var s = load(); o.id = ++s.seq; s.orders.push(o); save(); return confirmado(o, p); }
  if (!sb) { $(".err", f).textContent = "Não foi possível conectar ao servidor. Fale com o Kelvin Raial pelo WhatsApp."; return; }
  btn.disabled = true; btn.textContent = "Enviando…";
  sb.rpc("criar_pedido", { p_nome: o.nome, p_wpp: o.wpp, p_email: o.email, p_uf: o.uf, p_cidade: o.cidade, p_produto: o.produto, p_trabalho: o.trabalho, p_outro: outro }).then(function (r) {
    if (r.error || !r.data) throw r.error || new Error("sem id");
    o.id = +r.data; confirmado(o, p);
  }).catch(function () {
    btn.disabled = false; btn.textContent = "Enviar pedido";
    $(".err", f).textContent = "Não foi possível enviar agora. Tente de novo ou chame o Kelvin Raial pelo WhatsApp.";
  });
}
function confirmado(o, p) {
  var msg = "Olá, Kelvin Raial! Fiz o pedido nº " + o.id + " na Raial Web.\nNome: " + o.nome + "\nWhatsApp: " + o.wpp + "\nE-mail: " + o.email + "\nLocal: " + o.cidade + "/" + o.uf + "\nProduto: " + p.nome + " (" + preco(p) + ")\nTrabalho: " + trabalho(o);
  $("#sheet").innerHTML = '<div class="done"><span class="ok">' + ic("check") + '</span><h2 id="sheetTitle">Pedido nº ' + o.id + " registrado</h2><p>" + esc(o.nome) + ", recebemos o seu pedido.</p>" +
    '<div class="confirm"><p><b>WhatsApp confirmado:</b> ' + esc(o.wpp) + "</p><p><b>E-mail:</b> " + esc(o.email) + "</p><p>O Desenvolvedor irá entrar em contato. Aguarde.</p></div>" +
    '<p class="muted">Quer agilizar? Envie o resumo pelo WhatsApp.</p><div class="summary">' + esc(msg) + "</div>" +
    '<a class="btn org full" target="_blank" rel="noopener" href="' + waLink(CFG.whats, msg) + '">' + ic("chat") + "Enviar pelo WhatsApp</a>" +
    (liberado() ? '<button class="btn ghost full" data-ver>' + ic("lock") + "Ver na área do desenvolvedor</button>" : "") +
    '<button class="link" data-close>Voltar ao catálogo</button></div>';
  renderNav(route());
}

/* ===== Área do desenvolvedor ===== */
function devHead(titulo, sub) {
  var acts = demo() ? '<button class="btn sm ghost" data-reset>Reiniciar demonstração</button><button class="btn sm ghost" data-sair>Sair da demonstração</button>' :
    '<button class="btn sm ghost" data-atualizar>Atualizar</button><button class="btn sm ghost" data-senha>Trocar senha</button><button class="btn sm ghost" data-sair>Sair</button>';
  return '<div class="devhead"><div><h1>' + titulo + "</h1><p class=\"muted\">" + sub + '</p></div><div class="acts">' + acts + "</div></div>" +
    (demo() ? '<p class="demo-flag">Modo demonstração: pedidos fictícios guardados só neste aparelho. Os nomes são exemplos e não representam clientes reais.</p>' :
      '<p class="muted small">Conectado como ' + esc(user) + ". Pedidos reais, salvos no servidor.</p>");
}
function tag(o) { return '<span class="tag ' + STATUS[o.status].c + '">' + STATUS[o.status].t + "</span>"; }

function vPedidos() {
  var all = load().orders.slice().sort(function (a, b) { return b.id - a.id; });
  var filtros = [["todos", "Todos"], ["novo", "Novos"], ["aceito", "Falta agendar"], ["agendado", "Agendados"], ["concluido", "Concluídos"], ["recusado", "Recusados"]];
  var list = all.filter(function (o) { return ui.filtro === "todos" || o.status === ui.filtro; });
  return devHead("Pedidos solicitados", "Aceite um pedido para escolher a data de início.") +
    '<div class="filters">' + filtros.map(function (f) {
      var n = f[0] === "todos" ? all.length : all.filter(function (o) { return o.status === f[0]; }).length;
      return '<button data-filtro="' + f[0] + '" aria-pressed="' + (ui.filtro === f[0]) + '">' + f[1] + " <em>" + n + "</em></button>";
    }).join("") + "</div>" +
    (list.length ? '<div class="orders">' + list.map(function (o) {
      var p = prod(o.produto), acts = "";
      if (o.status === "novo") acts = '<button class="btn sm org" data-aceitar="' + o.id + '">' + ic("check") + 'Aceitar</button><button class="btn sm ghost" data-recusar="' + o.id + '">Recusar</button>';
      else if (o.status === "aceito") acts = '<button class="btn sm org" data-agendar="' + o.id + '">' + ic("cal") + "Escolher data</button>";
      else if (o.status === "recusado") acts = '<button class="btn sm ghost" data-reabrir="' + o.id + '">Reabrir pedido</button>';
      else acts = '<a class="btn sm ghost" href="#dev/agenda">' + ic("cal") + br(o.inicio) + ", " + o.slot + "h</a>";
      if (VENDIDOS.indexOf(o.status) > -1) acts += '<button class="btn sm ' + (o.pago ? "paid" : "ghost") + '" data-pago="' + o.id + '" aria-pressed="' + o.pago + '">' + (o.pago ? ic("check") + "Pago" : "Marcar como pago") + "</button>";
      if (o.status !== "recusado") acts += '<button class="btn sm ghost" data-valor="' + o.id + '">Ajustar valor</button>';
      return '<article class="order ' + o.status + '"><header><div><h2>' + esc(o.nome) + '</h2><p class="muted">Pedido nº ' + o.id + ", " + br(o.criado) + "</p></div>" + tag(o) + "</header><dl>" +
        "<div><dt>" + ic("chat") + "WhatsApp</dt><dd>" + esc(o.wpp) + "</dd></div>" + (o.email ? "<div><dt>" + ic("chat") + 'E-mail</dt><dd class="mail">' + esc(o.email) + "</dd></div>" : "") +
        "<div><dt>" + ic("pin") + "Local</dt><dd>" + esc(o.cidade) + "/" + esc(o.uf) + "</dd></div>" +
        "<div><dt>" + ic(p.layers[p.layers.length - 1]) + "Produto</dt><dd>" + p.nome + " <b>" + valorTxt(o) + "</b></dd></div>" +
        "<div><dt>" + ic("work") + "Trabalho</dt><dd>" + esc(trabalho(o)) + "</dd></div></dl><footer>" + acts + "</footer></article>";
    }).join("") + "</div>" : '<p class="empty">Nenhum pedido neste filtro.</p>');
}

function periodoRange() {
  var t = today();
  if (ui.periodo === "7") return [iso(addDays(t, -6)), iso(t)];
  if (ui.periodo === "30") return [iso(addDays(t, -29)), iso(t)];
  if (ui.periodo === "mes") return [iso(new Date(t.getFullYear(), t.getMonth(), 1)), iso(t)];
  if (ui.periodo === "livre") return [ui.de || "0000-01-01", ui.ate || "9999-12-31"];
  return ["0000-01-01", "9999-12-31"];
}
function soma(list) { return list.reduce(function (s, o) { return s + o.preco; }, 0); }

function blocoVisitas(r, pedidos) {
  if (demo()) return "";
  var ev = (real.ev || []).filter(function (e) { var d = iso(new Date(e.criado)); return d >= r[0] && d <= r[1]; });
  var n = function (t) { return ev.filter(function (e) { return e.tipo === t; }).length; };
  var v = n("visita"), taxa = v ? Math.round((pedidos.length / v) * 1000) / 10 : null;
  var porProd = {}; ev.filter(function (e) { return e.tipo === "pedir"; }).forEach(function (e) { porProd[e.detalhe] = (porProd[e.detalhe] || 0) + 1; });
  var top = Object.keys(porProd).sort(function (a, b) { return porProd[b] - porProd[a]; }).slice(0, 3).map(function (id) { var p = prod(id); return p ? p.nome + " (" + porProd[id] + ")" : ""; }).filter(Boolean).join(", ");
  return '<section class="metrics"><h2>Visitas e cliques</h2><div class="kpis">' +
    '<div class="kpi"><span>Visitas</span><b>' + v + "</b><small>" + ev.filter(function (e) { return e.tipo === "visita" && /:ig$/.test(e.detalhe); }).length + " vindas do Instagram</small></div>" +
    '<div class="kpi"><span>Cliques em Pedir</span><b>' + n("pedir") + "</b><small>" + (top ? "mais clicados: " + esc(top) : "ainda sem cliques") + "</small></div>" +
    '<div class="kpi"><span>Cliques no WhatsApp</span><b>' + n("whatsapp") + "</b><small>" + n("instagram") + " no Instagram</small></div>" +
    '<div class="kpi"><span>Pedidos por visita</span><b>' + (taxa === null ? "sem dados" : String(taxa).replace(".", ",") + "%") + "</b><small>" + pedidos.length + " pedidos no período</small></div></div>" +
    '<p class="muted small">Contagem anônima desde 28/12/2026. Poucas visitas dão só uma tendência, não uma conclusão.</p></section>';
}
function vValores() {
  var r = periodoRange();
  var no = load().orders.filter(function (o) { return o.criado >= r[0] && o.criado <= r[1]; });
  var vend = no.filter(function (o) { return VENDIDOS.indexOf(o.status) > -1; });
  var pagos = vend.filter(function (o) { return o.pago; });
  var novos = no.filter(function (o) { return o.status === "novo"; });
  var porProd = PRODUCTS.map(function (p) { var l = vend.filter(function (o) { return o.produto === p.id; }); return { p: p, q: l.length, v: soma(l) }; });
  var max = Math.max.apply(null, porProd.map(function (x) { return x.q; }));
  var min = Math.min.apply(null, porProd.map(function (x) { return x.q; }));
  var nomes = function (q) { return porProd.filter(function (x) { return x.q === q; }).map(function (x) { return x.p.nome; }).join(", "); };
  var un = function (q) { return q + (q === 1 ? " venda" : " vendas"); };
  var destaque = !vend.length ? '<p class="empty">Nenhuma venda neste período. Escolha um período maior.</p>' :
    '<div class="rank"><div class="best"><span>Mais vendido</span><b>' + nomes(max) + "</b><small>" + un(max) + (porProd.filter(function (x) { return x.q === max; }).length > 1 ? " cada (empate)" : "") + "</small></div>" +
    '<div class="worst"><span>Menos vendido</span><b>' + (max === min ? "Todos empatados" : nomes(min)) + "</b><small>" + un(min) + (porProd.filter(function (x) { return x.q === min; }).length > 1 ? " cada (empate)" : "") + "</small></div></div>";
  var periodos = [["7", "7 dias"], ["30", "30 dias"], ["mes", "Este mês"], ["tudo", "Tudo"], ["livre", "Escolher datas"]];
  return devHead("Painel de valores", "Considera a data em que o pedido foi feito.") +
    '<div class="filters">' + periodos.map(function (p) { return '<button data-periodo="' + p[0] + '" aria-pressed="' + (ui.periodo === p[0]) + '">' + p[1] + "</button>"; }).join("") + "</div>" +
    (ui.periodo === "livre" ? '<div class="range"><label>De<input type="date" id="de" value="' + ui.de + '"></label><label>Até<input type="date" id="ate" value="' + ui.ate + '"></label></div>' : "") +
    '<div class="kpis"><div class="kpi main"><span>Caixa (já recebido)</span><b>' + money(soma(pagos)) + "</b><small>" + pagos.length + (pagos.length === 1 ? " pedido pago" : " pedidos pagos") + "</small></div>" +
    '<div class="kpi"><span>A receber</span><b>' + money(soma(vend) - soma(pagos)) + "</b><small>aceitos e ainda não pagos</small></div>" +
    '<div class="kpi"><span>Total vendido</span><b>' + money(soma(vend)) + "</b><small>" + un(vend.length) + (vend.length ? ", média de " + money(soma(vend) / vend.length) : "") + "</small></div>" +
    '<div class="kpi"><span>Aguardando aceite</span><b>' + money(soma(novos)) + "</b><small>" + novos.length + (novos.length === 1 ? " pedido novo" : " pedidos novos") + "</small></div></div>" +
    destaque + blocoVisitas(r, no) +
    '<section class="bars"><h2>Vendas por produto</h2>' + porProd.slice().sort(function (a, b) { return b.q - a.q || b.v - a.v; }).map(function (x) {
      return '<div class="bar"><p><span>' + x.p.nome + "</span><span><b>" + x.q + "</b> " + (x.q === 1 ? "venda" : "vendas") + ", " + money(x.v) + '</span></p><div><i style="width:' + (max ? (x.q / max) * 100 : 0) + '%"></i></div></div>';
    }).join("") + "</section>";
}

function vAgenda() {
  var orders = load().orders;
  var ini = addDays(monday(today()), ui.semana * 7);
  if (isWeekend(today())) ini = addDays(ini, 7);
  var dias = [0, 1, 2, 3, 4].map(function (i) { return iso(addDays(ini, i)); });
  var fila = orders.filter(function (o) { return o.status === "aceito"; });
  var marcados = orders.filter(function (o) { return o.status === "agendado" || o.status === "concluido"; })
    .sort(function (a, b) { return a.nome.localeCompare(b.nome, "pt-BR") || a.inicio.localeCompare(b.inicio); });
  return devHead("Gestão de tempo", "Segunda a sexta, das 10h às 20h. Cada início reserva " + CFG.blocoHoras + " horas.") +
    (fila.length ? '<section class="queue"><h2>Falta escolher a data</h2>' + fila.map(function (o) {
      return '<div><p><b>' + esc(o.nome) + "</b><span>" + prod(o.produto).nome + '</span></p><button class="btn sm org" data-agendar="' + o.id + '">' + ic("cal") + "Escolher data</button></div>";
    }).join("") + "</section>" : "") +
    '<div class="weeknav"><button class="btn sm ghost" data-semana="-1">Semana anterior</button><b>' + br(dias[0]).slice(0, 5) + " a " + br(dias[4]).slice(0, 5) + '</b><button class="btn sm ghost" data-semana="1">Próxima semana</button></div>' +
    '<div class="week">' + dias.map(function (d) {
      return '<section class="' + (d === iso(today()) ? "hoje" : "") + '"><h3>' + weekday(d) + " <span>" + br(d).slice(0, 5) + "</span></h3>" + CFG.slots.map(function (h) {
        var o = ocupado(d, h);
        return o ? '<button class="slot busy ' + o.status + '" data-agendar="' + o.id + '"><small>' + h + "h</small><b>" + esc(o.nome) + "</b><span>" + prod(o.produto).nome + "</span></button>"
          : '<p class="slot"><small>' + h + "h</small><span>Livre</span></p>";
      }).join("") + "</section>";
    }).join("") + "</div>" +
    '<section class="bynome"><h2>Por solicitante</h2>' + (marcados.length ? "<ul>" + marcados.map(function (o) {
      return '<li><div><b>' + esc(o.nome) + "</b><span>" + prod(o.produto).nome + "</span></div><p>Início " + weekday(o.inicio) + ", " + br(o.inicio) + "<br>" + hora(o.slot) + "</p>" + tag(o) +
        '<div class="acts"><button class="btn sm ghost" data-agendar="' + o.id + '">Mudar data</button>' + (o.status === "agendado" ? '<button class="btn sm ghost" data-concluir="' + o.id + '">Concluir</button>' : "") + "</div></li>";
    }).join("") + "</ul>" : '<p class="empty">Nada agendado ainda. Aceite um pedido para começar.</p>') + "</section>";
}

/* Folha de agendamento */
function abrirAgenda(id, date) {
  var o = order(id), d = $("#sheet");
  var dia = date || o.inicio || nthWorkday(1);
  var dt = fromIso(dia), passado = dia < iso(today());
  var aviso = isWeekend(dt) ? "Sábado e domingo não têm expediente. Escolha um dia de segunda a sexta." : passado ? "Essa data já passou." : "";
  var agora = new Date();
  d.innerHTML = '<form id="agendar"><header><div><h2 id="sheetTitle">Data de início</h2><p>' + esc(o.nome) + ", " + prod(o.produto).nome + '</p></div><button type="button" class="close" data-close aria-label="Fechar">' + ic("x") + "</button></header>" +
    '<label>Dia<input type="date" id="dia" data-id="' + o.id + '" min="' + iso(today()) + '" value="' + dia + '"></label>' +
    (aviso ? '<p class="err" role="alert">' + aviso + "</p>" : "<fieldset><legend>Horários de " + weekday(dia) + ", " + br(dia) + '</legend><div class="times">' + CFG.slots.map(function (h) {
      var x = ocupado(dia, h, o.id), ja = dia === iso(today()) && h <= agora.getHours();
      return '<button type="button" data-slot="' + h + '" ' + (x || ja ? "disabled" : "") + "><b>" + hora(h) + "</b><span>" + (x ? "Ocupado: " + esc(x.nome) : ja ? "Horário encerrado" : o.inicio === dia && o.slot === h ? "Data atual" : "Livre") + "</span></button>";
    }).join("") + "</div></fieldset>") + "</form>";
  if (!d.open) d.showModal();
}

/* ===== Render e eventos ===== */
function vDemo(n) {
  var nome = { cardapio: "Cardápio que vira pedido", estoque: "Controle de estoque", financeiro: "Painel financeiro", ia: "IA para vender e planejar" }[n];
  return RWDemos.view(n, { arrow: ic("arrow"), wa: waLink(CFG.whats, "Olá, Kelvin Raial! Vi o exemplo “" + nome + "” no site da Raial Web e quero algo parecido para o meu negócio.") });
}
var VIEWS = { inicio: vInicio, lab: vLab, catalogo: vCatalogo, "dev/pedidos": vPedidos, "dev/valores": vValores, "dev/agenda": vAgenda,
  "demo/cardapio": function () { return vDemo("cardapio"); }, "demo/estoque": function () { return vDemo("estoque"); }, "demo/financeiro": function () { return vDemo("financeiro"); }, "demo/ia": function () { return vDemo("ia"); } };
function render() {
  var r = route(), app = $("#app"); renderNav(r);
  if (travado(r)) app.innerHTML = vLogin();
  else if (r.indexOf("dev/") === 0 && !demo() && !real.ok) {
    app.innerHTML = '<p class="empty">Carregando pedidos…</p>';
    carregar().then(render, function () { app.innerHTML = '<p class="empty">Não foi possível carregar os pedidos. Verifique a conexão e tente de novo.</p><div class="acts"><button class="btn ghost" data-atualizar>Tentar de novo</button><button class="btn ghost" data-sair>Sair</button></div>'; });
  } else app.innerHTML = VIEWS[r]();
  app.className = r.replace("/", "-");
  if (r.indexOf("demo/") === 0) RWDemos.draw(r.slice(5));
  document.title = r.indexOf("demo/") === 0 ? RWDemos.titulo(r.slice(5)) : (TITULOS[r] || TITULOS.inicio); trackVisita(r); iniciarInicio();
  if (travado(r) && $("#login")) $("#login input").focus();
}
function irPara(id) { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }

var alvo = null, agendarDepois = null;
window.addEventListener("hashchange", function () {
  if ($("#sheet").open) $("#sheet").close();
  if (route().indexOf("dev/") !== 0) real.ok = false;
  render(); window.scrollTo(0, 0);
  if (alvo) { irPara(alvo); alvo = null; }
  if (agendarDepois) { abrirAgenda(agendarDepois); agendarDepois = null; }
});

document.addEventListener("click", function (e) {
  if (e.target === $("#sheet")) { $("#sheet").close(); return; }
  var el = e.target.closest("button,a"); if (!el) return;
  var a = el.dataset;
  if (el.tagName === "A" && el.href) { if (el.href.indexOf("wa.me") > -1) track("whatsapp", route()); else if (el.href.indexOf("instagram.com") > -1) track("instagram", route()); }
  if (a.pedir) track("pedir", a.pedir);
  if (a.ir) { e.preventDefault(); irPara(a.ir); return; }
  if (a.goto) { if (route() === "catalogo") irPara(a.goto); else alvo = a.goto; return; }
  if (a.pedir) return abrirPedido(a.pedir);
  if ("close" in a) return $("#sheet").close();
  if ("ver" in a) { ui.filtro = "todos"; location.hash = "dev/pedidos"; return; }
  if (a.filtro) { ui.filtro = a.filtro; return render(); }
  if (a.periodo) { ui.periodo = a.periodo; return render(); }
  if (a.semana) { ui.semana += +a.semana; return render(); }
  if (a.aceitar) { var oa = order(+a.aceitar); return mut(oa, { status: "aceito" }).then(function (ok) { if (ok) { ui.semana = 0; agendarDepois = oa.id; location.hash = "dev/agenda"; } }); }
  if (a.recusar) return mut(order(+a.recusar), { status: "recusado" }).then(function (ok) { if (ok) { toast("Pedido recusado."); render(); } });
  if (a.reabrir) return mut(order(+a.reabrir), { status: "novo" }).then(function (ok) { if (ok) render(); });
  if (a.agendar) return abrirAgenda(+a.agendar);
  if (a.pago) { var op = order(+a.pago); return mut(op, { pago: !op.pago }).then(function (ok) { if (ok) render(); }); }
  if (a.concluir) return mut(order(+a.concluir), { status: "concluido" }).then(function (ok) { if (ok) { toast("Trabalho concluído."); render(); } });
  if (a.valor) {
    var ov = order(+a.valor), txt = window.prompt("Valor combinado para o pedido nº " + ov.id + " (R$)", String(ov.preco)); if (txt === null) return;
    var n = parseFloat(String(txt).replace(/\./g, "").replace(",", ".")); if (!(n >= 0) || n > 1000000) return toast("Valor inválido.");
    return mut(ov, { preco: n }).then(function (ok) { if (ok) render(); });
  }
  if ("atualizar" in a) { real.ok = false; return render(); }
  if ("demo" in a) { try { sessionStorage.setItem(DEMO, "1"); } catch (x) {} memory = null; location.hash = "dev/pedidos"; return render(); }
  if ("senha" in a) return abrirSenha();
  if (a.slot) {
    var id = +$("#dia").dataset.id, dia = $("#dia").value, x = order(id);
    return mut(x, { inicio: dia, slot: +a.slot, status: x.status === "concluido" ? "concluido" : "agendado" }).then(function (ok) {
      if (!ok) { $("#sheet").close(); return; }
      var base = monday(today()); if (isWeekend(today())) base = addDays(base, 7);
      ui.semana = Math.round((monday(fromIso(dia)) - base) / 604800000);
      $("#sheet").close(); render(); toast(x.nome + " agendado para " + br(dia) + ", " + x.slot + "h.");
    });
  }
  if ("sair" in a) {
    try { sessionStorage.removeItem(DEMO); } catch (x) {}
    memory = null; real.ok = false; real.orders = []; user = null;
    if (sb) sb.auth.signOut().catch(function () {});
    if (location.hash === "#inicio") render(); else location.hash = "inicio"; return;
  }
  if ("reset" in a) {
    if (!window.confirm("Apagar os pedidos deste aparelho e voltar aos exemplos?")) return;
    memory = seed(); save(); ui.filtro = "todos"; ui.periodo = "30"; ui.semana = 0; render(); toast("Demonstração reiniciada.");
  }
});
document.addEventListener("change", function (e) {
  var t = e.target;
  if (t.id === "dia" && t.value) abrirAgenda(+t.dataset.id, t.value);
  if (t.id === "de") { ui.de = t.value; render(); }
  if (t.id === "ate") { ui.ate = t.value; render(); }
  if (t.name === "trabalho") $("#outroBox").hidden = t.value !== "Outro";
});
document.addEventListener("input", function (e) {
  if (e.target.name !== "wpp") return;
  var n = e.target.value.replace(/\D/g, "").slice(0, 11);
  e.target.value = n.length > 6 ? "(" + n.slice(0, 2) + ") " + n.slice(2, n.length - 4) + "-" + n.slice(-4) : n.length > 2 ? "(" + n.slice(0, 2) + ") " + n.slice(2) : n;
});
document.addEventListener("submit", function (e) {
  e.preventDefault();
  if (e.target.id === "pedido") enviarPedido(e.target);
  if (e.target.id === "senha") trocarSenha(e.target);
  if (e.target.id === "login") {
    var f = e.target, err = $(".err", f), btn = $("button", f);
    if (!sb) { err.textContent = "Não foi possível conectar ao servidor."; return; }
    btn.disabled = true;
    sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.senha.value }).then(function (r) {
      btn.disabled = false;
      if (r.error || !r.data.session) { err.textContent = "E-mail ou senha incorretos."; f.senha.value = ""; f.senha.focus(); return; }
      user = r.data.session.user.email; real.ok = false; render();
    }, function () { btn.disabled = false; err.textContent = "Sem conexão com o servidor. Tente de novo."; });
  }
});

function abrirSenha() {
  var d = $("#sheet");
  d.innerHTML = '<form id="senha"><header><div><h2 id="sheetTitle">Trocar senha</h2><p>Use pelo menos 10 caracteres.</p></div><button type="button" class="close" data-close aria-label="Fechar">' + ic("x") + "</button></header>" +
    '<label>Nova senha<input type="password" name="nova" autocomplete="new-password" minlength="10" required></label><p class="err" role="alert"></p><button class="btn org full">Salvar nova senha</button></form>';
  d.showModal();
}
function trocarSenha(f) {
  var v = f.nova.value, err = $(".err", f);
  if (v.length < 10) { err.textContent = "A senha precisa ter pelo menos 10 caracteres."; return; }
  sb.auth.updateUser({ password: v }).then(function (r) {
    if (r.error) { err.textContent = "Não foi possível trocar a senha. Entre de novo e tente outra vez."; return; }
    $("#sheet").close(); toast("Senha alterada.");
  });
}

function start() { jsonLd(); RWDemos.init({ toast: toast }); render(); }
if (sb) sb.auth.getSession().then(function (r) { user = r.data.session ? r.data.session.user.email : null; }).catch(function () {}).then(start); else start();
})();
