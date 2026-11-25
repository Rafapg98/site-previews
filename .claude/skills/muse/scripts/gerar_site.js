#!/usr/bin/env node
/*
 Gerador de sites da Muse — transforma um briefing (JSON) de uma empresa de construção em um
 site one-page completo, rápido e com identidade própria (não-template).

 Uso:
   node gerar_site.js briefing.json [--saida site.html] [--embutir]
     --embutir  coloca as imagens dentro do HTML (base64) para mandar prévia por WhatsApp/e-mail.

 Como ele evita o "genérico":
   - O OFÍCIO da empresa (piso, azulejo, pintura, eletrica, cozinha, estrutura, geral) define
     o par de fontes, o motivo gráfico e o ritmo. Duas empresas de ofícios diferentes nunca
     saem com a mesma cara.
   - A COR vem do caminhão/uniforme/logo do cliente (briefing.marca.cor), com contraste calculado.
   - Nenhum texto é inventado: seção sem dado no briefing não aparece; faltas viram
     comentários <!-- [PENDENTE: ...] --> listados no terminal.
   - Frases do dono (briefing.dono.frase) e cidades reais entram no texto e no SEO local.
 Veja muse/references/11-construcao-de-sites.md e muse/templates/briefing-exemplo.json.
*/
const fs = require('fs'), path = require('path');

// ---------- Ofícios: cada um é uma "linguagem visual" própria ----------
const OFICIOS = {
  piso: {
    nome: 'Flooring', fontes: ['Archivo:wght@700;800', 'Source Sans 3:wght@400;600'],
    titulo: "'Archivo'", corpo: "'Source Sans 3'", caixa: 'none', raio: '2px', cor: '#8A5A2B',
    motivo: 'repeating-linear-gradient(90deg, var(--acento) 0 64px, var(--acento-2) 64px 66px, var(--acento) 66px 150px, var(--acento-2) 150px 152px)',
    rotulo: 'Plank by plank'
  },
  azulejo: {
    nome: 'Tile', fontes: ['Space Grotesk:wght@500;700', 'Inter:wght@400;600'],
    titulo: "'Space Grotesk'", corpo: "'Inter'", caixa: 'none', raio: '0px', cor: '#1F5F7A',
    motivo: 'linear-gradient(var(--fundo) 0 0) padding-box, repeating-linear-gradient(90deg, transparent 0 22px, var(--acento) 22px 24px), repeating-linear-gradient(0deg, transparent 0 22px, var(--acento) 22px 24px)',
    rotulo: 'Lines that line up'
  },
  pintura: {
    nome: 'Painting', fontes: ['Fraunces:opsz,wght@9..144,600;9..144,800', 'Work Sans:wght@400;600'],
    titulo: "'Fraunces'", corpo: "'Work Sans'", caixa: 'none', raio: '6px', cor: '#2F6D4F',
    motivo: 'linear-gradient(100deg, transparent 0 2%, var(--acento) 2% 98%, transparent 98%)',
    rotulo: 'Clean lines, clean house'
  },
  eletrica: {
    nome: 'Electrical', fontes: ['Barlow Condensed:wght@700;800', 'IBM Plex Sans:wght@400;600'],
    titulo: "'Barlow Condensed'", corpo: "'IBM Plex Sans'", caixa: 'uppercase', raio: '0px', cor: '#E0A100',
    motivo: 'repeating-linear-gradient(-45deg, var(--acento) 0 12px, #111 12px 24px)',
    rotulo: 'Done to code'
  },
  cozinha: {
    nome: 'Kitchen & Bath', fontes: ['DM Serif Display:wght@400', 'DM Sans:wght@400;600'],
    titulo: "'DM Serif Display'", corpo: "'DM Sans'", caixa: 'none', raio: '4px', cor: '#2B3A55',
    motivo: 'linear-gradient(90deg, var(--acento) 0 33%, var(--acento-2) 33% 34%, var(--acento) 34% 66%, var(--acento-2) 66% 67%, var(--acento) 67%)',
    rotulo: 'Measured twice'
  },
  estrutura: {
    nome: 'Framing & Remodel', fontes: ['Oswald:wght@600;700', 'Inter:wght@400;600'],
    titulo: "'Oswald'", corpo: "'Inter'", caixa: 'uppercase', raio: '0px', cor: '#B5471B',
    motivo: 'repeating-linear-gradient(90deg, var(--acento) 0 1px, transparent 1px 16px)',
    rotulo: 'Square, level, plumb'
  },
  geral: {
    nome: 'Remodeling', fontes: ['Manrope:wght@700;800', 'Manrope:wght@400;600'],
    titulo: "'Manrope'", corpo: "'Manrope'", caixa: 'none', raio: '4px', cor: '#24415F',
    motivo: 'linear-gradient(90deg, var(--acento) 0 40px, transparent 40px)',
    rotulo: 'From walkthrough to walkthrough'
  }
};

// ---------- utilidades ----------
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hex2rgb = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const lum = h => { const c = hex2rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const mistura = (h, alvo, t) => { const a = hex2rgb(h), b = hex2rgb(alvo); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const telLink = t => 'tel:+' + String(t).replace(/\D/g, '').replace(/^(?!1)/, '1');
const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function main() {
  const args = process.argv.slice(2);
  const arq = args.find(a => !a.startsWith('--'));
  if (!arq) { console.error('Uso: node gerar_site.js briefing.json [--saida site.html] [--embutir]'); process.exit(2); }
  const iS = args.indexOf('--saida');
  const embutir = args.includes('--embutir');
  const base = path.dirname(path.resolve(arq));
  const B = JSON.parse(fs.readFileSync(arq, 'utf8'));
  const saida = iS >= 0 ? args[iS + 1] : path.join(base, slug(B.empresa?.nome || 'site') + '.html');
  const pend = [];
  const P = (cond, msg) => { if (!cond) pend.push(msg); return cond; };

  const E = B.empresa || {}, D = B.dono || {}, M = B.marca || {};
  const of = OFICIOS[B.oficio] || OFICIOS.geral;
  P(OFICIOS[B.oficio], `oficio "${B.oficio}" desconhecido — usando "geral". Opções: ${Object.keys(OFICIOS).join(', ')}`);

  // Cor: a do cliente, ajustada para contraste AA com branco (botão) e para o fundo escuro
  let acento = M.cor || of.cor;
  P(M.cor, 'marca.cor — pegue a cor do caminhão, uniforme ou logo do cliente');
  const textoBotao = contraste(acento, '#ffffff') >= 4.5 ? '#ffffff' : '#111111';
  const fundo = M.fundo || mistura(acento, '#ffffff', .94);
  const tinta = '#151515';
  const acento2 = mistura(acento, '#000000', .35);
  // acento legível sobre fundo escuro (seção de estimate)
  let acentoEscuro = acento; for (let t = .15; contraste(acentoEscuro, '#151515') < 4.5 && t <= 1; t += .15) acentoEscuro = mistura(acento, '#ffffff', t);

  const img = (p, alt, w = 1600, h = 1067, extra = '') => {
    if (!p) return '';
    let src = p;
    const abs = path.resolve(base, p);
    if (embutir && fs.existsSync(abs)) {
      const ext = path.extname(abs).slice(1).toLowerCase().replace('jpg', 'jpeg');
      src = `data:image/${ext};base64,` + fs.readFileSync(abs).toString('base64');
    } else if (!/^https?:|^data:/.test(p)) {
      src = path.relative(path.dirname(path.resolve(saida)), abs) || p;
      P(fs.existsSync(abs), `imagem não encontrada: ${p}`);
    }
    P(alt, `alt da imagem ${p}`);
    return `<img src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"${extra}>`;
  };

  const cidades = E.cidades || [];
  const cidadePrincipal = cidades[0] || E.cidade || '';
  P(cidades.length, 'empresa.cidades — lista de cidades atendidas (SEO local)');
  P(E.telefone, 'empresa.telefone');
  const servicos = B.servicos || [];
  const avals = (B.avaliacoes || []).filter(a => a.texto && a.nome);
  P(avals.length >= 3, 'avaliacoes — copie 3+ avaliações reais do Google (nome, texto, cidade/serviço)');
  const fotos = B.portfolio || [];
  P(fotos.length >= 4, 'portfolio — 4+ fotos reais de obras com legenda (serviço · cidade)');
  P(D.foto, 'dono.foto — foto real do dono (na obra, não de estúdio)');
  P(D.frase, 'dono.frase — uma frase que ele sempre diz ao cliente');
  P(E.licenca, 'empresa.licenca — número da licença (se houver) ou remover menção');
  const gmb = E.google_avaliacoes_url;
  P(gmb, 'empresa.google_avaliacoes_url — link do perfil do Google');

  const fontesUrl = 'https://fonts.googleapis.com/css2?' + [...new Set(of.fontes)].map(f => 'family=' + f.replace(/ /g, '+')).join('&') + '&display=swap';
  const nota = E.nota_google, nAval = E.total_avaliacoes;
  const confianca = [
    E.licenca ? `Licensed${E.seguro !== false ? ' &amp; insured' : ''}` : (E.seguro ? 'Insured' : ''),
    nota && nAval ? `${esc(nota)}★ on Google (${esc(nAval)} reviews)` : '',
    E.desde ? `Serving ${esc(cidadePrincipal ? cidadePrincipal.split(',')[0] : 'the area')} since ${esc(E.desde)}` : '',
    D.origem ? `Owner-operated · ${esc(D.origem)}` : ''
  ].filter(Boolean);

  let titulo = `${servicos[0]?.nome || of.nome} in ${cidadePrincipal || 'your area'} | ${E.nome}`;
  if (titulo.length > 70) titulo = `${servicos[0]?.nome || of.nome} in ${(cidadePrincipal || '').split(',')[0]} | ${E.nome}`.slice(0, 70);
  const desc = E.descricao || `${E.nome}: ${servicos.map(s => s.nome.toLowerCase()).slice(0, 3).join(', ')} in ${cidades.slice(0, 3).join(', ')}. Free written estimate.`;

  const schema = {
    '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: E.nome,
    telephone: E.telefone, url: E.site, image: fotos[0]?.src, areaServed: cidades.map(c => ({ '@type': 'City', name: c })),
    address: E.endereco ? { '@type': 'PostalAddress', ...E.endereco } : undefined,
    founder: D.nome ? { '@type': 'Person', name: D.nome } : undefined,
    sameAs: [gmb, E.instagram, E.facebook].filter(Boolean)
  };

  const h = [];
  h.push(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(E.nome)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
${E.site && fotos[0] ? `<meta property="og:image" content="${esc(new URL(fotos[0].src, E.site).href)}">` : '<!-- [PENDENTE: og:image com URL absoluta depois de publicar] -->'}
${E.site ? `<link rel="canonical" href="${esc(E.site)}">` : '<!-- [PENDENTE: canonical — URL final do site] -->'}
<meta name="theme-color" content="${acento}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${fontesUrl}" rel="stylesheet">
<!-- [PENDENTE: Google Tag Manager — eventos já vão para dataLayer: click_phone, click_whatsapp, generate_lead] -->
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<style>
:root{--acento:${acento};--acento-2:${acento2};--botao-texto:${textoBotao};--fundo:${fundo};--tinta:${tinta};--suave:#5b5b58;--linha:${mistura(acento, '#ffffff', .78)};--branco:#fff;--acento-claro:${acentoEscuro};
--t-titulo:${of.titulo},Georgia,serif;--t-corpo:${of.corpo},-apple-system,'Segoe UI',Roboto,sans-serif;--raio:${of.raio}}
*{margin:0;padding:0;box-sizing:border-box}html{scroll-behavior:smooth}
body{font-family:var(--t-corpo);color:var(--tinta);background:var(--branco);font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{max-width:100%;height:auto;display:block}a{color:inherit}button,input,select,textarea{font:inherit}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
h1,h2,h3{font-family:var(--t-titulo);line-height:1.05;text-transform:${of.caixa};letter-spacing:${of.caixa === 'uppercase' ? '.4px' : '-.5px'};font-weight:800}
h1{font-size:clamp(38px,6.4vw,68px)}h2{font-size:clamp(30px,4.4vw,46px);margin-bottom:18px}h3{font-size:22px;margin-bottom:6px}
.rotulo{font-size:13px;font-weight:600;letter-spacing:2.5px;text-transform:uppercase;color:var(--acento-2);margin-bottom:12px;display:flex;align-items:center;gap:10px}
.rotulo::before{content:"";width:24px;height:2px;background:var(--acento)}
.motivo{height:10px;background:${of.motivo}}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:12px 26px;background:var(--acento);color:var(--botao-texto);font-weight:600;font-size:17px;text-decoration:none;border:0;border-radius:var(--raio);cursor:pointer;transition:filter .15s,transform .15s}
.btn:hover{filter:brightness(1.08);transform:translateY(-1px)}.btn:focus-visible{outline:3px solid var(--tinta);outline-offset:3px}
.btn.linha{background:transparent;color:var(--tinta);box-shadow:inset 0 0 0 2px var(--tinta)}
.topo{position:sticky;top:0;z-index:10;background:rgba(255,255,255,.95);backdrop-filter:blur(8px);border-bottom:1px solid var(--linha)}
.topo .wrap{display:flex;align-items:center;justify-content:space-between;height:66px;gap:16px}
.logo{font-family:var(--t-titulo);font-weight:800;font-size:22px;text-decoration:none;text-transform:${of.caixa};display:flex;align-items:center;gap:10px}
.logo img{height:40px;width:auto}
.topo .tel{font-weight:600;text-decoration:none;white-space:nowrap}
.hero{display:grid;grid-template-columns:6fr 5fr;gap:48px;align-items:center;padding:56px 0 64px}
.hero p.sub{font-size:19px;color:var(--suave);margin:18px 0 26px;max-width:540px}
.hero .acoes{display:flex;flex-wrap:wrap;gap:12px}
.hero figure{position:relative}
.hero figure img{border-radius:var(--raio);aspect-ratio:4/5;object-fit:cover;width:100%}
.hero figcaption{position:absolute;left:14px;bottom:14px;background:var(--branco);padding:6px 12px;font-size:13px;border-radius:var(--raio)}
.confianca{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:26px;font-size:14px;color:var(--suave)}
.confianca span::before{content:"✓ ";color:var(--acento-2);font-weight:700}
section{padding:88px 0}
.tingido{background:var(--fundo)}
.servicos{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:28px;margin-top:34px}
.servico img{aspect-ratio:3/2;object-fit:cover;border-radius:var(--raio);margin-bottom:14px}
.servico p{color:var(--suave);font-size:16px}
.sem-foto{aspect-ratio:3/2;border-radius:var(--raio);margin-bottom:14px;background:${of.motivo},var(--acento);opacity:.9;display:flex;align-items:flex-end;padding:14px;color:var(--botao-texto);font-family:var(--t-titulo);font-size:20px;font-weight:800;text-transform:${of.caixa}}
.dono.so-texto{grid-template-columns:1fr;max-width:760px}
.provas{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin-top:30px;border-top:2px solid var(--tinta)}
.prova{padding:24px 24px 0 0}.prova+.prova{padding-left:24px;border-left:1px solid var(--linha)}
.prova b{display:block;font-family:var(--t-titulo);font-size:24px;line-height:1.15;margin-bottom:8px;text-transform:${of.caixa}}
.prova p{color:var(--suave);font-size:16px}
.processo{counter-reset:p;display:grid;grid-template-columns:repeat(5,1fr);gap:18px;margin-top:34px}
.passo{counter-increment:p;border-top:3px solid var(--acento);padding-top:16px}
.passo::before{content:counter(p,decimal-leading-zero);font-family:var(--t-titulo);font-size:34px;font-weight:800;color:var(--acento-2);display:block;line-height:1;margin-bottom:10px}
.passo p{font-size:15px;color:var(--suave)}
.galeria{columns:3 280px;column-gap:16px;margin-top:30px}
.galeria figure{break-inside:avoid;margin-bottom:16px}.galeria img{border-radius:var(--raio);width:100%}
.galeria figcaption{font-size:13px;color:var(--suave);margin-top:6px}
.dono{display:grid;grid-template-columns:5fr 7fr;gap:48px;align-items:center}
.dono img{border-radius:var(--raio);aspect-ratio:4/5;object-fit:cover}
.frase{font-family:var(--t-titulo);font-size:clamp(26px,3.4vw,36px);line-height:1.15;margin:20px 0;padding-left:18px;border-left:4px solid var(--acento);text-transform:${of.caixa}}
.dono p{color:var(--suave)}
.dono video{width:100%;border-radius:var(--raio);background:#000;aspect-ratio:16/9}
.avals{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:22px;margin-top:30px}
.aval{background:var(--branco);padding:26px;border-radius:var(--raio);border:1px solid var(--linha)}
.aval .estrelas{color:#E7A600;letter-spacing:2px}
.aval blockquote{margin:10px 0 16px}
.aval cite{font-style:normal;font-weight:600;font-size:15px}.aval cite span{display:block;font-weight:400;color:var(--suave);font-size:13px}
.cidades{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px;list-style:none}
.cidades li{padding:8px 14px;border:1px solid var(--linha);border-radius:999px;font-size:15px}
details{border-bottom:1px solid var(--linha)}summary{cursor:pointer;padding:18px 0;font-weight:600;list-style:none}
summary::-webkit-details-marker{display:none}summary::after{content:"+";float:right;color:var(--acento-2);font-size:22px;line-height:1}
details[open] summary::after{content:"–"}details p{padding-bottom:18px;color:var(--suave)}
.estimate{background:var(--tinta);color:var(--branco)}
.estimate .grade{display:grid;grid-template-columns:5fr 6fr;gap:48px}
.estimate p{color:#c9c9c4}.estimate .rotulo{color:var(--acento-claro)}.estimate .rotulo::before{background:var(--acento-claro)}
form{display:grid;grid-template-columns:1fr 1fr;gap:14px}
form .cheio{grid-column:1/-1}
label{font-size:14px;color:#c9c9c4;display:block}
input,select,textarea{width:100%;margin-top:6px;padding:14px;font:inherit;font-size:16px;border:1px solid #3a3a38;background:#1f1f1e;color:#fff;border-radius:var(--raio)}
input:focus,select:focus,textarea:focus{outline:2px solid var(--acento);border-color:transparent}
footer{padding:36px 0 96px;font-size:14px;color:var(--suave)}
footer .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px}
.fixo{position:fixed;left:0;right:0;bottom:0;display:none;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.97);border-top:1px solid var(--linha);z-index:20}
.fixo .btn{flex:1;min-height:48px;padding:8px}
@media(max-width:900px){.hero,.dono,.estimate .grade{grid-template-columns:1fr}.hero figure{order:-1}.hero figure img{aspect-ratio:4/3}
.processo{grid-template-columns:1fr 1fr}.provas{grid-template-columns:1fr}.prova+.prova{padding-left:0;border-left:0;border-top:1px solid var(--linha)}.prova{padding:20px 0}
.fixo{display:flex}.topo .tel{display:none}section{padding:64px 0}}
@media(max-width:520px){form{grid-template-columns:1fr}.processo{grid-template-columns:1fr}.hero .btn{flex:1}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
</style>
</head>
<body>
<header class="topo"><div class="wrap">
  <a class="logo" href="#top">${M.logo ? img(M.logo, E.nome + ' logo', 160, 40) : esc(E.nome)}</a>
  <div style="display:flex;align-items:center;gap:18px">${E.telefone ? `<a class="tel" href="${telLink(E.telefone)}" data-ev="click_phone">${esc(E.telefone)}</a>` : ''}<a class="btn" href="#estimate">Free estimate</a></div>
</div></header>
<div class="motivo" aria-hidden="true"></div>
<main id="top">
<div class="wrap hero">
  <div>
    <div class="rotulo">${esc(B.hero?.rotulo || `${of.nome} · ${cidades.slice(0, 2).join(' & ')}`)}</div>
    <h1>${esc(B.hero?.titulo || P(false, 'hero.titulo — promessa específica (serviço + cidade + diferencial)') || `${of.nome} in ${cidadePrincipal}`)}</h1>
    <p class="sub">${esc(B.hero?.subtitulo || '')}</p>
    <div class="acoes"><a class="btn" href="#estimate">Get a free written estimate</a>${E.telefone ? `<a class="btn linha" href="${telLink(E.telefone)}" data-ev="click_phone">Call ${esc(E.telefone)}</a>` : ''}</div>
    ${confianca.length ? `<div class="confianca">${confianca.map(c => `<span>${c}</span>`).join('')}</div>` : ''}
  </div>
  ${fotos[0] ? `<figure>${img(fotos[0].src, fotos[0].alt || fotos[0].legenda, 1200, 1500, ' fetchpriority="high" loading="eager"').replace(' loading="lazy"', '')}<figcaption>${esc(fotos[0].legenda || '')}</figcaption></figure>` : '<!-- [PENDENTE: foto principal real] -->'}
</div>`);

  if (servicos.length) h.push(`
<section class="tingido" id="services"><div class="wrap">
  <div class="rotulo">What we do</div><h2>${esc(B.textos?.servicos_titulo || `${servicos.length > 1 ? 'Services' : servicos[0].nome} done the way we'd want it in our own home`)}</h2>
  <div class="servicos">${servicos.map(s => `
    <article class="servico">${s.foto ? img(s.foto, s.alt || `${s.nome} by ${E.nome}`, 900, 600) : (servicos.some(x => x.foto) ? `<div class="sem-foto" aria-hidden="true">${esc(s.nome)}</div><!-- [PENDENTE: foto real de ${esc(s.nome)}] -->` : '')}<h3>${esc(s.nome)}</h3><p>${esc(s.descricao || '')}</p></article>`).join('')}
  </div>
</div></section>`);

  const difs = B.diferenciais || [];
  P(difs.length >= 3, 'diferenciais — 3 PROVAS concretas (ex.: "Written scope before any price"), não adjetivos');
  if (difs.length) h.push(`
<section><div class="wrap">
  <div class="rotulo">${esc(of.rotulo)}</div><h2>${esc(B.textos?.diferenciais_titulo || 'Why homeowners call us back')}</h2>
  <div class="provas">${difs.map(d => `<div class="prova"><b>${esc(d.titulo)}</b><p>${esc(d.texto)}</p></div>`).join('')}</div>
</div></section>`);

  const proc = B.processo || [
    { titulo: 'Call or message', texto: 'Tell us what you have in mind. We answer the same day.' },
    { titulo: 'On-site visit', texto: 'We measure, look at the details and listen before quoting.' },
    { titulo: 'Written estimate', texto: 'Clear scope, materials and price — in writing.' },
    { titulo: 'The work', texto: 'A set schedule, daily cleanup and one point of contact.' },
    { titulo: 'Final walkthrough', texto: 'We walk the job with you and fix anything on the list.' }];
  h.push(`
<section class="tingido"><div class="wrap">
  <div class="rotulo">How it works</div><h2>${esc(B.textos?.processo_titulo || 'From first call to final walkthrough')}</h2>
  <div class="processo">${proc.map(p => `<div class="passo"><h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p></div>`).join('')}</div>
</div></section>`);

  if (fotos.length > 1) h.push(`
<section id="work"><div class="wrap">
  <div class="rotulo">Recent work</div><h2>${esc(B.textos?.portfolio_titulo || 'Real projects, real finishes')}</h2>
  <div class="galeria">${fotos.slice(1).map(f => `<figure>${img(f.src, f.alt || f.legenda, f.w || 1200, f.h || 900)}<figcaption>${esc(f.legenda || '')}</figcaption></figure>`).join('')}</div>
</div></section>`);

  if (D.nome) h.push(`
<section class="tingido"><div class="wrap dono${D.video || D.foto ? '' : ' so-texto'}">
  ${D.video ? `<video controls preload="none" playsinline ${D.video_poster ? `poster="${esc(D.video_poster)}"` : ''}><source src="${esc(D.video)}" type="video/mp4"></video>` : (D.foto ? img(D.foto, `${D.nome}, owner of ${E.nome}`, 900, 1125) : '')}${D.video || D.foto ? '' : '<!-- [PENDENTE: foto ou vídeo do dono] -->'}
  <div>
    <div class="rotulo">Meet the owner</div><h2>${esc(D.nome)}</h2>
    ${D.frase ? `<p class="frase">“${esc(D.frase)}”</p>` : ''}
    ${(D.historia || []).map(p => `<p style="margin-top:12px">${esc(p)}</p>`).join('')}
  </div>
</div></section>`);

  if (avals.length) h.push(`
<section><div class="wrap">
  <div class="rotulo">${nota ? `${esc(nota)}★ · ${esc(nAval || avals.length)} Google reviews` : 'Reviews'}</div><h2>${esc(B.textos?.avaliacoes_titulo || 'What clients say after the dust settles')}</h2>
  <div class="avals">${avals.map(a => `<figure class="aval"><div class="estrelas" aria-label="${a.nota || 5} stars">${'★'.repeat(a.nota || 5)}</div><blockquote>${esc(a.texto)}</blockquote><cite>${esc(a.nome)}<span>${esc([a.servico, a.cidade, a.data].filter(Boolean).join(' · '))}</span></cite></figure>`).join('')}</div>
  ${gmb ? `<p style="margin-top:22px"><a href="${esc(gmb)}" target="_blank" rel="noopener">Read all reviews on Google →</a></p>` : ''}
</div></section>`);

  const faq = B.faq || [];
  P(faq.length >= 4, 'faq — 4+ perguntas reais que clientes fazem (licença, seguro, prazo, pagamento, permit)');
  h.push(`
<section class="tingido"><div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:48px">
  <div><div class="rotulo">Service area</div><h2>Where we work</h2><p style="color:var(--suave)">Based in ${esc(cidadePrincipal)}. We take projects in:</p><ul class="cidades">${cidades.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
  ${faq.length ? `<div><div class="rotulo">Questions</div><h2>Before you call</h2>${faq.map(f => `<details><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p></details>`).join('')}</div>` : ''}
</div></section>
<section class="estimate" id="estimate"><div class="wrap grade">
  <div><div class="rotulo">Free estimate</div><h2>Tell us about your project</h2><p>We reply the same business day${E.telefone ? ` — or call <a href="${telLink(E.telefone)}" data-ev="click_phone" style="color:#fff">${esc(E.telefone)}</a>` : ''}.</p></div>
  <form id="form-estimate">
    <label>Name<input name="nome" autocomplete="name" required></label>
    <label>Phone<input name="tel" type="tel" autocomplete="tel" required></label>
    <label>City<select name="cidade">${cidades.map(c => `<option>${esc(c)}</option>`).join('')}<option>Other</option></select></label>
    <label>Project<select name="servico">${servicos.map(s => `<option>${esc(s.nome)}</option>`).join('')}<option>Other</option></select></label>
    <label class="cheio">A few details (size, timeline)<textarea name="msg" rows="3"></textarea></label>
    <button class="btn cheio" type="submit">Send my request</button>
  </form>
</div></section>
</main>
<footer><div class="wrap">
  <span><b>${esc(E.nome)}</b>${E.telefone ? ` · ${esc(E.telefone)}` : ''}${E.endereco?.addressLocality ? ` · ${esc(E.endereco.addressLocality)}, ${esc(E.endereco.addressRegion || '')}` : ''}${E.licenca ? ` · License ${esc(E.licenca)}` : ''}</span>
  <span>© ${new Date().getFullYear()} ${esc(E.nome)}</span>
</div></footer>
<div class="fixo">${E.telefone ? `<a class="btn linha" href="${telLink(E.telefone)}" data-ev="click_phone">Call</a>` : ''}<a class="btn" href="#estimate">Free estimate</a></div>
<script>
(function(){
  window.dataLayer=window.dataLayer||[];
  document.querySelectorAll('[data-ev]').forEach(function(a){a.addEventListener('click',function(){dataLayer.push({event:a.dataset.ev})})});
  var WHATS=${JSON.stringify(String(E.whatsapp || E.telefone || '').replace(/\D/g, '').replace(/^(?=\d{10}$)/, '1'))};
  document.getElementById('form-estimate').addEventListener('submit',function(e){
    e.preventDefault(); var f=new FormData(this); dataLayer.push({event:'generate_lead'});
    var msg='Hi! I\\'d like a free estimate.\\nName: '+f.get('nome')+'\\nPhone: '+f.get('tel')+'\\nCity: '+f.get('cidade')+'\\nProject: '+f.get('servico')+'\\n'+f.get('msg');
    ${B.formulario_endpoint ? `fetch(${JSON.stringify(B.formulario_endpoint)},{method:'POST',body:f}).then(function(){alert('Thanks! We will reach out today.')});` : `window.open((WHATS?'https://wa.me/'+WHATS:'sms:')+'?text='+encodeURIComponent(msg),'_blank'); /* [PENDENTE: formulario_endpoint (Formspree/Netlify) para receber por e-mail] */`}
  });
})();
</script>
</body>
</html>`);

  fs.writeFileSync(saida, h.join('\n'));
  console.log(`Site gerado: ${saida}  (ofício: ${B.oficio || 'geral'} · cor: ${acento} · texto do botão: ${textoBotao})`);
  if (pend.length) { console.log('\nPENDÊNCIAS do briefing (preencha e gere de novo):'); pend.forEach(p => console.log('  - ' + p)); }
  console.log('\nPróximo passo: node ' + path.join(__dirname, 'auditar_site.js') + ' ' + saida);
}
main();
