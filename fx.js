/* Background motion: a few slow-drifting particles and hollow diamonds that float as if
   held up by telekinesis. Light by design: ~40 shapes, paused when the tab is hidden,
   off entirely for people who prefer reduced motion. */
(function () {
  const canvas = document.getElementById('fx');
  if (!canvas || !canvas.getContext) return;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1, items = [], raf = 0, last = 0;
  const COLORS = ['201,182,255', '255,61,154', '239,235,247'];

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function make() {
    const n = Math.round(Math.min(46, Math.max(18, (w * h) / 32000)));
    items = Array.from({ length: n }, () => {
      const kind = Math.random() < 0.22 ? 'diamond' : 'dot';
      return {
        kind,
        x: Math.random() * w, y: Math.random() * h,
        r: kind === 'diamond' ? 5 + Math.random() * 8 : 0.8 + Math.random() * 1.8,
        vy: -(4 + Math.random() * 10),            // px per second, drifting upward
        sway: 10 + Math.random() * 24, phase: Math.random() * Math.PI * 2, freq: 0.15 + Math.random() * 0.3,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.25,
        a: 0.18 + Math.random() * 0.45,
        c: COLORS[kind === 'diamond' ? (Math.random() < 0.5 ? 0 : 1) : Math.floor(Math.random() * 3)]
      };
    });
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    for (const p of items) {
      const x = p.x + Math.sin(t * p.freq + p.phase) * p.sway;
      ctx.globalAlpha = p.a;
      if (p.kind === 'dot') {
        ctx.fillStyle = `rgb(${p.c})`;
        ctx.beginPath(); ctx.arc(x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.save(); ctx.translate(x, p.y); ctx.rotate(p.rot + Math.PI / 4);
        ctx.strokeStyle = `rgb(${p.c})`; ctx.lineWidth = 1;
        ctx.strokeRect(-p.r / 2, -p.r / 2, p.r, p.r);
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
  }

  function step(now) {
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    for (const p of items) {
      p.y += p.vy * dt; p.rot += p.vr * dt;
      if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
    }
    draw(now / 1000);
    raf = requestAnimationFrame(step);
  }

  size(); make(); draw(0);
  if (reduce) return;
  raf = requestAnimationFrame(step);
  window.addEventListener('resize', () => { size(); make(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(raf); last = 0; }
    else raf = requestAnimationFrame(step);
  });
})();
