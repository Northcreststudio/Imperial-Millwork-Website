// Brand options for the client. All three use the same editorial home layout and content;
// only colours and heading type change. build.js writes options/<id>/, options/index.html and brand/index.html.
// Real photos and facts only. Preview pages stay noindex.

const PHONE = '403-860-5069', TEL = 'tel:+14038605069';
const PHONE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';

const BRANDS = [
  {
    id: 'oak', n: 1, name: 'Oak &amp; Ink', path: '', ink: '#151513', css: 'oak.css',
    fonts: 'https://fonts.googleapis.com/css2?family=Jost:wght@200..600&display=swap',
    tag: 'Black, white and warm oak-stone. Light, wide capitals and square edges, like a gallery.',
    from: 'Taken from the work: white oak, black hardware and bright rooms.',
    display: "'Jost', sans-serif", dcss: 'font-weight:300;text-transform:uppercase;letter-spacing:.05em',
    fontNames: ['Jost, light capitals', 'Atkinson Hyperlegible Next'],
    swatches: [['Ink', '#151513', 'Header, footer, buttons'], ['Paper', '#f6f3ee', 'Page background'], ['Oak stone', '#cbbfad', 'Services and slider panels'], ['Walnut', '#6b4a2f', 'Link hover'], ['Sage', '#3d5847', 'Call button'], ['Oak amber', '#c08a52', 'Quote button']],
    call: ['#3d5847', '#fff'], quote: ['#c08a52', '#1a1208'], bg: '#f6f3ee', fg: '#181816', card: '#fffdf9', mut: '#5d5a53',
    photo: 'photos/t/kitchen-3.jpg', cardH: 'Kitchens &amp; cabinetry',
  },
  {
    id: 'lakeshore', n: 2, name: 'Lakeshore', path: 'options/lakeshore/', ink: '#11222a', css: 'lakeshore.css',
    fonts: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap',
    tag: 'Deep lake blue and misty stone, with sunlit gold for quotes. Light, rounded headings.',
    from: 'Taken from the lake-view photos: water, sky and evening light.',
    display: "'Bricolage Grotesque', sans-serif", dcss: 'font-weight:300;letter-spacing:-.01em',
    fontNames: ['Bricolage Grotesque', 'Atkinson Hyperlegible Next'],
    swatches: [['Lake night', '#11222a', 'Header, dark sections'], ['Stone', '#f2f0ea', 'Page background'], ['White oak', '#d2b78c', 'Lines, details'], ['Lake mist', '#b9c7c6', 'Services and slider panels'], ['Lake blue', '#2b6c8a', 'Call button'], ['Sun gold', '#e2b04a', 'Quote button']],
    call: ['#2b6c8a', '#fff'], quote: ['#e2b04a', '#1c1405'], bg: '#f2f0ea', fg: '#14212a', card: '#fbfaf6', mut: '#56636a',
    photo: 'photos/t/lake-1.jpg', cardH: 'Entertainment areas',
  },
  {
    id: 'walnut', n: 3, name: 'Walnut', path: 'options/walnut/', ink: '#1b1410', css: 'walnut.css',
    fonts: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap',
    tag: 'Dark walnut and warm linen, with copper for quotes and forest green for calls. Tall, thin capitals.',
    from: 'Taken from the wood: walnut, white oak and copper hardware.',
    display: "'Archivo', sans-serif", dcss: 'font-weight:300;font-stretch:70%;text-transform:uppercase;letter-spacing:.03em',
    fontNames: ['Archivo, narrow capitals', 'Atkinson Hyperlegible Next'],
    swatches: [['Walnut', '#1b1410', 'Header, dark sections'], ['Linen', '#efe7da', 'Page background'], ['White oak', '#d8b98a', 'Lines, details'], ['Walnut stone', '#b8a084', 'Services and slider panels'], ['Forest green', '#2f5d46', 'Call button'], ['Copper', '#a9592f', 'Quote button']],
    call: ['#2f5d46', '#fff'], quote: ['#a9592f', '#fff'], bg: '#efe7da', fg: '#1d1612', card: '#fbf6ee', mut: '#64574c',
    photo: 'photos/t/beams-2.jpg', cardH: 'Ceiling details &amp; beams',
  },
];

// Banner shown on each variant page in place of the normal preview banner.
function banner(b, root) {
  const sw = BRANDS.map((x) => x.id === b.id ? `<b>${x.n}</b>` : `<a href="${root}${x.path}" style="color:inherit">${x.n}</a>`).join(' ');
  return `<div class="preview">Brand option ${b.n} of 3: <b>${b.name}</b> · Switch: ${sw} · <a href="${root}brand/" style="color:inherit;font-weight:700">Compare all</a></div>`;
}

function brand() {
  const root = '../';
  const kit = (b) => `<section class="kit rv" id="${b.id}" style="--bg:${b.bg};--fg:${b.fg};--card:${b.card};--mut:${b.mut};--ink:${b.ink};--call:${b.call[0]};--on-call:${b.call[1]};--quote:${b.quote[0]};--on-quote:${b.quote[1]}">
  <div class="top">
    <div><p class="num">Option ${b.n}</p><h2 style="font-family:${b.display};${b.dcss}">${b.name}</h2><p class="t">${b.tag}</p><p class="from">${b.from}</p></div>
    <a class="shots" href="${root}${b.path}" aria-label="Open the ${b.name} look"><img class="d" src="${root}options/img/${b.id}-desktop.jpg" alt="${b.name} on a computer" loading="lazy"><img class="m" src="${root}options/img/${b.id}-mobile.jpg" alt="${b.name} on a phone" loading="lazy"></a>
  </div>
  <div class="grid">
    <div class="logos"><div class="lg dk"><img src="${root}logo-light.png" alt="Logo on dark"></div><div class="lg lt"><img src="${root}logo-dark.png" alt="Logo on light"></div></div>
    <div class="pal">${b.swatches.map(([n, c, r]) => `<div><i style="background:${c}"></i><b>${n}</b><small>${r}<br>${c}</small></div>`).join('')}</div>
  </div>
  <div class="grid">
    <div class="type"><p class="big" style="font-family:${b.display};${b.dcss}">Custom millwork in the Okanagan</p><p class="body">Designed, built and installed by one family team. Free quotes and design meetings. 1-year warranty.</p><p class="fn">Headings: ${b.fontNames[0]}. Text: ${b.fontNames[1]}.</p>
      <div class="btns"><a class="b call" href="${TEL}">${PHONE_SVG}Call ${PHONE}</a><a class="b quote" href="${root}${b.path}#quote">Get a free quote &rarr;</a></div></div>
    <div class="card"><div class="ph"><img src="${root}${b.photo}" alt="" loading="lazy"></div><p class="cardh" style="font-family:${b.display};${b.dcss}">${b.cardH}</p></div>
  </div>
  <a class="go" href="${root}${b.path}">Open the full ${b.name} home page</a>
</section>`;
  return `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Brand options | Imperial Custom Millwork</title><meta name="robots" content="noindex, nofollow">
<link rel="stylesheet" href="${root}assets/taste/font.css">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Atkinson+Hyperlegible+Next:wght@400;700&family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Jost:wght@200..600&display=swap">
<style>
*{box-sizing:border-box}body{margin:0;background:#e8e5df;color:#1a1d1b;font:400 17px/1.6 "Atkinson Hyperlegible Next",system-ui,sans-serif;overflow-x:hidden}img{max-width:100%;display:block}p,h1,h2{margin:0}
.wrap{max-width:1120px;margin-inline:auto;padding-inline:max(16px,env(safe-area-inset-left))}
header{background:#161917;color:#f3efe7;padding:34px 0 38px}header h1{font:800 clamp(2rem,5vw,3.2rem)/1.05 "Archivo",sans-serif;font-stretch:112%}header p{color:#aab0a9;margin-top:10px;max-width:58ch}
.jump{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}.jump a{color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:8px 15px;font-weight:700;font-size:.92rem}.jump a:hover{background:#fff;color:#161917}
.kit{background:var(--bg);color:var(--fg);border-radius:20px;padding:clamp(20px,4vw,44px);margin:26px 0;box-shadow:0 30px 60px -40px rgba(0,0,0,.45);scroll-margin-top:14px}
.top{display:grid;grid-template-columns:1fr 1.15fr;gap:clamp(20px,4vw,44px);align-items:center}
.num{font-weight:700;color:var(--mut)}.top h2{font-size:clamp(2.6rem,7vw,4.4rem);line-height:1;margin:4px 0 12px}.t{max-width:46ch}.from{color:var(--mut);margin-top:8px;font-size:.95rem}
.shots{position:relative;display:block;padding-bottom:26px;padding-right:12px}.shots .d{border-radius:12px;box-shadow:0 26px 50px -28px rgba(0,0,0,.6);transition:transform .6s cubic-bezier(.2,.7,.1,1)}
.shots .m{position:absolute;right:0;bottom:0;width:27%;border-radius:14px;border:4px solid var(--ink);box-shadow:0 18px 36px -14px rgba(0,0,0,.6);transition:transform .6s cubic-bezier(.2,.7,.1,1)}.shots:hover .d{transform:translateY(-5px)}.shots:hover .m{transform:translateY(-10px) rotate(-2deg)}
.grid{display:grid;grid-template-columns:1fr 1.15fr;gap:clamp(18px,3vw,32px);margin-top:clamp(26px,4vw,40px);padding-top:clamp(22px,3vw,32px);border-top:1px solid color-mix(in srgb,var(--fg) 14%,transparent);align-items:start}
.logos{display:grid;grid-template-columns:1fr 1fr;gap:12px}.lg{border-radius:12px;display:grid;place-items:center;padding:20px;aspect-ratio:4/3}.lg img{max-height:100px;width:auto}.dk{background:var(--ink)}.lt{background:#fff}
.pal{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.pal div{display:grid;gap:3px;min-width:0}.pal i{display:block;height:56px;border-radius:10px;border:1px solid rgba(0,0,0,.12)}.pal b{font-size:.92rem;line-height:1.2;margin-top:4px}.pal small{font-size:.8rem;color:var(--mut);line-height:1.35}
.big{font-size:clamp(2rem,4.6vw,3.2rem);line-height:1}.body{margin-top:14px;max-width:44ch}.fn{margin-top:10px;font-size:.9rem;color:var(--mut)}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.b{display:inline-flex;align-items:center;gap:10px;min-height:54px;padding:0 22px;border-radius:0;text-transform:uppercase;letter-spacing:.1em;font-size:.82rem;font-weight:700;text-decoration:none;transition:transform .3s cubic-bezier(.34,1.45,.64,1)}.b:hover{transform:translateY(-3px)}.b svg{width:18px;height:18px}
.call{background:var(--call);color:var(--on-call)}.quote{background:var(--quote);color:var(--on-quote)}
.card{background:var(--card);border-radius:14px;overflow:hidden;box-shadow:0 20px 40px -26px rgba(0,0,0,.5)}.card .ph{aspect-ratio:16/10;overflow:hidden}.card img{width:100%;height:100%;object-fit:cover;transition:transform .8s}.card:hover img{transform:scale(1.05)}.cardh{font-size:1.5rem;line-height:1.05;padding:16px 18px 18px}
.go{display:inline-flex;margin-top:28px;min-height:52px;align-items:center;padding:0 24px;border-radius:0;background:var(--ink);color:#fff;text-decoration:none;font-weight:700}
.pick{text-align:center;padding:24px 0 64px}.pick p{margin-bottom:14px}.pick a{display:inline-flex;min-height:54px;align-items:center;padding:0 26px;border-radius:999px;background:#161917;color:#fff;text-decoration:none;font-weight:700}
.rv{opacity:0;translate:0 30px;transition:opacity .9s,translate .9s cubic-bezier(.2,.7,.1,1)}.rv.in{opacity:1;translate:0 0}
@media(max-width:820px){.top,.grid{grid-template-columns:1fr}.top .shots{order:-1}}
@media (prefers-reduced-motion:reduce){.rv{opacity:1;translate:none;transition:none}}
</style></head><body>
<header><div class="wrap"><img src="${root}logo-light.png" alt="Imperial Custom Millwork" style="height:58px;margin-bottom:16px"><h1>Pick your colours</h1>
<p>One website layout, three looks. Same photos and info, just different colours and heading fonts. Open each one on your phone too.</p>
<nav class="jump" aria-label="Options">${BRANDS.map((b) => `<a href="#${b.id}">${b.n} · ${b.name}</a>`).join('')}</nav></div></header>
<main class="wrap">${BRANDS.map(kit).join('\n')}
<div class="pick"><p>Text Tommy 1, 2 or 3, plus anything you'd change.</p><a href="sms:">Text Tommy your pick</a></div></main>
<script>(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -5% 0px'});document.querySelectorAll('.rv').forEach(function(el){io.observe(el)})})();</script>
</body></html>`;
}

// The earlier comparison link (/options/) now forwards to the brand page.
function index() {
  return `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Brand options | Imperial Custom Millwork</title><meta http-equiv="refresh" content="0; url=../brand/"></head><body><p><a href="../brand/">See the brand options</a></p></body></html>`;
}

module.exports = { BRANDS, banner, brand, index };
