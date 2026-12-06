# RESULTADO — Tarefa 003: copy de materiais gratuitos da landing

**Executado:** 2026-12-05 (noite ET). **Commit na main:** `3cfe31d583a13b14199418f8b6cf2519b4c08d63` (base `58dfaa3a`). **Regra aplicada (Rafael, 2026-12-05 23:23):** grátis no cadastro = só o MAPA Da Diária aos US$ 2M (35 passos); e-books De Sub a Contractor e Obra com Lucro = conteúdo do plano Starter.

## O que mudou (só copy — diff linha a linha conferido, design/layout intactos)

### `landing-plataforma.html` (PT, servida)
- Meta description: "...e libera e-books, materiais e a comunidade — muita coisa grátis." → "...e já começa pelo mapa gratuito Da Diária aos US$ 2M, com materiais e a comunidade."
- Subtítulo: "...e ainda libera um monte de coisa grátis." → "...e já começa pelo mapa **Da Diária aos US$ 2M** — grátis no cadastro."
- Card: "📚 Materiais gratuitos — E-books De Sub a Contractor e Obra com Lucro, e o mapa Da Diária aos US$ 2M — grátis." → "📚 Material gratuito — O mapa Da Diária aos US$ 2M (35 passos) — grátis no cadastro. Os e-books De Sub a Contractor e Obra com Lucro fazem parte do plano Starter."

### `landing-plataforma-en.html` (EN)
- Oferta: "The platform's 2 free e-books: ..." → "The free map — From Day Labor to US$ 2M (35 steps) — plus the Starter plan's 2 e-books: ..."
- Captura: "Download the free e-book From Sub to Contractor..." → "Download the free map — From Day Labor to US$ 2M, the 35 steps from day labor to business owner — ..."
- Botão: "Get the free e-book" → "Get the free map"
- Mensagem de WhatsApp do formulário: "...receive the free e-book From Sub to Contractor (SUB)." → "...receive the free map From Day Labor to US$ 2M (MAP)." — **atenção:** a etiqueta `(SUB)` virou `(MAP)`; se alguma automação de WhatsApp filtra por `(SUB)`, revisar.

### `vitrine-plataforma.html`
- Selos dos cards dos dois e-books: "Sempre grátis" → "No plano Starter". Selos do MAPA e do vídeo de boas-vindas mantidos ("Sempre grátis" — são grátis de verdade).

## Cópias locais corrigidas (workspace, pasta de trabalho do goal)
`files/landing/landing-plataforma.html` (versão longa PT), `landing-plataforma-visualizar.html`, `landing-plataforma-en.html` e `vitrine-plataforma.html` receberam as mesmas correções de copy, pra nenhum push futuro reintroduzir a promessa.

## Verificação
- Push confirmado: os 3 arquivos relidos do GitHub no commit novo batem byte a byte com as versões corrigidas.
- **Ao vivo (GitHub Pages):** https://rafapg98.github.io/site-previews/landing-plataforma.html já serve a copy nova — conferido no HTML servido e na página renderizada: "Material gratuito — O mapa Da Diária aos US$ 2M (35 passos) — grátis no cadastro. Os e-books De Sub a Contractor e Obra com Lucro fazem parte do plano Starter."
- **curso.contractorsgrowth.online:** a leitura automática retornou HTTP 403 (o Pages recusou o robô de leitura); não deu pra confirmar a renderização por essa via. O domínio serve este mesmo repositório/arquivo, então a correção é a mesma — mas o estado do certificado HTTPS segue sem confirmação nova nesta entrega.

## O que ficou aberto / divergências registradas
- **Divergência de versão (não reconciliada, por desenho):** a cópia local `files/landing/landing-plataforma.html` é a landing longa ANTIGA do curso (45,8 KB), enquanto a servida é a landing curta da VSL refeita em 2026-12-05 (5,6 KB). Só a copy de e-books foi corrigida na cópia local; qual versão é a canônica de trabalho fica pra decisão do Rafael/Muse.
- **Cópias scratch NÃO corrigidas** (não são servidas; snapshots/variantes locais com as mesmas passagens antigas): `files/trial-promocodes/landing/landing-plataforma.html`, `~/workspace/github-pages/site-previews-staging/landing-plataforma.html`, `~/workspace/github-pages/curso-staging/index.html`, `~/workspace/landing-fix/` (4 arquivos), os `.bak-*` de `files/landing/` (backups históricos) e o Space "Plano de Campanha Kit DFY + Mentoria" (documento interno de campanha que cita a copy antiga da oferta).
- Não há versão ES da landing no repositório (só PT e EN).
