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
const part = (n) => fs.readFileSync(path.join(__dirname, 'src/partials', n), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const NOUN = { kitchens: 'kitchen', vanities: 'vanity', wine: 'wine room', ceilings: 'ceiling', walls: 'feature wall', entertainment: 'media wall', furniture: 'built-in', closets: 'closet or mudroom', offices: 'office', sports: 'sports room' };
const byId = Object.fromEntries(CATS.map((c) => [c.id, c]));
const photo = (p) => { const f = p[0].replace('../', ''); return { full: p[0].startsWith('../') ? f : 'photos/' + f, thumb: 'photos/t/' + f, cap: p[2], cat: p[1] }; };
const coverPhoto = (c) => { const f = c.cover && c.cover.replace('photos/', ''); const p = PHOTOS.find((x) => x[0] === f); return p ? photo(p) : null; };
const PHONE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><use href="#i-phone"/></svg>';
const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';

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
    slogan: 'You dream it, we build it.',
  };
  if (SITE_URL) { b.url = SITE_URL + '/'; b.logo = SITE_URL + '/logo-dark.png'; b.image = SITE_URL + '/photos/lake-1.jpg'; }
  return b;
}
function jsonld(graph) { return '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) + '</script>'; }

function head({ root, title, desc, urlPath, preload, ld }) {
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
<meta name="theme-color" content="#14171a">
<meta name="format-detection" content="telephone=no">
<link rel="icon" href="${root}logo-dark.png">
${preload ? `<link rel="preload" as="image" href="${root}${preload.thumb}" imagesrcset="${root}${preload.thumb} 640w, ${root}${preload.full} 1206w" imagesizes="(max-width: 900px) 100vw, 560px" fetchpriority="high">` : ''}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Instrument+Sans:wght@400;600;700&family=IBM+Plex+Mono:wght@500&display=swap">
<link rel="stylesheet" href="${root}assets/site.css">
<script>document.documentElement.classList.add('js');</script>
${jsonld(ld)}
</head>
<body data-root="${root}">
<a class="skip" href="#main">Skip to content</a>
${PREVIEW ? '<div class="preview">Website preview prepared for <b>Cathy Robertson</b> · <b>Imperial Custom Millwork Ltd.</b></div>' : ''}
`.replace(/\n{2,}/g, '\n');
}

function header(root, home) {
  const h = (a) => (home ? '#' + a : root + '#' + a);
  return `<div class="topbar band">
  <div class="wrap">
    <span>Family-owned · Serving the Okanagan</span>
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
      <a href="${h('process')}">Process</a>
      <a href="${h('about')}">About</a>
      <a href="${h('faq')}">FAQ</a>
    </nav>
    <a class="hdr-phone" href="${TEL}">${PHONE_SVG}${PHONE}</a>
    <a class="btn btn-primary" href="${h('contact')}" data-quote data-src="header" data-magnet>Get a Free Quote</a>
    <a class="hdr-call" href="${TEL}" aria-label="Call ${PHONE}">${PHONE_SVG}Call</a>
  </div>
  <div class="progress" id="progress"></div>
</header>
`;
}

function footer(root) {
  const links = CATS.map((c) => `<li><a href="${root}services/${c.slug}/">${esc(c.name)}</a></li>`).join('');
  return `<footer class="site band">
  <div class="wrap foot">
    <div>
      <img src="${root}logo-light.png" width="648" height="502" alt="Imperial Custom Millwork" loading="lazy">
      Imperial Custom Millwork Ltd. · Serving the Okanagan<br>
      <a href="${TEL}">${PHONE}</a> · <a href="mailto:${EMAIL}" style="overflow-wrap:anywhere">${EMAIL}</a>
    </div>
    <nav class="svcs" aria-label="Services"><p class="foot-h">Services</p><ul>${links}</ul></nav>
  </div>
</footer>
`;
}

function tail(root, withLightbox) {
  const fill = (s) => s.replace(/\{\{ROOT\}\}/g, root);
  return [fill(part('dock.html')), part('callbar.html'), part('wizard.html'), withLightbox ? part('lightbox.html') : '', part('sprite.html'),
    `<script src="${root}assets/data.js"></script>\n<script src="${root}assets/site.js"></script>\n</body>\n</html>\n`].join('\n');
}

const MOULDING = `<div class="moulding" aria-hidden="true" data-io>
    <svg viewBox="0 0 1200 26" preserveAspectRatio="none">
      <rect x="0" y="0" width="1200" height="5" fill="#c7cdd3"/><rect x="0" y="5" width="1200" height="2" fill="#8f989f"/>
      <rect x="0" y="7" width="1200" height="7" fill="#e3e7ea"/><rect x="0" y="14" width="1200" height="2" fill="#7d868e"/>
      <rect x="0" y="16" width="1200" height="4" fill="#b8c0c7"/><rect x="0" y="20" width="1200" height="6" fill="#8b4a2b"/>
    </svg>
  </div>`;

const STEPS = `<ol class="steps" id="steps" data-stagger>
        <li data-reveal><span class="n">01</span><h3>Design meeting &amp; free quote</h3><p>We meet to talk through your vision, look at the space and take measurements. You get a free quote before anything is booked.</p></li>
        <li data-reveal><span class="n">02</span><h3>Build</h3><p>Your cabinetry, millwork or feature piece is built to your design, whether it's a new build or a renovation.</p></li>
        <li data-reveal><span class="n">03</span><h3>Install &amp; finish</h3><p>We install, fit and finish everything, from demo to completion. Every project is covered by our one-year warranty.</p></li>
      </ol>`;

function ctaEnd(heading, lede, project, src) {
  return `<section class="contact band cta-end" id="contact" data-spot data-cta-end>
    <div class="wrap cta-end-in">
      <p class="eyebrow" data-reveal>Free quote · Design meeting · One-year warranty</p>
      <h2 data-reveal style="--d:80ms">${heading}</h2>
      <p class="lede" data-reveal style="--d:160ms">${lede}</p>
      <div class="cta-end-row" data-reveal style="--d:220ms">
        <a class="big-call" href="${TEL}"><span class="ic">${PHONE_SVG}</span><span><b>${PHONE}</b><small>Tap to call for a free quote</small></span></a>
        <a class="btn btn-primary btn-xl" href="#contact" data-quote${project ? ` data-project="${project}"` : ''} data-src="${src}" data-magnet>Start my free quote <span class="arrow" aria-hidden="true">&rarr;</span></a>
      </div>
    </div>
  </section>`;
}

function card(c, root) {
  const t = c.cover ? `<a class="ph" href="${root}services/${c.slug}/" tabindex="-1" aria-hidden="true"><img src="${root}${c.cover.replace('photos/', 'photos/t/')}" alt="" loading="lazy" width="640" height="480"></a>` : '';
  return `<article class="svc${c.cover ? '' : ' noimg'}" data-reveal data-tilt>${t}<div class="body"><h3><a href="${root}services/${c.slug}/">${esc(c.name)}</a></h3><p>${c.text}</p>
      <div class="acts"><a class="more-link" href="${root}services/${c.slug}/">Learn more</a><button class="q" type="button" data-quote data-project="${c.id}" data-src="related">Get a quote <span class="arrow" aria-hidden="true">&rarr;</span></button></div></div></article>`;
}

function crumbs(root, trail) {
  const items = [{ name: 'Home', href: root || './' }].concat(trail);
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map((t, i) => i === items.length - 1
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

/* ---------------- Home ---------------- */
{
  const root = '';
  const home = fs.readFileSync(path.join(__dirname, 'src/home.html'), 'utf8');
  const lake = photo(PHOTOS.find((p) => p[0] === 'lake-1.jpg'));
  write('index.html', head({ root, urlPath: '', preload: lake,
    title: 'Imperial Custom Millwork | Custom Millwork, Okanagan BC',
    desc: 'Imperial Custom Millwork Ltd. is a family-owned finishing carpentry and custom millwork company serving the Okanagan, with over 30 years of experience. Free quotes.',
    ld: [business(), SITE_URL ? { '@type': 'WebSite', name: 'Imperial Custom Millwork', url: SITE_URL + '/' } : null].filter(Boolean) })
    + header(root, true) + home + footer(root) + tail(root, true));
}

/* ---------------- Services hub ---------------- */
{
  const root = '../';
  const ld = [business(), {
    '@type': 'ItemList', name: 'Custom millwork services',
    itemListElement: CATS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, ...(SITE_URL ? { url: `${SITE_URL}/services/${c.slug}/` } : {}) })),
  }, crumbLd([{ name: 'Services', url: '/services/' }])].filter(Boolean);
  const main = `<main id="main">
  <section class="hero page-hero band" data-spot data-hero>
    <div class="wrap page-hero-in">
      ${crumbs(root, [{ name: 'Services' }])}
      <p class="eyebrow" data-reveal>What we do · The Okanagan</p>
      <h1 data-split>Custom millwork <em>&amp; finishing carpentry</em></h1>
      <p class="sub answer" data-reveal style="--d:450ms">Imperial Custom Millwork is a family-owned finishing carpentry and custom millwork company serving the Okanagan, with over 30 years of experience. We design, build and install kitchens and cabinetry, vanities, wine rooms, plank ceilings and beams, feature walls, media walls, built-in beds, closets and offices, on new builds and renovations.</p>
      <div class="cta-row" data-reveal style="--d:550ms">
        <a class="btn btn-call" href="${TEL}" data-magnet>${PHONE_SVG}Call ${PHONE}</a>
        <a class="btn btn-primary" href="#contact" data-quote data-src="services-hero" data-magnet>Get a Free Quote <span class="arrow" aria-hidden="true">&rarr;</span></a>
      </div>
    </div>
  </section>
  ${MOULDING}
  <section class="band">
    <div class="wrap">
      <div class="svc-grid" data-stagger>
        ${CATS.map((c) => card(c, root)).join('\n        ')}
      </div>
      <p class="note" style="margin-top:28px">Preview note: <span class="confirm">Confirm: does Imperial also do trim, baseboards, casings, crown moulding, wainscoting, interior doors, stairs, range hoods, mantels or floating shelves?</span> Each one confirmed gets its own page.</p>
    </div>
  </section>
  <section class="process band" id="process" data-spot>
    <div class="wrap">
      <div class="head">
        <p class="eyebrow" data-reveal>How a project works</p>
        <h2 data-reveal style="--d:80ms">From your idea to the final install</h2>
      </div>
      ${STEPS}
    </div>
  </section>
  ${ctaEnd('Tell us about your project', 'The fastest way is a quick call. Or answer four short questions and we\'ll get back to you to set up a design meeting.', null, 'services-end')}
</main>
`;
  write('services/index.html', head({ root, urlPath: 'services/', preload: null,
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
    '@type': 'Service',
    name: c.name,
    serviceType: c.name,
    description: strip(s.answer),
    provider: { '@id': (SITE_URL || '') + '/#business' },
    areaServed: { '@type': 'Place', name: 'Okanagan, British Columbia' },
    ...(SITE_URL ? { url: `${SITE_URL}/services/${c.slug}/` } : {}),
    ...(SITE_URL && cover ? { image: `${SITE_URL}/${cover.full}` } : {}),
  }, faqLd.length ? { '@type': 'FAQPage', mainEntity: faqLd.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })) } : null,
  crumbLd([{ name: 'Services', url: '/services/' }, { name: c.name, url: `/services/${c.slug}/` }])].filter(Boolean);

  const heroMedia = cover ? `<div class="hero-media" data-speed="-0.05">
        <figure class="hero-photo" data-tilt-photo>
          <img src="${root}${cover.full}" srcset="${root}${cover.thumb} 640w, ${root}${cover.full} 1206w" sizes="(max-width: 900px) 100vw, 560px" width="1206" height="1206" alt="${esc(cover.cap)}" fetchpriority="high">
          <span class="glare" aria-hidden="true"></span>
          <figcaption>${esc(cover.cap)}</figcaption>
        </figure>
      </div>` : '';

  const main = `<main id="main">
  <section class="hero band${cover ? '' : ' page-hero'}" data-spot data-hero>
    <div class="wrap ${cover ? 'hero-grid' : 'page-hero-in'}">
      <div class="hero-copy">
        ${crumbs(root, [{ name: 'Services', href: root + 'services/' }, { name: c.name }])}
        <p class="eyebrow" data-reveal>${esc(c.name)} · The Okanagan</p>
        <h1 data-split>${s.h1}</h1>
        <p class="sub answer" data-reveal style="--d:450ms">${s.answer}</p>
        <div class="cta-row" data-reveal style="--d:550ms">
          <a class="btn btn-call" href="${TEL}" data-magnet>${PHONE_SVG}Call ${PHONE}</a>
          <a class="btn btn-primary" href="#contact" data-quote data-project="${c.id}" data-src="service-hero" data-magnet>Get a Free Quote <span class="arrow" aria-hidden="true">&rarr;</span></a>
        </div>
        <ul class="assure" data-reveal style="--d:650ms">
          <li>${CHECK_SVG}Free quotes</li><li>${CHECK_SVG}Design meetings</li><li>${CHECK_SVG}One-year warranty</li>
        </ul>
      </div>
      ${heroMedia}
    </div>
  </section>
  ${MOULDING}

  <section class="band">
    <div class="wrap split">
      <div class="prose">
        ${s.intro.map((p, i) => `<p data-reveal style="--d:${i * 80}ms">${p}</p>`).join('\n        ')}
        <h2 data-reveal>What we build</h2>
        <ul class="checks" data-stagger>
          ${s.builds.map((b) => `<li data-reveal>${CHECK_SVG}<span>${b}</span></li>`).join('\n          ')}
        </ul>
      </div>
      <aside class="side-card" data-reveal="right">
        <p class="eyebrow">Imperial Custom Millwork</p>
        <dl class="side-facts">
          <div><dt>Established</dt><dd>2003</dd></div>
          <div><dt>Experience</dt><dd>30+ years</dd></div>
          <div><dt>Warranty</dt><dd>1 year</dd></div>
          <div><dt>Serving</dt><dd>The Okanagan</dd></div>
        </dl>
        <a class="btn btn-call" href="${TEL}">${PHONE_SVG}Call ${PHONE}</a>
        <a class="btn btn-primary" href="#contact" data-quote data-project="${c.id}" data-src="service-aside">Free quote <span class="arrow" aria-hidden="true">&rarr;</span></a>
        <p class="side-fine">Family-owned and operated. We work with homeowners, builders and designers.</p>
      </aside>
    </div>
  </section>

  ${count ? `<section class="work band" id="work">
    <div class="wrap">
      <div class="head">
        <p class="eyebrow" data-reveal>Our work</p>
        <h2 data-reveal style="--d:80ms">${esc(c.name)}: recent projects</h2>
        <p class="lede" data-reveal style="--d:160ms">${count} photo${count > 1 ? 's' : ''} of finished work across the Okanagan. Tap any photo to see it full size.</p>
      </div>
      <div class="gallery" id="gallery" data-cat="${c.id}"></div>
    </div>
  </section>` : ''}
  ${s.note ? `<div class="band"><div class="wrap"><p class="note" style="margin-block:8px 0">${s.note}</p></div></div>` : ''}

  <section class="band">
    <div class="wrap">
      <div class="head">
        <p class="eyebrow" data-reveal>Planning</p>
        <h2 data-reveal style="--d:80ms">Things to decide at your design meeting</h2>
      </div>
      <div class="decide-grid" data-stagger>
        ${s.decide.map((d, i) => `<article class="decide" data-reveal data-tilt><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${d.h}</h3><p>${d.p}</p></article>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="process band" id="process" data-spot>
    <div class="wrap">
      <div class="head">
        <p class="eyebrow" data-reveal>How a project works</p>
        <h2 data-reveal style="--d:80ms">From your idea to the final install</h2>
      </div>
      ${STEPS}
    </div>
  </section>

  <section class="band" id="faq">
    <div class="wrap">
      <div class="head">
        <p class="eyebrow" data-reveal>FAQ</p>
        <h2 data-reveal style="--d:80ms">${esc(c.name)}: common questions</h2>
      </div>
      <div class="faq" data-stagger>
        ${s.faqs.map((f, i) => `<details data-reveal${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><div class="a"><p>${f.a}</p></div></details>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="band related" style="padding-top:0">
    <div class="wrap">
      <div class="head">
        <p class="eyebrow" data-reveal>Related</p>
        <h2 data-reveal style="--d:80ms">More we build</h2>
      </div>
      <div class="svc-grid" data-stagger>
        ${s.related.map((id) => card(byId[id], root)).join('\n        ')}
      </div>
      <p class="all-link"><a href="${root}services/">See all services <span aria-hidden="true">&rarr;</span></a></p>
    </div>
  </section>

  ${ctaEnd(`Ready to talk about your ${esc(NOUN[c.id] || 'project')}?`, 'Call for a free quote, or answer four short questions and we\'ll get back to you to set up a design meeting.', c.id, 'service-end')}
</main>
`;
  write(`services/${c.slug}/index.html`, head({ root, urlPath: `services/${c.slug}/`, preload: cover, title: s.metaTitle, desc: s.metaDesc, ld })
    + header(root, false) + main + footer(root) + tail(root, count > 0));
}

/* ---------------- Browser data ---------------- */
fs.copyFileSync(path.join(__dirname, 'src/data.js'), path.join(__dirname, 'assets/data.js'));
console.log('wrote assets/data.js');
