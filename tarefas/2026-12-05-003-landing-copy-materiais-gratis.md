# Tarefa 003 — Corrigir a copy de materiais gratuitos da landing

**Origem:** Rafael (decisão), 2026-12-05 23:23, via chat principal. **Regra de acesso resolvida por ele na mesma data:** mapa Da Diária aos US$ 2M = grátis de verdade (amostra do cadastro); e-books De Sub a Contractor e Obra com Lucro = conteúdo do plano Starter; vídeo de boas-vindas = grátis.

## Contexto
A landing da plataforma prometia os e-books **De Sub a Contractor** e **Obra com Lucro** como materiais gratuitos do cadastro. Isso está errado: o único material gratuito no cadastro é o **MAPA — Da Diária aos US$ 2M (35 passos)**. Os dois e-books são conteúdo do plano **Starter**.

## O que mudar (só copy — design e layout intactos)
1. `landing-plataforma.html` (PT): meta description, subtítulo e o card "Materiais gratuitos" — grátis = só o mapa; e-books enquadrados como plano Starter.
2. `landing-plataforma-en.html` (EN): item da oferta que lista "2 free e-books", seção de captura (texto + botão) e a mensagem de WhatsApp do formulário — grátis = só o mapa ("From Day Labor to US$ 2M"); e-books como conteúdo do Starter.
3. `vitrine-plataforma.html`: os selos "Sempre grátis" dos dois cards de e-book viram "No plano Starter". Os selos do mapa e do vídeo de boas-vindas NÃO mudam (são grátis de verdade).

## Critérios de aceite
- Nenhuma página servida promete e-book grátis; onde materiais gratuitos são listados, o único item grátis é o mapa.
- E-books só aparecem enquadrados como conteúdo do plano Starter.
- Design/layout idênticos (diff só nas linhas de texto).
- Verificação ao vivo em rafapg98.github.io/site-previews/landing-plataforma.html com a copy corrigida servida.
- Entrega em `entregas/2026-12-05-003-landing-copy-materiais-gratis/` com RESULTADO.md.

## O que NÃO fazer
- Não mudar design, layout, preços, links de checkout nem o Pixel.
- Não mexer nos arquivos `.bak-*` do workspace (backups históricos).
- Não reconciliar a divergência da cópia local longa PT (`files/landing/landing-plataforma.html`, versão antiga da página) com a landing curta servida — só corrigir as passagens de e-book nela também; a divergência de versão fica registrada no RESULTADO.
