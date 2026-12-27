# Como publicar o site novo na Hostinger

Tempo: uns 15 minutos. O WordPress continua instalado, recebendo os pedidos do formulário. O site novo fica numa pasta separada (`rp-novo`), e um bloco de regras liga e desliga ele.

**Arquivos desta pasta**
- `rp-novo.zip`: o site pronto, 26 páginas.
- `bloco-htaccess.txt`: o bloco que liga o site novo.

## Antes

- [ ] Resolvi a questão da **licença** (item 2 da parte 3 do relatório).
- [ ] Tenho como comprovar "fully certified", "background checks", "workers' compensation" e "fully insured".
- [ ] Escolhi um horário de pouco movimento.

## Passo a passo

Os nomes dos menus da Hostinger podem variar um pouco.

1. **Faça backup.** No hPanel, abra **Backups** e gere um backup de arquivos e banco de dados. Espere terminar.
2. **Abra o Gerenciador de Arquivos** e entre em `public_html`. É a pasta onde estão `wp-admin` e `wp-content`.
3. **Envie o `rp-novo.zip`** e extraia ali mesmo. Deve aparecer a pasta `rp-novo` ao lado de `wp-admin`. Se aparecer `rp-novo` dentro de `rp-novo`, mova a de dentro para `public_html`. Até aqui o site não muda.
4. **Baixe uma cópia do `.htaccess`** que está em `public_html`. Se ele não aparecer, ative a opção de mostrar arquivos ocultos.
5. **Edite o `.htaccess`.** Cole todo o conteúdo de `bloco-htaccess.txt` **na primeira linha, acima de tudo**. Não apague nada do que já está lá. Salve. **O site novo entra no ar aqui.**
6. **Limpe os dois caches:**
   - no WordPress: menu **LiteSpeed Cache**, opção **Purge All**;
   - no hPanel: limpe o cache do site e o da **CDN**.

## Confira logo depois

Use uma janela anônima, no celular e no laptop.

- [ ] A home mostra "Kitchens, bathrooms and floors across Tampa Bay".
- [ ] Services, Projects e uma página de cidade abrem.
- [ ] O botão de ligar chama (813) 970-3974.
- [ ] **Envie um pedido de teste em Contact, com uma foto.** Deve aparecer "Thank you — your request was sent", e o pedido deve chegar onde você já recebe.
- [ ] `rprenovationsandservices.com/wp-admin` abre normalmente.

**Se o pedido de teste não chegar, volte ao site antigo** e me avise.

## Como voltar ao site antigo

1. No `.htaccess`, apague do `# BEGIN RP NOVO SITE` até o `# END RP NOVO SITE` e salve.
2. Limpe os dois caches de novo.

Nada do site antigo é apagado nem substituído, então ele volta como estava. Se aparecer erro 500, faça a mesma coisa ou envie de volta a cópia do `.htaccess` do passo 4.

## Bom saber

- **Editar no Elementor não muda mais o que o público vê** nas páginas do site novo. As mudanças passam a ser feitas aqui no repositório.
- **Não apague a página Contact nem o formulário no WordPress, e não desative o Elementor Pro.** É esse formulário que recebe os pedidos.
- O `llms.txt` do site passa a mostrar 124 avaliações.
- Endereços antigos que davam erro, como `/kitchen-remodeling/`, agora levam à página certa.
- Depois de publicar, no Google Search Console, envie `https://rprenovationsandservices.com/sitemap.xml`.

## O que foi testado e o que não foi

- **Testado num servidor local** com as regras padrão do WordPress: as 26 páginas em 3 larguras, os redirecionamentos, o acesso ao painel, o formulário com resposta simulada e a volta ao site antigo.
- **Não testado:** o seu servidor na Hostinger e um pedido real pelo formulário. Por isso o backup e o pedido de teste são obrigatórios.
