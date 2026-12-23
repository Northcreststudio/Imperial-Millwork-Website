#!/usr/bin/env node
/* Builds the static site from src/. Run: node build.js
   Output (committed, served as-is by Netlify): index.html, services/index.html, services/<slug>/index.html, assets/data.js
   No dependencies. */
const fs = require('fs');
const path = require('path');
const { CATS, PHOTOS } = require('./src/data.js');
const SERVICES = require('./src/services.js');

// Set to the live domain at launch (e.g. 'https://www.example.ca'). While empty, canonical URLs and
// absolute-URL structured data are left out. Pages stay noindex while PREVIEW is true.
const SITE_URL = '';
const PREVIEW = true;

const PHONE = '403-860-5069', TEL = 'tel:+14038605069', EMAIL = 'imperialfinishingltd@hotmail.com';
const FONTS = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Atkinson+Hyperlegible+Next:wght@400;700&display=swap';
const part = (n) => fs.readFileSync(path.join(__dirname, 'src/partials', n), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const NOUN = { kitchens: 'kitchen', vanities: 'vanity', wine: 'wine room', ceilings: 'ceiling', walls: 'feature wall', entertainment: 'media wall', furniture: 'built-in', closets: 'closet or mudroom', offices: 'office', sports: 'sports room' };
const byId = Object.fromEntries(CATS.map((c) => [c.id, c]));
const photo = (p) => { const f = p[0].replace('../', ''); return { full: p[0].startsWith('../') ? f : 'photos/' + f, thumb: 'photos/t/' + f, cap: p[2], cat: p[1] }; };
const coverPhoto = (c) => { const f = c.cover && c.cover.replace('photos/', ''); const p = PHOTOS.find((x) => x[0] === f); return p ? photo(p) : null; };
const PHONE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><use href="#i-phone"/></svg>';
const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
const ARROW_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

function business() {
  const b = {
    '@type': 'HomeAndConstructionBusiness',
    '@id': (SITE_URL || '') + '/#business',
    name: 'Imperial Custom Millwork Ltd.',
    description: 'Family-owned and operated finishing carpentry and custom millwork company serving the Okanagan, with over 30 years of experience. Free quotes and design meetings, and a one-year warranty on every project.',
    telephone: '+1-403-860-5069',
    email: EMAIL,
    foundingDate: '2003',
    areaServed: { '@type': 'Place', name: 'Okanagan, British Columbia' },
    knowsAbout: CATS.map((c) => c.name),
  };
  if (SITE_URL) { b.url = SITE_URL + '/'; b.logo = SITE_URL + '/logo-dark.png'; b.image = SITE_URL + '/photos/lake-1.jpg'; }
  return b;
}
const jsonld = (graph) => '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) + '</script>';

function head({ root, title, desc, urlPath, preload, ld, brand }) {
  return `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${PREVIEW ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
${SITE_URL ? `<link rel="canonical" href="${SITE_URL}/${urlPath}">\n<meta property="og:url" content="${SITE_URL}/${urlPath}">` : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Imperial Custom Millwork">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${SITE_URL && preload ? `<meta property="og:image" content="${SITE_URL}/${preload.full}">` : ''}
<meta name="theme-color" content="${brand ? brand.ink : '#161917'}">
<meta name="format-detection" content="telephone=no">
<link rel="icon" href="${root}logo-dark.png">
${preload ? `<link rel="preload" as="image" href="${root}${preload.thumb}" imagesrcset="${root}${preload.thumb} 640w, ${root}${preload.full} 1206w" imagesizes="100vw" fetchpriority="high">` : ''}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${root}assets/taste/font.css">
<link rel="stylesheet" href="${root}assets/site.css">${brand && brand.css ? `\n<link rel="stylesheet" href="${brand.fonts}">\n<link rel="stylesheet" href="${root}assets/brands/${brand.css}">` : ''}
<script>document.documentElement.classList.add('js');</script>
${jsonld(ld)}
</head>
<body class="has-hero" data-root="${root}">
<a class="skip" href="#main">Skip to content</a>
${brand ? brand.banner : PREVIEW ? '<div class="preview">Website preview for <b>Imperial Custom Millwork Ltd.</b></div>' : ''}
`.replace(/\n{2,}/g, '\n');
}

function header(root, home) {
  const h = (a) => (home ? '#' + a : root + '#' + a);
  return `<div class="topbar band">
  <div class="wrap">
    <span>Family-owned since 2003 · Serving the Okanagan</span>
    <a href="${TEL}">${PHONE}</a>
    <a href="mailto:${EMAIL}">${EMAIL}</a>
  </div>
</div>
<header class="site band" id="hdr">
  <div class="wrap hdr">
    <a class="brand" href="${home ? '#top' : root || './'}" aria-label="Imperial Custom Millwork, home">
      <img src="${root}logo-light.png" width="648" height="502" alt="Imperial Custom Millwork">
    </a>
    <nav class="main" aria-label="Main">
      <a href="${home ? '#services' : root + 'services/'}">Services</a>
      <a href="${h('work')}">Our Work</a>
      <a href="${h('faq')}">Questions</a>
      <a href="${h('contact')}">Contact</a>
    </nav>
    <a class="hdr-phone" href="${TEL}">${PHONE_SVG}${PHONE}</a>
    <a class="btn btn-quote" href="${h('contact')}" data-quote data-src="header" data-magnet>Free quote</a>
    <a class="hdr-call" href="${TEL}" aria-label="Call ${PHONE}">${PHONE_SVG}Call</a>
    <button class="hdr-menu" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span><span></span></button>
  </div>
  <div class="progress" id="progress"></div>
</header>
<div class="mnav" id="mnav" hidden>
  <nav aria-label="Menu">
    <a href="${home ? '#services' : root + 'services/'}" style="--i:0">Services</a>
    <a href="${h('work')}" style="--i:1">Our Work</a>
    <a href="${h('faq')}" style="--i:2">Questions</a>
    <a href="${h('contact')}" style="--i:3">Contact</a>
  </nav>
  <div class="mnav-act" style="--i:4">
    <a class="mnav-call" href="${TEL}">${PHONE_SVG}Call ${PHONE}</a>
    <button class="mnav-quote" type="button" data-quote data-src="menu">Free quote</button>
    <a class="mnav-mail" href="mailto:${EMAIL}">${EMAIL}</a>
  </div>
</div>
`;
}

function footer(root) {
  const links = CATS.map((c) => `<li><a href="${root}services/${c.slug}/">${esc(c.name)}</a></li>`).join('');
  return `<footer class="site band">
  <div class="wrap foot">
    <div>
      <img src="${root}logo-light.png" width="648" height="502" alt="Imperial Custom Millwork" loading="lazy">
      <p class="foot-h">Imperial Custom Millwork Ltd.</p>
      <p>Family-owned since 2003 · Serving the Okanagan</p>
      <p style="margin-top:10px"><a href="${TEL}">${PHONE}</a><br><a href="mailto:${EMAIL}" style="overflow-wrap:anywhere">${EMAIL}</a></p>
    </div>
    <nav class="svcs" aria-label="Services"><p class="foot-h">Services</p><ul>${links}</ul></nav>
    <div class="foot-big"><span>Free quotes · Design meetings · 1-year warranty</span><span>&copy; Imperial Custom Millwork Ltd.</span></div>
  </div>
</footer>
`;
}

function tail(root, withLightbox) {
  const fill = (s) => s.replace(/\{\{ROOT\}\}/g, root);
  return [fill(part('dock.html')), part('callbar.html'), part('wizard.html'), withLightbox ? part('lightbox.html') : '', part('sprite.html'),
    '<div class="cursor" aria-hidden="true"><span></span></div>',
    `<script src="${root}assets/data.js"></script>\n<script src="${root}assets/site.js"></script>\n</body>\n</html>\n`].join('\n');
}

// Services as rows (server-rendered so crawlers see every link). Floating preview images are added by site.js.
function svcList(root, ids) {
  return `<ul class="svc-list" data-stagger data-svc-list>
        ${ids.map((id, i) => { const c = byId[id]; const t = c.cover ? root + c.cover.replace('photos/', 'photos/t/') : '';
          return `<li class="svc-row" data-reveal><a href="${root}services/${c.slug}/" data-preview="${t}">
          ${t ? `<span class="th"><img src="${t}" alt="" loading="lazy" width="72" height="72"></span>` : '<span class="th none" aria-hidden="true">+</span>'}
          <span class="t">${esc(c.name)}</span>
          <span class="d">${c.text}</span>
        </a></li>`; }).join('\n        ')}
      </ul>`;
}

const STEPS = `<ol class="steps" id="steps" data-stagger>
        <li data-reveal><span class="n">01</span><h3>Free design meeting</h3><p>We look at the space, measure, and talk through ideas. You get a free quote.</p></li>
        <li data-reveal><span class="n">02</span><h3>We build it</h3><p>Built to your design and your room's exact measurements.</p></li>
        <li data-reveal><span class="n">03</span><h3>We install it</h3><p>Fitted and finished, from demo to clean-up. Covered by a 1-year warranty.</p></li>
      </ol>`;
const PROCESS = `<section class="dark grid-paper band" id="process" data-spot>
    <div class="wrap">
      <div class="head" style="margin-bottom:56px">
        <p class="label" data-reveal>Process</p>
        <h2 data-split>How a project works</h2>
      </div>
      ${STEPS}
    </div>
  </section>`;

function ctaEnd(heading, lede, project, src) {
  return `<section class="dark band" id="contact" data-spot data-cta-end>
    <div class="wrap cta-end-in">
      <p class="label" data-reveal>Free quote · Design meeting · 1-year warranty</p>
      <h2 data-split>${heading}</h2>
      <p class="lede" data-reveal>${lede}</p>
      <div class="cta-end-row" data-reveal style="--d:120ms">
        <a class="big-call" href="${TEL}"><span class="ic">${PHONE_SVG}</span><span><b>${PHONE}</b><small>Tap to call for a free quote</small></span></a>
        <a class="btn btn-quote btn-xl" href="#contact" data-quote${project ? ` data-project="${project}"` : ''} data-src="${src}" data-magnet>Start my free quote <span class="arrow" aria-hidden="true">&rarr;</span></a>
      </div>
    </div>
  </section>`;
}

function crumbs(root, trail) {
  const items = [{ name: 'Home', href: root || './' }].concat(trail);
  return `<nav class="crumbs" aria-label="Breadcrumb" data-reveal><ol>${items.map((t, i) => i === items.length - 1
    ? `<li aria-current="page">${esc(t.name)}</li>` : `<li><a href="${t.href}">${esc(t.name)}</a></li>`).join('')}</ol></nav>`;
}
function crumbLd(trail) {
  if (!SITE_URL) return null;
  const items = [{ name: 'Home', url: '/' }].concat(trail);
  return { '@type': 'BreadcrumbList', itemListElement: items.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: SITE_URL + t.url })) };
}

function write(rel, html) {
  const f = path.join(__dirname, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
  console.log('wrote', rel, (html.length / 1024).toFixed(1) + ' KB');
}

/* ---------------- Home (editorial layout) ---------------- */
// Services as an accordion: number, name, plus. Open: short text, service page link, quote button.
function edServices(root) {
  return `<ol class="ed-svc" id="ed-svc">
        ${CATS.map((c, i) => { const t = c.cover ? root + c.cover.replace('photos/', 'photos/t/') : '';
          return `<li data-peek="${t}">
          <h3><button type="button" aria-expanded="false" aria-controls="svc-${c.id}"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t">${esc(c.name)}</span><span class="plus" aria-hidden="true"></span></button></h3>
          <div class="ed-svc-a" id="svc-${c.id}"><div><p>${c.text}</p><p class="ed-svc-links"><a class="ed-link" href="${root}services/${c.slug}/">${esc(c.name)}</a><a class="ed-link" href="#contact" data-quote data-project="${c.id}" data-src="services">Quote this</a></p></div></div>
        </li>`; }).join('\n        ')}
      </ol>`;
}
// Featured photos for the sideways strip. Index matches PHOTOS so the lightbox can open the right one.
function edStrip(root) {
  return PHOTOS.map((p, i) => [p, i]).filter(([p]) => p[3]).map(([p, i], n) => {
    const f = p[0].replace(/^\.\.\//, '');
    const src = p[0].startsWith('../') ? root + f : root + 'photos/t/' + p[0];
    return `<button type="button" class="ed-card" data-photo="${i}" aria-label="View photo: ${esc(p[2])}">
          <span class="ed-card-img"><img src="${src}" alt="" loading="lazy" width="640" height="640"></span>
          <span class="ed-card-t">${esc(p[2])}</span><span class="ed-card-n">${String(n + 1).padStart(2, '0')}</span>
        </button>`;
  }).join('\n        ');
}
function homePage(root, brand) {
  const home = fs.readFileSync(path.join(__dirname, 'src/home.html'), 'utf8')
    .replace(/(src|data-src|href)="(photos\/|logo-|services\/|assets\/)/g, `$1="${root}$2`)
    .replace(/((?:data-)?srcset)="([^"]*)"/g, (m, k, v) => `${k}="${v.replace(/(^|, )photos\//g, `$1${root}photos/`)}"`)
    .replace('<!--ED-SERVICES-->', edServices(root))
    .replace('<!--ED-STRIP-->', edStrip(root));
  const lake = photo(PHOTOS.find((p) => p[0] === 'lake-1.jpg'));
  return (head({ root, urlPath: '', preload: lake, brand,
    title: 'Imperial Custom Millwork | Custom Millwork, Okanagan BC',
    desc: 'Family-owned finishing carpentry and custom millwork in the Okanagan since 2003. Kitchens, built-ins, wine rooms, ceilings and more. Free quotes.',
    ld: [business(), SITE_URL ? { '@type': 'WebSite', name: 'Imperial Custom Millwork', url: SITE_URL + '/' } : null].filter(Boolean) })
    + header(root, true) + home + footer(root) + tail(root, true))
    .replace('<body class="has-hero"', '<body class="has-hero ed-page"')
    .replace('</head>', `<link rel="stylesheet" href="${root}assets/editorial/home.css">\n</head>`)
    .replace('</body>', `<script src="${root}assets/editorial/home.js" defer></script>\n</body>`);
}
const OPT = require('./src/options.js');
write('index.html', homePage('', { ...OPT.BRANDS[0], banner: OPT.banner(OPT.BRANDS[0], '') }));

/* ---------------- Services hub ---------------- */
{
  const root = '../';
  const ld = [business(), {
    '@type': 'ItemList', name: 'Custom millwork services',
    itemListElement: CATS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, ...(SITE_URL ? { url: `${SITE_URL}/services/${c.slug}/` } : {}) })),
  }, crumbLd([{ name: 'Services', url: '/services/' }])].filter(Boolean);
  const hero = coverPhoto(byId.ceilings);
  const main = `<main id="main">
  <section class="hero short band" data-spot data-hero>
    <div class="hero-slides"><img class="on" src="${root}${hero.full}" srcset="${root}${hero.thumb} 640w, ${root}${hero.full} 1206w" sizes="100vw" width="1206" height="1206" alt="${esc(hero.cap)}" fetchpriority="high"></div>
    <div class="wrap hero-in" data-hero-in>
      ${crumbs(root, [{ name: 'Services' }])}
      <h1 data-split>Our <em>services</em></h1>
      <p class="sub" data-reveal style="--d:400ms">Custom millwork and finishing carpentry for every room. New builds and renovations across the Okanagan.</p>
      <div class="cta-row" data-reveal style="--d:520ms">
        <a class="btn btn-call btn-xl" href="${TEL}" data-magnet>${PHONE_SVG}Call ${PHONE}</a>
        <a class="btn btn-quote btn-xl" href="#contact" data-quote data-src="services-hero" data-magnet>Get a free quote <span class="arrow" aria-hidden="true">&rarr;</span></a>
      </div>
    </div>
  </section>
  <div class="ruler" aria-hidden="true" data-ruler></div>
  <section class="band">
    <div class="wrap">
      ${svcList(root, CATS.map((c) => c.id))}
      <p class="note" style="margin-top:28px">Preview note: <span class="confirm">Confirm: trim, baseboards, crown moulding, wainscoting, doors, stairs, range hoods, mantels or floating shelves?</span> Each yes gets its own page.</p>
    </div>
  </section>
  ${PROCESS}
  ${ctaEnd('Tell us about <em>your project</em>', 'Fastest: call us. Or answer 4 quick questions and we\'ll get back to you.', null, 'services-end')}
</main>
`;
  write('services/index.html', head({ root, urlPath: 'services/', preload: hero,
    title: 'Millwork & Finishing Carpentry Services | Imperial Custom Millwork',
    desc: 'Custom kitchens, vanities, wine rooms, plank ceilings and beams, feature walls, media walls, built-in beds, closets and offices. Family-owned, 30+ years. Free quotes in the Okanagan.',
    ld }) + header(root, false) + main + footer(root) + tail(root, false));
}

/* ---------------- Service pages ---------------- */
for (const c of CATS) {
  const s = SERVICES[c.id];
  if (!s) { console.warn('no content for', c.id); continue; }
  const root = '../../';
  const cover = coverPhoto(c);
  const count = PHOTOS.filter((p) => p[1] === c.id).length;
  const faqLd = s.faqs.filter((f) => !/class="confirm"/.test(f.a));
  const ld = [business(), {
    '@type': 'Service', name: c.name, serviceType: c.name, description: strip(s.answer),
    provider: { '@id': (SITE_URL || '') + '/#business' },
    areaServed: { '@type': 'Place', name: 'Okanagan, British Columbia' },
    ...(SITE_URL ? { url: `${SITE_URL}/services/${c.slug}/` } : {}),
    ...(SITE_URL && cover ? { image: `${SITE_URL}/${cover.full}` } : {}),
  }, faqLd.length ? { '@type': 'FAQPage', mainEntity: faqLd.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })) } : null,
  crumbLd([{ name: 'Services', url: '/services/' }, { name: c.name, url: `/services/${c.slug}/` }])].filter(Boolean);

  const main = `<main id="main">
  <section class="hero short band${cover ? '' : ' plain'}" data-spot data-hero>
    ${cover ? `<div class="hero-slides"><img class="on" src="${root}${cover.full}" srcset="${root}${cover.thumb} 640w, ${root}${cover.full} 1206w" sizes="100vw" width="1206" height="1206" alt="${esc(cover.cap)}" fetchpriority="high"></div>` : ''}
    <div class="wrap hero-in" data-hero-in>
      ${crumbs(root, [{ name: 'Services', href: root + 'services/' }, { name: c.name }])}
      <h1 data-split>${s.h1}</h1>
      <p class="sub answer" data-reveal style="--d:400ms">${s.answer}</p>
      <div class="cta-row" data-reveal style="--d:520ms">
        <a class="btn btn-call btn-xl" href="${TEL}" data-magnet>${PHONE_SVG}Call ${PHONE}</a>
        <a class="btn btn-quote btn-xl" href="#contact" data-quote data-project="${c.id}" data-src="service-hero" data-magnet>Get a free quote <span class="arrow" aria-hidden="true">&rarr;</span></a>
      </div>
      ${cover ? `<div class="hero-meta" data-reveal style="--d:700ms" aria-hidden="true"><p class="cap">${esc(cover.cap)}</p></div>` : ''}
    </div>
  </section>
  <div class="ruler" aria-hidden="true" data-ruler></div>

  <section class="band">
    <div class="wrap split">
      <div style="display:grid;gap:22px">
        <p class="label" data-reveal>What we build</p>
        <ul class="checks" data-stagger>
          ${s.builds.map((b) => `<li data-reveal>${CHECK_SVG}<span>${b}</span></li>`).join('\n          ')}
        </ul>
        ${s.note ? `<p class="note">${s.note}</p>` : ''}
      </div>
      <aside class="side-card" data-reveal style="--d:120ms">
        <h3>Free quote for your ${esc(NOUN[c.id])}</h3>
        <dl class="side-facts">
          <div><dt>Since</dt><dd>2003</dd></div>
          <div><dt>Experience</dt><dd>30+ yrs</dd></div>
          <div><dt>Warranty</dt><dd>1 year</dd></div>
          <div><dt>Serving</dt><dd>Okanagan</dd></div>
        </dl>
        <a class="btn btn-call" href="${TEL}">${PHONE_SVG}Call ${PHONE}</a>
        <a class="btn btn-quote" href="#contact" data-quote data-project="${c.id}" data-src="service-aside">Get a free quote <span class="arrow" aria-hidden="true">&rarr;</span></a>
      </aside>
    </div>
  </section>

  ${count ? `<section class="work band" id="work">
    <div class="wrap">
      <div class="head row">
        <div style="display:grid;gap:14px">
          <p class="label" data-reveal>Our work</p>
          <h2 data-split>Recent projects</h2>
        </div>
        <p class="lede" data-reveal>${count} real photo${count > 1 ? 's' : ''}. Tap to see full size.</p>
      </div>
      <div class="gallery" id="gallery" data-cat="${c.id}"></div>
    </div>
  </section>` : ''}

  <section class="band">
    <div class="wrap">
      <div class="head">
        <p class="label" data-reveal>Planning</p>
        <h2 data-split>Things to decide</h2>
      </div>
      <div class="decide-grid" data-stagger>
        ${s.decide.map((d, i) => `<article class="decide" data-reveal data-tilt><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${d.h}</h3><p>${d.p}</p></article>`).join('\n        ')}
      </div>
    </div>
  </section>

  ${PROCESS}

  <section class="band" id="faq">
    <div class="wrap">
      <div class="head">
        <p class="label" data-reveal>FAQ</p>
        <h2 data-split>Quick answers</h2>
      </div>
      <div class="faq" data-stagger>
        ${s.faqs.map((f, i) => `<details data-reveal${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><div class="a"><p>${f.a}</p></div></details>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="band" style="padding-top:0">
    <div class="wrap">
      <div class="head">
        <p class="label" data-reveal>Related</p>
        <h2 data-split>More we build</h2>
      </div>
      ${svcList(root, s.related)}
      <p class="all-link"><a href="${root}services/">See all services <span class="arrow" aria-hidden="true">&rarr;</span></a></p>
    </div>
  </section>

  ${ctaEnd(`Let's talk about your <em>${esc(NOUN[c.id])}</em>`, 'Call for a free quote, or answer 4 quick questions and we\'ll get back to you.', c.id, 'service-end')}
</main>
`;
  write(`services/${c.slug}/index.html`, head({ root, urlPath: `services/${c.slug}/`, preload: cover, title: s.metaTitle, desc: s.metaDesc, ld })
    + header(root, false) + main + footer(root) + tail(root, count > 0));
}

/* ---------------- Browser data ---------------- */
fs.copyFileSync(path.join(__dirname, 'src/data.js'), path.join(__dirname, 'assets/data.js'));
console.log('wrote assets/data.js');

/* ---------------- Brand options for the client (all on the Option A layout) ---------------- */
for (const b of OPT.BRANDS.filter((x) => x.css && x.path)) {
  write(`options/${b.id}/index.html`, homePage('../../', { ...b, banner: OPT.banner(b, '../../') }));
}
write('options/index.html', OPT.index());
write('brand/index.html', OPT.brand());
