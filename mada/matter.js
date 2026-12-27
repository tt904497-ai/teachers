/* جسيمات الماء: تتغير حالتها مع الحرارة. كل جسيم يتحرك في وعاء واحد */
window.Matter = function (cv, get) {
  const N = 56, W = 400, H = 420, B = { x: 62, y: 60, w: 276, h: 316 }, R = 13, x = cv.getContext('2d'), P = [];
  for (let i = 0; i < N; i++) { const c = i % 8, r = Math.floor(i / 8); P.push({ hx: B.x + B.w / 2 + (c - 3.5) * 27.5, hy: B.y + B.h - 16 - r * 27, x: 0, y: 0, vx: 0, vy: 0 }); }
  P.forEach(p => { p.x = p.hx; p.y = p.hy; });
  let raf = 0, on = 1;
  const step = T => {
    const solid = T <= 0, gas = T >= 100, k = solid ? .5 + (T + 20) / 20 * 1.1 : 1;
    for (const p of P) {
      if (solid) { p.vx += (p.hx - p.x) * .07 + (Math.random() - .5) * k; p.vy += (p.hy - p.y) * .07 + (Math.random() - .5) * k; p.vx *= .78; p.vy *= .78; }
      else if (!gas) { const e = .35 + T / 100 * .9; p.vy += .34; p.vx += (Math.random() - .5) * e; p.vy += (Math.random() - .5) * e; p.vx *= .95; p.vy *= .95; }
      else { const s = Math.hypot(p.vx, p.vy) || 1, v = 3.4 + (T - 100) / 30 * 2.6; if (s < v) { const a = s < .6 ? Math.random() * 6.28 : Math.atan2(p.vy, p.vx); p.vx += Math.cos(a) * .3; p.vy += Math.sin(a) * .3; } else { p.vx *= v / s; p.vy *= v / s; } }
    }
    const it = gas ? 1 : solid ? 0 : 4;
    for (let n = 0; n < it; n++) for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const a = P[i], b = P[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, m = R * 2; if (d < m) { const f = (m - d) / d * .5; a.x -= dx * f; a.y -= dy * f; b.x += dx * f; b.y += dy * f; if (gas) { const nx = dx / d, ny = dy / d, q = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny; if (q > 0) { a.vx -= q * nx; a.vy -= q * ny; b.vx += q * nx; b.vy += q * ny; } } } }
    for (const p of P) { p.x += p.vx; p.y += p.vy; const l = B.x + R, r = B.x + B.w - R, t = B.y + R, b = B.y + B.h - R; if (p.x < l) { p.x = l; p.vx = Math.abs(p.vx) * .8; } if (p.x > r) { p.x = r; p.vx = -Math.abs(p.vx) * .8; } if (p.y < t) { p.y = t; p.vy = Math.abs(p.vy); } if (p.y > b) { p.y = b; p.vy = -Math.abs(p.vy) * (gas ? 1 : .3); } }
  };
  const draw = T => {
    const d = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth; if (!w) return; if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(w * H / W * d); } const s = cv.width / W; x.setTransform(s, 0, 0, s, 0, 0); x.clearRect(0, 0, W, H);
    x.fillStyle = '#FFFFFF8C'; x.beginPath(); x.roundRect(B.x, B.y - 14, B.w, B.h + 14, [6, 6, 26, 26]); x.fill();
    const c = T <= 0 ? ['#5BAEE0', '#A9DBF6'] : T < 100 ? ['#1F7FC4', '#7CC2EC'] : ['#D9622B', '#F6A97C'];
    for (const p of P) { x.fillStyle = c[0]; x.beginPath(); x.arc(p.x, p.y, R - .5, 0, 7); x.fill(); x.fillStyle = c[1]; x.beginPath(); x.arc(p.x - 4, p.y - 4, 4, 0, 7); x.fill(); }
    x.strokeStyle = '#17324D'; x.lineWidth = 7; x.lineJoin = 'round'; x.beginPath(); x.moveTo(B.x - 3, B.y - 14); x.lineTo(B.x - 3, B.y + B.h - 22); x.quadraticCurveTo(B.x - 3, B.y + B.h + 4, B.x + 24, B.y + B.h + 4); x.lineTo(B.x + B.w - 24, B.y + B.h + 4); x.quadraticCurveTo(B.x + B.w + 3, B.y + B.h + 4, B.x + B.w + 3, B.y + B.h - 22); x.lineTo(B.x + B.w + 3, B.y - 14); x.stroke();
    x.fillStyle = '#17324D'; x.beginPath(); x.roundRect(B.x - 20, B.y - 30, B.w + 40, 20, 7); x.fill(); x.beginPath(); x.roundRect(B.x + B.w / 2 - 34, B.y - 46, 68, 20, 9); x.fill();
  };
  const loop = () => { if (!cv.isConnected) return; if (on) { const T = get(); step(T); draw(T); } raf = requestAnimationFrame(loop); };
  new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(cv);
  for (let i = 0; i < 60; i++) step(get()); draw(get());
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return { kick() { for (let i = 0; i < 90; i++) step(get()); draw(get()); } };
  loop(); return { kick() {} };
};
