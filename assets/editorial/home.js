/* Imperial Custom Millwork: home page motion (editorial layout).
   Letter reveals, scroll fades, parallax, services accordion with photo peek,
   a sideways project strip driven by vertical scroll, and a slider. No libraries. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.documentElement.classList.add('ed-js');

  /* ---------- Letter split: hero letters rise, headings fade in letter by letter ---------- */
  $$('[data-letters]').forEach(function (el) {
    var label = el.textContent.replace(/\s+/g, ' ').trim();
    var i = 0, inner = document.createElement('span');
    inner.setAttribute('aria-hidden', 'true');
    (function walk(src, dst) {
      [].slice.call(src.childNodes).forEach(function (n) {
        if (n.nodeType === 1) { dst.appendChild(n.cloneNode(false)); return; } // <br>
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { dst.appendChild(document.createTextNode(' ')); return; }
          var w = document.createElement('span'); w.className = 'ew';
          part.split('').forEach(function (ch) {
            var l = document.createElement('span'); l.className = 'el'; l.textContent = ch;
            l.style.setProperty('--i', i++); w.appendChild(l);
          });
          dst.appendChild(w);
        });
      });
    })(el, inner);
    el.textContent = ''; el.appendChild(inner); el.setAttribute('aria-label', label);
    el.style.setProperty('--n', i);
  });

  var hero = $('[data-letters="up"]');
  if (hero) requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('play'); }); });

  /* Headings play when 60% up the screen and reset once back below the fold. Fades and clips play once.
     Checked on scroll (not IntersectionObserver) so jumps from nav links never skip an element. */
  var heads = $$('[data-letters]:not([data-letters="up"])'), fades = $$('[data-ed-in], [data-ed-clip]');
  function check() {
    var vh = window.innerHeight;
    heads.forEach(function (h) {
      var t = h.getBoundingClientRect().top;
      if (t < vh * 0.62) h.classList.add('play'); else if (t > vh) h.classList.remove('play');
    });
    fades = fades.filter(function (el) {
      if (el.getBoundingClientRect().top < vh * 0.92) { el.classList.add('in'); return false; }
      return true;
    });
  }
  if (REDUCED) $$('[data-letters], [data-ed-in], [data-ed-clip]').forEach(function (el) { el.classList.add('play', 'in'); });

  /* ---------- Services accordion + photo peek ---------- */
  var peek = $('#ed-peek'), peekBox = peek && peek.parentNode;
  $$('#ed-svc > li').forEach(function (li) {
    var b = $('button', li), a = $('.ed-svc-a', li);
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      $$('#ed-svc button[aria-expanded="true"]').forEach(function (o) { if (o !== b) { o.setAttribute('aria-expanded', 'false'); o.closest('li').classList.remove('open'); } });
      b.setAttribute('aria-expanded', String(open)); li.classList.toggle('open', open);
    });
    if (FINE && peek && li.dataset.peek) {
      li.addEventListener('pointerenter', function () {
        if (peek.getAttribute('src') !== li.dataset.peek) { peekBox.classList.remove('on'); void peekBox.offsetWidth; peek.src = li.dataset.peek; }
        peekBox.classList.add('on');
        peekBox.style.setProperty('--py', (li.offsetTop + li.offsetHeight / 2) + 'px');
      });
    }
  });
  var svcList = $('#ed-svc');
  if (svcList && peekBox) svcList.addEventListener('pointerleave', function () { peekBox.classList.remove('on'); });

  /* ---------- Sideways project strip ----------
     The section is 100svh + the strip's overflow tall (CSS; svh does not change when a phone's
     toolbar hides). Its inner panel sticks to the screen while the page scrolls through it, and
     the strip slides left by the same distance.
     Preferred: a CSS scroll timeline. The browser's compositor moves the strip in the same frame
     as the scroll, so it cannot lag or shake (Chrome, Edge, Safari 26+). The script checks that the
     animation really moves; if a browser claims support but does not move it, or has none, the
     script drives the strip instead, eased every frame so uneven touch scrolling stays smooth. */
  var work = $('.ed-work'), strip = $('#ed-strip'), bar = $('#ed-bar');
  var TOUCH = !FINE;
  var CAN_SDA = !!(window.CSS && CSS.supports('animation-timeline: view()') && CSS.supports('animation-range: contain 0% contain 100%'));
  // Phones and tablets (touch): no scroll-linked motion at all. The strip is a native sideways
  // swipe, which Safari scrolls on its own thread like any page, so it cannot lag or shake.
  var pinned = !!(work && strip && !REDUCED && FINE);
  var swipe = !!(work && strip && !pinned);
  var mode = pinned ? (CAN_SDA ? 'css' : 'js') : 'off';   // 'css' | 'js' | 'off'
  var verified = false, misses = 0;
  var dist = 0, lastW = 0;
  function size(force) {
    if (!pinned) return;
    if (force !== true && window.innerWidth === lastW) return;
    lastW = window.innerWidth;
    dist = Math.max(0, strip.scrollWidth - strip.clientWidth);
    work.style.setProperty('--dist', dist + 'px');
  }
  function progress() { return dist ? Math.min(1, Math.max(0, -work.getBoundingClientRect().top / dist)) : 0; }
  function useJs() {
    mode = 'js';
    work.classList.remove('sda');
    tgt.p = cur.p = progress();
    paintStrip();
  }
  // Runs on scroll in 'css' mode until the animation has been seen in the right place once.
  function verify() {
    var p = progress();
    if (p < 0.15 || p > 0.9) return;
    var x = new DOMMatrix(getComputedStyle(strip).transform).m41;
    if (Math.abs(x + p * dist) < Math.max(40, dist * 0.08)) { verified = true; return; }
    if (++misses >= 3) useJs();
  }
  if (work && strip) {
    work.classList.toggle('pinned', pinned);
    work.classList.toggle('sda', mode === 'css');
    work.classList.toggle('swipe', swipe);
    if (swipe) {
      // progress line follows the swipe; cards slide in once when the section first appears
      var max = 0, queued = false;
      var paintBar = function () { queued = false; max = strip.scrollWidth - strip.clientWidth; if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, strip.scrollLeft / max) : 1).toFixed(4) + ')'; };
      strip.addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(paintBar); } work.classList.add('swiped'); }, { passive: true });
      paintBar();
      if (!REDUCED) fades.push(work); else work.classList.add('in');
    }
    $$('.ed-card', strip).forEach(function (c) {
      c.addEventListener('click', function () { if (window.imwOpenPhoto) window.imwOpenPhoto(+c.dataset.photo); });
      // keyboard: bring a focused card into view by scrolling the page
      c.addEventListener('focus', function () {
        if (!pinned) return;
        var target = c.offsetLeft - strip.clientWidth / 2 + c.offsetWidth / 2;
        var p = Math.min(1, Math.max(0, target / (dist || 1)));
        window.scrollTo({ top: work.getBoundingClientRect().top + window.scrollY + p * dist, behavior: 'instant' });
      });
    });
    window.addEventListener('resize', size);
    window.addEventListener('load', function () { size(true); });
    size(true);
  }

  /* ---------- Motion loop ----------
     Scroll events only read positions and set targets; one frame loop writes the transforms,
     easing toward the targets. Phones and tablets skip the photo parallax and hero drift. */
  var par = TOUCH ? [] : $$('[data-ed-parallax]'), drift = TOUCH ? null : $('[data-ed-drift]');
  var cur = { p: 0, d: 0 }, tgt = { p: 0, d: 0 }, parCur = par.map(function () { return 0; }), parTgt = parCur.slice();
  var running = false, first = true;
  function paintStrip() {
    strip.style.transform = 'translate3d(' + (-cur.p * dist).toFixed(2) + 'px,0,0)';
    if (bar) bar.style.transform = 'scaleX(' + cur.p.toFixed(4) + ')';
  }
  function measure() {
    var vh = window.innerHeight;
    if (!REDUCED) check();
    if (mode === 'css' && !verified) verify();
    if (mode === 'js') tgt.p = progress();
    if (REDUCED) return;
    tgt.d = Math.min(window.scrollY, vh * 1.2);
    par.forEach(function (el, i) {
      var r = el.parentNode.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      parTgt[i] = ((r.top + r.height / 2 - vh / 2) / vh) * -50;
    });
  }
  function ease(c, t, k, eps) { var d = t - c; return Math.abs(d) < eps ? t : c + d * k; }
  function frame() {
    var moving = false;
    if (mode === 'js') {
      // touch eases a little harder so the strip keeps up with a flick without stepping
      var np = ease(cur.p, tgt.p, TOUCH ? 0.22 : 0.14, 0.15 / (dist || 1));
      if (np !== cur.p || first) { cur.p = np; if (np !== tgt.p) moving = true; paintStrip(); }
    }
    if (drift) {
      var nd = ease(cur.d, tgt.d, 0.16, 0.2);
      if (nd !== cur.d || first) {
        cur.d = nd; if (nd !== tgt.d) moving = true;
        drift.style.transform = 'translate3d(0,' + (cur.d * 0.25).toFixed(2) + 'px,0) scale(' + (1.06 - Math.min(cur.d / window.innerHeight, 1) * 0.06).toFixed(4) + ')';
      }
    }
    par.forEach(function (el, i) {
      var n = ease(parCur[i], parTgt[i], 0.12, 0.1);
      if (n !== parCur[i] || first) {
        parCur[i] = n; if (n !== parTgt[i]) moving = true;
        el.style.transform = 'translate3d(0,' + n.toFixed(2) + 'px,0) scale(1.15)';
      }
    });
    first = false;
    if (moving) requestAnimationFrame(frame); else running = false;
  }
  function kick() { measure(); if (!running) { running = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick);
  measure(); cur.p = tgt.p; cur.d = tgt.d; parCur = parTgt.slice();
  running = true; requestAnimationFrame(frame);

  /* ---------- Slider ---------- */
  var slider = $('#ed-slider'), count = $('#ed-count');
  if (slider) (function () {
    var slides = $$('.ed-slide', slider), cur = 0, sx = null;
    function go(n) {
      cur = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.classList.toggle('on', i === cur);
        s.setAttribute('aria-hidden', String(i !== cur));
      });
      if (count) count.textContent = (cur + 1) + ' / ' + slides.length;
    }
    $$('.ed-arrow').forEach(function (b) { b.addEventListener('click', function () { go(cur + +b.dataset.dir); }); });
    slider.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
    });
    go(0);
  })();
})();
