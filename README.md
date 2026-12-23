# Raial Shop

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
