# ENTREGA — registro de decisões e do que foi aplicado

## 25/nov/2026 — Decisões do Rafael (via Muse)
Nenhum preço foi alterado. Nenhuma cota foi alterada.

| # | Decisão | Status neste repositório (`site-previews`) |
|---|---|---|
| 1 | Kit/Mentoria: 3 meses de Growth via **cupom 100% off** no Stripe (`duration: repeating`, 3 meses) sobre a assinatura. **Nunca trial.** T4: faturas de US$ 0 nos meses 1–3, 1ª cobrança de US$ 24,90 em ~90 dias. | **Registrado** na Muse (`muse/references/10-voz-e-fatos.md`, `muse/SKILL.md`, `muse/references/01-oferta.md`). **Não aplicado no Stripe:** não há código nem acesso ao Stripe aqui. Ver especificação abaixo. |
| 2 | Landing rascunho: trocar "uma dica nova por semana" (conflita com a cota: Starter 1 dica/mês, Growth 2) por promessa sustentável, ou remover. | **Frase não encontrada** em nenhum arquivo deste repositório. O rascunho que a contém está em outro projeto. Regra gravada na Muse, e o auditor agora **reprova** promessas semanais (`muse/scripts/auditar_site.js`). Sugestão de troca: *"Dicas novas liberadas todo mês, dentro do seu plano."* |
| 3 | Trading: o portão se chama **"R:R mínimo"** (mínimo até o TP1: A 1,5 · B 2,0 · C 1,5 · D study-only). Conferir no código. | **Pendente:** o projeto de trading não está acessível nesta sessão. **Divergência encontrada:** a skill da conta `guarda-risco-ftmo` usa o nome certo ("R:R mínimo"), mas aplica **1:2 fixo** para qualquer setup e não tem as classes A/B/C/D. Não alterei (está fora deste repositório). Conferir no código e na skill. |
| 4 | A landing reescrita pela Muse **não é a oficial**. O botão de compra **não pode vender pelo WhatsApp** (regra D4: a assinatura nasce no checkout, com termos visíveis). Checkout desabilitado até o Stripe. A Muse vai mesclar a reescrita na oficial. | **Aplicado.** `landing-plataforma.html` voltou a ser a versão oficial do `main`. A reescrita foi para `rascunhos/landing-reescrita-muse.html`, com `noindex`, aviso de rascunho, botão de compra desabilitado e **sem WhatsApp** como saída de compra. O WhatsApp continua só no formulário do e-book grátis (não é venda). A regra D4 entrou na Muse, e o auditor reprova botão de compra apontando para WhatsApp. |
| 5 | "160+ orçamentos" está **SOB CONFIRMAÇÃO**: não usar em nenhuma página. | **Aplicado.** Removido da landing oficial (trocado por "Tampa · Empresa real na Flórida", fato já presente na página) e de 3 lugares do rascunho. Marcado como SOB CONFIRMAÇÃO na Muse. O auditor agora **reprova** qualquer página com "160+ orçamentos". |

### Especificação Stripe — decisão 1 (para quem configurar)
```
Coupon:      percent_off = 100
             duration = "repeating"
             duration_in_months = 3
             name = "Kit/Mentoria — 3 meses de Growth"
Subscription (Growth, US$ 24,90/mês):
             discounts = [{ coupon: <id acima> }]
             SEM trial_period_days / SEM trial_end
Teste T4:    faturas 1–3 = US$ 0,00 (status paid);
             fatura 4 (~90 dias) = US$ 24,90
Página:      "3 meses de Growth inclusos; depois US$ 24,90/mês. Cancele quando quiser."
             Nunca "teste grátis" / "trial".
```

### Verificação
- `node muse/scripts/auditar_site.js landing-plataforma.html`: 0 erros.
- `node muse/scripts/auditar_site.js rascunhos/landing-reescrita-muse.html`: 0 erros.
- Página de teste com "uma dica nova por semana", "160+ orçamentos" e botão "Garantir minha vaga" apontando para wa.me: os 3 casos foram reprovados.

### Ainda depende do Rafael
- Validar ou descartar "160+ orçamentos".
- Criar o checkout no Stripe (com termos visíveis) e decidir a garantia de 7 dias.
- Dar acesso ao projeto da landing com cotas e ao projeto de trading (decisões 2 e 3).
- Liberar o envio para o GitHub (app do Claude no repositório `Rafapg98/site-previews`).
