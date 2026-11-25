# 07 — Google e rastreamento (setup completo, sem genérico)

Ordem de execução para uma empresa nova (contractor cliente) ou para o Contractors Growth Club.

## 1. Domínio e Google Workspace
- Domínio curto, sem hífen, .com de preferência (`rprenovations.com`, `contractorsgrowth.online`).
- Workspace: e-mails com função **e** nome: `rafael@`, `estimates@` (alias), `hello@` (alias).
  Um usuário pago, o resto alias/grupo — não pague licença por alias.
- Assinatura de e-mail igual para todos: nome · cargo · telefone · licença (se houver) · link
  das avaliações do Google. Sem imagem pesada.
- Configurar SPF, DKIM e DMARC (`v=DMARC1; p=none; rua=mailto:...` no início) — sem isso,
  proposta cai no spam.

## 2. Estrutura de pastas no Google Drive (padrão Muse)
```
00_ADMIN/        LLC, EIN, seguro (COI), licenças, W-9, contratos com subs
01_COMERCIAL/    leads.xlsx, modelos de proposta, scripts, tabela de preços interna
02_OBRAS/
   2026-11_SOBRENOME_Cidade_Servico/   (ex.: 2026-11_SMITH_Tampa_Cozinha)
      01_Estimate  02_Contrato  03_Fotos-Antes  04_Fotos-Durante
      05_Fotos-Depois  06_Change-Orders  07_Notas-e-Recibos  08_Garantia
03_FINANCEIRO/   fechamento por obra, overhead mensal, recibos
04_MARKETING/    fotos aprovadas (melhores), logos, posts, folder, vídeos
05_CURSOS/       (Contractors Growth) roteiros, aulas brutas, aulas editadas, materiais
99_ARQUIVO/
```
Regras de nome: `AAAA-MM-DD_assunto_v01`. Nada de "final_final2". Fotos de "depois" com luz
do dia e ângulo de canto → vão para `04_MARKETING/fotos-aprovadas` no mesmo dia.

## 3. Google Business Profile (o canal nº 1 de contractor)
- Categoria principal exata (ex.: "Remodeler", "Kitchen remodeler", "Flooring contractor") +
  secundárias reais. Área de atendimento por cidades (não raio enorme).
- Nome = nome legal (sem enfiar palavra-chave — dá suspensão).
- Descrição em inglês, 1ª pessoa do dono, cidades citadas, diferencial concreto.
- **Fotos**: 10+ de obras reais, com legenda mental "serviço + cidade"; foto do dono e da equipe;
  logo e capa. Postar 1 foto/semana.
- **Serviços** com descrição curta cada; **Produtos** opcional para pacotes.
- Q&A semeada com perguntas reais (licença, seguro, prazo de estimate).
- **Avaliações**: link curto `g.page/r/.../review` em QR no folder, no cartão, na mensagem de
  entrega. Pedir no walkthrough final, pessoalmente, e responder TODAS (com nome do serviço e cidade).
- Verificação: vídeo do local/ferramentas/veículo com nome; ter documentos da LLC à mão.

## 4. Google Search Console
- Propriedade de domínio (verificação DNS). Enviar `sitemap.xml`.
- Checar indexação das páginas de serviço/cidade e Core Web Vitals.

## 5. Google Tag Manager + GA4
- Instalar **só o GTM** no site; GA4 e Pixel entram como tags.
- Eventos GA4 (marcar como conversão os com ★):
  `click_whatsapp`★, `click_phone`★, `generate_lead`★ (form), `begin_checkout`★ (botão de compra),
  `video_progress` (25/50/75%), `scroll` (90%), `file_download` (e-book).
- UTMs padrão: `utm_source=instagram|facebook|google|whatsapp|folder`,
  `utm_medium=bio|story|ads|qr|grupo`, `utm_campaign=curso97-lote1`.
- QR do folder sempre com UTM `utm_source=folder&utm_medium=qr` — é assim que se prova que o folder funciona.

## 6. Meta Pixel + Conversions API
- Pixel via GTM; eventos: PageView, ViewContent (vídeo 50%), Lead (form/whats), InitiateCheckout,
  Purchase (página de obrigado ou webhook do checkout).
- Verificar domínio no Business Manager. Agregar eventos prioritários.

## 7. Google Ads (contractor local) — quando houver verba
- Começar por **Local Services Ads** (Google Guaranteed) se a categoria existir na cidade.
- Search com palavras de intenção + cidade ("kitchen remodel tampa"), negativas (diy, jobs, salary).
- Landing de serviço específica, não home.

## 8. Checklist de entrega do setup
- [ ] E-mail chega na caixa de entrada do Gmail e do Outlook (teste)
- [ ] GBP verificado, 10+ fotos, serviços, link de avaliação em QR
- [ ] Search Console com sitemap
- [ ] GTM publicado; GA4 recebendo eventos no DebugView
- [ ] Pixel testado no Events Manager
- [ ] Pasta Drive criada e compartilhada com quem precisa (permissões mínimas)
- [ ] Documento "Onde está tudo" (logins guardados no gerenciador de senhas do cliente, nunca em doc)
