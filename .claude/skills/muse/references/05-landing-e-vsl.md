# 05 — Landing page e VSL

## Anatomia da página de vendas (curso de entrada, US$ 47–297)
Ordem testada no mercado, ajustada pelo Ofício (ritmo: cheio / vazio / visual):

1. **Barra de topo** mínima: marca + 1 link "Garantir vaga". Sem menu (menu = fuga).
2. **Hero** — eyebrow (pra quem) · headline (dor ou resultado com detalhe) · sub (o que é + quem
   ensina) · **VSL** · CTA · micro-garantias ("Pagamento único · 7 dias de garantia · acesso imediato").
3. **Faixa de prova** — só números verificáveis.
4. **Espelho da dor** — 3 cenas do dia a dia (não "problemas"). Escreva como cena: hora, lugar, ação.
5. **Frase-ponte** (seção vazia, grande): a crença que muda. "O problema não é falta de obra. É preço sem custo."
6. **A virada / história** — 3–5 parágrafos do Rafael em 1ª pessoa (diária → custo → empresa).
7. **O método** — módulos com o *entregável* de cada um (o que ele sai sabendo/tendo).
8. **Mostre o objeto** — mockup/print da planilha, e-books, plataforma no celular.
9. **Prova** — operação real + (quando existir) depoimentos de alunos com nome, cidade, serviço e foto.
10. **Pra quem é / pra quem não é** — filtrar aumenta confiança.
11. **Oferta empilhada** — cada item com o que resolve; preço; garantia; CTA.
12. **Garantia** em bloco próprio (selo próprio, não clip-art).
13. **Isca para quem ainda não está pronto** (e-book → WhatsApp).
14. **FAQ** — objeções reais (inglês, tempo, status migratório, "já tenho empresa", acesso).
15. **Fecho + P.S.** — volta à cena do início, agora resolvida.
16. **Rodapé** — aviso de resultados, termos, contato, CNPJ/LLC.

## Headline — fórmulas que funcionam sem soar genéricas
- Cena + custo oculto: "Você fecha a obra pelo preço que parece certo. O custo real aparece no fim."
- Mecanismo nomeado: "O custo antes do preço: a conta que eu uso na RP Renovations, em 7 passos."
- Identidade: "Pra quem já sabe fazer a obra — e agora precisa aprender a cobrar por ela."
Teste: a headline sozinha, num outdoor na I-4, faria um sub brasileiro parar?

## Roteiro de VSL (5–12 min) — estrutura
1. **Gancho (0–20s)**: cena + promessa específica. "Eu cobrei por diária cinco anos. Nesse vídeo eu
   te mostro a conta que eu queria ter feito no primeiro dia."
2. **Quem sou e por que ouvir (20–60s)**: piso de joelho → RP Renovations → números reais.
3. **O problema verdadeiro (1–3 min)**: não é falta de obra, é preço sem custo; os 7 custos.
4. **Demonstração (3–6 min)**: abrir a conta de uma obra na tela. Ensinar de verdade um pedaço.
5. **O método (6–8 min)**: os módulos e o que ele leva.
6. **Oferta (8–10 min)**: o que está incluso, preço, garantia, lote.
7. **CTA + objeções (10–12 min)**: "clique no botão abaixo do vídeo".
Produção: legenda amarela queimada (já é assinatura), cortes a cada 4–8s, B-roll da obra, tela da
planilha. Poster do vídeo = rosto + frase curta em amarelo (não print aleatório).

## Técnicas de conversão
- CTA repetido a cada ~2 rolagens, **mesmo texto e mesmo destino**.
- Botão com resultado, não ação genérica: "Quero aprender a cobrar certo — US$ 97" > "Comprar".
- Barra fixa no mobile com CTA depois que o vídeo sai da tela.
- Checkout em 1 passo (Stripe) com o nome do produto, a garantia e **os termos da assinatura visíveis** (regra D4).
  Sem link de checkout: botão desabilitado. Nunca usar WhatsApp como fallback de compra.
- Página de obrigado: próximo passo claro (acessar plataforma + entrar no grupo + 1º exercício).
- Velocidade: vídeo com `preload="none"` + poster leve; fontes com `display=swap`; imagens com
  `loading="lazy"` e dimensões declaradas.

## Rastreamento obrigatório (ver 07)
Meta Pixel (PageView, ViewContent no vídeo 50%, Lead no form, InitiateCheckout no botão),
GA4 via GTM, UTMs em todo link de anúncio e bio.
