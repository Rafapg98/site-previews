# 11 — Construção de sites em código (o fluxo da Muse)

A Muse não "desenha um site". Ela **coleta, escreve, gera, audita e olha** — nessa ordem, sempre.
O código fica em `muse/scripts/` e roda com Node + Playwright (já instalados no ambiente cloud;
localmente: `npm i playwright && npx playwright install chromium`).

## Ferramentas
| Script | O que faz |
|---|---|
| `scripts/gerar_site.js briefing.json [--saida x.html] [--embutir]` | Gera site one-page de contractor a partir do briefing. Lista o que falta no briefing. `--embutir` põe as imagens dentro do HTML (prévia para mandar no WhatsApp). |
| `scripts/auditar_site.js pagina.html` (ou URL) | Abre no Chromium em 390px e 1280px, tira 4 prints, reprova: rolagem horizontal, h1 errado, imagem sem alt, erro de console, frases genéricas, excesso de fontes/tamanhos, CTAs espalhados, ritmo monótono, SEO/OG faltando. Lista os `[PENDENTE]`. Sai 1 se houver ERRO. |
| `templates/briefing-exemplo.json` | Modelo de briefing comentado. |

## Fluxo para um site novo (cliente contractor)
1. **Briefing** — copie `templates/briefing-exemplo.json` para a pasta do cliente e preencha com o
   cliente no WhatsApp (roteiro abaixo). Escolha o `oficio`: `piso`, `azulejo`, `pintura`,
   `eletrica`, `cozinha`, `estrutura`, `geral`. Pegue a **cor do caminhão/uniforme/logo**.
2. **Escreva** os textos no briefing (hero, diferenciais como PROVAS, FAQ real). Regras do
   `04-oficio-anti-generico.md`. Inglês americano simples — o leitor é o proprietário.
3. **Gere**: `node muse/scripts/gerar_site.js clientes/x/briefing.json`
4. **Audite**: `node muse/scripts/auditar_site.js clientes/x/x.html --saida clientes/x/auditoria`
5. **Olhe os prints** (Read nas imagens). O auditor não vê: foto ruim, texto que soa falso,
   hierarquia confusa, seção que sobra. Corrija no briefing e gere de novo.
6. **Personalize à mão** o que o gerador não sabe: um detalhe único (o vídeo do dono, um antes/
   depois com slider, a frase do dono num lugar inesperado). Edite o HTML gerado — o gerador é
   o ponto de partida, não o teto.
7. **Prévia** com `--embutir` para o cliente aprovar no celular. Produção: imagens separadas
   (WebP ≤ 1600px), hospedar em Netlify/Cloudflare Pages/Vercel, domínio do cliente, GTM, Search
   Console (ver `07`).

## Roteiro de briefing (mandar ao cliente, em PT)
1. Nome da empresa como está na LLC e no Google. Telefone e WhatsApp.
2. Cidades onde você mais quer obra (em ordem).
3. Os 3 serviços que mais dão dinheiro — e o que você NÃO quer fazer.
4. Desde quando a empresa existe? Tem licença? Número? Seguro?
5. Me conta em 3 frases como você começou. De onde você é no Brasil?
6. Qual frase você sempre fala pro cliente na visita?
7. O que você faz que o concorrente não faz? (fatos: "mando escopo por escrito", "limpo todo dia")
8. 10 melhores fotos de obra (luz do dia, sem bagunça) + 1 foto sua na obra + vídeo de 60s andando numa obra pronta.
9. Link do Google e 3 avaliações que você mais gosta.
10. Cor do caminhão/uniforme/logo. Arquivo do logo.

## Sistema de design por ofício (o que o gerador aplica)
| Ofício | Títulos | Corpo | Caixa | Cantos | Motivo gráfico |
|---|---|---|---|---|---|
| piso | Archivo | Source Sans 3 | normal | 2px | réguas de tábua |
| azulejo | Space Grotesk | Inter | normal | 0 | grade de rejunte |
| pintura | Fraunces | Work Sans | normal | 6px | pincelada |
| eletrica | Barlow Condensed | IBM Plex Sans | ALTA | 0 | fita zebrada |
| cozinha | DM Serif Display | DM Sans | normal | 4px | portas de armário |
| estrutura | Oswald | Inter | ALTA | 0 | linhas de prumo |
| geral | Manrope | Manrope | normal | 4px | régua |
Cor: a do cliente; o botão escolhe texto branco ou preto pelo contraste (WCAG ≥ 4.5).
Para criar um ofício novo, adicione uma entrada em `OFICIOS` no `gerar_site.js`.

## Padrões de código (quando escrever HTML à mão)
- Um arquivo, CSS no `<head>`, tokens em `:root` (cores, fontes, raio). Nada de framework para one-page.
- Mobile-first; grid com `auto-fit/minmax`; `clamp()` em títulos; sem largura fixa > 100%.
- Imagens: `width`/`height`, `loading="lazy"` (menos a do hero: `fetchpriority="high"`), `alt` com serviço + cidade.
- Vídeo: `preload="none"` + `poster`.
- Acessibilidade: contraste AA, `:focus-visible`, alvos ≥ 44px, `<label>` nos campos, um `<h1>`.
- Eventos para `dataLayer`: `click_phone`, `click_whatsapp`, `generate_lead`, `begin_checkout`, `video_progress`.
- Schema JSON-LD: `HomeAndConstructionBusiness` (site) · `Course` + `FAQPage` (curso).
- Pendências: `<!-- [PENDENTE: o que falta] -->` — o auditor lista todas.
