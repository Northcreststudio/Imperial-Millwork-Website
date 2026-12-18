// Design options for the client to choose from. Run via build.js (writes options/b, options/c and options/index.html).
// Same real content and photos in every option; only branding and layout change. Never invent content.
const { CATS, PHOTOS } = require('./data.js');

const PHONE = '403-860-5069', TEL = 'tel:+14038605069';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const thumb = (c) => c.cover ? c.cover.replace('photos/', 'photos/t/') : null;
const SVC = CATS.filter((c) => c.cover);
const FEAT = PHOTOS.filter((p) => p[3]).map((p) => ({ src: 'photos/' + p[0], thumb: 'photos/t/' + p[0], cap: p[2] }));
const PHONE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';

const OPTIONS = {
  a: {
    name: 'Shop Drawing', tag: 'Bold and modern. Dark and warm, with tape-measure orange and ruler details.',
    fonts: ['Archivo (expanded)', 'Atkinson Hyperlegible Next'],
    swatches: [['Ink', '#161917'], ['Paper', '#f3eee4'], ['White oak', '#d6be96'], ['Walnut', '#6a4128'], ['Lake (call)', '#1e5f57'], ['Tape (quote)', '#ee6b2f']],
    display: "'Archivo', sans-serif", displayCss: 'font-weight:800;font-stretch:115%;letter-spacing:-.015em',
    href: '../', status: 'Full site built (home + 11 pages)',
  },
  b: {
    name: 'Lakeside', tag: 'Calm and high-end. Light, airy and editorial, with a serif headline and lake-blue and brass.',
    fonts: ['Newsreader (serif headings)', 'Hanken Grotesk'],
    fontUrl: 'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&family=Hanken+Grotesk:wght@400;500;700&display=swap',
    swatches: [['Linen', '#f7f4ee'], ['Lake', '#1d3a4a'], ['Sage', '#8b9a7d'], ['Brass (quote)', '#b0884f'], ['Call', '#1d3a4a'], ['Ink', '#1c2226']],
    display: "'Newsreader', serif", displayCss: 'font-weight:500;letter-spacing:-.02em',
    href: 'b/', status: 'Home page concept',
    vars: '--bg:#f7f4ee;--bg2:#efe9df;--fg:#1c2226;--mut:#5d666b;--line:#ddd5c8;--brand:#1d3a4a;--on-brand:#f7f4ee;--accent:#b0884f;--on-accent:#fff;--call:#1d3a4a;--on-call:#fff;--display:"Newsreader",Georgia,serif;--body:"Hanken Grotesk",system-ui,sans-serif;',
  },
  c: {
    name: 'Workshop', tag: 'Loud and confident. Black and white with high-vis yellow and big condensed type, like a job-site sign.',
    fonts: ['Barlow Condensed (heavy caps)', 'Barlow'],
    fontUrl: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;800;900&family=Barlow:wght@400;500;700&display=swap',
    swatches: [['Black', '#0f0f0f'], ['Kraft', '#ece5d8'], ['Hi-vis (call)', '#ffc62b'], ['White', '#ffffff'], ['Walnut', '#5b3a26'], ['Steel', '#8a8f94']],
    display: "'Barlow Condensed', sans-serif", displayCss: 'font-weight:900;text-transform:uppercase;letter-spacing:-.005em',
    href: 'c/', status: 'Home page concept',
    vars: '--bg:#ece5d8;--bg2:#e2d9c8;--fg:#0f0f0f;--mut:#4f4c47;--line:#0f0f0f;--brand:#0f0f0f;--on-brand:#fff;--accent:#ffc62b;--on-accent:#0f0f0f;--call:#ffc62b;--on-call:#0f0f0f;--display:"Barlow Condensed","Arial Narrow",sans-serif;--body:"Barlow",system-ui,sans-serif;',
  },
};

const BASE_CSS = `
*,*::before,*::after{box-sizing:border-box}html{scroll-behavior:smooth;overflow-x:clip;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:400 17px/1.6 var(--body);-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{max-width:100%;display:block}h1,h2,h3{margin:0;font-family:var(--display);line-height:1.02;text-wrap:balance}p{margin:0}a{color:inherit}
.band{padding-inline:max(18px,env(safe-area-inset-left))}.wrap{max-width:1200px;margin-inline:auto}section{padding-block:clamp(60px,9vw,110px)}
.pv{background:#111;color:#ddd;text-align:center;font-size:.8rem;padding:8px 14px}.pv a{color:#fff;font-weight:700}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:56px;padding:0 26px;font-weight:700;text-decoration:none;border:0;cursor:pointer;transition:transform .3s cubic-bezier(.34,1.45,.64,1),filter .2s}
.btn:hover{transform:translateY(-3px);filter:brightness(1.07)}.btn svg{width:19px;height:19px}
.call{background:var(--call);color:var(--on-call)}.quote{background:var(--accent);color:var(--on-accent)}
.rv{opacity:0;translate:0 34px;transition:opacity .9s cubic-bezier(.2,.7,.1,1),translate .9s cubic-bezier(.2,.7,.1,1);transition-delay:var(--d,0ms)}.rv.in{opacity:1;translate:0 0}
.w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}.w>span{display:inline-block;transform:translateY(110%);transition:transform 1s cubic-bezier(.2,.7,.1,1);transition-delay:calc(var(--i)*60ms + 150ms)}.in .w>span{transform:none}
.proof{display:grid;grid-template-columns:repeat(4,1fr);gap:0}.proof div{padding:8px 20px}.proof b{display:block;font-family:var(--display);font-size:clamp(1.8rem,3.6vw,2.8rem);line-height:1}.proof span{color:var(--mut);font-size:.92rem}
@media(max-width:760px){.proof{grid-template-columns:1fr 1fr;row-gap:18px}}
.gal{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:12px;scrollbar-width:thin}
.gal figure{margin:0;flex:none;width:min(78vw,380px);scroll-snap-align:start}.gal img{width:100%;aspect-ratio:4/5;object-fit:cover;transition:transform .8s cubic-bezier(.2,.7,.1,1)}
.gal figure:hover img{transform:scale(1.05)}.gal .ph{overflow:hidden}.gal figcaption{font-size:.9rem;color:var(--mut);margin-top:10px}
.bar{display:none}@media(max-width:820px){body{padding-bottom:84px}.bar{display:grid;grid-template-columns:1.2fr 1fr;gap:8px;position:fixed;left:0;right:0;bottom:0;z-index:60;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:var(--brand)}.bar a{min-height:58px;font-size:1rem}}
.note{background:#fff1c7;color:#5e4300;padding:10px 14px;border-radius:8px;font-size:.9rem}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}.rv{opacity:1;translate:none}.w>span{transform:none}}
`;

const STYLE = {
  b: `
.hdr{display:flex;align-items:center;gap:24px;height:84px}.hdr img{height:60px;background:var(--brand);padding:6px 10px;border-radius:999px}
.hdr nav{display:flex;gap:26px;margin-left:auto;font-weight:500}.hdr nav a{text-decoration:none;color:var(--mut)}.hdr nav a:hover{color:var(--fg)}
.btn{border-radius:999px}
.hero{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(30px,6vw,80px);align-items:center;padding-block:clamp(30px,6vw,70px) clamp(60px,8vw,100px)}
.eyebrow{font-size:.82rem;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);font-weight:700}
.hero h1{font-size:clamp(2.7rem,6.2vw,5.4rem);margin:18px 0 22px}.hero h1 i{color:var(--brand);font-style:italic}
.hero .sub{font-size:1.15rem;color:var(--mut);max-width:44ch}.cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.arch{border-radius:999px 999px 18px 18px;overflow:hidden;aspect-ratio:4/5;box-shadow:0 40px 80px -40px rgba(29,58,74,.55)}
.arch img{width:100%;height:100%;object-fit:cover;animation:kb 14s ease-in-out infinite alternate}@keyframes kb{from{transform:scale(1.12)}to{transform:scale(1)}}
.ticks{display:flex;gap:18px;flex-wrap:wrap;margin-top:26px;color:var(--mut);font-size:.95rem}.ticks span::before{content:"— ";color:var(--accent)}
.proofb{background:var(--bg2);padding-block:34px}.proof div{border-left:1px solid var(--line)}.proof div:first-child{border:0}.proof b{color:var(--brand);font-weight:500}
h2{font-size:clamp(2.2rem,4.6vw,3.6rem);font-weight:500}.lede{color:var(--mut);max-width:50ch;margin-top:14px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:34px 22px;margin-top:44px}
.card{text-decoration:none;display:grid;gap:12px}.card .ph{overflow:hidden;border-radius:14px;aspect-ratio:4/3}.card img{width:100%;height:100%;object-fit:cover;transition:transform .9s cubic-bezier(.2,.7,.1,1)}
.card:hover img{transform:scale(1.06)}.card h3{font-size:1.55rem;font-weight:500}.card p{color:var(--mut);font-size:.96rem}.card .more{color:var(--brand);font-weight:700;font-size:.92rem}
@media(max-width:900px){.grid{grid-template-columns:1fr 1fr}}@media(max-width:560px){.grid{grid-template-columns:1fr;gap:26px}}
.gal figure img{border-radius:14px}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:40px;list-style:none;padding:0}.steps li{border-top:1px solid var(--line);padding-top:20px}
.steps .n{font-family:var(--display);font-size:3rem;color:var(--accent);font-style:italic;line-height:1}.steps h3{font-size:1.6rem;font-weight:500;margin:10px 0 6px}.steps p{color:var(--mut)}
@media(max-width:760px){.steps{grid-template-columns:1fr}}
.end{background:var(--brand);color:var(--on-brand);text-align:center}.end h2{color:var(--on-brand)}.end .lede{color:#c5d0d5;margin-inline:auto}.end .cta{justify-content:center}.end .call{background:#f7f4ee;color:var(--brand)}
.foot{background:#16262f;color:#aab7bd;padding-block:40px;font-size:.92rem}.foot img{height:60px;margin-bottom:10px}
@media(max-width:900px){.hero{grid-template-columns:1fr}.arch{max-width:520px;aspect-ratio:1/1;order:-1}.hdr nav{display:none}}
@media(max-width:820px){.bar .call{background:#f7f4ee;color:var(--brand)}}
`,
  c: `
.top{background:var(--brand);color:#fff}.hdr{display:flex;align-items:center;gap:22px;height:80px}.hdr img{height:60px}
.hdr nav{display:flex;gap:24px;margin-left:auto;font:800 1rem/1 var(--display);text-transform:uppercase;letter-spacing:.06em}.hdr nav a{text-decoration:none}.hdr nav a:hover{color:var(--accent)}
.btn{border-radius:4px;font-family:var(--display);font-size:1.15rem;text-transform:uppercase;letter-spacing:.04em;font-weight:800}
.hero{position:relative;background:var(--brand);color:#fff;padding-block:0 clamp(40px,6vw,70px)}
.frame{position:relative;border:10px solid var(--brand);outline:3px solid var(--accent);outline-offset:-14px;overflow:hidden;aspect-ratio:16/7;max-height:46vh;width:100%}
.frame img{width:100%;height:100%;object-fit:cover;animation:kb 16s ease-in-out infinite alternate}@keyframes kb{from{transform:scale(1.14)}to{transform:scale(1)}}
.hero h1{font-size:clamp(3.2rem,8.4vw,7.4rem);line-height:.86;margin-top:-.5em;position:relative;z-index:2;text-shadow:0 6px 30px rgba(0,0,0,.4)}
.hero h1 mark{background:var(--accent);color:var(--on-accent);padding:0 .12em;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.hero .sub{font-size:1.2rem;color:#d6d6d6;max-width:50ch;margin-top:20px}.cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
.hero .quote{background:#fff;color:#0f0f0f}
.stripe{height:18px;background:repeating-linear-gradient(-45deg,var(--accent) 0 18px,var(--brand) 18px 36px)}
.proofb{background:var(--accent);padding-block:26px}.proof div{border-left:3px solid var(--brand)}.proof div:first-child{border:0;padding-left:0}.proof b{font-weight:900}.proof span{color:#2a2618;font-weight:600}
h2{font-size:clamp(2.6rem,7vw,5.4rem);font-weight:900;text-transform:uppercase;line-height:.9}.lede{color:var(--mut);max-width:50ch;margin-top:14px;font-size:1.08rem}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);border-top:3px solid var(--line);border-left:3px solid var(--line);margin-top:40px}
.tile{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:230px;padding:22px;border-right:3px solid var(--line);border-bottom:3px solid var(--line);text-decoration:none;overflow:hidden;isolation:isolate;background:var(--bg)}
.tile img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;opacity:0;transform:scale(1.15);transition:opacity .5s,transform .9s cubic-bezier(.2,.7,.1,1)}
.tile::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(transparent 30%,rgba(0,0,0,.85));opacity:0;transition:opacity .5s}
.tile .n{margin-bottom:auto;padding-bottom:18px;font:900 2.6rem/1 var(--display);color:var(--fg);transition:color .3s}
.tile h3{font-size:2rem;font-weight:900;text-transform:uppercase;line-height:.95;transition:color .3s}.tile p{font-size:.95rem;color:var(--mut);margin-top:6px;transition:color .3s}
.tile:hover img{opacity:1;transform:none}.tile:hover::after{opacity:1}.tile:hover h3,.tile:hover p{color:#fff}.tile:hover .n{color:var(--accent)}
@media(hover:none){.tile img{opacity:.22;transform:none}}
@media(max-width:900px){.tiles{grid-template-columns:1fr 1fr}.tile{min-height:190px}.tile h3{font-size:1.6rem}}@media(max-width:520px){.tiles{grid-template-columns:1fr}.tile{min-height:150px}}
.dark{background:var(--brand);color:#fff}.dark .lede{color:#bdbdbd}
.gal figure img{border:3px solid #fff}.gal figcaption{color:#cfcfcf;font-weight:600}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin-top:40px;list-style:none;padding:0;border:3px solid var(--line)}.steps li{padding:26px;border-left:3px solid var(--line)}.steps li:first-child{border-left:0}
.steps .n{font:900 4.4rem/1 var(--display);color:var(--accent);-webkit-text-stroke:2px var(--brand)}.steps h3{font-size:1.9rem;font-weight:900;text-transform:uppercase;margin:8px 0}.steps p{color:var(--mut)}
@media(max-width:760px){.steps{grid-template-columns:1fr}.steps li{border-left:0;border-top:3px solid var(--line)}.steps li:first-child{border-top:0}}
.end{background:var(--accent);text-align:center}.end .lede{color:#2a2618;margin-inline:auto}.end .cta{justify-content:center}.end .call{background:var(--brand);color:var(--accent)}.end .quote{background:#fff;color:var(--brand)}
.foot{background:#000;color:#9a9a9a;padding-block:40px;font-size:.92rem}.foot img{height:64px;margin-bottom:10px}
@media(max-width:900px){.hdr nav{display:none}.frame{aspect-ratio:4/3.4}}
@media(max-width:820px){.bar{background:#000;border-top:4px solid var(--accent)}.bar .quote{background:#fff;color:#000}}
`,
};

function page(id) {
  const o = OPTIONS[id], root = '../../';
  const split = (t) => { let i = 0; return t.replace(/(<[^>]+>)|([^<\s]+)/g, (m, tag, word) => tag ? tag : `<span class="w"><span style="--i:${i++}">${word}</span></span>`); };
  const h1 = id === 'b' ? split('Custom millwork, <i>made for your home</i> in the Okanagan')
    : split('Custom millwork <mark>&amp; finishing</mark> carpentry');
  const svcB = SVC.map((c, i) => `<a class="card rv" style="--d:${(i % 3) * 90}ms" href="${root}services/${c.slug}/"><span class="ph"><img src="${root}${thumb(c)}" alt="" loading="lazy"></span><h3>${esc(c.name)}</h3><p>${c.text}</p><span class="more">See the work &rarr;</span></a>`).join('');
  const svcC = SVC.map((c, i) => `<a class="tile rv" style="--d:${(i % 3) * 80}ms" href="${root}services/${c.slug}/"><img src="${root}${thumb(c)}" alt="" loading="lazy"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(c.name)}</h3><p>${c.text}</p></a>`).join('');
  const gal = FEAT.map((p, i) => `<figure class="rv" style="--d:${Math.min(i, 4) * 80}ms"><div class="ph"><img src="${root}${p.thumb}" alt="${esc(p.cap)}" loading="lazy"></div><figcaption>${esc(p.cap)}</figcaption></figure>`).join('');
  const proof = `<div class="proof wrap"><div class="rv"><b>30+</b><span>Years in the trade</span></div><div class="rv" style="--d:80ms"><b>2003</b><span>Family business since</span></div><div class="rv" style="--d:160ms"><b>Free</b><span>Quotes &amp; design meetings</span></div><div class="rv" style="--d:240ms"><b>1 yr</b><span>Warranty on every project</span></div></div>`;
  const steps = `<ol class="steps"><li class="rv"><span class="n">01</span><h3>Free design meeting</h3><p>We look at the space, measure and talk ideas. You get a free quote.</p></li><li class="rv" style="--d:100ms"><span class="n">02</span><h3>We build it</h3><p>Built to your design and your room's exact measurements.</p></li><li class="rv" style="--d:200ms"><span class="n">03</span><h3>We install it</h3><p>Fitted and finished, demo to clean-up. 1-year warranty.</p></li></ol>`;
  const ctas = `<a class="btn call" href="${TEL}">${PHONE_SVG}Call ${PHONE}</a><a class="btn quote" href="${root}#quote">Get a free quote &rarr;</a>`;
  const hero = id === 'b'
    ? `<header class="band"><div class="wrap hdr"><img src="${root}logo-light.png" alt="Imperial Custom Millwork"><nav><a href="#services">Services</a><a href="#work">Our work</a><a href="#process">Process</a><a href="${TEL}">${PHONE}</a></nav></div></header>
<div class="band"><div class="wrap hero"><div><p class="eyebrow rv">Family-owned · Est. 2003</p><h1 class="rv">${h1}</h1><p class="sub rv" style="--d:400ms">Kitchens, built-ins, wine rooms, ceilings and more. Designed, built and installed by one family team.</p><div class="cta rv" style="--d:500ms">${ctas}</div><p class="ticks rv" style="--d:600ms"><span>Free quotes</span><span>Design meetings</span><span>1-year warranty</span></p></div><div class="arch rv"><img src="${root}photos/lake-1.jpg" alt="Fluted cabinet with a hidden pop-up TV overlooking Okanagan Lake"></div></div></div>`
    : `<div class="top band"><div class="wrap hdr"><img src="${root}logo-light.png" alt="Imperial Custom Millwork"><nav><a href="#services">Services</a><a href="#work">Work</a><a href="#process">Process</a><a href="${TEL}" style="color:var(--accent)">${PHONE}</a></nav></div></div>
<div class="hero band"><div class="wrap"><div class="frame"><img src="${root}photos/beams-2.jpg" alt="Timber truss with black steel brackets"></div><h1 class="rv">${h1}</h1><p class="sub rv" style="--d:400ms">Kitchens, built-ins, wine rooms, ceilings and more across the Okanagan. Family-owned since 2003.</p><div class="cta rv" style="--d:500ms">${ctas}</div></div></div><div class="stripe"></div>`;
  const darkWork = id === 'c' ? ' dark' : '';
  return `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Option ${id.toUpperCase()}: ${o.name} | Imperial Custom Millwork</title><meta name="robots" content="noindex, nofollow">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${o.fontUrl}">
<style>:root{${o.vars}}${BASE_CSS}${STYLE[id]}</style></head><body>
<div class="pv">Design option ${id.toUpperCase()}: <b>${o.name}</b> · <a href="../">Compare all 3 options</a></div>
${hero}
<div class="proofb band">${proof}</div>
<section class="band" id="services"><div class="wrap"><h2 class="rv">Services</h2><p class="lede rv">New builds and renovations. Homeowners, builders and designers.</p>${id === 'b' ? `<div class="grid">${svcB}</div>` : `<div class="tiles">${svcC}</div>`}</div></section>
<section class="band${darkWork}" id="work" style="${id === 'b' ? 'background:var(--bg2)' : ''}"><div class="wrap"><h2 class="rv">Recent projects</h2><p class="lede rv">Real jobs, real photos. Swipe to see more.</p><div class="gal" style="margin-top:34px">${gal}</div></div></section>
<section class="band" id="process"><div class="wrap"><h2 class="rv">How a project works</h2>${steps}</div></section>
<section class="end band"><div class="wrap"><h2 class="rv">Tell us about your project</h2><p class="lede rv">Fastest: call us. Or get a free quote in 4 quick steps.</p><div class="cta rv" style="--d:120ms">${ctas}</div></div></section>
<footer class="foot band"><div class="wrap"><img src="${root}logo-light.png" alt="Imperial Custom Millwork"><p>Imperial Custom Millwork Ltd. · Family-owned since 2003 · Serving the Okanagan</p><p><a href="${TEL}">${PHONE}</a> · imperialfinishingltd@hotmail.com</p></div></footer>
<nav class="bar" aria-label="Contact"><a class="btn call" href="${TEL}">${PHONE_SVG}Call now</a><a class="btn quote" href="${root}#quote">Free quote</a></nav>
<script>(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('.rv').forEach(function(el){io.observe(el)})})();</script>
</body></html>`;
}

function index() {
  const card = (id) => {
    const o = OPTIONS[id];
    return `<article class="opt rv">
  <div class="shots"><a href="${o.href}"><img class="d" src="img/${id}-desktop.jpg" alt="Option ${id.toUpperCase()} on desktop" loading="lazy"></a><a href="${o.href}"><img class="m" src="img/${id}-mobile.jpg" alt="Option ${id.toUpperCase()} on a phone" loading="lazy"></a></div>
  <div class="meta">
    <p class="k">Option ${id.toUpperCase()} · ${o.status}</p>
    <h2 style="font-family:${o.display};${o.displayCss}">${o.name}</h2>
    <p class="t">${o.tag}</p>
    <div class="sw">${o.swatches.map(([n, c]) => `<span><i style="background:${c}"></i>${n}<small>${c}</small></span>`).join('')}</div>
    <p class="f"><b>Fonts:</b> ${o.fonts.join(' + ')}</p>
    <a class="go" href="${o.href}">Open option ${id.toUpperCase()} &rarr;</a>
  </div>
</article>`;
  };
  return `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Website design options | Imperial Custom Millwork</title><meta name="robots" content="noindex, nofollow">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Atkinson+Hyperlegible+Next:wght@400;700&family=Newsreader:opsz,wght@6..72,500&family=Barlow+Condensed:wght@900&display=swap">
<style>
*{box-sizing:border-box}body{margin:0;background:#f3eee4;color:#1a1d1b;font:400 17px/1.6 "Atkinson Hyperlegible Next",system-ui,sans-serif;overflow-x:hidden}img{max-width:100%;display:block}
.wrap{max-width:1180px;margin-inline:auto;padding-inline:max(18px,env(safe-area-inset-left))}
header{background:#161917;color:#f3efe7;padding:40px 0 46px}header img{height:64px;margin-bottom:18px}
h1{font:800 clamp(2rem,5vw,3.4rem)/1.05 "Archivo",sans-serif;font-stretch:112%;letter-spacing:-.015em;margin:0}header p{color:#aab0a9;max-width:56ch;margin:12px 0 0}
.how{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}.how span{background:rgba(243,239,231,.1);border:1px solid rgba(243,239,231,.18);border-radius:999px;padding:6px 12px;font-size:.88rem}
.opt{display:grid;grid-template-columns:1.25fr 1fr;gap:clamp(20px,4vw,48px);align-items:center;padding:clamp(34px,6vw,64px) 0;border-bottom:1px solid #ddd4c4}
.shots{position:relative;padding-bottom:30px}.shots .d{border-radius:12px;box-shadow:0 30px 60px -30px rgba(0,0,0,.5);transition:transform .6s cubic-bezier(.2,.7,.1,1)}
.shots .m{position:absolute;right:-10px;bottom:0;width:26%;border-radius:16px;border:5px solid #161917;box-shadow:0 20px 40px -16px rgba(0,0,0,.6);transition:transform .6s cubic-bezier(.2,.7,.1,1)}
.opt:hover .d{transform:translateY(-6px)}.opt:hover .m{transform:translateY(-12px) rotate(-2deg)}
.k{font:700 .76rem/1.3 "Archivo",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#6a4128;margin:0}
.meta h2{font-size:clamp(2.2rem,5vw,3.4rem);line-height:1;margin:8px 0 10px}.t{margin:0;color:#4f544e}
.sw{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:20px 0}.sw span{display:grid;gap:3px;font-size:.84rem;font-weight:700}.sw i{display:block;height:46px;border-radius:8px;border:1px solid rgba(0,0,0,.12)}.sw small{font-weight:400;color:#6b6f69}
.f{font-size:.92rem;margin:0 0 18px}.go{display:inline-flex;min-height:52px;align-items:center;padding:0 24px;border-radius:999px;background:#161917;color:#fff;text-decoration:none;font-weight:700;transition:transform .3s cubic-bezier(.34,1.45,.64,1)}.go:hover{transform:translateY(-3px)}
.pick{background:#161917;color:#f3efe7;padding:50px 0;text-align:center}.pick h2{font:800 clamp(1.8rem,4vw,2.6rem)/1.1 "Archivo",sans-serif;font-stretch:112%;margin:0 0 10px}.pick p{color:#aab0a9;margin:0}
.pick a{display:inline-flex;margin-top:22px;min-height:56px;align-items:center;padding:0 28px;border-radius:999px;background:#1e5f57;color:#fff;text-decoration:none;font-weight:700}
.rv{opacity:0;translate:0 30px;transition:opacity .9s,translate .9s cubic-bezier(.2,.7,.1,1)}.rv.in{opacity:1;translate:0 0}
@media(max-width:860px){.opt{grid-template-columns:1fr}.shots .m{width:30%;right:6px}}
@media (prefers-reduced-motion:reduce){.rv{opacity:1;translate:none;transition:none}}
</style></head><body>
<header><div class="wrap"><img src="../logo-light.png" alt="Imperial Custom Millwork"><h1>Pick a look for your new website</h1>
<p>Three directions with the same content and your real photos. Open each one on your phone too. Tell Tommy which you like, or mix and match ("B's colours with A's layout").</p>
<div class="how"><span>Same logo, photos and info in all 3</span><span>Works on phones</span><span>Call button always on screen</span><a href="../brand/" style="color:#fff;font-weight:700">See the brand kits &rarr;</a></div></div></header>
<main class="wrap">${['a', 'b', 'c'].map(card).join('\n')}</main>
<section class="pick"><div class="wrap"><h2>Which one feels like Imperial?</h2><p>Text Tommy A, B or C, plus anything you'd change.</p><a href="sms:">Text Tommy your pick</a></div></section>
<script>(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})});document.querySelectorAll('.rv').forEach(function(el){io.observe(el)})})();</script>
</body></html>`;
}


const KIT = {
  a: { words: ['Bold', 'Crafted', 'Direct'], vars: '--bg:#f3eee4;--card:#fffcf6;--fg:#161917;--mut:#5b605a;--brand:#161917;--on-brand:#f3eee4;--accent:#ee6b2f;--on-accent:#170b05;--call:#1e5f57;--on-call:#fff;--display:"Archivo",sans-serif;--body:"Atkinson Hyperlegible Next",sans-serif;--dcss:800;--stretch:115%;--case:none;--radius:999px;--pr:10px;--track:-.015em',
       roles: ['Text and dark sections', 'Page background', 'Wood accent, lines', 'Labels, details', 'Call button', 'Quote button'],
       photo: 'photos/kitchen-3.jpg', card: ['Kitchens &amp; cabinetry', 'Shaker doors to fluted white-oak panels.'], note: 'Ruler ticks and dimension lines as details, grid-paper dark sections.' },
  b: { words: ['Calm', 'Refined', 'Lakeside'], vars: '--bg:#f7f4ee;--card:#fff;--fg:#1c2226;--mut:#5d666b;--brand:#1d3a4a;--on-brand:#f7f4ee;--accent:#b0884f;--on-accent:#fff;--call:#1d3a4a;--on-call:#fff;--display:"Newsreader",serif;--body:"Hanken Grotesk",sans-serif;--dcss:500;--stretch:100%;--case:none;--radius:999px;--pr:18px;--track:-.02em',
       roles: ['Page background', 'Headings, dark sections', 'Soft accent', 'Quote button, details', 'Call button', 'Body text'],
       photo: 'photos/lake-1.jpg', card: ['Entertainment areas', 'Media walls and hidden pop-up TVs.'], note: 'Arch-shaped photos, italic serif for emphasis, lots of white space.' },
  c: { words: ['Loud', 'Tough', 'No-nonsense'], vars: '--bg:#ece5d8;--card:#ece5d8;--fg:#0f0f0f;--mut:#4f4c47;--brand:#0f0f0f;--on-brand:#fff;--accent:#ffc62b;--on-accent:#0f0f0f;--call:#ffc62b;--on-call:#0f0f0f;--display:"Barlow Condensed",sans-serif;--body:"Barlow",sans-serif;--dcss:900;--stretch:100%;--case:uppercase;--radius:4px;--pr:0px;--track:0',
       roles: ['Text, header, footer', 'Page background', 'Call button, highlights', 'Cards on dark', 'Wood accent', 'Lines, small text'],
       photo: 'photos/beams-2.jpg', card: ['Ceiling details &amp; beams', 'Plank ceilings, timber trusses and beams.'], note: 'Thick black borders, hazard stripe, yellow highlighter on key words.' },
};

function brand() {
  const root = '../';
  const kit = (id) => {
    const o = OPTIONS[id], k = KIT[id];
    return `<section class="kit rv" id="${id}" style='${k.vars}'>
  <div class="kh"><p class="k">Brand kit ${id.toUpperCase()}</p><h2 class="disp">${o.name}</h2><p class="words">${k.words.map((w) => `<span>${w}</span>`).join('')}</p><p class="t">${o.tag}</p></div>
  <div class="row logos"><div class="lg dk"><img src="${root}logo-light.png" alt="Logo on dark"></div><div class="lg lt"><img src="${root}logo-dark.png" alt="Logo on light"></div></div>
  <h3 class="sub">Colours</h3>
  <div class="pal">${o.swatches.map(([n, c], i) => `<div><i style="background:${c}"></i><b>${n}</b><small>${c} · ${k.roles[i]}</small></div>`).join('')}</div>
  <h3 class="sub">Type</h3>
  <div class="type"><p class="disp big">Custom millwork in the Okanagan</p><p class="disp mid">Kitchens, built-ins &amp; ceilings</p><p class="body">Body text: Designed, built and installed by one family team. Free quotes and design meetings. 1-year warranty.</p><p class="fn"><b>Headings:</b> ${o.fonts[0]} &nbsp;·&nbsp; <b>Body:</b> ${o.fonts[1]}</p></div>
  <h3 class="sub">Buttons &amp; card</h3>
  <div class="row ui"><div class="btns"><a class="b call" href="${TEL}">${PHONE_SVG}Call ${PHONE}</a><a class="b quote" href="${root}#quote">Get a free quote &rarr;</a></div>
  <div class="card"><div class="ph"><img src="${root}${k.photo.replace('photos/', 'photos/t/')}" alt=""></div><p class="disp cardh">${k.card[0]}</p><p class="cardp">${k.card[1]}</p></div></div>
  <p class="nt"><b>Details:</b> ${k.note}</p>
  <a class="go" href="${o.href.replace(/^\.\.\//, '../').replace(/^([bc])\//, '../options/$1/')}">See it as a website &rarr;</a>
</section>`;
  };
  return `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Brand kits | Imperial Custom Millwork</title><meta name="robots" content="noindex, nofollow">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Atkinson+Hyperlegible+Next:wght@400;700&family=Newsreader:ital,opsz,wght@0,6..72,500;1,6..72,500&family=Hanken+Grotesk:wght@400;700&family=Barlow+Condensed:wght@800;900&family=Barlow:wght@400;700&display=swap">
<style>
*{box-sizing:border-box}body{margin:0;background:#e9e6e0;color:#1a1d1b;font:400 17px/1.6 "Atkinson Hyperlegible Next",system-ui,sans-serif;overflow-x:hidden}img{max-width:100%;display:block}p,h2,h3{margin:0}
.wrap{max-width:1100px;margin-inline:auto;padding-inline:max(16px,env(safe-area-inset-left))}
header{background:#161917;color:#f3efe7;padding:34px 0 40px}header h1{font:800 clamp(2rem,5vw,3.2rem)/1.05 "Archivo",sans-serif;font-stretch:112%;margin:0}header p{color:#aab0a9;margin-top:10px;max-width:56ch}
.jump{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}.jump a{color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:7px 14px;font-weight:700;font-size:.92rem}.jump a:hover{background:#fff;color:#161917}
.kit{background:var(--bg);color:var(--fg);font-family:var(--body);border-radius:20px;padding:clamp(22px,4vw,48px);margin:28px 0;box-shadow:0 30px 60px -40px rgba(0,0,0,.45);scroll-margin-top:16px}
.disp{font-family:var(--display);font-weight:var(--dcss);font-stretch:var(--stretch);text-transform:var(--case);letter-spacing:var(--track);line-height:1}
.k{font-size:.78rem;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--mut)}.kh h2{font-size:clamp(2.6rem,7vw,4.6rem);margin:6px 0 12px}
.words{display:flex;gap:8px;flex-wrap:wrap}.words span{background:var(--brand);color:var(--on-brand);padding:4px 12px;border-radius:var(--radius);font-weight:700;font-size:.88rem}.t{color:var(--mut);margin-top:12px;max-width:60ch}
.sub{font-family:var(--body);font-size:.8rem;letter-spacing:.16em;text-transform:uppercase;color:var(--mut);margin:34px 0 14px;padding-top:16px;border-top:1px solid rgba(0,0,0,.12)}
.row{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:26px}.lg{border-radius:14px;display:grid;place-items:center;padding:26px;min-height:170px}.lg img{max-height:120px;width:auto}.dk{background:var(--brand)}.lt{background:#fff;border:1px solid rgba(0,0,0,.08)}
.pal{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}.pal div{display:grid;gap:4px;min-width:0}.pal i{display:block;aspect-ratio:1/1.1;border-radius:12px;border:1px solid rgba(0,0,0,.12)}.pal b{font-size:.92rem}.pal small{font-size:.78rem;color:var(--mut);line-height:1.35}
.type .big{font-size:clamp(2.2rem,5.6vw,4rem)}.type .mid{font-size:clamp(1.5rem,3vw,2.2rem);margin-top:14px;color:var(--brand)}.type .body{margin-top:14px;max-width:60ch}.fn{margin-top:14px;font-size:.9rem;color:var(--mut)}
.ui{align-items:center;margin-top:0}.btns{display:grid;gap:12px;justify-items:start}
.b{display:inline-flex;align-items:center;gap:10px;min-height:54px;padding:0 24px;border-radius:var(--radius);font-weight:700;text-decoration:none;font-family:var(--body);transition:transform .3s cubic-bezier(.34,1.45,.64,1)}.b:hover{transform:translateY(-3px)}.b svg{width:18px;height:18px}
.call{background:var(--call);color:var(--on-call)}.quote{background:var(--accent);color:var(--on-accent)}
.card{background:var(--card);border-radius:var(--pr);overflow:hidden}
.card{box-shadow:0 20px 40px -26px rgba(0,0,0,.5)}.card .ph{aspect-ratio:16/10;overflow:hidden}.card img{width:100%;height:100%;object-fit:cover;transition:transform .8s}.card:hover img{transform:scale(1.06)}.cardh{font-size:1.5rem;padding:16px 18px 4px}.cardp{padding:0 18px 18px;color:var(--mut);font-size:.95rem}
#c .card{border:3px solid #0f0f0f}#c .quote{background:#fff;color:#0f0f0f;border:3px solid #0f0f0f}#b .card .ph{border-radius:999px 999px 0 0}
.nt{margin-top:24px;color:var(--mut)}.go{display:inline-flex;margin-top:18px;min-height:50px;align-items:center;padding:0 22px;border-radius:var(--radius);background:var(--brand);color:var(--on-brand);text-decoration:none;font-weight:700}
.pick{text-align:center;padding:30px 0 60px}.pick a{display:inline-flex;min-height:54px;align-items:center;padding:0 26px;border-radius:999px;background:#161917;color:#fff;text-decoration:none;font-weight:700;margin:6px}
.rv{opacity:0;translate:0 30px;transition:opacity .9s,translate .9s cubic-bezier(.2,.7,.1,1)}.rv.in{opacity:1;translate:0 0}
@media(max-width:760px){.pal{grid-template-columns:repeat(3,minmax(0,1fr))}.row{grid-template-columns:1fr}.lg{min-height:140px}}
@media (prefers-reduced-motion:reduce){.rv{opacity:1;translate:none;transition:none}}
</style></head><body>
<header><div class="wrap"><img src="${root}logo-light.png" alt="Imperial Custom Millwork" style="height:60px;margin-bottom:16px"><h1>Brand kits</h1><p>Three looks for Imperial: colours, fonts, buttons and photo style. Pick the one that feels most like you, or mix and match.</p>
<nav class="jump"><a href="#a">A · Shop Drawing</a><a href="#b">B · Lakeside</a><a href="#c">C · Workshop</a><a href="${root}options/">See them as websites</a></nav></div></header>
<main class="wrap">${['a', 'b', 'c'].map(kit).join('\n')}
<div class="pick"><p style="margin-bottom:10px">Text Tommy A, B or C, plus anything you'd change.</p><a href="sms:">Text Tommy your pick</a><a href="${root}options/">Compare the websites</a></div></main>
<script>(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -5% 0px'});document.querySelectorAll('.rv').forEach(function(el){io.observe(el)})})();</script>
</body></html>`;
}

module.exports = { page, index, brand };
