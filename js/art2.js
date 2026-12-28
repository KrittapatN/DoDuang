/* Illustrations for the Chinese and star arts */
(function () {
const DD = window.DD, art = DD.art, { star, petals, moonDisc } = art;
const pt = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)].map((n) => +n.toFixed(1));
const cir = (x, y, r, c, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${e}/>`;
const rect = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const pa = (d, c, e = '') => `<path d="${d}" fill="${c}" ${e}/>`;
const ln = (d, c, w = 3, e = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const tx = (x, y, s, size, c, e = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c}" ${e}>${s}</text>`;
const han = (x, y, s, size, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c}" class="han">${s}</text>`;
const svg = (w, h, label, body, x = 0, y = 0, e = '') => `<svg viewBox="${x} ${y} ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} ${e}>${body}</svg>`;
const ring = (cx, cy, R, r, a0, a1, c, e = '') => { const p = [pt(cx, cy, R, a0), pt(cx, cy, R, a1), pt(cx, cy, r, a1), pt(cx, cy, r, a0)], big = Math.abs(a1 - a0) > 180 ? 1 : 0, s = a1 > a0 ? 1 : 0; return `<path d="M${p[0]}A${R} ${R} 0 ${big} ${s} ${p[1]}L${p[2]}A${r} ${r} 0 ${big} ${1 - s} ${p[3]}Z" fill="${c}" ${e}/>`; };

/* ===== planet glyphs 24x24 ===== */
const PG = ['M4 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0M11.800 12h.4','M15 3a9 9 0 1 0 0 18a11 11 0 0 1 0-18','M7.500 10a4.500 4.500 0 1 0 9 0a4.500 4.500 0 1 0-9 0M12 14.500V22M8.500 18.500h7M7 2.500c1 4 9 4 10 0','M7 8a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 13v9M8 17.500h8','M4 14.500a5.500 5.500 0 1 0 11 0a5.500 5.500 0 1 0-11 0M13.500 10.500L20 4M14.500 4H20v5.500','M6 6c2-4 8-3 7 2c-1 4-5 6-8 8h14M16 4v17','M9 3v13M5.500 6.500h8M9 11c3-4 9-2 8 2c-1 3-4 4-3 7c.5 1.500 2 1.500 3 .5','M6 3v9M18 3v9M6 8h12M12 3v13M9.500 18.500a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0','M5 4v4c0 9 14 9 14 0V4M12 4v18M8 18h8','M9 7a3 3 0 1 0 6 0a3 3 0 1 0-6 0M6 6c0 9 12 9 12 0M12 13v9M8 17.500h8','M7 18c-5-2-4-14 5-14s10 12 5 14M5 18.500a2 2 0 1 0 4 0a2 2 0 1 0-4 0M15 18.500a2 2 0 1 0 4 0a2 2 0 1 0-4 0'];
const pg = (p, x, y, s = 1, c = '#fff', w = 2) => `<path d="${PG[p]}" transform="translate(${(x - 12 * s).toFixed(1)} ${(y - 12 * s).toFixed(1)}) scale(${s})" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const pdisc = (p) => `<svg class="pdisc" viewBox="0 0 40 40" width="40" aria-hidden="true">${cir(20, 20, 20, DD.WP[p].c)}${pg(p, 20, 20, 1, DD.WP[p].ink, 2.2)}</svg>`;

/* ===== Western wheel, rising sign on the left, houses anticlockwise ===== */
const ELC = ['#ff6b57', '#c99a4b', '#7cc4e8', '#5b86f7'];
function natalWheel(n, sel = null, outer = null) {
  const C = 300, base = n.H ? n.H.asc : 0, ang = (l) => 180 - (l - base); let s = cir(C, C, outer ? 292 : 270, '#0d1540');
  for (let i = 0; i < 12; i++) {
    s += ring(C, C, 268, 222, ang(i * 30), ang(i * 30 + 30), ELC[i % 4], `fill-opacity="${i % 2 ? 0.82 : 1}"`);
    const [x, y] = pt(C, C, 245, ang(i * 30 + 15)); s += art.glyph(i, x, y, 1.25, '#0d1540', 2.4);
  }
  s += cir(C, C, 222, '#1a2560') + cir(C, C, 128, '#0d1540');
  if (n.H) n.H.cusps.forEach((c, i) => {
    const m = i % 3 === 0, [a, b] = pt(C, C, 222, ang(c)), [d, e] = pt(C, C, 128, ang(c)); s += ln(`M${a} ${b}L${d} ${e}`, m ? '#ffc727' : '#6676c9', m ? 3.5 : 1.3);
    const w = DD.astro.mod(n.H.cusps[(i + 1) % 12] - c, 360), [x, y] = pt(C, C, 140, ang(c + w / 2)); s += tx(x, y + 6, i + 1, 18, '#aab6f2');
  });
  for (const a of n.asp) {
    if (sel !== null && a.a !== sel && a.b !== sel) continue;
    const [x, y] = pt(C, C, 126, ang(n.pos[a.a].lon)), [u, v] = pt(C, C, 126, ang(n.pos[a.b].lon));
    if (a.k) s += ln(`M${x} ${y}L${u} ${v}`, DD.WASPECT[a.k][3], sel !== null ? 4 : a.off < 2 ? 3 : 1.5, `opacity="${sel !== null || a.off < 3 ? 1 : 0.55}"`);
  }
  const placed = [];
  for (const o of n.pos.slice().sort((a, b) => a.lon - b.lon)) {
    let r = 198; for (const q of [198, 168, 183, 156]) { r = q; const [a, b] = pt(C, C, r, ang(o.lon)); if (!placed.some(([c, d]) => Math.hypot(a - c, b - d) < 33)) break; }
    const [x, y] = pt(C, C, r, ang(o.lon)), [a, b] = pt(C, C, 222, ang(o.lon)), [c, d] = pt(C, C, 213, ang(o.lon)), P = DD.WP[o.p]; placed.push([x, y]);
    const dim = sel !== null && sel !== o.p && !n.asp.some((q) => (q.a === sel && q.b === o.p) || (q.b === sel && q.a === o.p));
    s += `<g data-pl="${o.p}" class="pl" opacity="${dim ? 0.3 : 1}">${ln(`M${a} ${b}L${c} ${d}`, P.c, 3)}${cir(x, y, 24, 'transparent')}${cir(x, y, 16, P.c, sel === o.p ? 'stroke="#fff" stroke-width="4"' : '')}${pg(o.p, x, y, 0.88, P.ink, 2.3)}</g>`;
  }
  if (n.H) for (const [l, t] of [[n.H.asc, 'ASC'], [n.H.mc, 'MC']]) { const [x, y] = pt(C, C, 294, ang(l)); s += tx(x, y + 7, t, 21, 'currentColor', 'font-weight="700"'); }
  return svg(648, 648, 'Western chart wheel showing planets, houses and aspects', s, -24, -24);
}

/* ===== five-element cycle ===== */
const ELI = [
  (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${rect(-3, 2, 6, 16, '#7a4a21', 2)}${pa('M0-20L14 0H7L17 12H-17L-7 0h-7z', '#fff')}</g>`,
  (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${pa('M0-20c12 10 16 18 12 28-3 8-21 8-24 0-3-7 2-11 4-16 3 3 4 5 5 7 4-6 5-12 3-19z', '#fff')}</g>`,
  (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${pa('M-20 14L-6-12 3 2l6-8L21 14z', '#fff')}</g>`,
  (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${cir(0, 0, 16, '#fff')}${rect(-5, -5, 10, 10, '#8e99a5')}</g>`,
  (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${pa('M0-20c10 13 14 18 14 25a14 14 0 0 1-28 0c0-7 4-12 14-25z', '#fff')}</g>`];
function wuxing(pct, dm = null, label = 'Five-element cycle') {
  const C = 200, P = [0, 1, 2, 3, 4].map((i) => pt(C, C, 128, -90 + i * 72)); let s = '';
  const arrow = (a, b, c, w, ra, rb, dash) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, x = b[0] - ux * rb, y = b[1] - uy * rb; return ln(`M${(a[0] + ux * ra).toFixed(1)} ${(a[1] + uy * ra).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`, c, w, dash ? 'stroke-dasharray="2 8"' : '') + pa('M0 0L-13-7V7z', c, `transform="translate(${(x + ux * 6).toFixed(1)} ${(y + uy * 6).toFixed(1)}) rotate(${(Math.atan2(uy, ux) * 57.2958).toFixed(1)})"`); };
  const R = (i) => (pct ? 26 + Math.sqrt(pct[i]) * 4.3 : 42);
  for (let i = 0; i < 5; i++) { s += arrow(P[i], P[(i + 1) % 5], 'var(--redink)', 5, R(i) + 5, R((i + 1) % 5) + 10); s += arrow(P[i], P[(i + 2) % 5], 'var(--soft)', 3, R(i) + 5, R((i + 2) % 5) + 10, true); }
  P.forEach(([x, y], i) => { const E = DD.EL5[i], r = R(i); s += cir(x, y, r, E.c, dm === i ? 'stroke="#ffc727" stroke-width="7"' : '') + ELI[i](x, y - (pct ? r * 0.28 : 11), r / 46) + tx(x, y + r * 0.5, E.n + (pct ? ` ${Math.round(pct[i])}%` : ''), Math.max(14, r * 0.34).toFixed(0), E.ink, 'font-weight="700"'); });
  return svg(400, 384, label, s, 0, 6);
}

/* ===== picture of each heavenly stem 200x200 ===== */
const sky = (a, b) => rect(0, 0, 200, 200, a) + (b ? pa('M0 140Q50 124 100 140T200 136V200H0z', b) : '');
const STEMPIC = [
  () => sky('#bfe3c6', '#4f8f4a') + rect(90, 90, 20, 74, '#7a4a21', 4) + pa('M100 12L148 74H124L160 120H40L76 74H52z', '#1f7a43') + pa('M100 12L148 74H124L160 120H100z', '#155c31'),
  () => sky('#ffe1e6', '#7dbb6a') + ln('M40 176C70 150 40 120 80 100S110 60 150 44', '#2f9e5b', 7) + [[70, 128], [84, 92], [122, 66]].map(([x, y]) => pa(`M${x} ${y}c20-16 34-2 34-2s-12 18-34 2z`, '#2f9e5b')).join('') + petals(150, 44, 7, 20, 11, 6, '#f0487a') + cir(150, 44, 9, '#ffc727') + petals(56, 152, 5, 12, 7, 6, '#ff9ec2') + cir(56, 152, 6, '#ffc727'),
  () => sky('#ffcf6b', '#e2673a') + petals(100, 92, 48, 34, 10, 16, '#fff3c4') + cir(100, 92, 46, '#d8232f') + pa('M0 150Q50 134 100 150T200 146V200H0z', '#8a2a1a'),
  () => sky('#3a1230') + cir(100, 84, 70, '#ff9a3c', 'opacity=".25"') + cir(100, 84, 44, '#ffc727', 'opacity=".45"') + rect(84, 110, 32, 70, '#fff3e0', 6) + ln('M100 110V96', '#3a1230', 4) + pa('M100 46c18 20 20 34 14 44-5 8-23 8-28 0-5-10-2-22 14-44z', '#ff7a2e') + pa('M100 66c9 11 9 18 6 23-3 4-10 4-12 0-3-6 0-13 6-23z', '#fff3c4') + rect(60, 178, 80, 12, '#c98a2b', 6),
  () => sky('#cfe3ef', '#a8763a') + pa('M10 168L78 40 110 96 132 66 196 168z', '#8a5a2b') + pa('M78 40L110 96 100 112 84 90 66 104 58 78z', '#fff') + pa('M78 40l32 56 22-30 64 102H104z', '#5f3c1a', 'opacity=".45"') + cir(158, 36, 14, '#ffc727'),
  () => sky('#fdf0cf') + pa('M0 110Q50 94 100 110T200 106V200H0z', '#c08a4a') + [128, 150, 172].map((y) => ln(`M0 ${y}Q50 ${y - 14} 100 ${y}T200 ${y - 4}`, '#8f5f2b', 5)).join('') + [[34, 112], [78, 112], [122, 118], [166, 110]].map(([x, y]) => ln(`M${x} ${y}V${y - 26}`, '#2f9e5b', 5) + pa(`M${x} ${y - 22}c-4-18-20-16-20-16s2 18 20 16zM${x} ${y - 26}c4-18 20-16 20-16s-2 18-20 16z`, '#2f9e5b')).join(''),
  () => sky('#4a5560') + cir(100, 100, 78, '#5f6d7a') + pa('M100 14l16 24v92H84V38z', '#e8eef3') + pa('M100 14l16 24v92h-16z', '#b4c0ca') + rect(56, 128, 88, 12, '#ffc727', 5) + rect(91, 140, 18, 34, '#8a1a2b', 4) + cir(100, 180, 9, '#ffc727') + star(150, 46, 12, '#fff', 4, 0.25),
  () => sky('#2c2350') + cir(100, 100, 74, '#443a78') + pa('M56 78h88l22 30-66 66-66-66z', '#dff3ff') + pa('M56 78l14 30 30 66-66-66zM144 78l-14 30-30 66 66-66z', '#a9cfe8') + pa('M70 108h60l-30 66z', '#fff') + pa('M56 78l14 30 30-30 30 30 14-30z', '#c7e6f7') + star(40, 48, 11, '#ffc727', 4, 0.25) + star(164, 58, 8, '#fff', 4, 0.25),
  () => sky('#a9d4f0') + cir(150, 46, 20, '#fff6d8') + pa('M0 96c24-26 52-26 72 0s46 26 68 0 42-22 60-8V200H0z', '#2469b3') + pa('M0 130c24-22 50-22 74 0s48 22 70 0 40-18 56-6V200H0z', '#184f8c') + ln('M20 164q14-12 28 0t28 0M110 176q14-12 28 0t28 0', '#cfe6f8', 4),
  () => sky('#5b7898') + [[56, 52, 30], [96, 42, 38], [138, 54, 30]].map(([x, y, r]) => cir(x, y, r, '#e4edf5')).join('') + rect(40, 52, 116, 30, '#e4edf5', 15) + [[50, 104], [82, 120], [114, 102], [146, 122], [66, 148], [100, 152], [132, 154]].map(([x, y]) => pa(`M${x} ${y}c7 9 9 13 9 17a9 9 0 0 1-18 0c0-4 2-8 9-17z`, '#bfe3ff')).join('') + pa('M0 186Q50 176 100 186T200 184V200H0z', '#2f9e5b')];
const stemPic = (s) => svg(200, 200, DD.STEMS[s].img, `<clipPath id="sp${s}"><rect width="200" height="200" rx="22"/></clipPath><g clip-path="url(#sp${s})">${STEMPIC[s]()}</g>`);

/* ===== I Ching ===== */
const hexSvg = (lines, moving = [], c = 'currentColor', w = 120) => svg(120, 132, '', lines.map((v, i) => { const y = 112 - i * 21, k = moving.includes(i) ? '#e8431f' : c; return v ? rect(6, y, 108, 13, k, 2) : rect(6, y, 46, 13, k, 2) + rect(68, y, 46, 13, k, 2); }).join(''), 0, 0, `width="${w}"`);
const triSvg = (t, c = 'currentColor', w = 48) => svg(120, 64, '', DD.cn.TRI[t].map((v, i) => { const y = 47 - i * 21; return v ? rect(6, y, 108, 13, c, 2) : rect(6, y, 46, 13, c, 2) + rect(68, y, 46, 13, c, 2); }).join(''), 0, 0, `width="${w}"`);
/* landscape 100 high for one trigram */
const SCENE = [
  () => rect(0, 0, 300, 100, '#8fc7ec') + [[60, 38], [190, 24], [250, 62]].map(([x, y]) => cir(x, y, 14, '#fff') + cir(x + 18, y - 5, 18, '#fff') + cir(x + 38, y, 13, '#fff') + rect(x - 6, y + 2, 52, 12, '#fff', 6)).join(''),
  () => rect(0, 0, 300, 100, '#bfe6df') + pa('M20 34C60 8 240 8 280 34S250 92 150 92 -10 62 20 34z', '#3d9c98') + ln('M80 40q12-8 24 0t24 0M160 56q12-8 24 0t24 0M110 72q12-8 24 0t24 0', '#dff6f2', 4),
  () => rect(0, 0, 300, 100, '#ffd88a') + [[60, 1], [150, 1.35], [240, 1]].map(([x, k]) => `<g transform="translate(${x} 96) scale(${k})">${pa('M0-64c24 22 30 38 22 54-6 12-38 12-44 0-6-14 4-22 8-32 5 6 7 10 8 14 6-10 8-22 6-36z', '#e8431f')}${pa('M0-32c10 11 12 18 8 25-3 5-14 5-16 0-3-7 2-12 8-25z', '#ffc727')}</g>`).join(''),
  () => rect(0, 0, 300, 100, '#3f3a5c') + [[50, 24, 24], [90, 16, 28], [140, 22, 26], [190, 14, 28], [240, 24, 24]].map(([x, y, r]) => cir(x, y, r, '#6a6488')).join('') + pa('M96 40h26l-12 22h18L90 100l10-28H82zM206 40h22l-10 18h15l-30 36 8-24h-15z', '#ffc727'),
  () => rect(0, 0, 300, 100, '#d8ecd9') + ln('M10 34H190c26 0 24-26 4-24-10 1-12 10-6 14M30 56H250c28 0 28 30 6 28-11-1-13-11-6-15M10 78H150c20 0 20 18 4 17', '#4f9a62', 7) + [[70, 20], [212, 34], [96, 90]].map(([x, y]) => pa(`M${x} ${y}c10-10 20-4 20-4s-6 12-20 4z`, '#2f9e5b')).join(''),
  () => rect(0, 0, 300, 100, '#2f6fae') + [22, 48, 74].map((y, i) => ln(`M${-20 + i * 12} ${y}q20-20 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0`, ['#8fc4ee', '#5e9fd6', '#1c4d82'][i], 9)).join(''),
  () => rect(0, 0, 300, 100, '#e3ddd2') + pa('M0 100L62 28l34 40 54-62 60 66 30-30 60 58z', '#7c6a5a') + pa('M150 6l60 66 30-30 60 58H150z', '#5f5044') + pa('M150 6l22 24-12 6-10-7-12 9-12-8z', '#fff'),
  () => rect(0, 0, 300, 100, '#f0dcae') + pa('M0 24Q75 8 150 24T300 20V100H0z', '#c08a4a') + pa('M0 52Q75 38 150 52T300 48V100H0z', '#9c6a33') + pa('M0 78Q75 66 150 78T300 74V100H0z', '#774d22') + [[40, 18], [120, 20], [200, 22], [262, 20]].map(([x, y]) => ln(`M${x} ${y}v-12M${x} ${y - 4}l-7-7M${x} ${y - 4}l7-7`, '#2f9e5b', 4)).join('')];
let sid = 0;
const hexScene = (no) => { const [l, u] = DD.cn.hexTri(no), id = 'hs' + ++sid; return svg(300, 200, `Hexagram ${DD.HEX[no][2]}: ${DD.TRIG[u].n} over ${DD.TRIG[l].n}`, `<clipPath id="${id}"><rect width="300" height="200" rx="16"/></clipPath><g clip-path="url(#${id})">${SCENE[u]()}<g transform="translate(0 99.5)">${SCENE[l]()}</g></g>`); };
const coin = (yang, w = 84) => svg(100, 100, yang ? 'Yang side, counts 3' : 'Yin side, counts 2', cir(50, 50, 48, '#c98a1b') + cir(50, 50, 43, yang ? '#ffd257' : '#e9ae35') + rect(37, 37, 26, 26, '#7a4a0f', 2) + (yang ? [[50, 28, '乾'], [50, 86, '通'], [22, 57, '寶'], [78, 57, '元']].map(([x, y, t]) => han(x, y, t, 19, '#7a4a0f')).join('') : ln('M50 12c-6 8 6 10 0 18M50 70c-6 8 6 10 0 18M14 50c8-6 10 6 18 0M68 50c8-6 10 6 18 0', '#7a4a0f', 4)), 0, 0, `width="${w}"`);

/* ===== eight-direction compass, north at the top ===== */
function compass(m, k, facing = null) {
  const C = 210, col = (s) => (s >= 4 ? '#ffc727' : s >= 2 ? '#ffe08a' : s > -2 ? '#dfe5e2' : s > -4 ? '#a9b5b0' : '#6d7a75'); let s = cir(C, C, 206, '#08352f');
  for (let d = 0; d < 8; d++) { const M = DD.MANSIONS[m[d]], a = -90 + d * 45; s += ring(C, C, 198, 74, a - 22, a + 22, col(M.s), facing === d ? 'stroke="#e8431f" stroke-width="7"' : ''); const [x, y] = pt(C, C, 158, a), [u, v] = pt(C, C, 112, a), ink = M.s <= -4 ? '#fff' : '#1c2b27'; s += han(x, y + 2, M.h, 25, ink) + tx(x, y + 21, DD.DIR8S[d], 14, ink, 'font-weight="700"') + `<g transform="translate(${u - 17} ${v - 9}) scale(.29)">${DD.cn.GUA_BITS[Object.keys(DD.cn.GUA_DIR).find((g) => DD.cn.GUA_DIR[g] === d)].map((b, i) => { const yy = 47 - i * 21; return b ? rect(6, yy, 108, 13, ink) : rect(6, yy, 46, 13, ink) + rect(68, yy, 46, 13, ink); }).join('')}</g>`; }
  s += cir(C, C, 66, '#fff') + han(C, C + 4, DD.KUA[k][0], 48, '#c4202c') + tx(C, C + 32, `Trigram ${k}`, 18, '#08352f', 'font-weight="700"') + pa(`M${C} 2l9 16h-18z`, '#e8431f');
  return svg(420, 420, `Eight-direction compass for trigram ${k}`, s);
}
/* map of the 24 solar terms */
function termWheel(cur) {
  const C = 210, SC = ['#7dbb6a', '#e8604a', '#e3a23c', '#5b8fc4']; let s = '';
  for (let i = 0; i < 24; i++) { const a = -180 + i * 15; s += ring(C, C, 204, 120, a, a + 14.3, i === cur ? '#ffc727' : SC[Math.floor(i / 6)], i === cur ? '' : `opacity="${i % 2 ? 0.72 : 1}"`); const [x, y] = pt(C, C, 164, a + 7.5); s += `<g transform="translate(${x} ${y}) rotate(${a + 7.5 + (a + 7.5 > -90 && a + 7.5 < 90 ? 0 : 180)})"><text text-anchor="middle" y="8" font-size="23" class="han" fill="${i === cur ? '#3a0a12' : '#fff'}">${DD.TERMS[i][0]}</text></g>`; }
  s += [['Spring', -135], ['Summer', -45], ['Autumn', 45], ['Winter', 135]].map(([t, a]) => { const [x, y] = pt(C, C, 86, a); return tx(x, y + 5, t, 16, 'currentColor'); }).join('') + petals(C, C, 26, 12, 6, 12, '#ffc727') + cir(C, C, 27, '#e8431f');
  return svg(420, 420, `Wheel of 24 solar terms, now ${DD.TERMS[cur][1]}`, s);
}

/* ===== solar system seen from above ===== */
const ORB = [['Mercury', 2, 46], ['Venus', 3, 70], ['Earth', 'Earth', 96], ['Mars', 4, 124], ['Jupiter', 5, 162], ['Saturn', 6, 200], ['Uranus', 7, 234], ['Neptune', 8, 264]];
const PSZ = [6, 9, 10, 8, 19, 16, 13, 13];
function orrery(date) {
  const C = 290; let s = cir(C, C, 288, '#0d1540'); const used = ORB.map(([, p, r]) => pt(C, C, r, -DD.sky.helio(p, date).ang));
  ORB.forEach(([n, p, r], i) => { const h = DD.sky.helio(p, date), [x, y] = pt(C, C, r, -h.ang); s += cir(C, C, r, 'none', 'stroke="#4b5bb0" stroke-width="1.2"'); const c = p === 'Earth' ? '#4aa3ff' : DD.WP[p].c; s += (p === 6 ? `<ellipse cx="${x}" cy="${y}" rx="27" ry="8" fill="none" stroke="#efe0a8" stroke-width="4" transform="rotate(-18 ${x} ${y})"/>` : '') + cir(x, y, PSZ[i], c) + (p === 'Earth' ? pa(`M${x - 5} ${y - 4}q5-4 8 1t-3 6-5-7z`, '#54c26b') : '') + (() => { const ly = [y + PSZ[i] + 20, y - PSZ[i] - 8, y + PSZ[i] + 44, y - PSZ[i] - 32].find((q) => !used.some(([a, b]) => Math.hypot((a - x) / 2, b - q + 6) < 21)) ?? y + PSZ[i] + 20; used.push([x, ly - 6]); return tx(x, ly, n, 20, '#dfe6ff', 'paint-order="stroke" stroke="#0d1540" stroke-width="4"'); })(); });
  s += petals(C, C, 20, 12, 5, 12, '#ffc727') + cir(C, C, 20, '#ffb000');
  return svg(580, 580, 'The solar system seen from above the north pole', s);
}
/* tropical and sidereal signs side by side */
function twoZodiacs(ay) {
  const C = 200; let s = '';
  for (let i = 0; i < 12; i++) { const a = -90 - i * 30, b = a - ay; s += ring(C, C, 194, 146, a, a - 29.4, ELC[i % 4]); const [x, y] = pt(C, C, 170, a - 15); s += art.glyph(i, x, y, 1.1, '#0d1540', 2.4); s += ring(C, C, 140, 92, b, b - 29.4, i % 2 ? '#ffdcdd' : '#fff6f4', 'stroke="#c4202c"'); const [u, v] = pt(C, C, 116, b - 15); s += art.glyph(i, u, v, 0.95, '#c4202c', 2.4); }
  s += ln(`M${C} ${C}L${pt(C, C, 196, -90)}`, '#ffc727', 4) + ln(`M${C} ${C}L${pt(C, C, 142, -90 - ay)}`, '#c4202c', 4) + cir(C, C, 34, '#1a2560') + tx(C, C + 6, Math.round(ay) + '°', 20, '#ffc727', 'font-weight="700"');
  return svg(400, 400, 'Outer ring Western signs, inner ring Thai signs, about 24 degrees apart', s);
}
/* wheel of the 27 mansions */
function nakWheel(cur, el) {
  const C = 230; let s = cir(C, C, 228, '#0d1540');
  for (let i = 0; i < 27; i++) { const a = -90 + (i * 360) / 27 - 6.67; s += ring(C, C, 222, 120, a + 0.4, a + 12.9, i === cur ? '#ffc727' : i % 3 === 0 ? '#3d4fae' : i % 3 === 1 ? '#2c3b8f' : '#222f78'); const m = a + 6.67, [x, y] = pt(C, C, 172, m), f = m > 90 && m < 270; s += `<text transform="translate(${x} ${y}) rotate(${f ? m + 180 : m})" y="5" text-anchor="middle" font-size="${DD.NAK[i].length > 15 ? 11.5 : DD.NAK[i].length > 11 ? 13 : 15}" fill="${i === cur ? '#3a0a12' : '#e6ebff'}" ${i === cur ? 'font-weight="700"' : ''}>${DD.NAK[i]}</text>`; }
  return svg(460, 460, `Wheel of 27 lunar mansions, Moon in ${DD.NAK[cur]}`, s + moonDisc(C, C, 96, el, '#fff6d8', '#1a2560'));
}
/* real star map around a point, radius R in degrees */
function starPatch(ra, dec, R = 13) {
  const v0 = DD.sky.unit(ra, dec), e = DD.sky.unit(ra + 90, 0), n = [v0[1] * e[2] - v0[2] * e[1], v0[2] * e[0] - v0[0] * e[2], v0[0] * e[1] - v0[1] * e[0]], K = 150 / Math.tan((R * Math.PI) / 180), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const pr = (r, d) => { const v = DD.sky.unit(r, d), z = dot(v, v0); return z < 0.6 ? null : [150 - (dot(v, e) / z) * K, 150 - (dot(v, n) / z) * K]; }; let s = '';
  for (const [, L] of DD.CON_LINES) for (const l of L) for (let i = 0; i + 3 < l.length; i += 2) { const a = pr(l[i], l[i + 1]), b = pr(l[i + 2], l[i + 3]); if (a && b && Math.min(Math.hypot(a[0] - 150, a[1] - 150), Math.hypot(b[0] - 150, b[1] - 150)) < 170) s += ln(`M${a.map((q) => q.toFixed(1))}L${b.map((q) => q.toFixed(1))}`, '#5e70d0', 1.6); }
  for (let i = 0; i < DD.STARS.length; i += 4) { const p = pr(DD.STARS[i], DD.STARS[i + 1]); if (p && Math.hypot(p[0] - 150, p[1] - 150) < 160) s += cir(p[0].toFixed(1), p[1].toFixed(1), Math.max(1.4, 6.4 - DD.STARS[i + 2] * 1.15).toFixed(1), DD.STARS[i + 3] > 1 ? '#ffd0a0' : DD.STARS[i + 3] < 0.1 ? '#cfe0ff' : '#fff'); }
  const id = 'sk' + ++sid; return svg(300, 300, 'Real star map around the lunar mansion', `<clipPath id="${id}"><circle cx="150" cy="150" r="148"/></clipPath><g clip-path="url(#${id})">${rect(0, 0, 300, 300, '#0d1540')}${s}<circle cx="150" cy="150" r="17" fill="none" stroke="#ffc727" stroke-width="3"/></g>`);
}

/* ===== tool pictures 240x130 ===== */
const NEW = {
  /* saju answers, persimmon set */
  months: () => rect(20, 26, 200, 92, '#fff', 8) + rect(20, 26, 200, 20, '#b3440f', 8) + Array.from({ length: 13 }, (_, i) => { const h = [22, 30, 38, 26, 44, 58, 50, 34, 24, 30, 14, 20, 28][i]; return rect(28 + i * 14.4, 110 - h, 10, h, i === 5 ? '#ffc727' : i % 2 ? '#e2773f' : '#b3440f', 3); }).join('') + star(105, 58, 8, '#4a210d'),
  peak: () => pa('M-60 160L60 92 96 112 148 34 196 92 220 80 320 160z', '#b3440f') + pa('M148 34l22 26-14 6-10-8-14 12-8-4z', '#fff') + cir(204, 30, 14, '#ffc727') + ln('M148 34V10', '#4a210d', 3) + pa('M148 10l22 7-22 8z', '#ffc727'),
  money: () => [[70, 110, 5], [120, 110, 8], [170, 110, 3]].map(([x, y, n]) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x}" cy="${y - i * 10}" rx="22" ry="9" fill="${i % 2 ? '#ffc727' : '#e0a30a'}"/>`).join('')).join('') + rect(112, 26, 16, 14, '#4a210d', 2) + cir(170, 48, 16, '#fff') + rect(163, 41, 14, 14, '#b3440f'),
  work: () => rect(56, 46, 128, 78, '#4a210d', 12) + pa('M96 46V34a8 8 0 0 1 8-8h32a8 8 0 0 1 8 8v12h-10V36h-28v10z', '#4a210d') + rect(56, 76, 128, 8, '#ffc727') + rect(110, 70, 20, 22, '#fff', 4) + Array.from({ length: 3 }, (_, i) => ln(`M${26 - i * 2} ${66 + i * 20}h${18 - i * 3}`, '#fff', 5)).join(''),
  lovetime: () => cir(120, 74, 56, '#fff') + Array.from({ length: 12 }, (_, i) => { const [x, y] = pt(120, 74, 47, i * 30); return cir(x.toFixed(1), y.toFixed(1), 3, '#4a210d'); }).join('') + pa('M120 104c-26-19-34-30-34-42 0-18 25-23 34-6 9-17 34-12 34 6 0 12-8 23-34 42z', '#c4202c') + ln('M120 74V46M120 74l18 10', '#ffc727', 5),
  reunion: () => ln('M-10 104C50 104 62 40 104 62M250 104C190 104 178 40 136 62', '#fff', 9) + cir(96, 66, 22, '#ffc727') + cir(144, 66, 22, '#c4202c') + ln('M112 100h16M120 92v16', '#4a210d', 4),
  family: () => cir(92, 52, 22, '#f7c9a4') + pa('M54 130c0-44 16-54 38-54s38 10 38 54z', '#b3440f') + pa('M70 48a22 22 0 0 1 44 0c-10-12-34-12-44 0z', '#3a0a12') + cir(158, 80, 16, '#f7c9a4') + pa('M130 130c0-28 10-34 28-34s28 6 28 34z', '#ffc727') + pa('M142 77a16 16 0 0 1 32 0c-8-9-24-9-32 0z', '#3a0a12') + ln('M124 108l16 4', '#f7c9a4', 8),
  circle: () => cir(120, 74, 60, '#6f3416') + cir(120, 74, 36, '#b3440f') + [[70, 40, '#ffc727', 15], [176, 50, '#fff', 13], [62, 104, '#ffd9bd', 11], [164, 116, '#58b4e5', 14], [122, 18, '#c4202c', 11]].map(([x, y, c, r]) => ln(`M120 74L${x} ${y}`, '#ffd9bd', 2.5) + cir(x, y, r, c)).join('') + cir(120, 74, 15, '#fff'),
  face: () => `<g transform="translate(120 72)">${pa('M0-60c-38 0-44 28-42 58 2 36 22 62 42 62s40-26 42-62c2-30-4-58-42-58z', '#f7c9a4')}${pa('M-44-8c0-40 16-56 44-56s44 16 44 56c-10-22-20-30-44-30s-34 8-44 30z', '#3a0a12')}${cir(-17, 2, 4, '#3a0a12')}${cir(17, 2, 4, '#3a0a12')}${ln('M0 4v16', '#d99a6c', 3)}${ln('M-11 34q11 8 22 0', '#c4202c', 4)}${ln('M-70-22H70M-70 26H70', '#fff', 2.5, 'stroke-dasharray="5 6"')}</g>`,
  charm: () => rect(74, 8, 92, 134, '#fff', 10) + rect(80, 14, 80, 122, '#ffe3d6', 6) + pa('M120 34c18 23 25 34 25 49a25 25 0 0 1-50 0c0-15 10-22 14-33 5 6 8 9 8 16 5-9 6-19 3-32z', '#c4202c') + cir(120, 84, 10, '#ffc727') + ln('M96 122h48', '#4a210d', 5) + ln('M120 14V-10', '#ffc727', 5) + star(42, 40, 9, '#fff', 4, 0.3) + star(204, 92, 9, '#fff', 4, 0.3),
  total: () => cir(94, 58, 42, '#0d6b5c') + cir(146, 58, 42, '#c4202c') + cir(120, 100, 42, '#ffc727') + pa('M120 25a42 42 0 0 1 0 66a42 42 0 0 1 0-66z', '#fff') + star(120, 76, 13, '#4a210d'),
  wheel: () => cir(120, 118, 106, '#5a0d1a') + Array.from({ length: 12 }, (_, i) => ring(120, 118, 100, 48, -90 + i * 30 - 14, -90 + i * 30 + 14, ['#ffc727', '#ffc727', '#7a2233', '#ffc727', '#ffc727', '#7a2233', '#ffc727', '#ffc2c6', '#e58a5a', '#ffc2c6', '#ffc2c6', '#e58a5a'][i])).join('') + cir(120, 118, 42, '#c4202c') + pa('M120 20l9 26h-18z', '#fff'),
  timeline: () => ln('M10 78H230', '#fff3f1', 6) + [[28, '#8a1a2b', 9], [66, '#ffc727', 13], [104, '#e0568c', 11], [140, '#fff', 20], [182, '#ffc727', 12], [216, '#58b4e5', 10]].map(([x, c, r]) => cir(x, 78, r, c)).join('') + cir(140, 78, 9, '#c4202c') + [[66, 30, 44, '#e0a100'], [104, 104, 60, '#e0568c'], [160, 28, 58, '#2f9e5b'], [186, 108, 44, '#2469b3']].map(([x, y, w, c]) => rect(x - 22, y, w, 15, c, 7)).join(''),
  woo: () => cir(92, 72, 50, '#fff') + cir(148, 72, 50, '#8c1246') + pa('M120 31a50 50 0 0 1 0 82a50 50 0 0 1 0-82z', '#ffc727') + pa('M120 84c-12-9-16-14-16-20 0-9 12-11 16-3 4-8 16-6 16 3 0 6-4 11-16 20z', '#c4202c') + star(38, 28, 8, '#fff', 4, 0.3) + star(208, 112, 9, '#fff', 4, 0.3),
  graph: () => rect(20, 12, 200, 34, '#fff6e6') + rect(20, 46, 200, 34, '#f5a623') + rect(20, 80, 200, 34, '#8a1a2b') + ln('M32 100L62 62 92 28 122 92 152 50 182 70 208 24', '#3a0a12', 7) + ln('M32 100L62 62 92 28 122 92 152 50 182 70 208 24', '#fff', 3) + [[32, 100], [62, 62], [92, 28], [122, 92], [152, 50], [182, 70], [208, 24]].map(([x, y]) => cir(x, y, 7, '#c4202c')).join(''),
  seven: () => Array.from({ length: 21 }, (_, i) => { const c = i % 7, r = Math.floor(i / 7), n = ((c + [5, 1, 3][r]) % 7) + 1, P = DD.PLANETS[n]; return cir(30 + c * 30, 26 + r * 38, 13.5, P.c) + `<text x="${30 + c * 30}" y="${32 + r * 38}" text-anchor="middle" font-size="17" font-family="Chonburi,serif" fill="${P.ink}">${P.num}</text>`; }).join(''),
  bazi: () => [['甲', '#2f9e5b', '#fff'], ['丙', '#d8232f', '#fff'], ['戊', '#b9782f', '#fff'], ['壬', '#2469b3', '#fff']].map(([h, c, i], k) => rect(20 + k * 52, 14 + (k % 2) * 10, 44, 130, c, 8) + han(42 + k * 52, 60 + (k % 2) * 10, h, 34, i) + han(42 + k * 52, 108 + (k % 2) * 10, ['子', '午', '辰', '酉'][k], 34, i)).join(''),
  ziwei: () => rect(52, 6, 136, 136, '#08352f', 8) + Array.from({ length: 16 }, (_, i) => { const x = i % 4, y = Math.floor(i / 4); return x > 0 && x < 3 && y > 0 && y < 3 ? '' : rect(58 + x * 32, 12 + y * 32, 28, 28, (x + y) % 2 ? '#ffc727' : '#d9f0e6', 3); }).join('') + star(120, 74, 27, '#ffc727', 8, 0.5) + cir(120, 74, 8, '#e8431f'),
  iching: () => `<g transform="translate(28 14) scale(.9)">${[1, 0, 1, 0, 0, 1].map((v, i) => { const y = 100 - i * 19; return v ? rect(0, y, 96, 12, '#08352f', 2) : rect(0, y, 41, 12, '#08352f', 2) + rect(55, y, 41, 12, '#08352f', 2); }).join('')}</g>` + [[156, 50], [196, 76], [152, 100]].map(([x, y]) => cir(x, y, 24, '#c98a1b') + cir(x, y, 20, '#ffd257') + rect(x - 6, y - 6, 12, 12, '#7a4a0f')).join(''),
  fengshui: () => cir(120, 118, 104, '#08352f') + Array.from({ length: 8 }, (_, d) => ring(120, 118, 98, 40, -90 + d * 45 - 21, -90 + d * 45 + 21, ['#ffc727', '#d9f0e6', '#ffe08a', '#e8431f', '#ffc727', '#d9f0e6', '#ffe08a', '#e8431f'][d])).join('') + cir(120, 118, 34, '#fff') + pa('M120 118L112 118 120 50 128 118z', '#e8431f'),
  almanac: () => rect(66, 8, 108, 140, '#fff', 6) + rect(66, 8, 108, 30, '#e8431f', 6) + rect(66, 28, 108, 10, '#e8431f') + han(120, 98, '吉', 58, '#e8431f') + ln('M80 116h34M126 116h34', '#08352f', 5) + cir(92, 20, 5, '#ffc727') + cir(148, 20, 5, '#ffc727'),
  natal: () => cir(120, 112, 100, '#0d1540') + Array.from({ length: 12 }, (_, i) => ring(120, 112, 98, 76, -i * 30, -i * 30 - 29, ELC[i % 4])).join('') + ln('M62 76L176 90 90 160M62 76L150 50 176 90', '#ffc727', 2.5) + ln('M150 50L62 130', '#ff9ec2', 2.5) + [[62, 76, 0], [176, 90, 3], [150, 50, 5], [66, 122, 4]].map(([x, y, p]) => cir(x, y, 13, DD.WP[p].c) + pg(p, x, y, 0.7, DD.WP[p].ink, 2.6)).join(''),
  sky: () => rect(-120, -70, 480, 260, '#0d1540') + Array.from({ length: 34 }, (_, i) => cir((i * 67) % 240, (i * 41) % 104, 0.8 + (i % 3) * 0.6, '#cfd9ff')).join('') + ln('M70 24L96 58 88 96M150 30L120 62 146 100M96 58L108 60 120 62M70 24L150 30M88 96L146 100', '#6f82e6', 2) + [[70, 24, '#ffb27a', 6], [150, 30, '#cfe0ff', 5], [96, 58, '#fff', 4], [108, 60, '#fff', 4], [120, 62, '#fff', 4], [88, 96, '#fff', 4], [146, 100, '#cfe0ff', 7]].map(([x, y, c, r]) => cir(x, y, r, c)).join('') + pa('M0 116q40-16 84-6t80-4 76 2v30H0z', '#060a24') + cir(206, 34, 14, '#fff6d8'),
  transit: () => rect(-120, -70, 480, 260, '#1a2560') + [[30, 24, 90, 5], [70, 48, 120, 6], [20, 72, 70, 7], [120, 96, 100, 9]].map(([x, y, w, p]) => rect(x, y, w, 15, DD.WP[p].c, 7) + cir(x, y + 7.5, 13, DD.WP[p].c) + pg(p, x, y + 7.5, 0.75, DD.WP[p].ink, 2.6)).join('') + ln('M146 8V124', '#ffc727', 3, 'stroke-dasharray="2 7"'),
  moon: () => rect(-120, -70, 480, 260, '#0d1540') + [[24, 60, 11], [62, 105, 16], [120, 180, 30], [178, 255, 16], [216, 300, 11]].map(([x, el, r]) => moonDisc(x, 66, r, el, '#fff6d8', '#2c3b8f')).join('') + star(90, 20, 5, '#ffc727', 4, 0.3) + star(160, 112, 6, '#ffc727', 4, 0.3)
};
const old = art.mini;
art.mini = (id) => (NEW[id] ? svg(240, 130, '', NEW[id]()) : old(id));
Object.assign(art, { pt, ring, pg, pdisc, natalWheel, wuxing, ELI, stemPic, hexSvg, triSvg, hexScene, coin, compass, termWheel, orrery, twoZodiacs, nakWheel, starPatch, svg, cir, rect, pa, ln, tx, han, ELC });
})();
