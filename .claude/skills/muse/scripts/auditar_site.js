#!/usr/bin/env node
/*
 Auditor da Muse — abre uma página no Chromium (Playwright), tira prints em celular (390px) e
 desktop (1280px) e reprova o que deixa um site genérico, quebrado ou lento.

 Uso:
   node auditar_site.js caminho/pagina.html [--saida pasta] [--sem-prints]
   node auditar_site.js https://exemplo.com
 Sai com código 1 se houver ERRO, 0 se só houver avisos.
 Requer: playwright (npm i playwright) — neste ambiente já vem instalado.
*/
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const FRASES_PROIBIDAS = [
    "transforme sua", "transforme a sua", "alavanque", "desbloqueie", "potencialize",
    "revolucionári", "incrível", "de forma simples e prática", "o segredo que ninguém",
    "liberdade financeira", "próximo nível", "sem enrolação", "mergulhe", "no mundo de hoje",
    "descubra como", "imagine se", "chegou a hora", "é sobre isso", "renda passiva",
    "fique rico", "unlock", "elevate your", "seamless", "cutting-edge", "state-of-the-art",
    "one-stop shop", "look no further", "we pride ourselves", "second to none",
    "your dream home awaits", "lorem ipsum",
];
// Fatos que o Rafael ainda não validou — aparecer na página é ERRO.
const FATOS_SOB_CONFIRMACAO = [/160\+?\s*orçamentos/i];
// Promessas acima da cota (Starter 1 dica/mês, Growth 2) — ERRO.
const PROMESSA_ACIMA_DA_COTA = /(dicas?|aulas?|conteúdos?)\s+(nov[ao]s?\s+)?(toda|por|a cada)\s+semana|(uma|1)\s+(dica|aula)\s+nova\s+(toda|por)\s+semana/i;
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{1F000}-\u{1F2FF}\u{2700}-\u{2712}\u{2714}-\u{2714}\u{2716}-\u{27BF}]/gu; // ★ ✓ ✕ são tipografia, não emoji
const COLETA = () => {
  const r = {};
  const doc = document.documentElement;
  r.scrollW = doc.scrollWidth; r.clientW = doc.clientWidth;
  r.title = document.title || '';
  const meta = n => (document.querySelector(`meta[name="${n}"],meta[property="${n}"]`)||{}).content || '';
  r.description = meta('description'); r.ogImage = meta('og:image'); r.viewport = meta('viewport');
  r.canonical = (document.querySelector('link[rel=canonical]')||{}).href || '';
  r.lang = doc.lang || '';
  r.h1 = [...document.querySelectorAll('h1')].map(e => e.innerText.trim());
  r.imgsSemAlt = [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).map(i => i.src.slice(0,80));
  r.imgsSemDim = [...document.querySelectorAll('img')].filter(i => !i.getAttribute('width') || !i.getAttribute('height')).length;
  r.videos = [...document.querySelectorAll('video')].map(v => ({poster: !!v.poster, preload: v.preload}));
  // Fontes realmente usadas
  const fams = new Set(), tamanhos = new Set();
  const visiveis = [...document.querySelectorAll('body *')].filter(e => e.offsetParent !== null && e.childNodes.length && [...e.childNodes].some(n => n.nodeType===3 && n.textContent.trim()));
  visiveis.forEach(e => { const cs = getComputedStyle(e); fams.add(cs.fontFamily.split(',')[0].replace(/["']/g,'').trim()); tamanhos.add(Math.round(parseFloat(cs.fontSize))); });
  r.familias = [...fams]; r.tamanhos = [...tamanhos].sort((a,b)=>a-b);
  r.textoPequeno = visiveis.filter(e => parseFloat(getComputedStyle(e).fontSize) < 12).length;
  // Alvos de toque
  r.alvosPequenos = [...document.querySelectorAll('a,button,summary,input')].filter(e => {
    const b = e.getBoundingClientRect(); return b.width>0 && b.height>0 && b.height < 40 && !e.closest('p,li,footer,figcaption,.micro');
  }).map(e => (e.innerText||e.placeholder||e.tagName).trim().slice(0,40)).slice(0,10);
  // CTAs
  r.ctas = [...document.querySelectorAll('a.btn,button.btn,.btn')].map(e => ({t: e.innerText.trim().replace(/\s+/g,' '), h: e.getAttribute('href')||'(button)'}));
  r.linksVazios = [...document.querySelectorAll('a[href="#"]')].map(e => e.innerText.trim().slice(0,40));
  r.tel = [...document.querySelectorAll('a[href^="tel:"]')].length;
  r.whats = [...document.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"]')].length;
  // Cores de fundo das seções (ritmo)
  r.secoes = [...document.querySelectorAll('body > section, body > div, body > header, body > footer, main > section')].map(s => {
    const cs = getComputedStyle(s); return {tag: s.tagName.toLowerCase(), cls: s.className.toString().slice(0,30), bg: cs.backgroundColor, h: Math.round(s.getBoundingClientRect().height), ta: getComputedStyle(s.querySelector('h2,h1,p')||s).textAlign};
  });
  r.texto = document.body.innerText;
  r.schema = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { return JSON.parse(s.textContent)['@type']; } catch(e) { return 'INVÁLIDO'; } });
  r.pesoHtml = doc.outerHTML.length;
  return r;
};

(async () => {
  const args = process.argv.slice(2);
  const alvo = args.find(a => !a.startsWith('--'));
  if (!alvo) { console.error('Uso: node auditar_site.js pagina.html [--saida pasta] [--sem-prints]'); process.exit(2); }
  const iS = args.indexOf('--saida');
  const semPrints = args.includes('--sem-prints');
  const ehUrl = /^https?:\/\//.test(alvo);
  const url = ehUrl ? alvo : pathToFileURL(path.resolve(alvo)).href;
  const nome = (ehUrl ? 'site' : path.basename(alvo, path.extname(alvo))).replace(/[^\w-]+/g, '_');
  const saida = iS >= 0 ? args[iS + 1] : `auditoria_${nome}`;
  fs.mkdirSync(saida, { recursive: true });

  const erros = [], avisos = [], ok = [];
  const nav = await chromium.launch();
  const R = {};
  for (const [rotulo, w, h] of [['celular', 390, 844], ['desktop', 1280, 800]]) {
    const pg = await nav.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const consoleErr = [];
    pg.on('console', m => { if (m.type() === 'error') consoleErr.push(m.text()); });
    pg.on('pageerror', e => consoleErr.push(String(e)));
    await pg.goto(url, { waitUntil: 'load', timeout: 60000 });
    // rola a página inteira para disparar imagens lazy, depois volta ao topo
    await pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await pg.waitForTimeout(700);
    const d = await pg.evaluate(COLETA);
    d.console = consoleErr.filter(c => !/fonts\.g|net::ERR/.test(c));
    R[rotulo] = d;
    if (!semPrints) {
      await pg.screenshot({ path: path.join(saida, `${rotulo}-topo.png`) });
      await pg.screenshot({ path: path.join(saida, `${rotulo}-inteira.png`), fullPage: true });
    }
    await pg.close();
  }
  await nav.close();
  const c = R.celular, dk = R.desktop;

  // Técnica
  if (c.scrollW > c.clientW + 1) erros.push(`Rolagem horizontal no celular (${c.scrollW}px > ${c.clientW}px).`); else ok.push('Sem rolagem horizontal no celular.');
  if (!c.viewport) erros.push('Falta <meta name=viewport>.');
  if (!c.title || c.title.length > 70) avisos.push(`<title> ausente ou longo (${c.title.length} caracteres; ideal ≤ 70).`);
  if (c.description.length < 50 || c.description.length > 170) avisos.push(`Meta description com ${c.description.length} caracteres (ideal 50–170).`);
  if (!c.ogImage) avisos.push('Sem og:image (link no WhatsApp/Instagram fica sem foto).');
  else if (!/^https?:/.test(c.ogImage)) avisos.push('og:image relativa — WhatsApp/Facebook exigem URL absoluta.');
  if (!c.canonical) avisos.push('Sem link canonical.');
  if (!c.lang) avisos.push('Falta lang no <html>.');
  if (c.h1.length !== 1) erros.push(`A página tem ${c.h1.length} <h1> (deve ter exatamente 1).`);
  if (c.imgsSemAlt.length) erros.push(`${c.imgsSemAlt.length} imagem(ns) sem alt.`);
  if (c.imgsSemDim) avisos.push(`${c.imgsSemDim} imagem(ns) sem width/height (layout pula ao carregar).`);
  for (const v of c.videos) { if (!v.poster) avisos.push('Vídeo sem poster.'); if (!['none', 'metadata'].includes(v.preload)) avisos.push('Vídeo com preload pesado — use preload="none".'); }
  if (c.console.length) erros.push('Erros no console: ' + c.console.slice(0, 3).join(' | '));
  if (c.textoPequeno) avisos.push(`${c.textoPequeno} elemento(s) com texto < 12px no celular.`);
  if (c.alvosPequenos.length) avisos.push('Alvos de toque < 40px no celular: ' + c.alvosPequenos.join(', '));
  if (c.pesoHtml > 1500000) avisos.push(`HTML com ${Math.round(c.pesoHtml / 1024)} KB — imagens embutidas? Para produção, hospede-as separadas.`);
  if (c.schema.includes('INVÁLIDO')) erros.push('JSON-LD inválido.');
  if (!c.schema.length) avisos.push('Sem schema.org (JSON-LD).');

  // Ofício
  const texto = c.texto.toLowerCase();
  const achadas = FRASES_PROIBIDAS.filter(f => texto.includes(f));
  if (achadas.length) erros.push('Frases genéricas proibidas: ' + achadas.join(', ')); else ok.push('Nenhuma frase da lista proibida.');
  for (const re of FATOS_SOB_CONFIRMACAO) if (re.test(c.texto)) erros.push(`Fato SOB CONFIRMAÇÃO na página (${re}). Remover até o Rafael validar.`);
  if (PROMESSA_ACIMA_DA_COTA.test(c.texto)) erros.push('Promessa de frequência acima da cota (Starter 1 dica/mês, Growth 2). Troque por promessa sustentável.');
  const vendeWhats = dk.ctas.filter(x => /wa\.me|whatsapp/i.test(x.h) && /vaga|compr|assin|garant|checkout/i.test(x.t));
  if (vendeWhats.length) erros.push('Botão de compra apontando para WhatsApp (regra D4: a assinatura nasce no checkout): ' + vendeWhats.map(x => x.t).join(', '));
  const emojis = c.texto.match(EMOJI) || [];
  if (emojis.length > 3) avisos.push(`${emojis.length} emojis no texto — parece post, não marca.`);
  const fams = [...new Set(dk.familias.filter(Boolean))];
  if (fams.length > 3) avisos.push(`${fams.length} famílias de fonte (${fams.join(', ')}). Máximo: 2 (+ fallback).`); else ok.push(`Famílias de fonte: ${fams.join(', ')}.`);
  if (dk.tamanhos.length > 16) avisos.push(`${dk.tamanhos.length} tamanhos de fonte (${dk.tamanhos.join(', ')}) — escala sem disciplina.`);
  const ctas = dk.ctas.filter(x => x.t);
  const destinos = [...new Set(ctas.map(x => x.h))];
  if (destinos.length > 3) avisos.push(`Botões levam a ${destinos.length} destinos: ${destinos.join(', ')} — um CTA por intenção.`);
  if (c.linksVazios.length) avisos.push('Links href="#" (pendentes?): ' + [...new Set(c.linksVazios)].join(', '));
  let seq = 1, pior = 1; const secs = dk.secoes.filter(s => s.h > 120);
  for (let i = 1; i < secs.length; i++) { seq = (secs[i].bg === secs[i - 1].bg && secs[i].ta === secs[i - 1].ta) ? seq + 1 : 1; pior = Math.max(pior, seq); }
  if (pior >= 5) avisos.push(`${pior} seções seguidas com mesmo fundo e alinhamento — falta ritmo.`); else ok.push('Ritmo de seções variado.');
  const pend = !ehUrl ? [...new Set((fs.readFileSync(alvo, 'utf8').match(/\[PENDENTE[^\]]*\]/g) || []))] : [];

  const L = [`# Auditoria Muse — ${alvo}`, '', '## ERROS (corrigir antes de entregar)', ...(erros.length ? erros : ['nenhum']).map(x => '- ' + x), '',
    '## AVISOS', ...(avisos.length ? avisos : ['nenhum']).map(x => '- ' + x), '', '## OK', ...ok.map(x => '- ' + x), ''];
  if (pend.length) L.push('## Pendências marcadas no arquivo', ...pend.map(x => '- ' + x), '');
  L.push('## Botões (desktop)', ...ctas.map(x => `- ${x.t} → ${x.h}`), '');
  if (!semPrints) L.push(`Prints em ${saida}/ (celular-topo, celular-inteira, desktop-topo, desktop-inteira). OLHE os prints — o auditor não substitui o olho.`);
  const rel = L.join('\n');
  fs.writeFileSync(path.join(saida, 'relatorio.md'), rel);
  console.log(rel);
  process.exit(erros.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
