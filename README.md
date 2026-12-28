# Raial Web

Loja de demonstração da Raial Web (HTML, CSS e JavaScript, sem servidor).

## Telas
- Início e Catálogo (loja)
- Desenvolvedor: Pedidos, Painel de valores e Gestão de tempo

## Publicar no GitHub Pages
Settings > Pages > Deploy from a branch > `main` > `/ (root)`.

## Editar
Preços, textos, WhatsApp, Instagram e horários ficam no topo de `js/app.js`.

## Como funciona
- **Pedidos reais** ficam no Supabase (projeto `raial-shop`). O visitante só consegue criar pedido, pela função `criar_pedido`; o preço é definido no servidor. Ninguém lê, altera ou apaga pedidos sem entrar com o e-mail cadastrado em `admins`.
- **Área do desenvolvedor**: login por e-mail e senha (Supabase Auth). O botão "Trocar senha" fica dentro da área.
- **Modo demonstração**: botão na tela de login. Mostra 9 pedidos fictícios guardados só no navegador (localStorage) e não toca no banco. Serve para gravar vídeo.
- A chave `sb_publishable_...` no código é pública por design. A proteção está nas regras RLS do banco.
- Os pedidos de exemplo são fictícios. Os nomes não representam clientes reais.

## Limites
- Sem notificação automática de pedido novo (e-mail ou WhatsApp). Hoje o aviso é o selo na aba Pedidos.
- Sem limite de pedidos por visitante: alguém pode enviar pedidos falsos em massa. Se acontecer, ative CAPTCHA ou limite de taxa.
- Pagamento online ainda não existe: "Pago" é marcado à mão.

## Dar acesso a outro e-mail
No SQL Editor do Supabase: `insert into public.admins (email) values ('outra@pessoa.com');` e crie o usuário em Authentication > Users.

## SEO e medição
- Título, descrição, prévia de compartilhamento (`img/og.jpg`) e dados estruturados (JSON-LD, gerado a partir dos pacotes em `js/app.js`) estão no `index.html` e no `app.js`.
- `sitemap.xml` pode ser enviado no Google Search Console. O `robots.txt` precisa ficar na raiz do domínio, então não vale neste endereço do GitHub Pages.
- Visitas e cliques (Pedir, WhatsApp, Instagram) são contados de forma anônima na tabela `eventos`, sem cookies. Aparecem em Valores, e suas próprias visitas logado não contam.

## Link da bio

`bio.html` é a página para o Instagram (https://raialofc.github.io/raialweb-shop/bio.html). Os botões abrem a loja com `?utm_source=ig`, então o painel mostra quantas visitas vieram do Instagram. Quando houver domínio próprio, basta apontá-lo para o GitHub Pages.

## Visual (kit do MUSE)

O visual vem de `raial-web-kit-claude`: tokens e fontes (Archivo, Inter, JetBrains Mono, hospedadas em `fonts/`), logo em SVG (`img/logo-r.svg`, recriado a partir da folha do kit), capas dos pacotes em `img/capas/p0..p6.jpg`, foto do hero em `img/hero.jpg` e o fundo do portal R em `img/portal.jpg`. As regras do redesign ficam em `css/site.css`, carregado depois de `css/style.css`. O portal R reage à rolagem e é desligado para quem usa "reduzir movimento".
