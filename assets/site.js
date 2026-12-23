/* Imperial Custom Millwork: shared site script.
   Every feature checks that its elements exist, so the same file runs on the home page and every inner page.
   Needs assets/data.js (CATS, PHOTOS) loaded first, and <body data-root="..."> giving the path back to the site root. */
(function () {
'use strict';
var ROOT = document.body.getAttribute('data-root') || '';
var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };
var TICK = '<span class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"><path d="M5 12l5 5 9-10"/></svg></span>';

// Conversion events (picked up by GTM / GA4 if added later)
function track(ev, data) {
  var o = { event: ev, page: location.pathname }; for (var k in data) o[k] = data[k];
  (window.dataLayer = window.dataLayer || []).push(o);
}
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[href^="tel:"]');
  if (a) track('call_click', { location: (a.closest('[id]') || {}).id || 'page' });
});

/* ================= Menu (phones and tablets) ================= */
(function () {
  var btn = $('.hdr-menu'), menu = $('#mnav'); if (!btn || !menu) return;
  var timer;
  function set(open) {
    clearTimeout(timer);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.documentElement.classList.toggle('menu-open', open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add('open'); }); });
      setTimeout(function () { var f = $('a', menu); if (f) f.focus({ preventScroll: true }); }, 350);
    } else {
      menu.classList.remove('open');
      timer = setTimeout(function () { menu.hidden = true; }, 650);
    }
  }
  btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a, button')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 1080 && !menu.hidden) set(false); });
})();

/* ================= Data ================= */
var photos = PHOTOS.map(function (p) {
  var file = p[0].replace('../', '');
  var src = p[0].indexOf('../') === 0 ? ROOT + file : ROOT + 'photos/' + file;
  return { src: src, thumb: ROOT + 'photos/t/' + file, cat: p[1], cap: p[2], feat: !!p[3] };
});
var thumbOf = function (c) { return c.cover ? ROOT + c.cover.replace('photos/', 'photos/t/') : null; };
var pageOf = function (c) { return ROOT + 'services/' + c.slug + '/'; };

/* ================= Services list: floating photo preview that follows the cursor (desktop) ================= */
if (FINE && !REDUCED && $('[data-svc-list]')) (function () {
  var fl = document.createElement('div'); fl.className = 'svc-float'; fl.setAttribute('aria-hidden', 'true');
  document.body.appendChild(fl);
  var imgs = {}, x = 0, y = 0, tx = 0, ty = 0, on = false, raf = 0;
  function img(src) {
    if (!imgs[src]) { var i = new Image(); i.src = src; i.alt = ''; fl.appendChild(i); imgs[src] = i; }
    return imgs[src];
  }
  function loop() {
    x += (tx - x) * 0.14; y += (ty - y) * 0.14;
    var rot = Math.max(-12, Math.min(12, (tx - x) * 0.06));
    fl.style.transform = 'translate3d(' + (x + 70).toFixed(1) + 'px,' + (y - 130).toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg)';
    if (on || Math.abs(tx - x) > 0.5) raf = requestAnimationFrame(loop); else raf = 0;
  }
  $$('[data-svc-list] a').forEach(function (a) {
    var src = a.dataset.preview; if (!src) return;
    a.addEventListener('pointerenter', function (e) {
      if (!on) { x = tx = e.clientX; y = ty = e.clientY; }
      on = true; fl.classList.add('on');
      Object.keys(imgs).forEach(function (k) { imgs[k].classList.remove('on'); });
      img(src).classList.add('on');
      if (!raf) raf = requestAnimationFrame(loop);
    });
    a.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; });
    a.addEventListener('pointerleave', function () { on = false; fl.classList.remove('on'); });
  });
})();

/* ================= Quote starters + wizard options ================= */
var OTHER = { id: 'other', name: 'Something else' };
var starter = $('#starter'), wProjects = $('#w-projects');
CATS.concat([OTHER]).forEach(function (c) {
  var t = thumbOf(c);
  var media = t ? '<img src="' + t + '" alt="" loading="lazy" width="42" height="42">' : '<span class="ico" aria-hidden="true">' + (c.id === 'other' ? '?' : '&#9733;') + '</span>';
  if (starter) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('data-quote', ''); b.dataset.project = c.id; b.dataset.src = 'contact-starter';
    b.innerHTML = media + '<span>' + esc(c.name) + '</span>';
    starter.appendChild(b);
  }
  if (wProjects) {
    var l = document.createElement('label');
    l.className = 'opt';
    l.innerHTML = '<input type="radio" name="project" value="' + esc(c.name) + '" data-id="' + c.id + '"><span class="opt-in">' + media + '<span>' + esc(c.name) + '</span>' + TICK + '</span>';
    wProjects.appendChild(l);
  }
});

var mq = $('#marquee');
if (mq) {
  var mqText = CATS.map(function (c) { return esc(c.name); }).join('<i>&#9670;</i>');
  mq.innerHTML = '<span>' + mqText + '<i>&#9670;</i></span><span>' + mqText + '<i>&#9670;</i></span>';
}

/* ================= Headline split (word-by-word rise) ================= */
$$('[data-split]').forEach(function (el) {
  var i = 0;
  (function walk(node) {
    [].slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          var w = document.createElement('span'); w.className = 'w';
          var s = document.createElement('span'); s.textContent = part; s.style.setProperty('--i', i++);
          w.appendChild(s); frag.appendChild(w);
        });
        n.parentNode.replaceChild(frag, n);
      } else if (n.nodeType === 1) walk(n);
    });
  })(el);
  if (el.closest('.hero')) el.style.setProperty('--sd', '150ms');
});

/* ================= Scroll reveal ================= */
$$('[data-stagger]').forEach(function (g) {
  $$('[data-reveal]', g).forEach(function (el, i) { if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', (i % 6) * 90 + 'ms'); });
});
var revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (!e.isIntersecting) return;
    var el = e.target._revealChild || e.target;
    el.classList.add('in');
    revealIO.unobserve(e.target);
    $$('[data-count]', el).concat(el.matches('[data-count]') ? [el] : []).forEach(countUp);
  });
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }) : null;
function observeReveal(el) {
  if (!revealIO || REDUCED) { el.classList.add('in'); return; }
  // a fully clipped element never counts as intersecting, so watch its parent instead
  if (el.dataset.reveal === 'clip') { el.parentNode._revealChild = el; revealIO.observe(el.parentNode); }
  else revealIO.observe(el);
}
$$('[data-reveal], [data-io], [data-split]').forEach(observeReveal);

function countUp(el) {
  if (el.dataset.done) return; el.dataset.done = 1;
  var to = +el.dataset.count, from = +(el.dataset.from || 0);
  if (REDUCED) { el.textContent = to; return; }
  var t0 = performance.now(), dur = 1600;
  (function tick(t) {
    var k = Math.min(1, (t - t0) / dur); k = 1 - Math.pow(1 - k, 4);
    el.textContent = Math.round(from + (to - from) * k);
    if (k < 1) requestAnimationFrame(tick);
  })(t0);
}

function ready() { document.documentElement.classList.add('ready'); }
window.addEventListener('load', ready);
setTimeout(ready, 900);
requestAnimationFrame(function () { requestAnimationFrame(function () { if (document.readyState !== 'loading') ready(); }); });

/* ================= Scroll-linked effects (one rAF loop) ================= */
var hdr = $('#hdr'), prog = $('#progress'), steps = $('#steps'), stepLis = steps ? $$('li', steps) : [];
var parallax = $$('[data-speed]'), zooms = $$('[data-zoom]'), rulers = $$('[data-ruler]');
var heroIn = $('[data-hero-in]'), slides = $('.hero-slides');
var lastY = window.scrollY, ticking = false, vel = 0, wizOpen = false;
var navLinks = $$('nav.main a').filter(function (a) { return a.getAttribute('href').charAt(0) === '#'; });
var sections = navLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
function onScroll() {
  var y = window.scrollY, vh = window.innerHeight, dh = document.documentElement.scrollHeight - vh;
  var dy = y - lastY; vel = vel * 0.8 + dy * 0.2;
  if (prog) prog.style.transform = 'scaleX(' + (dh > 0 ? y / dh : 0) + ')';
  if (hdr) {
    hdr.classList.toggle('small', y > 60);
    hdr.classList.toggle('solid', y > 40);
    if (!wizOpen) hdr.classList.toggle('hide', y > vh * 0.9 && dy > 4 ? true : (dy < -4 ? false : hdr.classList.contains('hide')));
  }
  if (!REDUCED) {
    var small = window.innerWidth <= 900; // stacked layout: parallax would push the photo over the text below
    parallax.forEach(function (el) {
      if (small) { el.style.transform = ''; return; }
      var r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return;
      var off = (r.top + r.height / 2 - vh / 2) * +el.dataset.speed;
      el.style.transform = 'translate3d(0,' + off.toFixed(1) + 'px,0)';
    });
    zooms.forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
      var k = 1 - Math.min(1, Math.max(0, (r.top + r.height / 2) / (vh + r.height / 2)));
      el.style.scale = (1.15 - k * 0.15).toFixed(3);
    });
  }
  if (heroIn && !REDUCED && y < vh * 1.2) {
    var k = Math.min(1, y / (vh * 0.9));
    heroIn.style.transform = 'translate3d(0,' + (y * 0.25).toFixed(1) + 'px,0)';
    heroIn.style.opacity = (1 - k * 1.1).toFixed(3);
    if (slides) slides.style.transform = 'scale(' + (1 + k * 0.08).toFixed(3) + ')';
  }
  rulers.forEach(function (r) { r.style.setProperty('--rx', (-y * 0.35).toFixed(1) + 'px'); });
  if (steps) {
    var sr = steps.getBoundingClientRect();
    var sp = Math.min(1, Math.max(0, (vh * 0.75 - sr.top) / (sr.height || 1)));
    steps.style.setProperty('--sp', REDUCED ? 1 : sp.toFixed(3));
    stepLis.forEach(function (li, i) { li.classList.toggle('lit', sp >= (i + 0.5) / stepLis.length - 0.1); });
  }
  var cur = -1;
  sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < vh * 0.4) cur = i; });
  navLinks.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
  lastY = y; ticking = false;
}
window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

/* Marquee: base drift + boost from scroll velocity, direction follows scroll */
if (mq && !REDUCED) (function () {
  var x = 0, dir = -1, w = 0, on = false;
  function measure() { w = mq.firstChild.offsetWidth; }
  measure(); window.addEventListener('resize', measure);
  new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on) requestAnimationFrame(loop); }).observe(mq.parentNode);
  function loop() {
    if (!on) return;
    if (Math.abs(vel) > 0.5) dir = vel > 0 ? -1 : 1;
    x += dir * (0.6 + Math.min(12, Math.abs(vel) * 0.35));
    vel *= 0.92;
    if (x <= -w) x += w; if (x > 0) x -= w;
    mq.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
    requestAnimationFrame(loop);
  }
})();

/* Desktop dock: show after the page hero, hide over the closing call-to-action */
var dock = $('#dock'), heroOut = false, ctaIn = false;
function updateDock() { if (dock) dock.classList.toggle('show', heroOut && !ctaIn && !wizOpen); }
if (dock) {
  var heroEl = $('[data-hero]'), ctaEl = $('[data-cta-end]');
  if (heroEl) new IntersectionObserver(function (es) { heroOut = !es[0].isIntersecting; updateDock(); }).observe(heroEl);
  else heroOut = true;
  if (ctaEl) new IntersectionObserver(function (es) { ctaIn = es[0].isIntersecting; updateDock(); }, { threshold: 0.2 }).observe(ctaEl);
}

/* ================= Hero slideshow (Ken Burns crossfade) ================= */
var slideBox = $('[data-slides]');
if (slideBox) (function () {
  var imgs = $$('img', slideBox), cap = $('[data-slide-cap]'), idx = $('[data-slide-idx]'), bars = $('[data-slide-bars]');
  var DUR = 6000, cur = 0, timer = null;
  if (bars) { bars.innerHTML = imgs.map(function () { return '<i></i>'; }).join(''); bars.style.setProperty('--slide', DUR / 1000 + 's'); }
  function load(img) { if (img.dataset.src) { img.srcset = img.dataset.srcset || ''; img.src = img.dataset.src; delete img.dataset.src; } }
  function show(n) {
    cur = (n + imgs.length) % imgs.length;
    load(imgs[(cur + 1) % imgs.length]);
    imgs.forEach(function (im, i) { im.classList.toggle('on', i === cur); });
    if (cap) { cap.style.opacity = 0; setTimeout(function () { cap.textContent = imgs[cur].dataset.cap || ''; cap.style.opacity = 1; }, 300); }
    if (idx) idx.textContent = String(cur + 1).padStart(2, '0');
    if (bars) [].forEach.call(bars.children, function (b, i) { b.className = i < cur ? 'done' : ''; if (i === cur) { void b.offsetWidth; b.className = 'on'; } });
  }
  function next() { show(cur + 1); }
  function play() { if (!timer && !REDUCED && imgs.length > 1) timer = setInterval(next, DUR); }
  function stop() { clearInterval(timer); timer = null; }
  show(0);
  window.addEventListener('load', function () { setTimeout(function () { load(imgs[1]); }, 400); });
  new IntersectionObserver(function (es) { es[0].isIntersecting ? play() : stop(); }).observe(slideBox);
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : play(); });
})();

/* ================= Custom cursor (desktop) ================= */
var cursor = $('.cursor');
if (cursor && FINE && !REDUCED) (function () {
  var label = $('span', cursor), x = -100, y = -100, tx = -100, ty = -100;
  document.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', function () { cursor.classList.add('hide'); });
  document.addEventListener('pointerenter', function () { cursor.classList.remove('hide'); });
  document.addEventListener('pointerover', function (e) {
    var t = e.target.closest('.gallery button, .hero-slides, [data-svc-list] a, a[href^="tel:"], [data-quote], .lb img');
    var txt = !t ? '' : t.matches('.gallery button') ? 'View' : t.matches('a[href^="tel:"]') ? 'Call' : t.matches('[data-quote]') ? 'Quote' : t.matches('[data-svc-list] a') ? 'Open' : '';
    cursor.classList.toggle('big', !!txt); label.textContent = txt;
  });
  (function loop() {
    x += (tx - x) * 0.22; y += (ty - y) * 0.22;
    cursor.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    requestAnimationFrame(loop);
  })();
})();

/* ================= Pointer-driven effects (desktop only) ================= */
if (FINE && !REDUCED) {
  $$('[data-tilt-photo]').forEach(function (hp) {
    hp.addEventListener('pointermove', function (e) {
      var r = hp.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      hp.classList.add('tilting');
      hp.style.setProperty('--ry', ((px - 0.5) * 12).toFixed(2) + 'deg');
      hp.style.setProperty('--rx', ((0.5 - py) * 10).toFixed(2) + 'deg');
      hp.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      hp.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    });
    hp.addEventListener('pointerleave', function () { hp.classList.remove('tilting'); hp.style.setProperty('--rx', '0deg'); hp.style.setProperty('--ry', '0deg'); });
  });

  document.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest('[data-tilt]');
    if (!c) return;
    var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    c.classList.add('tilting');
    c.style.setProperty('--ry', ((px - 0.5) * 7).toFixed(2) + 'deg');
    c.style.setProperty('--rx', ((0.5 - py) * 7).toFixed(2) + 'deg');
    c.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
    c.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
  }, { passive: true });
  $$('[data-tilt]').forEach(function (c) {
    c.addEventListener('pointerleave', function () { c.classList.remove('tilting'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  });

  $$('[data-spot]').forEach(function (s) {
    s.addEventListener('pointermove', function (e) {
      var r = s.getBoundingClientRect();
      s.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      s.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  });

  $$('[data-magnet]').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      b.style.transition = 'transform .15s linear, background .2s, box-shadow .25s';
      b.style.transform = 'translate(' + (dx * 0.18).toFixed(1) + 'px,' + (dy * 0.28).toFixed(1) + 'px)';
    });
    b.addEventListener('pointerleave', function () { b.style.transition = 'transform .6s cubic-bezier(.34,1.4,.64,1), background .2s, box-shadow .25s'; b.style.transform = ''; });
  });
}

/* ================= Gallery =================
   Home: <div class="gallery" id="gallery"> with #chips and #more (all categories, filterable).
   Service page: <div class="gallery" id="gallery" data-cat="kitchens"> (one category, all photos). */
var gal = $('#gallery'), visible = [];
if (gal) (function () {
  var fixedCat = gal.dataset.cat || null;
  var chips = $('#chips'), more = $('#more');
  var state = { cat: fixedCat || 'featured', all: !!fixedCat };
  var list = fixedCat ? photos.filter(function (p) { return p.cat === fixedCat; }) : photos;
  list.forEach(function (p, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.dataset.i = i;
    b.setAttribute('aria-label', 'View photo: ' + p.cap);
    b.innerHTML = '<img src="' + p.thumb + '" alt="' + esc(p.cap) + '" loading="lazy" width="640" height="640"><span class="cap">' + esc(p.cap) + '</span>';
    gal.appendChild(b);
    p.el = b;
  });
  if (chips) {
    [{ id: 'featured', label: 'Featured' }].concat(CATS.filter(function (c) { return c.short; }).map(function (c) { return { id: c.id, label: c.short }; }))
      .forEach(function (f) {
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = f.label; b.dataset.cat = f.id;
        b.addEventListener('click', function () { setCat(f.id); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: REDUCED ? 'auto' : 'smooth' }); });
        chips.appendChild(b);
      });
  }
  var firstRender = true;
  function sizeTiles() {
    // bento rhythm: a big tile every 6, a tall tile in between (only among visible tiles)
    visible.forEach(function (p, i) {
      p.el.classList.toggle('big', i % 6 === 0 && visible.length > 3);
      p.el.classList.toggle('tall', i % 6 === 3);
    });
  }
  function render() {
    visible = []; var n = 0;
    list.forEach(function (p) {
      var show = fixedCat ? true : state.cat === 'featured' ? (state.all || p.feat) : p.cat === state.cat;
      var was = !p.el.hidden;
      p.el.hidden = !show;
      if (show) {
        visible.push(p);
        if (!REDUCED && (!was || !firstRender)) {
          p.el.classList.remove('pop'); void p.el.offsetWidth;
          p.el.style.setProperty('--d', Math.min(n, 12) * 45 + 'ms'); p.el.classList.add('pop');
        }
        n++;
      }
    });
    sizeTiles();
    if (chips) [].forEach.call(chips.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.cat === state.cat)); });
    if (more) more.parentNode.hidden = fixedCat || state.cat !== 'featured' || state.all;
  }
  function setCat(id) { state.cat = id; state.all = false; render(); track('gallery_filter', { category: id }); }
  if (more) more.addEventListener('click', function () { state.all = true; render(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button.see'); if (!b) return;
    setCat(b.dataset.cat);
    $('#work').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
  });
  gal.querySelectorAll('button').forEach(function (b) { if (!b.hidden && !REDUCED) b.style.opacity = 0; });
  if (!REDUCED) new IntersectionObserver(function (es, o) {
    if (!es[0].isIntersecting) return; o.disconnect();
    gal.querySelectorAll('button').forEach(function (b) { b.style.opacity = ''; });
    firstRender = false; render();
  }, { threshold: 0.1 }).observe(gal);
  render();

  /* Lightbox (with swipe) */
  var lb = $('#lb'), lbImg = $('#lb-img'), lbCap = $('#lb-cap'), lbCount = $('#lb-count'), cur = 0;
  if (!lb) return;
  function show(n) {
    cur = (n + visible.length) % visible.length;
    var p = visible[cur];
    lbImg.classList.add('swap');
    var img = new Image();
    img.onload = img.onerror = function () { lbImg.src = p.src; lbImg.alt = p.cap; lbImg.classList.remove('swap'); };
    img.src = p.src;
    lbCap.textContent = p.cap; lbCount.textContent = (cur + 1) + ' / ' + visible.length;
  }
  // Open one photo by its PHOTOS index (used by the home page's sideways strip)
  window.imwOpenPhoto = function (i) {
    if (visible.indexOf(list[i]) < 0) { state.cat = 'featured'; state.all = true; render(); }
    show(visible.indexOf(list[i]));
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
    document.documentElement.classList.add('locked');
  };
  gal.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    show(visible.indexOf(list[+b.dataset.i]));
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
    document.documentElement.classList.add('locked');
  });
  lb.addEventListener('close', function () { document.documentElement.classList.remove('locked'); });
  $('.x', lb).addEventListener('click', function () { lb.close(); });
  $('.prev', lb).addEventListener('click', function () { show(cur - 1); });
  $('.next', lb).addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.open) return;
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  var sx = null, sy = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(cur + (dx < 0 ? 1 : -1));
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) lb.close();
    sx = null;
  }, { passive: true });
})();

/* ================= Quote wizard ================= */
var wiz = $('#wiz');
if (wiz) (function () {
  var form = $('#wiz-form'), wsteps = $$('.wstep', wiz), LAST_INPUT = 3, DONE = 4;
  var wBar = $('#wiz-bar'), wCount = $('#wiz-count'), wBack = $('#wiz-back'), wNext = $('#wiz-next'), wFoot = $('#wiz-foot'), wBody = $('#wiz-body');
  var step = 0, KEY = 'imperial-quote';

  function save() {
    try {
      var d = {}; new FormData(form).forEach(function (v, k) { d[k] = v; });
      d._step = step; sessionStorage.setItem(KEY, JSON.stringify(d));
    } catch (e) {}
  }
  function restore() {
    try {
      var d = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (!d) return 0;
      Object.keys(d).forEach(function (k) {
        if (k === '_step') return;
        $$('[name="' + k + '"]', form).forEach(function (el) {
          if (el.type === 'radio') el.checked = el.value === d[k]; else el.value = d[k];
        });
      });
      return Math.min(+d._step || 0, LAST_INPUT);
    } catch (e) { return 0; }
  }
  function stepHasAnswer(n) { return !!$('input:checked', wsteps[n]); }
  function label(n) {
    wNext.innerHTML = n === LAST_INPUT ? 'Get my free quote <span class="arrow" aria-hidden="true">&rarr;</span>'
      : (stepHasAnswer(n) || n === 2 ? 'Next' : 'Skip') + ' <span class="arrow" aria-hidden="true">&rarr;</span>';
  }
  function go(n, dir) {
    var prev = step; step = n;
    wsteps.forEach(function (s, i) {
      s.hidden = i !== n;
      s.classList.remove('fwd', 'back');
      if (i === n && !REDUCED && prev !== n) { void s.offsetWidth; s.classList.add((dir || (n > prev ? 1 : -1)) > 0 ? 'fwd' : 'back'); }
    });
    var total = LAST_INPUT + 1;
    wBar.style.setProperty('--w', (n >= DONE ? 100 : (n / total) * 100 + 6) + '%');
    wCount.textContent = n >= DONE ? 'All done' : 'Step ' + (n + 1) + ' of ' + total;
    wBack.hidden = n === 0 || n >= DONE;
    wFoot.querySelector('.wiz-nav').hidden = n >= DONE;
    label(n);
    wBody.scrollTop = 0;
    if (n < DONE) save();
    track('quote_step', { step: n + 1 });
    setTimeout(function () {
      var s = wsteps[n];
      if (n === LAST_INPUT && FINE) { var f = $('input:not([type=radio])', s); if (f) f.focus(); }
      else if (n === 2 && FINE) $('#w-details').focus();
      else { var l = $('legend, h2', s); if (l) { l.tabIndex = -1; l.focus({ preventScroll: true }); } }
    }, 60);
  }
  function openWiz(opts) {
    opts = opts || {};
    var start = restore();
    if (opts.project) {
      var r = $('input[name="project"][data-id="' + opts.project + '"]', form);
      if (r) { r.checked = true; start = Math.max(start, 1); }
    }
    if (start >= DONE) start = 0;
    wizOpen = true; if (hdr) hdr.classList.remove('hide'); updateDock();
    if (!wiz.open) {
      try { if (wiz.showModal) wiz.showModal(); else wiz.setAttribute('open', ''); }
      catch (err) { wiz.setAttribute('open', ''); }
    }
    document.documentElement.classList.add('locked');
    go(start, 1);
    track('quote_open', { source: opts.src || 'unknown', project: opts.project || '' });
  }
  wiz.addEventListener('close', function () {
    wizOpen = false; document.documentElement.classList.remove('locked'); updateDock();
    if (step < DONE) { save(); track('quote_abandon', { step: step + 1 }); }
  });
  $('#wiz-x').addEventListener('click', function () { wiz.close(); });
  wiz.addEventListener('click', function (e) { if (e.target === wiz) wiz.close(); });
  wBack.addEventListener('click', function () { go(Math.max(0, step - 1), -1); });

  form.addEventListener('change', function (e) {
    save();
    if (e.target.type !== 'radio') return;
    if (step === 0) setTimeout(function () { if (step === 0) go(1, 1); }, 260);
    else if (step === 1 && $('input[name="kind"]:checked', form) && $('input[name="when"]:checked', form)) setTimeout(function () { if (step === 1) go(2, 1); }, 320);
    else label(step);
  });
  form.addEventListener('input', function (e) { if (e.target.name !== 'phone') save(); });

  var phone = $('#w-phone');
  phone.addEventListener('input', function () {
    var d = phone.value.replace(/\D/g, '');
    if (d.length === 11 && d[0] === '1') d = d.slice(1);
    if (d.length <= 10) phone.value = d.length > 6 ? d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6) : d.length > 3 ? d.slice(0, 3) + '-' + d.slice(3) : d;
    if (phone.getAttribute('aria-invalid') === 'true') validate();
    save();
  });

  function setErr(id, msg) {
    var input = $('#w-' + id), out = $('#e-' + id);
    out.textContent = msg || ''; input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  function validate() {
    var ok = true, first = null;
    var n = $('#w-name').value.trim(), p = phone.value.replace(/\D/g, ''), em = $('#w-email').value.trim();
    if (!setErr('name', n ? '' : 'Please add your name.')) { ok = false; first = first || $('#w-name'); }
    if (!setErr('phone', p.length >= 10 ? '' : 'Please add a phone number we can reach you at.')) { ok = false; first = first || phone; }
    var wantsEmail = ($('input[name="contact_by"]:checked', form) || {}).value === 'Email';
    var emMsg = em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) ? 'That email doesn\u2019t look quite right.' : (wantsEmail && !em ? 'Add an email so we can reply there.' : '');
    if (!setErr('email', emMsg)) { ok = false; first = first || $('#w-email'); }
    if (first) first.focus();
    return ok;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (step < LAST_INPUT) { go(step + 1, 1); return; }
    if (!validate()) { track('quote_error', {}); return; }
    // Preview only: nothing is sent. For launch, POST to Netlify Forms (or similar) here.
    var name = $('#w-name').value.trim().split(' ')[0];
    $('#done-h').textContent = 'Thanks' + (name ? ', ' + name : '') + '! Request received';
    track('quote_submit', { project: (($('input[name="project"]:checked', form) || {}).dataset || {}).id || '' });
    try { sessionStorage.removeItem(KEY); } catch (err) {}
    go(DONE, 1);
    form.reset();
  });

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-quote]'); if (!t) return;
    e.preventDefault();
    openWiz({ project: t.dataset.project, src: t.dataset.src });
  });
  if (location.hash === '#quote') openWiz({ src: 'link' });
})();
})();

/* ================= Home: show the project someone is about to quote ================= */
(function () {
  var img = document.getElementById('next-img'), cap = document.getElementById('next-cap'), box = document.getElementById('starter');
  if (!img || !box || typeof CATS === 'undefined') return;
  function show(id) {
    var c = CATS.filter(function (x) { return x.id === id; })[0];
    if (!c || !c.cover) return;
    var src = (document.body.getAttribute('data-root') || '') + c.cover.replace('photos/', 'photos/t/');
    if (img.getAttribute('src') === src) return;
    img.style.opacity = '0';
    setTimeout(function () { img.src = src; img.alt = c.name; cap.textContent = c.name; img.style.opacity = '1'; }, 180);
  }
  ['pointerover', 'focusin'].forEach(function (ev) {
    box.addEventListener(ev, function (e) { var b = e.target.closest('[data-project]'); if (b) show(b.dataset.project); });
  });
})();
