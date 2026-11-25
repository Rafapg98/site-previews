# 09 — Sites de contractor (clientes do Rafael e a própria RP)

O Rafael já entregou sites como **CM Build Solutions** e **FJ Authentic Finish** (Tampa Bay).
Padrão observado e a ser mantido: um arquivo HTML, imagens embutidas, seções de serviço,
processo, portfólio, vídeo do dono andando na obra, avaliações, FAQ e formulário de estimate.

## Objetivo do site de contractor
Converter visita do Google (Maps/Search) e indicação em **ligação, WhatsApp/SMS ou pedido de
estimate**. Proprietário americano compra **confiança**: licença, seguro, limpeza, prazo,
comunicação, avaliações.

## Estrutura (one-page para começar; multi-página para SEO local depois)
1. Topo: logo · telefone clicável grande · botão "Free Estimate".
2. Hero: serviço + cidade + diferencial concreto; foto real; 2 CTAs (Call / Get estimate);
   linha de confiança: "Licensed & insured · 5.0★ on Google (N reviews) · Family-owned since 20XX".
3. Serviços (cada um com foto real e 1 frase de resultado).
4. Por que nós — 3 provas (não 3 adjetivos): "We send a written scope before any price",
   "Daily cleanup", "One point of contact: the owner".
5. Processo em 5 passos.
6. Portfólio (antes/depois com cidade).
7. Vídeo do dono (60–90s) — enorme diferencial de confiança.
8. Avaliações reais (copiadas do Google com nome e data; link para o perfil).
9. Área atendida (lista de cidades — ajuda SEO local).
10. FAQ (licença, seguro, prazo, pagamento, permit).
11. Formulário curto: nome, telefone, cidade, serviço, foto opcional, "melhor horário".
12. Rodapé: NAP idêntico ao Google (Name, Address, Phone), licença nº, links.

## SEO local técnico
- `<title>`: "Serviço em Cidade, FL | Empresa" ; meta description com cidade e CTA.
- Schema `LocalBusiness`/`HomeAndConstructionBusiness` com NAP, `areaServed`, `aggregateRating`
  **somente** se as notas estiverem no próprio site com fonte.
- Páginas de serviço × cidade quando crescer (`/kitchen-remodeling-tampa`), com conteúdo único
  (obra real daquela cidade), não página clonada.
- Imagens: WebP, largura máx. 1600px, `alt` descritivo ("Kitchen remodel with white shaker
  cabinets in Brandon, FL").
- Velocidade: imagens embutidas em base64 deixam o arquivo pesado (os atuais têm 2–4 MB) — ok para
  prévia, mas para produção hospedar imagens separadas (Netlify/Vercel/Cloudflare Pages) com lazy-load.

## Diferenciar um cliente do outro (para não virar template do Rafael)
Antes de desenhar, coletar do cliente: história do dono (3 frases), cidade de origem no Brasil,
serviço mais lucrativo, 10 melhores fotos, 3 avaliações favoritas, cores do caminhão/uniforme,
uma frase que ele sempre diz ao cliente. Daí sai:
- **Paleta** vinda do caminhão/uniforme/logo (não sempre preto e amarelo — isso é do Rafael).
- **Fonte** com personalidade do ofício: acabamento fino → serifa elegante; elétrica/obra pesada →
  condensada técnica; pintura → humanista leve.
- **Motivo gráfico** do serviço: veio de madeira (piso), rejunte em grid (azulejo), fita crepe
  (pintura), linha de prumo (estrutura).
- **Frase-assinatura** do dono no hero ou no "sobre".
