# Raial Shop

Loja de demonstração da Raial Web (HTML, CSS e JavaScript, sem servidor).

## Telas
- Início e Catálogo (loja)
- Desenvolvedor: Pedidos, Painel de valores e Gestão de tempo

## Publicar no GitHub Pages
Settings > Pages > Deploy from a branch > `main` > `/ (root)`.

## Editar
Preços, textos, WhatsApp, Instagram e horários ficam no topo de `js/app.js`.

## Limites desta versão
- Os pedidos ficam salvos só no navegador de quem os fez. Para receber pedidos de outros aparelhos,
  o cliente usa o botão de enviar pelo WhatsApp; um painel centralizado exige banco de dados e login.
- A senha da área do desenvolvedor é verificada no navegador: afasta curiosos, mas não é segurança de verdade, porque quem abrir o código vê o hash. Não guarde dado real de cliente aqui.
- Os pedidos de exemplo são fictícios. Os nomes não representam clientes reais.

## Trocar a senha
No terminal: `python3 -c "import hashlib;print(hashlib.sha256(('raialshop:'+input('Nova senha: ')).encode()).hexdigest())"`
Cole o resultado em `senhaHash`, no topo de `js/app.js`.
