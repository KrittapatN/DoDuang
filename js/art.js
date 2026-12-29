/* All illustrations are drawn in SVG */
(function () {
const DD = window.DD;
const R = '#c4202c', K = '#5a0d1a', Y = '#ffc727', P = '#ffc2c6', W = '#fff6f4', O = '#f5832b', T = '#0e8f8a', B = '#58b4e5', V = '#7b4aa8';
const pt = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
const f1 = (n) => +n.toFixed(1);
const star = (x, y, r, c, n = 5, k = 0.42) => { let d = ''; for (let i = 0; i < n * 2; i++) { const [a, b] = pt(x, y, i % 2 ? r * k : r, -90 + (i * 180) / n); d += (i ? 'L' : 'M') + f1(a) + ' ' + f1(b); } return `<path d="${d}Z" fill="${c}"/>`; };
const petals = (cx, cy, r, len, w, n, c, extra = '') => Array.from({ length: n }, (_, i) => `<path d="M0 ${-r}C${-w} ${-r - len * 0.35} ${-w * 0.6} ${-r - len * 0.75} 0 ${-r - len}C${w * 0.6} ${-r - len * 0.75} ${w} ${-r - len * 0.35} 0 ${-r}Z" fill="${c}" transform="translate(${cx} ${cy}) rotate(${(360 / n) * i})" ${extra}/>`).join('');

const GLYPH = ['M12 21V9C12 4 8 3 6 5S5 10 7 11M12 9c0-5 4-6 6-4s1 5-1 6','M7 15a5 5 0 1 0 10 0a5 5 0 1 0-10 0M5 4c1 4 4 6 7 6s6-2 7-6','M5 4c4 2 10 2 14 0M5 20c4-2 10-2 14 0M9 5v14M15 5v14','M5 9a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M14 15a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M5 8c3-4 10-5 15-1M19 16c-3 4-10 5-15 1','M5 14a3 3 0 1 0 6 0a3 3 0 1 0-6 0M10.500 12C7 5 10 3 13 3s6 4 3 9-1 8 4 7','M4 6c2 0 2 1 2 3v9M6 9c1-4 5-4 5 0v9M11 9c1-4 5-4 5 0v7c0 3 1 5 4 5M16 11c3-3 6 0 4 4s-5 5-7 6','M4 20h16M4 16h5c-3-3-2-9 3-9s6 6 3 9h5','M4 6c2 0 2 1 2 3v9M6 9c1-4 5-4 5 0v9M11 9c1-4 5-4 5 0v8c0 2 1 3 4 3M18 17l3 3-3 3','M5 19L19 5M11 5h8v8M7 11l6 6','M4 5c3 0 3 3 3 6v6M7 10c1-5 6-6 6 0v6c0 4-2 5-4 5M13 15c2-4 7-2 6 1s-5 3-6 0','M3 10l4-3 3 3 4-3 3 3 4-3M3 17l4-3 3 3 4-3 3 3 4-3','M6 3c4 5 4 13 0 18M18 3c-4 5-4 13 0 18M4 12h16'];
const glyph = (i, x, y, s, c, w = 1.8) => `<path d="${GLYPH[i]}" transform="translate(${f1(x - 12 * s)} ${f1(y - 12 * s)}) scale(${s})" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const signIcon = (i) => `<svg viewBox="0 0 24 24" aria-hidden="true">${glyph(i, 12, 12, 1, 'currentColor')}</svg>`;

/* Moon disc at its real phase, el = angle from the Sun */
function moonDisc(cx, cy, r, el, lit = '#fff6d8', dark = '#7a1223') {
  const k = Math.cos((el * Math.PI) / 180), wax = el < 180, rx = Math.abs(k) * r;
  const s1 = wax ? 1 : 0, s2 = (k > 0) === wax ? 0 : 1;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${dark}"/><path d="M${cx} ${cy - r}A${r} ${r} 0 0 ${s1} ${cx} ${cy + r}A${f1(rx)} ${r} 0 0 ${s2} ${cx} ${cy - r}Z" fill="${lit}"/>`;
}

/* Thai zodiac wheel, Aries at the top, running anticlockwise */
function wheel({ pos, asc = null, base = null, el = null, deco = false, label }) {
  const C = 300, ang = (lon) => -90 - (lon - 15); let s = '';
  if (deco) s += `<g class="spin">${petals(C, C, 236, 60, 22, 36, Y)}${petals(C, C, 232, 40, 15, 36, O)}</g><circle cx="300" cy="300" r="240" fill="${K}"/>`;
  const Ro = 232, Ri = 176;
  for (let i = 0; i < 12; i++) {
    const a0 = ang(i * 30), a1 = ang((i + 1) * 30), [x0, y0] = pt(C, C, Ro, a0), [x1, y1] = pt(C, C, Ro, a1), [x2, y2] = pt(C, C, Ri, a1), [x3, y3] = pt(C, C, Ri, a0);
    const on = base === i;
    s += `<path d="M${f1(x0)} ${f1(y0)}A${Ro} ${Ro} 0 0 0 ${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}A${Ri} ${Ri} 0 0 1 ${f1(x3)} ${f1(y3)}Z" fill="${on ? Y : i % 2 ? '#ffdcdd' : W}"/>`;
    const [gx, gy] = pt(C, C, 204, ang(i * 30 + 15));
    s += glyph(i, gx, gy - 10, 0.95, R, 2.2) + `<text x="${f1(gx)}" y="${f1(gy + 19)}" text-anchor="middle" font-size="16" font-weight="600" fill="${K}">${DD.SIGNS[i].n}</text>`;
  }
  s += `<circle cx="300" cy="300" r="176" fill="${deco ? '#a3172a' : '#c4202c'}"/>`;
  for (let i = 0; i < 12; i++) { const [a, b] = pt(C, C, 176, ang(i * 30)), [c, d] = pt(C, C, 74, ang(i * 30)); s += `<path d="M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}" stroke="#ffffff40"/>`; }
  if (base !== null) for (let i = 0; i < 12; i++) { const [a, b] = pt(C, C, 88, ang(((base + i) % 12) * 30 + 15)); s += `<text x="${f1(a)}" y="${f1(b + 4)}" text-anchor="middle" font-size="13" fill="#ffd9da">${DD.HOUSES[i].n}</text>`; }
  /* keep planets from overlapping: close ones move to an inner ring */
  const placed = [];
  for (const o of DD.astro.PLANETS.map((p) => pos[p]).sort((a, b) => a.lon - b.lon)) {
    let r = 154; const near = (q) => { const [a, b] = pt(C, C, r, ang(o.lon)), [c, d] = pt(C, C, q.r, ang(q.lon)); return Math.hypot(a - c, b - d) < 31; };
    for (const rr of [154, 124, 104, 139, 114]) { r = rr; if (!placed.some(near)) break; }
    placed.push({ lon: o.lon, r });
    const q = DD.PLANETS[o.p], [x, y] = pt(C, C, r, ang(o.lon)), [m, n] = pt(C, C, 176, ang(o.lon)), [m2, n2] = pt(C, C, r + 14, ang(o.lon));
    s += `<path d="M${f1(m)} ${f1(n)}L${f1(m2)} ${f1(n2)}" stroke="${q.c}" stroke-width="2"/><circle cx="${f1(x)}" cy="${f1(y)}" r="15" fill="${q.c}" stroke="#fff" stroke-width="2"/><text x="${f1(x)}" y="${f1(y + 6.5)}" text-anchor="middle" font-size="19" font-family="Chonburi,serif" fill="${q.ink}">${q.num}</text>`;
  }
  if (asc !== null) { const [a, b] = pt(C, C, 236, ang(asc)), [c, d] = pt(C, C, 166, ang(asc)); s += `<path d="M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}" stroke="${K}" stroke-width="5"/>`; const [e, g] = pt(C, C, 252, ang(asc)); s += `<circle cx="${f1(e)}" cy="${f1(g)}" r="17" fill="${K}"/><text x="${f1(e)}" y="${f1(g + 6)}" text-anchor="middle" font-size="18" font-family="Chonburi,serif" fill="${Y}">L</text>`; }
  s += petals(C, C, 52, 18, 8, 16, Y) + (el !== null ? moonDisc(300, 300, 54, el) : `<circle cx="300" cy="300" r="54" fill="${K}"/>`);
  const v = deco ? '0 0 600 600' : asc !== null ? '26 26 548 548' : '64 64 472 472';
  return `<svg viewBox="${v}" role="img" aria-label="${label || 'Zodiac wheel showing planet positions'}">${s}</svg>`;
}

/* ===== tarot cards 120x200 ===== */
const cir = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const rect = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const pa = (d, c) => `<path d="${d}" fill="${c}"/>`;
const ln = (d, c, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const crown = (x, y, c = Y) => pa(`M${x - 9} ${y}l-2-10 6 5 5-8 5 8 6-5-2 10z`, c);
const SK = '#f7c9a4';
const fig = (x, y, h, c, c2 = '#0002') => pa(`M${x - h * 0.3} ${y}C${x - h * 0.3} ${y - h * 0.5} ${x - h * 0.16} ${y - h * 0.72} ${x} ${y - h * 0.74}C${x + h * 0.16} ${y - h * 0.72} ${x + h * 0.3} ${y - h * 0.5} ${x + h * 0.3} ${y}Z`, c) + pa(`M${x} ${y - h * 0.74}C${x + h * 0.16} ${y - h * 0.72} ${x + h * 0.3} ${y - h * 0.5} ${x + h * 0.3} ${y}H${x + h * 0.06}Z`, c2) + cir(x, y - h * 0.84, h * 0.14, SK) + pa(`M${x - h * 0.15} ${y - h * 0.82}a${h * 0.15} ${h * 0.16} 0 0 1 ${h * 0.3} 0c-${h * 0.1} -${h * 0.08} -${h * 0.2} -${h * 0.08} -${h * 0.3} 0z`, '#3a0a12');
const sun = (x, y, r, c = Y) => petals(x, y, r + 2, r * 0.7, r * 0.18, 14, c) + cir(x, y, r, c);
const cres = (x, y, r, c = Y) => pa(`M${x + r * 0.35} ${y - r}A${r} ${r} 0 1 0 ${x + r * 0.35} ${y + r}A${r * 1.05} ${r * 1.05} 0 0 1 ${x + r * 0.35} ${y - r}Z`, c);
const hill = (y, c, k = 12) => pa(`M0 ${y}Q30 ${y - k} 62 ${y}T120 ${y - 4}V200H0Z`, c);
const sym = {
  wands: (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${rect(-3, -20, 6, 40, '#8a4b1f', 3)}${pa('M0-26c8 6 6 14 0 14s-8-8 0-14z', O)}${pa('M3-6c8-6 12-2 12-2s-4 8-12 6z', '#2f9e5b')}</g>`,
  cups: (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${pa('M-13-16h26c0 16-6 22-10 23v7h7v5h-20v-5h7v-7c-4-1-10-7-10-23z', Y)}${pa('M2-16h11c0 16-6 22-10 23v7h7v5H2z', '#e39a13')}${pa('M-13-16a13 4 0 0 0 26 0a13 4 0 0 0-26 0z', B)}</g>`,
  swords: (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${pa('M0-26l4 6v26h-8v-26z', W)}${pa('M0-26l4 6v26H0z', '#c9d4dc')}${rect(-11, 6, 22, 4, Y, 2)}${rect(-2.5, 10, 5, 10, O, 2)}${cir(0, 22, 3.5, Y)}</g>`,
  pentacles: (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${cir(0, 0, 17, '#e39a13')}${cir(-1, -1, 15, Y)}${star(-1, -1, 11, R)}</g>`
};
const PIPS = { 1: [[60, 100]], 2: [[60, 62], [60, 138]], 3: [[60, 50], [60, 100], [60, 150]], 4: [[36, 62], [84, 62], [36, 138], [84, 138]], 5: [[36, 56], [84, 56], [60, 100], [36, 144], [84, 144]], 6: [[36, 50], [84, 50], [36, 100], [84, 100], [36, 150], [84, 150]], 7: [[36, 50], [84, 50], [60, 76], [36, 102], [84, 102], [36, 152], [84, 152]], 8: [[36, 46], [84, 46], [36, 82], [84, 82], [36, 118], [84, 118], [36, 154], [84, 154]], 9: [[30, 52], [60, 52], [90, 52], [30, 100], [60, 100], [90, 100], [30, 148], [60, 148], [90, 148]], 10: [[36, 42], [84, 42], [60, 62], [36, 82], [84, 82], [36, 118], [84, 118], [60, 138], [36, 158], [84, 158]] };
const SBG = { wands: ['#ffc727', '#fff1c9'], cups: ['#ffd3d6', '#f28a94'], swords: ['#5a0d1a', '#8a1a2b'], pentacles: ['#c9ebe4', '#0e8f8a'] };
const MAJ = [
  () => rect(0, 0, 120, 200, '#ffe08a') + sun(92, 38, 13, R) + pa('M0 128H66L56 200H0Z', T) + pa('M66 128l-10 72h12l8-60z', '#0a6b67') + fig(44, 128, 66, R) + ln('M54 92L76 66', '#8a4b1f') + cir(80, 62, 8, Y) + pa('M16 128v-10l5-6 5 4 10 1v11h-4v-6h-9v6z', W),
  () => rect(0, 0, 120, 200, R) + fig(60, 156, 92, W) + ln('M72 104L88 60', W, 7) + ln('M88 60v-16', Y, 4) + ln('M48 106L34 130', W, 7) + ln('M46 48c8-10 20 10 28 0s-20-10-28 0z', Y) + rect(12, 146, 96, 10, '#8a4b1f') + rect(18, 156, 8, 44, K) + rect(94, 156, 8, 44, K) + sym.cups(28, 134, 0.6) + sym.pentacles(92, 137, 0.5) + ln('M50 143h24', Y, 4),
  () => rect(0, 0, 120, 200, '#2b6f9c') + rect(10, 30, 18, 170, K) + rect(92, 30, 18, 170, W) + rect(6, 24, 26, 8, Y) + rect(88, 24, 26, 8, Y) + petals(60, 60, 12, 20, 8, 12, P) + fig(60, 178, 104, B) + cres(60, 60, 12) + rect(48, 122, 24, 14, W, 2) + cres(56, 184, 12, Y),
  () => rect(0, 0, 120, 200, '#ffc2c6') + hill(140, '#2f9e5b') + fig(60, 170, 104, R) + crown(60, 72) + [18, 32, 88, 102].map((x, i) => ln(`M${x} 192V${140 + (i % 2) * 10}`, Y, 3) + petals(x, 146 + (i % 2) * 10, 0, 12, 4, 6, Y)).join('') + pa('M60 142c-14-12-10-22-4-20 3 1 4 4 4 4s1-3 4-4c6-2 10 8-4 20z', Y),
  () => rect(0, 0, 120, 200, O) + pa('M0 120L26 70 44 104 60 66 86 110 102 78 120 116V200H0Z', '#a3172a') + rect(28, 78, 64, 110, K, 4) + rect(24, 70, 12, 118, Y, 3) + rect(84, 70, 12, 118, Y, 3) + fig(60, 184, 100, R) + crown(60, 90) + ln('M82 164V112', Y, 4) + cir(82, 108, 6, Y),
  () => rect(0, 0, 120, 200, '#7a1223') + rect(8, 20, 14, 180, P) + rect(98, 20, 14, 180, P) + fig(60, 156, 104, W) + crown(60, 60) + crown(60, 52) + ln('M88 156V52M80 62h16M78 72h20M82 82h12', Y) + fig(36, 200, 48, R) + fig(84, 200, 48, T),
  () => rect(0, 0, 120, 200, '#ffd3d6') + sun(60, 42, 16) + hill(168, '#2f9e5b') + fig(38, 178, 84, R) + fig(82, 178, 84, T) + ln('M50 136L70 136', SK, 6) + pa('M60 104c-16-13-12-25-5-23 4 1 5 5 5 5s1-4 5-5c7-2 11 10-5 23z', R),
  () => rect(0, 0, 120, 200, B) + pa('M22 40h76l6 20H16z', K) + star(40, 50, 5, Y) + star(60, 50, 5, Y) + star(80, 50, 5, Y) + rect(22, 60, 4, 60, Y) + rect(94, 60, 4, 60, Y) + fig(60, 134, 76, R) + rect(18, 116, 84, 48, Y, 6) + star(60, 140, 14, R, 8) + [28, 92].map((x) => cir(x, 170, 18, K) + cir(x, 170, 12, W) + cir(x, 170, 4, K)).join(''),
  () => rect(0, 0, 120, 200, '#ffe08a') + hill(160, T) + ln('M46 40c8-10 20 10 28 0s-20-10-28 0z', R) + fig(42, 184, 108, W) + petals(84, 140, 15, 14, 7, 14, O) + cir(84, 140, 18, Y) + cir(78, 136, 2.2, K) + cir(90, 136, 2.2, K) + pa('M80 143h8l-4 5z', K) + ln('M54 122L72 126', SK, 6) + pa('M66 184c0-22 10-26 20-26s22 6 22 26z', Y),
  () => rect(0, 0, 120, 200, K) + star(24, 34, 4, Y) + star(96, 26, 3, Y) + star(18, 72, 3, W) + pa('M0 200L40 130 70 170 96 140 120 170V200Z', '#8a1a2b') + pa('M56 66c-18 4-26 50-26 120h52c0-70-8-116-26-120z', '#8c8793') + pa('M56 66c18 4 26 50 26 120H60z', '#6b6672') + cir(56, 90, 10, SK) + ln('M90 186V96', '#8a4b1f', 4) + cir(90, 104, 22, '#ffc72755') + rect(82, 92, 16, 22, Y, 4) + star(90, 103, 6, R, 6),
  () => rect(0, 0, 120, 200, O) + petals(60, 100, 44, 14, 8, 16, Y) + cir(60, 100, 46, K) + cir(60, 100, 38, Y) + cir(60, 100, 14, R) + [0, 45, 90, 135].map((a) => `<path d="M22 100H98" stroke="${K}" stroke-width="3" transform="rotate(${a} 60 100)"/>`).join('') + cir(60, 100, 9, W) + star(20, 28, 7, W) + star(100, 28, 7, W) + star(20, 172, 7, W) + star(100, 172, 7, W),
  () => rect(0, 0, 120, 200, '#a3172a') + rect(8, 20, 10, 180, W) + rect(102, 20, 10, 180, W) + ln('M60 50V168', Y, 5) + star(60, 42, 10, Y) + ln('M26 70H94', Y, 5) + ln('M26 70L14 112M26 70L38 112M94 70L82 112M94 70L106 112', Y, 2) + pa('M10 112h32a16 13 0 0 1-32 0z', Y) + pa('M78 112h32a16 13 0 0 1-32 0z', Y) + rect(38, 166, 44, 10, Y, 4),
  () => rect(0, 0, 120, 200, T) + rect(16, 26, 88, 8, '#8a4b1f', 3) + rect(20, 26, 8, 174, '#6d3712') + rect(92, 26, 8, 174, '#6d3712') + ln('M60 34V60', Y) + `<g transform="rotate(180 60 105)">${fig(60, 146, 90, R)}</g>` + petals(60, 141, 14, 12, 4, 12, Y) + cir(60, 140, 11, SK),
  () => rect(0, 0, 120, 200, '#3a0a12') + pa('M0 150H120V200H0Z', '#7a1223') + sun(94, 140, 14) + rect(0, 150, 120, 50, '#7a1223') + cir(54, 84, 30, W) + rect(40, 104, 28, 20, W, 5) + cir(43, 86, 8, '#3a0a12') + cir(65, 86, 8, '#3a0a12') + pa('M54 94l-4 9h8z', '#3a0a12') + ln('M47 112v10M54 112v10M61 112v10', '#3a0a12', 2) + petals(54, 172, 5, 15, 8, 8, W) + cir(54, 172, 6, Y),
  () => rect(0, 0, 120, 200, '#ffd3d6') + pa('M60 96C20 50 6 90 12 140c14-26 30-26 48-22z', W) + pa('M60 96c40-46 54-6 48 44-14-26-30-26-48-22z', W) + fig(60, 180, 108, R) + sun(60, 32, 8) + sym.cups(34, 128, 0.7) + sym.cups(88, 152, 0.7) + ln('M42 118Q66 120 82 142', B, 5) + pa('M0 180h120v20H0z', B),
  () => rect(0, 0, 120, 200, '#3a0a12') + pa('M60 60C34 30 8 60 10 92c16-10 30-6 50 6z', '#7a1223') + pa('M60 60c26-30 52 0 50 32-16-10-30-6-50 6z', '#7a1223') + fig(60, 142, 88, R) + ln('M50 62c-10-4-12-14-8-22M70 62c10-4 12-14 8-22', Y, 5) + rect(34, 140, 52, 24, K) + fig(28, 196, 50, P) + fig(92, 196, 50, P) + ln('M34 170Q60 150 86 170', Y, 3) + star(60, 112, 9, Y),
  () => rect(0, 0, 120, 200, K) + pa('M40 200V66h40V200z', '#c9b6ae') + pa('M62 66h18V200H62z', '#9c8a83') + pa('M34 66V50h9v7h9v-7h9v7h9v-7h9v7h7v9z', Y) + pa('M104 14L70 50l14 2-24 32 44-40-14-3z', Y) + rect(54, 92, 12, 18, O, 6) + rect(54, 132, 12, 18, O, 6) + pa('M80 74c14-6 6-16 14-22 6 14 8 24-14 34zM40 88c-14-4-8-16-16-24-4 16-2 28 16 32z', O) + `<g transform="rotate(150 22 140)">${fig(22, 152, 34, B)}</g>` + hill(186, '#2b0610'),
  () => rect(0, 0, 120, 200, '#1f5f87') + star(60, 56, 28, Y, 8) + [[20, 30], [100, 30], [16, 84], [104, 84], [32, 110], [88, 110], [60, 108]].map(([x, y]) => star(x, y, 6, W, 8)).join('') + pa('M0 150Q60 138 120 150V200H0Z', B) + fig(60, 164, 48, P) + ln('M46 146L30 168M74 146L90 168', W, 4) + ln('M10 182q10-6 20 0t20 0 20 0 20 0 20 0', W, 2),
  () => rect(0, 0, 120, 200, '#4b2a6b') + cir(60, 52, 28, Y) + cres(66, 52, 26, W) + rect(8, 90, 20, 80, '#2c1640') + rect(92, 90, 20, 80, '#2c1640') + rect(5, 84, 26, 8, '#2c1640') + rect(89, 84, 26, 8, '#2c1640') + hill(160, T) + pa('M54 200C48 180 74 168 62 150h6c14 18-10 30-2 50z', Y) + pa('M34 166l2-16 5-5 3 5 5 2-4 4 4 10zM88 166l-2-16-5-5-3 5-5 2 4 4-4 10z', W),
  () => rect(0, 0, 120, 200, B) + sun(60, 66, 30) + cir(50, 62, 3, K) + cir(70, 62, 3, K) + ln('M48 74q12 10 24 0', K, 3) + rect(0, 150, 120, 50, '#2f9e5b') + [18, 60, 102].map((x) => ln(`M${x} 196V152`, '#1f6d3e', 4) + petals(x, 146, 6, 10, 5, 12, Y) + cir(x, 146, 8, '#8a4b1f')).join(''),
  () => rect(0, 0, 120, 200, '#ffe08a') + cir(30, 40, 18, W) + cir(54, 34, 22, W) + cir(84, 40, 18, W) + pa('M46 52l10-4 30 44-22 12z', O) + ln('M50 50l28 46', Y, 3) + rect(0, 160, 120, 40, B) + [26, 60, 94].map((x, i) => fig(x, 176, 54 + (i === 1 ? 10 : 0), [R, W, T][i]) + rect(x - 18, 164, 36, 24, '#8c8793', 3)).join(''),
  () => rect(0, 0, 120, 200, V) + petals(60, 100, 36, 16, 10, 20, '#2f9e5b') + `<ellipse cx="60" cy="100" rx="38" ry="52" fill="none" stroke="#2f9e5b" stroke-width="12"/>` + `<ellipse cx="60" cy="100" rx="32" ry="46" fill="#ffd3d6"/>` + fig(60, 140, 76, R) + star(18, 26, 9, Y) + star(102, 26, 9, Y) + star(18, 174, 9, Y) + star(102, 174, 9, Y)
];
let uid = 0;
function cardArt(c, plain) {
  const id = 'k' + ++uid; let s;
  if (c.major) s = MAJ[c.no]();
  else {
    const [a, b] = SBG[c.suit]; s = rect(0, 0, 120, 200, a);
    if (c.rank <= 10) { s += c.rank === 1 ? petals(60, 100, 30, 34, 12, 14, b) + sym[c.suit](60, 100, 1.7) : cir(60, 100, 56, b) + PIPS[c.rank].map(([x, y]) => sym[c.suit](x, y, c.rank < 4 ? 1.05 : c.rank < 7 ? 0.85 : 0.72)).join(''); }
    else {
      const k = c.rank - 10, col = [T, R, V, K][k - 1];
      s += cir(60, 92, 50, b);
      if (k === 4) s += rect(24, 60, 72, 130, '#8a4b1f', 6) + rect(30, 66, 60, 120, b, 4);
      if (k === 2) s += pa('M14 190c0-40 20-52 44-52 16 0 22-20 34-26l4-10 6 10c10 6 12 20 4 26-6 2-10 0-14-2 0 20-4 54-6 54z', W) + pa('M84 118c-8 6-14 16-16 26l8-4c2-10 8-14 12-18z', K);
      s += fig(54, k === 2 ? 158 : 184, k === 1 ? 96 : k === 2 ? 90 : 116, col);
      const top = k === 1 ? 100 : k === 2 ? 78 : 82; const cy = (k === 2 ? 158 : 184) - (k === 1 ? 96 : k === 2 ? 90 : 116) * 0.97;
      s += k === 1 ? pa(`M38 ${cy + 8}q16-16 32 0l8 4H36z`, R) : k === 2 ? pa(`M42 ${cy + 8}a12 12 0 0 1 24 0zM54 ${cy - 4}q14-12 18 2-8-2-18 4z`, Y) : crown(54, cy + 4);
      s += sym[c.suit](88, top + 14, 1);
    }
  }
  return `<svg viewBox="0 0 120 200" role="img" aria-label="${plain ? '' : `${c.n} card`}"><clipPath id="${id}"><rect width="120" height="200" rx="9"/></clipPath><g clip-path="url(#${id})">${s}</g><rect x="2" y="2" width="116" height="196" rx="8" fill="none" stroke="#fff6f4" stroke-width="4"/><rect x="4.500" y="4.500" width="111" height="191" rx="6" fill="none" stroke="${K}"/></svg>`;
}
const cardBack = `<svg viewBox="0 0 120 200" aria-hidden="true"><rect width="120" height="200" rx="9" fill="${W}"/><rect x="5" y="5" width="110" height="190" rx="6" fill="${R}"/>${petals(60, 100, 16, 30, 11, 12, Y)}${cir(60, 100, 15, K)}${cres(62, 100, 9)}${[[60, 26], [60, 174]].map(([x, y]) => star(x, y, 11, Y, 8)).join('')}</svg>`;

/* hand and face */
const HAND = 'M100 402C96 372 90 352 78 330C62 302 44 282 30 262C18 244 32 228 50 238C66 247 80 262 92 270C96 240 92 200 88 164C84 128 82 96 84 74C86 54 110 54 114 74C118 102 120 136 126 172L132 172C130 134 128 90 132 56C134 34 162 34 164 56C166 92 166 134 168 172L174 172C176 138 178 102 184 74C188 54 214 58 212 80C210 114 208 146 208 180L214 184C220 160 226 136 234 116C242 98 264 106 260 126C254 160 252 196 252 232C252 280 246 320 232 348C224 366 222 384 222 402Z';
const hand = (lines) => `<svg viewBox="14 24 262 390" role="img" aria-label="Palm with the selected line"><path d="${HAND}" fill="#f7c9a4"/><path d="M234 116c8-18 30-10 26 10-6 34-8 70-8 106 0 48-6 88-20 116-8 18-10 36-10 54h-22c0-40 26-60 30-130 2-50-2-110 4-156z" fill="#eeb18a"/><path d="M88 164q14 6 34-2M130 168q18 6 36 0M172 170q18 6 36 4M214 186q16 8 36 8" fill="none" stroke="#d98f68" stroke-width="2.500"/>${lines}</svg>`;
const FACE = `<path d="M52 150C44 128 34 150 40 176C44 198 54 206 62 204ZM248 150c8-22 18 0 12 26-4 22-14 30-22 28z" fill="#eeb18a"/><path d="M150 32C88 32 54 84 54 150C54 232 98 326 150 326S246 232 246 150C246 84 212 32 150 32Z" fill="#f7c9a4"/><path d="M150 32c62 0 96 52 96 118 0 82-44 176-96 176 40-20 72-100 72-176 0-60-24-104-72-118z" fill="#eeb18a"/><path d="M150 14C70 10 34 70 48 150c6-40 24-72 50-88 44 14 92 10 118-8 22 20 32 58 36 96C266 70 230 10 150 14z" fill="#3a0a12"/><path d="M86 130q22-14 44-2M170 128q22-12 44 2" stroke="#3a0a12" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M88 152q20-14 40 0-20 12-40 0zM172 152q20-14 40 0-20 12-40 0z" fill="#fff"/><circle cx="108" cy="151" r="7" fill="#3a0a12"/><circle cx="192" cy="151" r="7" fill="#3a0a12"/><path d="M146 140c0 30-14 52-16 64 6 12 34 12 40 0" fill="none" stroke="#d98f68" stroke-width="3.500" stroke-linecap="round"/><path d="M120 254q30-18 60 0-30 26-60 0z" fill="#c4202c"/><path d="M120 254q30 6 60 0" stroke="#5a0d1a" stroke-width="2" fill="none"/>`;

/* tool pictures 240x130 */
const mini = (id) => {
  const a = {
    today: () => sun(120, 128, 56, Y) + cir(120, 128, 46, O) + pa('M0 116q30-12 60 0t60 0 60 0 60 0V130H0z', R),
    chart: () => petals(120, 118, 82, 18, 8, 28, Y) + cir(120, 118, 84, W) + cir(120, 118, 60, R) + Array.from({ length: 12 }, (_, i) => glyph(i, ...pt(120, 118, 72, -90 - i * 30), 0.7, K, 2.4)).join('') + [[1, 200], [2, 250], [5, 300], [6, 335]].map(([p, d]) => { const [x, y] = pt(120, 118, 42, d); return cir(f1(x), f1(y), 9, DD.PLANETS[p].c); }).join('') + cir(120, 118, 16, Y),
    birthday: () => [1, 2, 3, 4, 5, 6, 7].map((p, i) => { const [x, y] = pt(120, 132, 88, 180 + i * 30); return cir(f1(x), f1(y), 21, DD.PLANETS[p].c) + `<text x="${f1(x)}" y="${f1(y + 9)}" text-anchor="middle" font-family="Chonburi,serif" font-size="25" fill="${DD.PLANETS[p].ink}">${DD.PLANETS[p].num}</text>`; }).join('') + cir(120, 132, 40, K),
    sign: () => [8, 9, 10, 0, 4, 7].map((g, i) => cir(40 + (i % 3) * 80, 34 + Math.floor(i / 3) * 66, 29, i % 2 ? Y : W) + glyph(g, 40 + (i % 3) * 80, 34 + Math.floor(i / 3) * 66, 1.5, R, 2)).join(''),
    tarot: () => [[-22, 8, 17], [0, 6, 19], [22, 8, 18]].map(([r, , n], i) => `<g transform="translate(${66 + i * 54} ${i === 1 ? 14 : 24}) rotate(${r} 0 130)"><g transform="translate(-42 0) scale(.72)">${cardArt(DD.CARDS[n], true).replace('<svg ', '<svg width="120" height="200" ')}</g></g>`).join(''),
    siamsi: () => [-30, -18, -7, 5, 16, 28].map((x, i) => `<g transform="rotate(${x / 1.6} 120 130)">${rect(116 + x, 14 + (i % 3) * 9, 9, 90, Y, 4) + rect(116 + x, 14 + (i % 3) * 9, 9, 14, R, 4)}</g>`).join('') + pa('M76 70h88l-8 60H84z', K) + pa('M130 70h34l-8 60h-26z', '#3a0a12') + rect(72, 64, 96, 12, O, 5),
    numbers: () => `<g font-family="Chonburi,serif" text-anchor="middle">${[['4', 46, 96, 104, K], ['5', 122, 112, 128, R], ['9', 200, 90, 96, K]].map(([t, x, y, s, c]) => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}">${t}</text>`).join('')}</g>`,
    match: () => cir(88, 76, 52, R) + cir(152, 76, 52, Y) + pa('M120 35a52 52 0 0 1 0 82 52 52 0 0 1 0-82z', O) + pa('M120 98c-24-19-18-37-8-34 6 2 8 8 8 8s2-6 8-8c10-3 16 15-8 34z', W),
    animal: () => ln('M0 12Q120 40 240 12', Y, 3) + [[60, 26, 0.8], [120, 32, 1.15], [180, 26, 0.8]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${rect(-10, 0, 20, 6, Y)}${pa('M0 6c-40 0-40 54 0 54s40-54 0-54z', R)}${ln('M0 6v54M-14 9c-12 14-12 34 0 48M14 9c12 14 12 34 0 48', '#7a1223', 2)}${rect(-10, 59, 20, 6, Y)}${ln('M-4 66v14M0 66v18M4 66v14', Y, 2)}</g>`).join(''),
    rerk: () => rect(56, 18, 128, 120, W, 8) + rect(56, 18, 128, 32, R, 8) + rect(56, 40, 128, 10, R) + [80, 160].map((x) => rect(x - 4, 8, 8, 24, K, 4)).join('') + Array.from({ length: 15 }, (_, i) => cir(78 + (i % 5) * 21, 68 + Math.floor(i / 5) * 22, 7, [6, 9].includes(i) ? Y : i === 7 ? R : P)).join(''),
    dream: () => cres(176, 48, 34, Y) + star(60, 24, 8, Y) + star(110, 16, 5, W) + star(216, 100, 7, W) + cir(70, 104, 32, W) + cir(108, 84, 40, W) + cir(150, 106, 30, W) + rect(44, 104, 134, 30, W) + ln('M86 94q8 8 16 0M118 94q8 8 16 0', K, 3),
    palm: () => `<g transform="translate(52 -8) scale(.5)">${hand(`<g fill="none" stroke="${R}" stroke-width="7" stroke-linecap="round"><path d="${DD.PALM[0].o[1][1]}"/><path d="${DD.PALM[1].o[0][1]}"/><path d="${DD.PALM[2].o[0][1]}"/></g>`).replace('<svg ', '<svg width="262" height="390" ')}</g>`,
    mole: () => `<g transform="translate(45 0) scale(.5)">${FACE}<circle cx="164" cy="238" r="7" fill="${K}"/><circle cx="86" cy="196" r="7" fill="${K}"/></g>`,
    journal: () => rect(62, 14, 116, 130, R, 8) + rect(74, 14, 6, 130, Y) + rect(94, 40, 66, 34, W, 4) + ln('M102 52h50M102 62h34', K, 3)
  };
  return `<svg viewBox="0 0 240 130" aria-hidden="true">${a[id]()}</svg>`;
};
DD.art = { wheel, moonDisc, moonIcon: (el, s = 72) => `<svg viewBox="0 0 100 100" width="${s}" aria-hidden="true">${moonDisc(50, 50, 48, el)}</svg>`, signIcon, glyph, cardArt, cardBack, hand, FACE, mini, star, petals };
})();
