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
  var work = $('.ed-work'), strip = $('#ed-strip'), bar = $('#ed-bar');
  var pinned = !!(work && strip && !REDUCED);
  var dist = 0;
  function size() {
    if (!pinned) return;
    dist = Math.max(0, strip.scrollWidth - strip.clientWidth);
    work.style.height = (window.innerHeight + dist) + 'px';
  }
  if (work && strip) {
    work.classList.toggle('pinned', pinned);
    $$('.ed-card', strip).forEach(function (c) {
      c.addEventListener('click', function () { if (window.imwOpenPhoto) window.imwOpenPhoto(+c.dataset.photo); });
      // keyboard: bring a focused card into view by scrolling the page
      c.addEventListener('focus', function () {
        if (!pinned) return;
        var target = c.offsetLeft - strip.clientWidth / 2 + c.offsetWidth / 2;
        var p = Math.min(1, Math.max(0, target / (dist || 1)));
        window.scrollTo(0, work.offsetTop + p * dist);
      });
    });
    window.addEventListener('resize', size);
    window.addEventListener('load', size);
    size();
  }

  /* ---------- Scroll loop: strip, parallax, hero drift ---------- */
  var par = $$('[data-ed-parallax]'), drift = $('[data-ed-drift]'), ticking = false;
  function onScroll() {
    ticking = false;
    if (!REDUCED) check();
    var vh = window.innerHeight, y = window.scrollY;
    if (pinned) {
      var r = work.getBoundingClientRect();
      var p = dist ? Math.min(1, Math.max(0, -r.top / dist)) : 0;
      strip.style.transform = 'translate3d(' + (-p * dist).toFixed(1) + 'px,0,0)';
      if (bar) bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
      work.style.setProperty('--p', p.toFixed(3));
    }
    if (REDUCED) return;
    if (drift && y < vh * 1.2) drift.style.transform = 'translate3d(0,' + (y * 0.25).toFixed(1) + 'px,0) scale(' + (1.06 - Math.min(y / vh, 1) * 0.06).toFixed(3) + ')';
    par.forEach(function (el) {
      var r = el.parentNode.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var k = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = 'translate3d(0,' + (k * -60).toFixed(1) + 'px,0) scale(1.15)';
    });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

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
