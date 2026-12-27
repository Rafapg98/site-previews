# Como colocar o site novo no ar

O site novo agora é um plugin do WordPress: `rp-site-novo-1.1.0.zip`. Não precisa abrir o Gerenciador de Arquivos, extrair zip nem mexer no `.htaccess`. **Ativar põe o site novo no ar. Desativar traz o antigo de volta.**

Se você tem o `rp-novo.zip` ou o `bloco-htaccess.txt` antigos, apague. Eles têm textos desatualizados.

## Já está com o plugin ativo? Atualize assim

1. Entre pelo hPanel: **Sites → rprenovationsandservices.com → Admin WordPress**.
2. **Plugins → Adicionar novo → Enviar plugin**, escolha o `rp-site-novo-1.1.0.zip` novo e clique em **Instalar agora**.
3. O WordPress avisa que o plugin já existe. Clique em **Substituir o atual pelo enviado** (Replace current with uploaded).
4. Abra **Ferramentas → RP Site Novo**. Deve aparecer "Versão 1.1.0" e "O site novo está no ar". A tela pode levar até um minuto para abrir na primeira vez.

## Primeira instalação

1. No hPanel da Hostinger, gere um **backup** e espere terminar.
2. Baixe o `rp-site-novo-1.1.0.zip`. **Não extraia.** No Mac, o Safari pode extrair sozinho: nesse caso, baixe pelo Chrome.
3. Entre em `rprenovationsandservices.com/wp-admin`.
4. Vá em **Plugins → Adicionar novo → Enviar plugin** (Plugins → Add New → Upload Plugin), escolha o zip e clique em **Instalar agora**.
5. Clique em **Ativar plugin**. A virada e a limpeza do cache acontecem aqui.
6. Vá em **Ferramentas → RP Site Novo** (Tools). Deve dizer **"O site novo está no ar."**
7. Abra o site numa janela anônima. A home deve mostrar "Kitchens, bathrooms and floors across Tampa Bay".

## Se algo não sair como esperado

| O que aparece | O que fazer |
|---|---|
| "ainda o site antigo" na tela do plugin | Clique em **Limpar o cache e conferir de novo**. Se continuar, limpe o cache e a CDN no hPanel |
| Erro de tamanho ao enviar o zip (ele tem 13 MB) | No hPanel, em Configuração do PHP, aumente `upload_max_filesize` e `post_max_size` para 64M |
| Qualquer outro problema | **Plugins → RP Site Novo → Desativar**. O site antigo volta. Me mande um print |

## Teste do formulário

Só depois que a home nova estiver no ar:

1. Abra **Contact** no celular, preencha e anexe uma foto.
2. Deve aparecer "Thank you — your request was sent".
3. Confira se o pedido chegou com a foto onde você já recebe.

## Bom saber

- **Não apague a página Contact do WordPress e não desative o Elementor Pro.** São eles que recebem o formulário.
- Editar essas páginas no Elementor não muda mais o que o público vê.
- Para atualizar o site novo, envie o zip mais recente do mesmo jeito e escolha **substituir o atual**.
- Depois, no Google Search Console, envie `https://rprenovationsandservices.com/sitemap.xml`.

## O que foi testado

Num WordPress 6.8.3 local com o LiteSpeed Cache ativo: envio e ativação pelo painel, 26 páginas em 3 larguras, formulário com foto (recebimento simulado), volta ao site antigo, e o caso em que o servidor não deixa alterar o `.htaccess`.
Confirmado também no site oficial em 27/12/2026: páginas, logo dourado e formulário com foto.
