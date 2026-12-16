/* Background motion: fine flowing waves (like threads held up by telekinesis) that draw in
   from the left on arrival, then drift slowly; a few hollow diamonds float upward.
   Light by design: paused when the tab is hidden, static for people who prefer reduced motion. */
(function () {
  const canvas = document.getElementById('fx');
  if (!canvas || !canvas.getContext) return;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1, waves = [], shapes = [], raf = 0, last = 0, start = 0;
  const INTRO = 1.8; // seconds for the waves to draw in

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function make() {
    const n = w < 600 ? 14 : 22;
    waves = Array.from({ length: n }, (_, i) => ({
      y: h * (0.08 + 0.62 * (i / (n - 1))),
      amp: 18 + Math.random() * 34,
      len: 0.0018 + Math.random() * 0.0024,
      speed: 0.08 + Math.random() * 0.14,
      phase: Math.random() * Math.PI * 2,
      tilt: -0.08 + Math.random() * 0.06,
      color: i % 5 === 2 ? '232,57,140' : '124,92,240',
      a: i % 5 === 2 ? 0.22 : 0.1 + Math.random() * 0.12,
      delay: i * 0.035
    }));
    const m = w < 600 ? 6 : 10;
    shapes = Array.from({ length: m }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 6 + Math.random() * 9, vy: -(5 + Math.random() * 8),
      rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      sway: 8 + Math.random() * 16, ph: Math.random() * 6, f: 0.2 + Math.random() * 0.3,
      color: Math.random() < 0.5 ? '124,92,240' : '232,57,140', a: 0.25 + Math.random() * 0.25
    }));
  }

  const ease = t => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const step = w < 600 ? 10 : 14;
    for (const wv of waves) {
      const reveal = reduce ? 1 : ease((t - wv.delay) / INTRO);
      if (reveal <= 0) continue;
      const end = w * reveal;
      ctx.beginPath();
      for (let x = 0; x <= end; x += step) {
        const y = wv.y + x * wv.tilt
          + Math.sin(x * wv.len + wv.phase + t * wv.speed) * wv.amp
          + Math.sin(x * wv.len * 2.3 - t * wv.speed * 0.7) * wv.amp * 0.25;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${wv.color},${wv.a})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    const shapeIn = reduce ? 1 : ease((t - 0.8) / 1.2);
    for (const s of shapes) {
      ctx.save();
      ctx.globalAlpha = s.a * shapeIn;
      ctx.translate(s.x + Math.sin(t * s.f + s.ph) * s.sway, s.y);
      ctx.rotate(s.rot + Math.PI / 4);
      ctx.strokeStyle = `rgb(${s.color})`; ctx.lineWidth = 1;
      ctx.strokeRect(-s.r / 2, -s.r / 2, s.r, s.r);
      ctx.restore();
    }
  }

  function frame(now) {
    if (!start) start = now;
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    for (const s of shapes) { s.y += s.vy * dt; s.rot += s.vr * dt; if (s.y < -20) { s.y = h + 20; s.x = Math.random() * w; } }
    draw((now - start) / 1000);
    raf = requestAnimationFrame(frame);
  }

  size(); make();
  if (reduce) { draw(10); window.addEventListener('resize', () => { size(); make(); draw(10); }); return; }
  raf = requestAnimationFrame(frame);
  window.addEventListener('resize', () => { size(); make(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(raf); last = 0; }
    else raf = requestAnimationFrame(frame);
  });
})();
