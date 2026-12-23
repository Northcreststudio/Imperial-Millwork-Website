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

  /* ---------- Sideways project strip ---------- */
  // Height = 100svh (CSS, stable when the phone toolbar hides) + the strip's overflow.
  // Only re-measured when the width changes, so the page never jumps mid-scroll.
  var work = $('.ed-work'), strip = $('#ed-strip'), bar = $('#ed-bar'), black = $('.ed-work-black');
  // Browsers with scroll-driven CSS animations move the strip themselves, in step with the scroll
  // (no JavaScript lag, smooth on iPhone and iPad). A touch device without them gets a plain swipe strip.
  // Safari (all iPhone/iPad browsers) is left out of the CSS path: its scroll timelines did not run this strip.
  var UA = navigator.userAgent;
  var APPLE = /iP(hone|ad|od)/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1) || (/Safari/.test(UA) && !/Chrome|Chromium|Edg|OPR/.test(UA));
  var SDA = !APPLE && !!(window.CSS && CSS.supports('animation-timeline: view()') && CSS.supports('view-timeline-name: --a'));
  var pinned = !!(work && strip && !REDUCED);
  var jsDrive = pinned && !SDA;
  var dist = 0, lastW = 0;
  function size(force) {
    if (!pinned) return;
    if (force !== true && window.innerWidth === lastW) return;
    lastW = window.innerWidth;
    dist = Math.max(0, strip.scrollWidth - strip.clientWidth);
    work.style.setProperty('--dist', dist + 'px');
  }
  if (work && strip) {
    work.classList.toggle('pinned', pinned);
    work.classList.toggle('sda', pinned && SDA);
    $$('.ed-card', strip).forEach(function (c) {
      c.addEventListener('click', function () { if (window.imwOpenPhoto) window.imwOpenPhoto(+c.dataset.photo); });
      // keyboard: bring a focused card into view by scrolling the page
      c.addEventListener('focus', function () {
        if (!pinned) return;
        var target = c.offsetLeft - strip.clientWidth / 2 + c.offsetWidth / 2;
        var p = Math.min(1, Math.max(0, target / (dist || 1)));
        window.scrollTo(0, work.getBoundingClientRect().top + window.scrollY + p * dist);
      });
    });
    window.addEventListener('resize', size);
    window.addEventListener('load', function () { size(true); });
    size(true);
  }

  /* ---------- Motion loop ----------
     Scroll only sets targets. One frame loop eases each moving picture toward its target,
     so motion stays smooth even when scroll events arrive unevenly (touch momentum).
     Phones and tablets skip the photo parallax and hero drift: steadier pictures. */
  var TOUCH = !FINE;
  var par = TOUCH ? [] : $$('[data-ed-parallax]'), drift = TOUCH ? null : $('[data-ed-drift]');
  var cur = { p: 0, d: 0 }, tgt = { p: 0, d: 0 }, parCur = par.map(function () { return 0; }), parTgt = parCur.slice();
  var running = false, first = true;
  function measure() {
    var vh = window.innerHeight;
    if (!REDUCED) check();
    if (jsDrive) tgt.p = dist ? Math.min(1, Math.max(0, -work.getBoundingClientRect().top / dist)) : 0;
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
    if (jsDrive) {
      var np = ease(cur.p, tgt.p, TOUCH ? 1 : 0.14, 0.2 / (dist || 1));
      if (np !== cur.p || first) {
        cur.p = np; if (np !== tgt.p) moving = true;
        strip.style.transform = 'translate3d(' + (-cur.p * dist).toFixed(2) + 'px,0,0)';
        if (bar) bar.style.transform = 'scaleX(' + cur.p.toFixed(4) + ')';
        if (black) black.style.transform = 'translate3d(' + (-cur.p * 18).toFixed(2) + '%,0,0)';
      }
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
  // Touch: apply the strip position inside the scroll event itself, so it never trails the finger.
  function kick() {
    measure();
    if (TOUCH && !running) { frame(); return; }
    if (!running) { running = true; requestAnimationFrame(frame); }
  }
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
