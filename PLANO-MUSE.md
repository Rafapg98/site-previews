# Plano Muse — Contractors Growth Club
*Feito em 25/nov/2026 enquanto você dormia. Tudo aqui foi conferido; o que depende de decisão sua está marcado PENDENTE.*

## 1. O que eu encontrei no mercado (resumo)
Li as páginas de quem vende curso/mentoria pro brasileiro da construção nos EUA:

| Quem | Vende | Preço na página | Prova | Brecha |
|---|---|---|---|---|
| King Training (Rafael Rossatto) | Preparatório GC/Roofing FL em PT | US$ 1.249 / 949 | Licença do fundador verificável | Sem garantia, sem aluno, sem humano/WhatsApp; só licença |
| The Brazilian Builder | 12 semanas, 24 encontros ao vivo | — | — | Site fora do ar no teste |
| Jornada USA (Marcelo Rocha) | "Contractor" + flipping | não mostra | nenhuma | Texto vago, público misturado |
| Lincoln Chaves | Handyman Freedom, mentoria 28 dias | não mostra | nenhuma | Sem preço, sem prova |

**Conclusão:** ninguém junta (1) dono de empresa ativa com prova pública (o seu 5,0★ com 125 avaliações no Google), (2) preço e garantia claros e (3) ensino de **preço, lucro e venda**. Os outros ensinam licença, LLC ou "empreender". Esse é o seu lugar: *"o único que abre a conta da própria empresa"*. Licença/LLC viram parceria, não concorrência.

Das grandes referências, o que eu trouxe pra dentro da Muse:
- **Hormozi** — Equação de Valor, oferta empilhada onde cada bônus mata uma objeção, garantia, nome do produto, escada de valor, Core Four de leads.
- **Serhant** — follow-up é a venda (sequência de WhatsApp de 7 dias pronta), os 3 F's, vender com história.
- **Flávio Augusto / Joel Jota / Caio Carneiro** — mentoria com **aplicação/seleção**, **imersão presencial** como evento-âncora, comunidade de pares como produto.
- **Érico Rocha** — lançamento com 3 conteúdos gratuitos + carrinho com prazo (pra primeira turma de mentoria em grupo).
- **G4** — formulário de aplicação que qualifica e aumenta o valor percebido do topo.

## 2. Rascunho da landing (`rascunhos/landing-reescrita-muse.html`)
> **Não é a landing oficial** (decisão do Rafael, 25/nov). A oficial continua em `landing-plataforma.html`; a Muse vai mesclar o que for aprovado. Ver `ENTREGA.md`.

Mesma oferta, mesmos números confirmados — nada inventado. Mudou a forma de contar:
- **Headline em cena**, não em conceito: "Você termina a obra, paga o material, paga o ajudante — e não sabe se sobrou."
- **Dor em 3 cenas com hora e lugar** (06h40 na caminhonete · 22h15 na mesa da cozinha · Dia 30 no extrato), no lugar de cards genéricos.
- **Faixa amarela com uma frase só** — pausa de ritmo.
- **Sua história em 1ª pessoa** (piso de joelho → 5 anos de diária → custo antes do preço) com **linha do tempo** real ao lado.
- **Módulos com verbo de obra** (Medir, Contar, Conferir, Segurar) e o que o aluno **sai com** em cada um.
- **"Na conta"**: um pedaço real do método (US$ 2.000 + 18% = US$ 2.360) numa ficha estilo e-book — mostra que você ensina de verdade.
- **Pra quem é / pra quem não é** — filtra e passa confiança.
- **Oferta empilhada** (curso + 1 mês de plataforma + 2 e-books, cada item com o problema que resolve).
- **Capa do e-book** desenhada com as cotas de planta que você já usa nos PDFs (a mesma assinatura visual).
- FAQ novo: "é em português?" e "ensina licença/LLC?" (honesto: não).
- **Fecho em carta + P.S.** com um teste que o leitor pode fazer na hora.
- Barra fixa de compra no celular, fontes de sinalização de obra (Barlow Condensed + Inter), fita zebrada fina como assinatura.
- Rastreamento pronto: eventos `begin_checkout`, `generate_lead`, `video_progress` já vão pro dataLayer — falta só colar o GTM.
- Botão de compra **desabilitado** até existir o checkout do Stripe (regra D4: a assinatura nasce no checkout, com termos visíveis — nunca pelo WhatsApp).

## 3. PENDENTE — decisões suas (Ctrl+F "[PENDENTE" no HTML)
1. **Link de checkout** (Stripe) → colar em `CHECKOUT_URL` no fim do arquivo.
2. **Garantia de 7 dias** — recomendo fortemente (padrão de mercado, quase não gera reembolso, nenhum concorrente mostra). O bloco está pronto e comentado; é só descomentar.
3. **Google Tag Manager** + Meta Pixel.
4. **Termos e Política de Privacidade** (obrigatórios antes de ligar o Pixel).
5. Conferir se os "Você sai com" batem com as aulas gravadas.
6. **Depoimentos de alunos** — assim que os 10 primeiros comprarem, pedir print + autorização.

## 4. Plataforma — arquitetura recomendada
Ferramenta: **Skool** ou **Circle** (cobram em dólar com Stripe, têm app e comunidade embutida; encaixam no modelo curso US$ 97 + assinatura US$ 9,90).

```
COMECE AQUI — vídeo de 2 min + 3 passos (assistir · baixar planilha · postar 1ª conta)
TRILHA 1 · Da Diária ao Subcontractor   (curso US$ 97)
TRILHA 2 · De Sub a Contractor          (cliente final, Google, primeira ligação)
TRILHA 3 · Empresa Completa             (contrato, proposta, seguro, CPA, rotina do dono)
FERRAMENTAS — planilhas, modelos de proposta/contrato, scripts EN, checklists
AO VIVO — "Conta Aberta": 1x/mês você abre orçamentos de alunos ao vivo
COMUNIDADE — #apresente-se  #minha-conta  #obra-da-semana  #indicações
PRÓXIMO DEGRAU — Kit Empresa Completa · Mentoria (com aplicação)
```

### Escada de valor
e-books grátis → **curso US$ 97** → plataforma US$ 9,90/mês → **Kit Empresa Completa** → **Mentoria em grupo (coorte, nova)** → **Mentoria 1:1 (com aplicação)** → *Imersão presencial em Tampa (nova: 1 dia, 15–25 pessoas, visita a obra real + estimate ao vivo — ninguém no nicho faz)*.

## 5. Mini curso pronto pra gravar — "O Preço da Próxima Obra"
Uso: bônus do curso **ou** isca paga de US$ 17–27 em anúncio. 5 aulas, < 60 min, um resultado: a próxima obra com preço calculado.

| Aula | Título | Gancho (primeiros 15s) | Ensino na tela | Tarefa |
|---|---|---|---|---|
| 1 | Eu cobrei por diária 5 anos | "Se sobrava dinheiro, parecia que tinha valido a pena. Não tinha." | Diária × preço por escopo | Anotar o valor da última obra e quantos dias levou |
| 2 | Os 7 custos | "Dois custos todo mundo vê. Os outros cinco comem o lucro." | Os 7 custos do e-book | Marcar quais você já conta |
| 3 | Markup não é margem | "Botei 30% em cima e achei que ganhei 30%." | A conta markup × margem | Refazer a conta com sua margem |
| 4 | Uma obra de US$ 20 mil, linha por linha | "Vou abrir uma obra inteira pra você." | Planilha preenchida | Preencher a sua última obra |
| 5 | Antes de mandar o preço | "O checklist que eu uso antes de apertar enviar." | Checklist + limite de desconto | Mandar o próximo estimate com a conta + convite pro curso |

Roteiro de cada aula (5–12 min): gancho → 1 ideia na tela → exemplo real da RP → tarefa → ponte pra próxima.

## 6. A Muse
Pasta `muse/` (também instalada em `.claude/skills/muse` e zipada em `muse-skill.zip`).
- **Para usar no claude.ai:** Configurações → Capabilities/Skills → *Upload skill* → `muse-skill.zip`.
- **No Claude Code:** já carrega sozinha neste repositório. Diga "Muse, …".

Conteúdo:
- `SKILL.md` — quem você é, números reais, o processo (diagnóstico → oferta → copy → design → auditoria), regras inegociáveis.
- `references/01…11` — oferta (Hormozi), venda (Serhant + escola BR), mercado/concorrentes e **como pesquisar empresas**, **ofício anti-genérico** (ritmo, harmonia, sentido + lista de frases proibidas), landing/VSL, plataforma/mini cursos, **Google** (Workspace, Drive, Business Profile, GA4, GTM, Search Console, Pixel), **impressos/folders**, sites de contractor, sua voz e compliance, **construção de sites em código**.
- **Código** (`muse/scripts/`):
  - `gerar_site.js` — transforma um briefing em site de contractor com identidade própria por ofício (piso, azulejo, pintura, elétrica, cozinha, estrutura) e cor do cliente; lista o que falta.
  - `auditar_site.js` — abre a página no navegador, tira prints celular/desktop e reprova o que é genérico, quebrado ou lento.
  - Testado: a landing oficial e o rascunho passaram sem erros; o site de exemplo (`muse/templates/exemplo-site.html`) também.

## 7. Próximos 7 dias (ordem sugerida)
1. Criar o checkout no Stripe (termos visíveis) + decidir garantia → Muse mescla o rascunho na landing oficial.
2. GTM + Pixel + Termos/Privacidade.
3. Gravar o mini curso (5 aulas, 1 tarde).
4. Montar a plataforma no Skool/Circle com a arquitetura acima.
5. Ligar a sequência de WhatsApp de 7 dias (`muse/references/02`) para quem baixa o e-book.
6. Abrir aplicação da Mentoria 1:1 (formulário: serviço, faturamento mensal, nº de pessoas, maior gargalo).
