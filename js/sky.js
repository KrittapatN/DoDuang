/* Western engine (tropical): planet angles, transits, life cycles and the sky.
   Bodies: 0 Sun 1 Moon 2 Mercury 3 Venus 4 Mars 5 Jupiter 6 Saturn 7 Uranus 8 Neptune 9 Pluto 10 north node */
(function (root) {
  const DD = (root.DD = root.DD || {});
  const A = root.Astronomy || require('../vendor/astronomy.browser.min.js');
  const T = DD.astro || require('./astro.js');
  const { mod } = T, RAD = Math.PI / 180, DAY = 864e5;
  const BODY = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  const cent = (date) => (date.getTime() / DAY + 2440587.5 - 2451545) / 36525;
  function lon(p, date) {
    if (p === 0) return A.SunPosition(date).elon;
    if (p === 10) { const t = cent(date); return mod(125.04452 - 1934.136261 * t + 0.0020708 * t * t, 360); }
    return A.Ecliptic(A.GeoVector(BODY[p], date, true)).elon;
  }
  const arc = (a, b) => mod(a - b + 180, 360) - 180;
  const speed = (p, date) => arc(lon(p, new Date(date.getTime() + DAY / 4)), lon(p, new Date(date.getTime() - DAY / 4))) * 2;

  /* Placidus houses */
  function houses(date, lat, lng) {
    const t = cent(date), e = (23.4392911 - 0.0130042 * t) * RAD, f = lat * RAD, ramc = mod(A.SiderealTime(date) * 15 + lng, 360);
    const ecl = (ra) => mod(Math.atan2(Math.sin(ra * RAD), Math.cos(ra * RAD) * Math.cos(e)) / RAD, 360);
    const mc = ecl(ramc), th = ramc * RAD, asc = mod(Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(e) + Math.tan(f) * Math.sin(e))) / RAD, 360);
    /* find the degree that has covered share k of the half day arc (houses 11, 12) or half night arc (2, 3) */
    const cusp = (k, night) => {
      let ra = ramc + (night ? 180 - 90 * k : 90 * k);
      for (let i = 0; i < 40; i++) {
        const L = ecl(ra), dec = Math.asin(Math.sin(e) * Math.sin(L * RAD)), ad = Math.asin(Math.max(-1, Math.min(1, Math.tan(f) * Math.tan(dec)))) / RAD;
        ra = night ? ramc + 180 - k * (90 - ad) : ramc + k * (90 + ad);
      }
      return ecl(ra);
    };
    const c = Array(12); c[0] = asc; c[9] = mc; c[10] = cusp(1 / 3, false); c[11] = cusp(2 / 3, false); c[1] = cusp(2 / 3, true); c[2] = cusp(1 / 3, true);
    for (const [a, b] of [[3, 9], [4, 10], [5, 11], [6, 0], [7, 1], [8, 2]]) c[a] = mod(c[b] + 180, 360);
    return { asc, mc, cusps: c };
  }
  const houseOf = (l, c) => { for (let i = 0; i < 12; i++) if (mod(l - c[i], 360) < mod(c[(i + 1) % 12] - c[i], 360)) return i; return 0; };

  /* aspects: 0 conjunction, 1 sextile 60, 2 square 90, 3 trine 120, 4 opposition 180 */
  const ASPECTS = [{ a: 0, orb: 8 }, { a: 60, orb: 4 }, { a: 90, orb: 7 }, { a: 120, orb: 7 }, { a: 180, orb: 8 }];
  function aspectOf(l1, l2, scale = 1) {
    const d = Math.abs(arc(l1, l2));
    for (let i = 0; i < 5; i++) { const off = Math.abs(d - ASPECTS[i].a); if (off <= ASPECTS[i].orb * scale) return { k: i, off }; }
    return null;
  }
  function natal(p) {
    const known = !!p.time, t = p.time || { h: 12, min: 0 }, date = T.utc(p, t.h, t.min), H = known ? houses(date, p.lat, p.lng) : null;
    const pos = Array.from({ length: 11 }, (_, i) => { const l = lon(i, date); return { p: i, lon: l, sign: Math.floor(l / 30), deg: l % 30, retro: i > 1 && i < 10 && speed(i, date) < 0, house: H ? houseOf(l, H.cusps) : null }; });
    const asp = []; for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) { const a = aspectOf(pos[i].lon, pos[j].lon, i > 1 && i > 4 ? 0.8 : 1); if (a) asp.push({ a: i, b: j, ...a }); }
    asp.sort((x, y) => x.off - y.off);
    const el = [0, 0, 0, 0], mode = [0, 0, 0], W = [3, 3, 2, 2, 2, 1, 1, 0.5, 0.5, 0.5];
    pos.slice(0, 10).forEach((q, i) => { el[q.sign % 4] += W[i]; mode[q.sign % 3] += W[i]; });
    if (H) { const s = Math.floor(H.asc / 30); el[s % 4] += 3; mode[s % 3] += 3; }
    return { date, known, H, pos, asp, el, mode };
  }

  /* ===== transits ===== */
  /* periods in which moving planet p makes an aspect to a birth point, within orb */
  function transits(points, from, days, bodies = [5, 6, 7, 8, 9], orb = 1.5, step = 3) {
    const out = [], n = Math.ceil(days / step);
    for (const p of bodies) {
      const L = Array.from({ length: n + 1 }, (_, i) => lon(p, new Date(from.getTime() + i * step * DAY)));
      for (const q of points) for (let k = 0; k < 5; k++) {
        let run = null; const close = () => { if (run) { out.push(run); run = null; } };
        L.forEach((l, i) => { const off = Math.abs(Math.abs(arc(l, q.lon)) - ASPECTS[k].a); if (off <= orb) { if (!run) run = { p, q: q.id, k, a: i * step, b: i * step, best: off, at: i * step }; run.b = i * step; if (off < run.best) { run.best = off; run.at = i * step; } } else close(); }); close();
      }
    }
    return out.sort((x, y) => x.a - y.a);
  }
  /* retrograde periods of planet p */
  function retros(p, from, days, step = 1) {
    const out = []; let run = null, prev = lon(p, from);
    for (let i = step; i <= days; i += step) { const l = lon(p, new Date(from.getTime() + i * DAY)), r = arc(l, prev) < 0; prev = l; if (r) { if (!run) run = { a: i - step, b: i }; run.b = i; } else if (run) { out.push(run); run = null; } }
    if (run) out.push(run); return out;
  }
  /* day on which planet p returns to angle ang from its birth place, first time inside the age range */
  function returnAge(birth, p, ang, a0, a1) {
    const target = mod(lon(p, birth) + ang, 360), Y = 365.2425 * DAY, f = (y) => arc(lon(p, new Date(birth.getTime() + y * Y)), target);
    let prev = f(a0); for (let y = a0 + 0.05; y <= a1; y += 0.05) { const v = f(y); if (prev * v <= 0 && Math.abs(prev) < 30 && Math.abs(v) < 30) { let lo = y - 0.05, hi = y; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } return { age: hi, date: new Date(birth.getTime() + hi * Y) }; } prev = v; }
    return null;
  }

  /* ===== sky: returns a function from EQJ vector to [x east, y north, z overhead] ===== */
  function horizon(date, lat, lng) {
    const r = A.Rotation_EQJ_HOR(new A.AstroTime(date), new A.Observer(lat, lng, 0)).rot;
    return (v) => { const n = r[0][0] * v[0] + r[1][0] * v[1] + r[2][0] * v[2], w = r[0][1] * v[0] + r[1][1] * v[1] + r[2][1] * v[2], z = r[0][2] * v[0] + r[1][2] * v[1] + r[2][2] * v[2]; return [-w, n, z]; };
  }
  const unit = (raDeg, dec) => { const c = Math.cos(dec * RAD); return [c * Math.cos(raDeg * RAD), c * Math.sin(raDeg * RAD), Math.sin(dec * RAD)]; };
  function bodyVec(p, date) { const v = A.GeoVector(BODY[p], date, true), d = Math.hypot(v.x, v.y, v.z); return [v.x / d, v.y / d, v.z / d]; }
  const helio = (p, date) => { const v = A.HelioVector(p === 'Earth' ? 'Earth' : BODY[p], date), e = 23.4392911 * RAD, y = v.y * Math.cos(e) + v.z * Math.sin(e); return { ang: mod(Math.atan2(y, v.x) / RAD, 360), r: Math.hypot(v.x, y) }; };

  DD.sky = { BODY, lon, arc, speed, houses, houseOf, ASPECTS, aspectOf, natal, transits, retros, returnAge, horizon, unit, bodyVec, helio };
  if (typeof module !== 'undefined') module.exports = DD.sky;
})(typeof window !== 'undefined' ? window : globalThis);
