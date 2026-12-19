(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // mobile menu
  const b = $('.burger'), n = $('#nav');
  if (b) b.onclick = () => { const o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.textContent = o ? '✕' : '☰'; };

  // links from layout.js settings
  $$('[data-link]').forEach(a => { a.href = TA.cfg[a.dataset.link]; a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-wa]').forEach(a => { if (a.tagName === 'A') { a.href = TA.wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; } });

  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach(el => io.observe(el));

  // number counters
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, t = +el.dataset.count, d = +(el.dataset.dec || 0), suf = el.dataset.suf || '';
    co.unobserve(el);
    if (reduce) { el.textContent = t.toFixed(d) + suf; return; }
    let s = null;
    const f = ts => { s ??= ts; const p = Math.min((ts - s) / 1200, 1); el.textContent = (t * (1 - Math.pow(1 - p, 3))).toFixed(d) + suf; if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }));
  $$('[data-count]').forEach(el => co.observe(el));

  // 3D tilt cards (desktop only)
  if (!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    $$('.tilt').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(800px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg)`;
        el.style.setProperty('--mx', (x + .5) * 100 + '%'); el.style.setProperty('--my', (y + .5) * 100 + '%');
      });
      el.addEventListener('pointerleave', () => el.style.transform = '');
    });
  }

  // reels: load + play only when on screen, tap to unmute
  const vo = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: .5 });
  $$('video[data-auto]').forEach(v => {
    if (reduce) { v.controls = true; return; }
    vo.observe(v);
    v.addEventListener('click', () => { v.muted = !v.muted; });
  });

  // forms -> WhatsApp (works on GitHub Pages, no server needed)
  $$('form[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    let msg = f.dataset.form + '\n';
    for (const [k, v] of new FormData(f)) if (v) msg += `${k}: ${v}\n`;
    window.open(TA.wa(msg), '_blank', 'noopener');
    const ok = $('.ok', f); if (ok) ok.hidden = false;
    f.reset();
  }));

  // star rating -> Google review
  const st = $('.stars');
  if (st) {
    const all = $$('button', st);
    all.forEach((s, i) => {
      s.onmouseenter = s.onfocus = () => all.forEach((x, j) => x.classList.toggle('lit', j <= i));
      s.onclick = () => window.open(TA.cfg.review, '_blank', 'noopener');
    });
    st.onmouseleave = () => all.forEach(x => x.classList.remove('lit'));
  }
})();