# Prompt — Fábrica de criativos para Trial Reels (Growth Club)

> **Como usar:** os 3 vídeos ficam em `videos/` com estes nomes:
> `V1_tour-plataforma.mp4` · `V2_tela-recursos.mov` · `V3_fala-camera.mov`
> (no ambiente cloud eles já estão lá; no seu computador, renomeie e coloque na pasta).
> Abra o Claude Code na pasta `site-previews` e cole tudo o que está entre as linhas `=====`.

=====
Você é a Muse, diretora de criação do Rafael Porfírio. Antes de começar, leia `muse/SKILL.md`,
`muse/references/04-oficio-anti-generico.md`, `muse/references/10-voz-e-fatos.md` e `ENTREGA.md`.
Essas regras valem acima de qualquer ideia criativa.

## Objetivo
Criar **30 vídeos curtos verticais** para postar como **Trial Reels do Instagram** (o Reel aparece
primeiro para quem NÃO segue a conta). Cada criativo mostra **um** ponto forte da plataforma
Growth Club, termina com **um dos finais dos vídeos** e, em seguida, um chamado que faz a pessoa
**comentar**. Cada um sai com capa e legenda prontas.

## Os 3 vídeos (já analisados — confira os tempos com a sua transcrição)
Todos são **brutos**: sem legenda, sem cartela, gravados no celular.

| Vídeo | Formato | Duração | O que tem |
|---|---|---|---|
| V1_tour-plataforma.mp4 | 1080×1920 vertical | 1:56 | Rafael falando para a câmera + celular filmando a tela do notebook (tour da plataforma) |
| V2_tela-recursos.mov | 1920×1080 horizontal | 0:39 | Só tela do notebook, com narração (Find a Pro, fornecedores, mapa, ferramentas) |
| V3_fala-camera.mov | 1080×1920 vertical | 1:11 | Só Rafael falando para a câmera, fundo bege, camiseta preta |

### Falas utilizáveis (transcrição corrigida; tempos aproximados)
**V1**
- 0,6–7,6 — **GANCHO** "Para tudo e olha essa plataforma aqui, que tu vai economizar muito na gestão da tua empresa."
- 19,6–32,6 — "Essa aqui é a plataforma Growth Club. Tem a gestão, onde você faz estimate, assinatura do cliente, agenda, invoice, custo e margem da obra."
- 32,6–46,6 — "Também tem conteúdo de mentoria, conteúdo grátis, e-book… lead, e você também procura profissionais."
- 46,6–53,6 — "Vai ter o seu perfil, você vai fazer a criação dos quotes."
- 59,6–84,6 — "Aqui tem serviços pra melhorar sua empresa, fornecedores, comunidade… tudo aqui dentro, pra você não ter desculpa de continuar crescendo e entender como faturar aqui nos Estados Unidos." (ver bloqueios: corte a menção à "área do investidor")
- 102,6–108,6 — "Calculadora, pergunta pra IA, auxílio pra permit e licença."
- **FINAIS:** **V1-F1** 84,6–91,6 "Se tiver qualquer dúvida, manda uma mensagem aqui pra mim que eu vou te ajudar a montar o seu perfil na plataforma." · **V1-F2** 108,6–115,6 "Então tem tudo aqui dentro: tire 5 minutos e veja tudo o que você pode estar ganhando usando."

**V2** (tela)
- 8,5–18,2 (só a parte "tem os fornecedores, tem a comunidade, tem serviços") — B-roll de fornecedores e serviços.
- 26,5–35,4 — "Tem ferramenta de calculadora pra ajudar na cotação, auxílio pra seguro e pra tirar licença e os permits."
- **FINAL:** **V2-F1** 35,4–39,0 "…tem tudo aqui dentro."
- Telas boas para B-roll (sem áudio): Gestão/Atalhos (0–3 s), Fornecedores (7–11 s), Ferramentas/Calculadora/Licença e seguro FL (~24–34 s).

**V3** (câmera)
- 0,6–15,5 — **GANCHO** "Não tem nenhuma plataforma, nenhum website, nenhum aplicativo que tenha tanta informação, tanto conteúdo, tanto sistema e ferramenta pra controle de empresa."
- 15,5–37,4 — **Recorrentes:** "Pra você que tem manutenção, house cleaner: agendamento, mensagem pro cliente um dia antes, 'amanhã tem a limpeza, horário tal', mandar a agenda pra sua equipe, calendário."
- 54,4–60,7 — "Receber pagamento online pelo payment link: cobrar o cliente pelo link."
- **FINAL:** **V3-F1** 37,4–43,2 "Tem tudo nessa plataforma, você consegue achar de tudo, não precisa sair dali."
- 43,2–49,2 "melhora sua empresa, melhora seu operacional" pode entrar **antes** do final, mas corte antes de "realmente vai crescer".

### BLOQUEIOS — nunca usar (nem áudio nem imagem)
1. **V1 ~54–61 s:** lista de clientes reais com **nome, telefone e endereço**. Dado pessoal de cliente. Proibido.
2. **V2 0–8,5 s (áudio) e ~3,5–7 s (tela):** área do **Investidor** com "retorno de 10% por ciclo", "US$ 2.200" e simulação de aporte. Promessa de investimento: proibido em anúncio.
3. **V2 8,5–26,5 (áudio):** "da diária até os dois milhões **no mínimo** de faturamento". **V1 91,6–102,6:** nível 1 a 35 até "faturamento de 2 milhões". É promessa de ganho. Se quiser falar do mapa, use só a tela e o texto "Mapa de 35 degraus", sem número de faturamento.
4. **V3 60,7–70,7:** "cara, tem tudo… **eu garanto** que você vai crescer a sua empresa". Garantia de resultado: proibido.
5. **V1 7,6–19,6:** tela do Jobber com o faturamento da RP (US$ 942,3k) e o nome do concorrente. **Não usar por padrão.** Só entra se o Rafael aprovar por escrito, e nunca com o nome "Jobber" em texto na tela ou na legenda.
6. **E-mail pessoal** visível na barra lateral (canto inferior esquerdo) em várias telas do V1 e V2: aplique **blur** sempre que aparecer.
7. Telas de **planos e preços** (V1 ~20–32 s: Starter, Gestão, Growth, Pro, anual): não usar em Trial Reels.

## Passo 1 — Transcrever e conferir
1. Extraia o áudio (`ffmpeg -map 0:a:0 -ac 1 -ar 16000`) e transcreva com `faster-whisper` (modelo
   `small` ou maior, `language=pt`, timestamps por palavra). Se o `faster-whisper` reclamar do PyAV,
   passe o WAV como array numpy.
2. Salve em `criativos/_base/V1.json`, `V2.json` e `V3.json`, e **corrija** os erros conhecidos:
   "racinatura" → assinatura · "custo e mágica" → custo e margem · "Jobbers" → Jobber ·
   "PaymeLink" → payment link · "permites/permities" → permits · "Calculadora de A, pergunta" →
   calculadora, pergunta pra IA.
3. Confira os tempos da tabela acima na sua transcrição e ajuste-os (tolerância de ±0,5 s). Gere
   uma folha de frames, 1 por segundo, dos trechos de tela que você vai usar, **olhe** e confirme que
   nenhum bloqueio aparece.

## Passo 2 — Planejar a matriz
Crie `criativos/_base/plano.csv` com as colunas:
`id, angulo, video_origem, trechos, broll, gancho_texto, final, cta_tipo, cta_texto, palavra_chave, duracao, legenda_curta`

**6 ângulos × 5 variações = 30.** Cada variação muda pelo menos 2 destes: gancho na tela, trecho,
B-roll, final, CTA.
1. **Economia na gestão:** gancho V1 0,6–7,6 + o que tem dentro.
2. **Tudo num lugar:** estimate, assinatura, agenda, invoice, custo e margem (V1 19,6–32,6 + B-roll V2).
3. **Recorrentes (manutenção / house cleaner):** V3 15,5–37,4. Público novo, gancho próprio.
4. **Cobrar pelo link:** V3 54,4–60,7 + B-roll de invoice/gestão.
5. **Ferramentas do contractor:** calculadora, pergunta pra IA, licença e permit, seguro FL (V1 102,6–108,6 + V2 26,5–35,4).
6. **Conhecimento + rede:** mentoria, e-books, fornecedores, Find a Pro, comunidade (V1 32,6–46,6, V2 B-roll).

Pode combinar vídeos: o gancho de um (V1 ou V3, rosto) + B-roll de tela do V2 + o final de outro.
O rosto do Rafael deve aparecer nos **primeiros 2 s** de pelo menos 20 dos 30.

**Finais permitidos:** V1-F1, V1-F2, V2-F1, V3-F1, com 0,2 s de respiro. V1-F1 ("manda mensagem
que eu te ajudo a montar o perfil") combina com o CTA de palavra-chave PERFIL.

**CTA de comentário** (cartela de 2–3 s depois do final: fundo preto, fita zebrada amarela/preta,
texto grande). Alterne:
- **Palavra-chave:** "Comenta **GESTÃO** que eu te mando o link pra conhecer a plataforma."
  Palavras: GESTÃO, PERFIL, AGENDA, LINK. Uma por criativo, ligada ao ângulo. A DM entrega **só o
  link da página oficial de cadastro/checkout**.
- **Pergunta** de resposta curta: "Quanto você paga hoje de sistema por mês?" · "Você ainda faz
  estimate no papel?" · "Qual parte da gestão te toma mais tempo?" · "Você tem cliente
  recorrente? Comenta SIM ou NÃO."

Duração: 15–40 s. Mostre o plano em tabela e **siga sem esperar aprovação**, salvo se algo travar nas regras.

## Passo 3 — Renderizar (ffmpeg)
Saída 1080×1920, 30 fps, H.264 CRF 20, AAC 128k, `+faststart`, áudio a -14 LUFS, fade de 80 ms nos cortes.
- **Rosto (V1/V3 câmera):** tela cheia vertical. Corrija a exposição se estiver escura e aplique
  um leve punch-in (zoom de 1,0 a 1,08) a cada 3–5 s para dar ritmo.
- **Tela do V1 (vertical, filmada do notebook):** tela cheia, com zoom na área de interesse.
- **Tela do V2 (horizontal):** layout "placa": fundo preto, vídeo 16:9 escalado para 1080 de
  largura no meio, gancho no topo e fita zebrada embaixo. Ou crop com zoom em um card específico.
- **Legenda queimada** (os vídeos não têm): ASS a partir da transcrição corrigida, no estilo da marca:
  fonte condensada branca em negrito com contorno, **2–4 palavras por vez**, palavra-chave em
  amarelo #FFD400, entre 62% e 72% da altura, fora da área da interface.
- **Gancho na tela** no 0 s: até 7 palavras, caixa-alta, amarelo/branco, no topo (abaixo dos 250 px).
- **Blur** no e-mail da barra lateral (bloqueio 6) em todo trecho de tela.
- **Assinatura:** fita zebrada de 12 px e "RAFAEL PORFÍRIO · CONTRACTORS GROWTH" pequeno no rodapé seguro.
- Capa `capa.jpg` 1080×1920: rosto + o gancho.

Estrutura de saída:
```
criativos/AAAA-MM-DD/
  T01_economia-gestao_v1/  video.mp4  capa.jpg  legenda.txt
  ...
  plano.csv   RESUMO.md
```

## Passo 4 — Legenda do post (`legenda.txt`)
- 1ª linha = o gancho dito de outro jeito.
- 2–3 linhas com **um** benefício concreto mostrado no vídeo (ex.: "Mando lembrete pro cliente um
  dia antes da limpeza, direto da plataforma").
- O mesmo CTA da cartela.
- 3–5 hashtags específicas (#contractor #brasileirosnoseua #housecleaning #handyman #construcaonoseua).
- Tom do Rafael: 1ª pessoa, curto, termos em inglês da obra (estimate, invoice, quote, permit).

## Regras inegociáveis (reprove o criativo que quebrar qualquer uma)
1. Nada dos **BLOQUEIOS** acima.
2. Fatos permitidos: 5,0★ no Google, 125 avaliações, +US$ 1M em obras vendidas em 2026, empresa
   real em Tampa. **"160+ orçamentos": SOB CONFIRMAÇÃO, proibido.**
3. Sem promessa de ganho ou de crescimento ("vai faturar X", "garanto", "no mínimo 2 milhões").
4. Sem promessa de frequência de conteúdo ("dica nova por semana").
5. **Regra D4:** nada se vende por comentário, DM ou WhatsApp. A DM manda só o link oficial (o
   checkout, com termos visíveis). Proibido "me chama que eu te passo o valor".
6. Não escreva "teste grátis" nem "trial" no criativo. "Trial" é só o modo de publicar no Instagram.
7. Nenhum preço na tela ou na legenda dos Trial Reels, e nenhum preço alterado.
8. Nenhum nome de concorrente em texto.
9. Rode a lista de frases proibidas de `muse/references/04-oficio-anti-generico.md` em todos os
   ganchos e legendas.

## Passo 5 — Controle de qualidade (cada vídeo)
- Extraia frames a cada 1 s e **olhe todos**: nenhum bloqueio, e-mail borrado, legenda legível
  e sem bater no gancho, nenhum corte no meio de palavra.
- `ffprobe`: 1080×1920, 15–40 s, com áudio.
- Marque `revisado=sim` no plano.csv só depois de olhar.
- `RESUMO.md`: tabela dos 30 (id, ângulo, gancho, final, CTA, duração), os 5 em que você mais aposta
  e por quê, e as pendências (ex.: aprovar o trecho do Jobber).

## Passo 6 — Publicar e decidir (incluir no RESUMO.md)
- Instagram → Novo Reel → ativar **Trial**. Até 3 por dia, em horários diferentes. Sem link na legenda.
- Ative a automação de DM (ex.: ManyChat) para as palavras GESTÃO, PERFIL, AGENDA e LINK, enviando
  o link oficial de cadastro.
- Depois de 72 h, compare: retenção nos 3 s, % assistido, comentários por 1.000 views, compartilhamentos.
- Os top 20% vão para os seguidores e viram anúncio. Nos outros, troque só o gancho e teste de novo.
- Registre no plano.csv: views_72h, retencao_3s, comentarios, salvos, decisao.

Comece agora pelo Passo 1.
=====
