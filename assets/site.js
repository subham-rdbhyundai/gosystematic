/* Go Systematic. Shared behaviour. */
(function () {
  var d = document, root = d.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  /* nav: scrolled state, progress bar, mobile menu, dropdown */
  var nav = $('.nav'), bar = $('.progress');
  function onScroll() {
    var y = window.scrollY || 0;
    if (nav) nav.classList.toggle('scrolled', y > 12);
    if (bar) {
      var h = d.body.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')';
    }
    fillLines();
  }
  var burger = $('.burger');
  if (burger) burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    d.body.style.overflow = open ? 'hidden' : '';
  });
  $$('.menu a').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('open'); d.body.style.overflow = '';
      if (burger) burger.setAttribute('aria-expanded', 'false');
    });
  });
  $$('.dd').forEach(function (dd) {
    var b = $('.dd-btn', dd);
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var o = dd.classList.toggle('open'); b.setAttribute('aria-expanded', o);
    });
    if (window.matchMedia('(hover:hover) and (min-width:901px)').matches) {
      dd.addEventListener('mouseenter', function () { dd.classList.add('open'); });
      dd.addEventListener('mouseleave', function () { dd.classList.remove('open'); });
    }
  });
  d.addEventListener('click', function () { $$('.dd.open').forEach(function (x) { if (window.innerWidth > 900) x.classList.remove('open'); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') $$('.dd.open').forEach(function (x) { x.classList.remove('open'); }); });

  /* scroll reveal with stagger */
  var rv = $$('.rv');
  if (reduce || !('IntersectionObserver' in window)) {
    rv.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
    $$('[data-stagger]').forEach(function (g) {
      $$('.rv', g).forEach(function (el, i) { el.style.setProperty('--d', (i * 0.07) + 's'); });
    });
    /* safety net: never leave content hidden */
    setTimeout(function () { rv.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < window.innerHeight) el.classList.add('in'); }); }, 1200);
  }

  /* lines that fill as you scroll (day rail, process steps) */
  var lines = $$('[data-fill]');
  function fillLines() {
    lines.forEach(function (el) {
      var r = el.getBoundingClientRect(), vh = window.innerHeight;
      var p = (vh * 0.8 - r.top) / (r.height + vh * 0.25);
      el.style.setProperty('--p', Math.max(0, Math.min(1, p)) * 100 + '%');
    });
  }

  /* counters */
  var counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduce) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        co.unobserve(e.target);
        var el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = null;
        function tick(t) {
          if (!t0) t0 = t;
          var k = Math.min(1, (t - t0) / 1400), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
          el.textContent = v.toLocaleString('en-IN') + suf;
          if (k < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  }

  /* hero live workflow */
  var flow = $('.flow');
  if (flow) {
    var steps = $$('.step', flow), fill = $('.flow-fill', flow), i = -1;
    function show(n) {
      steps.forEach(function (s, k) { s.classList.toggle('on', k <= n); s.classList.toggle('now', k === n); });
      if (fill && n >= 0) {
        var first = steps[0].offsetTop, cur = steps[n].offsetTop;
        fill.style.height = (cur - first) + 'px';
      }
    }
    if (reduce) { show(steps.length - 1); steps.forEach(function (s) { s.classList.remove('now'); }); }
    else {
      var run = function () {
        i++;
        if (i >= steps.length) { i = -1; setTimeout(function () { steps.forEach(function (s) { s.classList.remove('on', 'now'); }); if (fill) fill.style.height = '0px'; setTimeout(run, 700); }, 2600); return; }
        show(i); setTimeout(run, 1500);
      };
      setTimeout(run, 900);
    }
  }

  /* day before/after toggle */
  var day = $('.day');
  if (day) {
    var btns = $$('.day-toggle button', day), pill = $('.day-toggle .pill', day);
    function setMode(b) {
      btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      day.dataset.mode = b.dataset.mode;
      pill.style.width = b.offsetWidth + 'px';
      pill.style.transform = 'translateX(' + (b.offsetLeft - 5) + 'px)';
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { setMode(b); day.dataset.touched = '1'; }); });
    setMode(btns[0]);
    window.addEventListener('resize', function () { setMode($('.day-toggle button[aria-pressed="true"]', day)); });
    if ('IntersectionObserver' in window && !reduce) {
      var dobs = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { dobs.disconnect(); setTimeout(function () { if (!day.dataset.touched) setMode(btns[1]); }, 3200); }
      }, { threshold: 0.55 });
      dobs.observe($('.day-rail', day));
    }
  }

  /* tabs (suite explorer, pricing) */
  $$('[data-tabs]').forEach(function (g) {
    var tabs = $$('[role="tab"]', g), panels = $$('[role="tabpanel"]', g);
    function pick(t, focus) {
      tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
      panels.forEach(function (p) { p.classList.toggle('on', p.id === t.getAttribute('aria-controls')); });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, n) {
      t.addEventListener('click', function () { pick(t); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') pick(tabs[(n + 1) % tabs.length], true);
        if (e.key === 'ArrowLeft') pick(tabs[(n - 1 + tabs.length) % tabs.length], true);
      });
    });
    var want = location.hash && $('[role="tab"][data-key="' + location.hash.slice(1).replace('pricing-', '') + '"]', g);
    if (want) pick(want);
  });

  /* billing switch */
  $$('.switch').forEach(function (sw) {
    var scope = sw.closest('[data-pricing]');
    sw.addEventListener('click', function () {
      var monthly = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', monthly);
      $$('.bill [data-b]', scope).forEach(function (x) { x.classList.toggle('on', (x.dataset.b === 'm') === monthly); });
      $$('.plan', scope).forEach(function (p) {
        var num = $('.num', p), billed = $('.billed', p);
        var v = monthly ? p.dataset.m : p.dataset.a;
        num.classList.add('flip');
        setTimeout(function () {
          num.textContent = v;
          billed.innerHTML = monthly ? p.dataset.mnote : p.dataset.anote;
          num.classList.remove('flip');
        }, 180);
      });
    });
  });

  /* spotlight on service cards */
  $$('.svc').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* FAQ: one open at a time */
  $$('.faq details').forEach(function (dt) {
    dt.addEventListener('toggle', function () {
      if (dt.open) $$('.faq details[open]').forEach(function (o) { if (o !== dt) o.open = false; });
    });
  });

  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
