/* builder.js — behaviour for the photo-led contractor spine. Runs after premium2.js
   (which already set up Lenis, ScrollTrigger sync, cursor, reveals, split lines, footer aurora). */
(function () {
  const D = document, H = D.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  /* html.touch is set in <head> for iPad and phones. There, Safari runs its own scrolling and CSS/WAAPI
     animations at up to 120Hz but holds scripted frames near 60fps, so anything moved from JS stutters
     against the page. Touch devices therefore get native scrolling and compositor-driven animation only. */
  const touch = H.classList.contains('touch');
  let lenis = window.__lenis || null;
  if (touch && lenis) { lenis.destroy(); lenis = null; window.__lenis = null; }
  const G = !!(window.gsap && window.ScrollTrigger);
  if (G) { gsap.registerPlugin(ScrollTrigger); if (touch) ScrollTrigger.config({ ignoreMobileResize: true }); }
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => [...(r || D).querySelectorAll(s)];

  /* ---------------- loader ---------------- */
  (function loader() {
    const L = $('#loader');
    const ready = () => { H.classList.remove('is-loading'); H.classList.add('is-ready'); };
    if (!L) return ready();
    scrollTo(0, 0);
    if (lenis) lenis.stop();
    let seen = false;
    try { seen = sessionStorage.getItem('fc_seen') === '1'; sessionStorage.setItem('fc_seen', '1'); } catch (e) {}
    if (seen) L.classList.add('fast');
    const MIN = reduce ? 300 : seen ? 650 : 3300;
    const num = $('#ldNum'), bar = $('#ldBar');
    let heroOk = false, fontOk = false;
    const hi = new Image(); hi.onload = hi.onerror = () => (heroOk = true); hi.src = 'assets/hero.jpg';
    (D.fonts ? D.fonts.ready : Promise.resolve()).then(() => (fontOk = true));
    const t0 = performance.now(); let shown = 0, done = false;
    (function frame(t) {
      const el = t - t0;
      let target = Math.min(1, el / MIN);
      if (!(heroOk && fontOk) && el < 7000) target = Math.min(target, 0.9);
      shown += (target - shown) * 0.14;
      if (target === 1 && 1 - shown < 0.004) shown = 1;
      num.textContent = String(Math.round(shown * 100)).padStart(3, '0');
      bar.style.transform = 'scaleX(' + shown.toFixed(4) + ')';
      if (shown >= 1 && !done) { done = true; return setTimeout(exit, 220); }
      requestAnimationFrame(frame);
    })(t0);
    function exit() {
      L.classList.add('out');
      ready();
      if (lenis) lenis.start();
      setTimeout(() => { L.remove(); if (G) ScrollTrigger.refresh(); }, seen ? 1050 : 1600);
    }
  })();

  /* ---------------- nav + mobile bar ---------------- */
  const nav = $('#nav'), mbar = $('#mbar'), quote = $('#quote');
  let quoteIn = false;
  if (quote && 'IntersectionObserver' in window) new IntersectionObserver((es) => { quoteIn = es[0].isIntersecting; onScroll(); }, { threshold: 0.12 }).observe(quote);
  function onScroll() {
    nav.classList.toggle('solid', scrollY > 60);
    if (mbar) mbar.classList.toggle('on', scrollY > innerHeight * 0.6 && !quoteIn);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* smooth anchor jumps through Lenis */
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(id === '#top' ? 0 : t, { offset: id === '#top' ? 0 : -60, duration: 1.6 });
    else scrollTo({ top: id === '#top' ? 0 : t.getBoundingClientRect().top + scrollY - 60, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------------- pain statement: words light up with scroll ---------------- */
  const st = $('#statement');
  if (st) {
    const words = st.textContent.trim().split(/\s+/);
    st.innerHTML = words.map((w, i) => '<span class="w' + (i >= words.length - 2 ? ' acc' : '') + '">' + w + '</span>').join(' ');
    const ws = $$('.w', st);
    if (G && !reduce) {
      ScrollTrigger.create({ trigger: st, start: 'top 82%', end: 'bottom 42%', scrub: true,
        onUpdate: (s) => { const n = Math.round(s.progress * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)); } });
    } else ws.forEach((w) => w.classList.add('on'));
  }

  if (G && !reduce) {
    /* ---------------- hero: pinned, the photo frames itself as you leave ----------------
       Desktop: GSAP pin + clip-path. Touch: the same move in pure CSS (sticky + scroll-driven
       transform/opacity, see builder.css), which Safari runs off the main thread. */
    if (!touch) {
      const hm = $('#heroMedia');
      gsap.set(hm, { clipPath: 'inset(0% 0% 0% 0% round 0px)' });
      gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=75%', scrub: 0.6, pin: true, anticipatePin: 1 } })
        .to(hm, { clipPath: 'inset(9% 5% 9% 5% round 22px)', scale: 0.97, ease: 'none' }, 0)
        .to('#heroIn', { y: -110, opacity: 0, ease: 'none' }, 0)
        .to('.hero-foot .wrap', { opacity: 0, ease: 'none' }, 0)
        .to('.hero-shade', { opacity: 0.35, ease: 'none' }, 0);
    }

    /* ---------------- work: horizontal pan, pinned on desktop (touch swipes it natively) ---------------- */
    const mm = gsap.matchMedia();
    if (!touch) mm.add('(min-width: 821px)', () => {
      const track = $('#htrack'), pin = $('#hpin'), prog = $('#hprog');
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      gsap.to(track, { x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: pin, start: 'center 54%', end: () => '+=' + dist(), scrub: 0.8, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: (s) => { prog.style.transform = 'scaleX(' + s.progress.toFixed(4) + ')'; } } });
    });

    /* ---------------- process: sticky media, steps drive it ---------------- */
    const steps = $$('#procSteps .step'), pimgs = $$('#procMedia img'), stepNo = $('#stepNo');
    const setStep = (i) => {
      steps.forEach((s, j) => s.classList.toggle('on', j === i));
      pimgs.forEach((im, j) => { im.classList.toggle('on', j === i); im.classList.toggle('past', j < i); });
      if (stepNo) stepNo.textContent = 'STEP 0' + (i + 1) + ' / 0' + steps.length;
    };
    steps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 62%', end: 'bottom 62%', onToggle: (self) => { if (self.isActive) setStep(i); } }));
    gsap.to('#procLine', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#procSteps', start: 'top 62%', end: 'bottom 62%', scrub: true } });

    /* subtle parallax on the red band mark (desktop only: scripted parallax lags native touch scrolling) */
    if (!touch) gsap.to('.band .fx', { rotate: 6, yPercent: -62, ease: 'none', scrollTrigger: { trigger: '.band', start: 'top bottom', end: 'bottom top', scrub: true } });
  } else {
    $$('#procSteps .step').forEach((s) => s.classList.add('on'));
  }

  /* ---------------- services: cursor-following preview ---------------- */
  const prev = $('#svcPrev'), list = $('#svcList');
  if (prev && list && fine) {
    const imgs = $$('img', prev);
    let mx = innerWidth / 2, my = innerHeight / 2, px = mx, py = my, live = false;
    list.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; if (!live) { px = mx; py = my; } });
    $$('.svc-row', list).forEach((r) => r.addEventListener('mouseenter', () => {
      const i = +r.dataset.i; imgs.forEach((im, j) => im.classList.toggle('on', j === i)); prev.classList.add('on'); live = true;
    }));
    list.addEventListener('mouseleave', () => { prev.classList.remove('on'); live = false; });
    (function loop() {
      px += (mx - px) * 0.14; py += (my - py) * 0.14;
      const w = prev.offsetWidth, h = prev.offsetHeight;
      const x = Math.min(innerWidth - w - 24, px + 48), y = Math.max(16, Math.min(innerHeight - h - 16, py - h / 2));
      prev.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- objections accordion ---------------- */
  $$('.qa-q').forEach((b) => b.addEventListener('click', () => {
    const qa = b.closest('.qa'), open = !qa.classList.contains('open');
    qa.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open));
    if (G) setTimeout(() => ScrollTrigger.refresh(), 760);
  }));

  /* ---------------- reviews: auto-rotating, draggable, infinite ----------------
     The idle drift is a Web Animation, so the browser moves the track on its compositor thread
     (smooth at 120Hz on iPad, unaffected by scrolling or other script). Only while a finger or the
     mouse is driving it (drag, fling, arrow nudge) does script take over, then it hands back. */
  (function carousel() {
    const vp = $('#rvVp'), tr = $('#rvTrack'); if (!vp || !tr) return;
    const orig = [...tr.children];
    const gap = () => parseFloat(getComputedStyle(tr).columnGap) || 22;
    const measure = () => orig.reduce((a, c) => a + c.getBoundingClientRect().width + gap(), 0);
    let setW = measure();
    // one extra set covers the loop as long as a set is wider than the screen (it is ~20 cards wide)
    const copies = Math.max(1, Math.ceil(Math.max(innerWidth, screen.width, screen.height) / setW));
    for (let k = 0; k < copies; k++) orig.forEach((c) => {
      const cl = c.cloneNode(true); cl.setAttribute('aria-hidden', 'true');
      $$('a', cl).forEach((a) => (a.tabIndex = -1)); tr.appendChild(cl);
    });

    const SPEED = 42; // px per second, leftward
    const dur = () => (setW / SPEED) * 1000;
    let anim = null, x = 0; // x is the track offset, kept in (-setW, 0]
    let manual = false, dragging = false, hover = false, visible = false, v = 0, target = null;
    let moved = 0, lastX = 0, lastT = 0, prevT = 0, raf = 0;
    const timeFor = (px) => (-px / setW) * dur();
    const readX = () => { const t = anim.currentTime || 0, d = dur(); return -((t % d) / d) * setW; };
    const wrap = () => {
      if (x <= -setW) { x += setW; if (target !== null) target += setW; }
      if (x > 0) { x -= setW; if (target !== null) target -= setW; }
    };
    const shouldRun = () => !reduce && !manual && !hover && visible;
    const sync = () => { if (shouldRun()) { if (anim.playState !== 'running') anim.play(); } else if (anim.playState === 'running') anim.pause(); };
    function build() {
      if (anim) anim.cancel();
      anim = tr.animate([{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(' + (-setW) + 'px,0,0)' }],
        { duration: dur(), iterations: Infinity, easing: 'linear' });
      anim.pause(); anim.currentTime = timeFor(x); sync();
    }
    build();

    const apply = () => { wrap(); anim.currentTime = timeFor(x); };
    function takeOver() {
      if (!manual) { x = readX(); manual = true; anim.pause(); }
      cancelAnimationFrame(raf); prevT = performance.now(); raf = requestAnimationFrame(step);
    }
    function step(t) {
      const dt = Math.max(0, Math.min(64, t - prevT)) / 1000; prevT = t;
      if (!dragging) {
        if (target !== null) { const d = target - x; x += d * Math.min(1, dt * 7); if (Math.abs(d) < 0.4) { x = target; target = null; } }
        else { x += v * dt; v *= Math.pow(0.03, dt); }
      }
      apply();
      if (!dragging && target === null && Math.abs(v) < 24) { manual = false; sync(); return; } // hand back to the compositor
      raf = requestAnimationFrame(step);
    }

    vp.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      takeOver(); dragging = true; target = null; v = 0; moved = 0; lastX = e.clientX; lastT = performance.now();
      vp.setPointerCapture(e.pointerId); vp.classList.add('drag');
    });
    vp.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const now = performance.now(), dx = e.clientX - lastX, dt = Math.max(8, now - lastT);
      x += dx; moved += Math.abs(dx);
      v = v * 0.25 + (dx / dt) * 1000 * 0.75;
      lastX = e.clientX; lastT = now; apply();
    });
    const up = () => { if (!dragging) return; dragging = false; vp.classList.remove('drag'); if (performance.now() - lastT > 90) v = 0; };
    vp.addEventListener('pointerup', up); vp.addEventListener('pointercancel', up); vp.addEventListener('lostpointercapture', up);
    vp.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    vp.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); takeOver(); x -= e.deltaX; target = null; v = 0; apply(); }
    }, { passive: false });
    if (fine) {
      vp.addEventListener('mouseenter', () => { hover = true; sync(); });
      vp.addEventListener('mouseleave', () => { hover = false; sync(); });
    }
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { visible = es[0].isIntersecting; sync(); }).observe(vp);
    else { visible = true; sync(); }
    let rz = 0;
    addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => {
      const f = (manual ? x : readX()) / setW; setW = measure(); x = f * setW; build();
    }, 150); });
    const stepW = () => orig[0].getBoundingClientRect().width + gap();
    const nudge = (dir) => { takeOver(); const s = stepW(); const base = target !== null ? target : x; target = Math.round((base + dir * s) / s) * s; v = 0; };
    $('#rvPrev') && $('#rvPrev').addEventListener('click', () => nudge(1));
    $('#rvNext') && $('#rvNext').addEventListener('click', () => nudge(-1));
  })();

  /* ---------------- quote form ---------------- */
  const f = $('#quoteForm');
  if (f) f.addEventListener('submit', async (e) => {
    e.preventDefault();
    let first = null;
    $$('[required]', f).forEach((i) => { const bad = !i.value.trim(); i.closest('.fl').classList.toggle('err', bad); i.setAttribute('aria-invalid', bad); if (bad && !first) first = i; });
    if (first) { first.focus(); return; }
    const data = Object.fromEntries(new FormData(f).entries());
    const ep = f.dataset.endpoint;
    try {
      if (ep) await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, source: 'website' }) });
      else {
        const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => k.charAt(0).toUpperCase() + k.slice(1) + ': ' + v).join('\n');
        location.href = 'mailto:' + f.dataset.email + '?subject=' + encodeURIComponent('Quote request: ' + (data.project || 'New project')) + '&body=' + encodeURIComponent(body);
      }
    } catch (err) { /* still show confirmation; the phone number is right there */ }
    f.classList.add('sent');
  });
  $$('.fl input, .fl select, .fl textarea').forEach((i) => i.addEventListener('input', () => { i.closest('.fl').classList.remove('err'); i.removeAttribute('aria-invalid'); }));

  /* ---------------- map: click to interact, so the page scroll never gets trapped ---------------- */
  const map = $('#map'), unlock = $('#mapUnlock');
  if (map && unlock) {
    unlock.addEventListener('click', () => { map.classList.add('live'); const f = $('iframe', map); if (f) f.removeAttribute('tabindex'); });
    map.addEventListener('mouseleave', () => map.classList.remove('live'));
  }

  /* ---------------- footer: floating particles over the engine's aurora ---------------- */
  const fp = $('#fpart'), fpA = [];
  if (fp && !reduce && fp.animate) {
    for (let i = 0, n = touch ? 30 : 48; i < n; i++) {
      const p = D.createElement('i'), s = (Math.random() * 3 + 1.2).toFixed(1), o = 0.3 + Math.random() * 0.6;
      const dx = ((Math.random() - 0.5) * 90).toFixed(0), h = (240 + Math.random() * 460).toFixed(0);
      p.style.cssText = 'left:' + (Math.random() * 100).toFixed(2) + '%;width:' + s + 'px;height:' + s + 'px';
      fp.appendChild(p);
      fpA.push(p.animate([
        { transform: 'translate3d(0,0,0)', opacity: 0 },
        { opacity: o, offset: 0.12 },
        { opacity: o * 0.6, offset: 0.7 },
        { transform: 'translate3d(' + dx + 'px,-' + h + 'px,0)', opacity: 0 },
      ], { duration: (9 + Math.random() * 12) * 1000, delay: -Math.random() * 18000, iterations: Infinity, easing: 'linear' }));
    }
  }

  /* ---------------- rest looping animations while their section is off screen ---------------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const off = !e.isIntersecting; e.target.classList.toggle('zz', off); // .zz pauses its CSS loops (builder.css)
      if (e.target.matches('footer')) fpA.forEach((a) => (off ? a.pause() : a.play()));
    }), { rootMargin: '200px 0px' });
    $$('.hero, .ticker, footer.site, #map').forEach((el) => io.observe(el));
  }

  addEventListener('load', () => { if (G) ScrollTrigger.refresh(); });
})();
