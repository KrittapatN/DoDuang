/* Engine for the "whole life, in depth" group: Thai lunar calendar, life graph, seven numbers, life timeline and pairs */
(function (root) {
  const DD = (root.DD = root.DD || {});
  const A = DD.astro || require('./astro.js'), C = DD.cn || require('./cn.js'), K = DD.sky || require('./sky.js');
  const mod = A.mod, Y = 365.2425, DAY = 864e5;

  /* ===== Thai lunar calendar =====
     A year starts on waxing 1 of month 5, counted from 3 Apr 1916. a = normal 354 days, b = extra day 355, c = extra month 384 */
  const TYPES = 'abcacabcaacbcaacbacabcacaacbacacbacabcaacacbacabcacabcaacbacacbacaacbcaacbacacbacabcaacacbacabcacaacbacabcacabcaacbcaacbacabcacaacbacacbacabcaacac';
  const LEN = { a: 354, b: 355, c: 384 }, START = Date.UTC(1916, 3, 3) / DAY;
  function thaiLunar(d) {
    let r = A.serial(d) - START, i = 0; if (r < 0) return null;
    while (i < TYPES.length && r >= LEN[TYPES[i]]) r -= LEN[TYPES[i++]];
    if (i >= TYPES.length) return null;
    const ty = TYPES[i], ms = [5, 6, 7, 8, ...(ty === 'c' ? [88] : []), 9, 10, 11, 12, 1, 2, 3, 4];
    for (const m of ms) {
      const n = m === 88 ? 30 : m === 7 && ty === 'b' ? 30 : m % 2 ? 29 : 30;
      if (r < n) return { month: m === 88 ? 8 : m, second: m === 88, day: r + 1, waxing: r < 15, n: r < 15 ? r + 1 : r - 14, animal: mod(1916 + i - 4, 12), edge: r === 0 || r === n - 1 };
      r -= n;
    }
    return null;
  }
  /* seeds of the Thai systems: day (Sunday = 1), Thai month and zodiac year (Rat = 1); a new day starts at 06:00 */
  function seed(p) {
    const d = p.time && p.time.h < 6 ? A.addDays(p, -1) : { y: p.y, m: p.m, d: p.d }, L = thaiLunar(d);
    return { d, L, day: A.weekday(d) + 1, month: L.month, year: L.animal + 1 };
  }

  /* ===== life graph, 12 boxes ===== */
  function graph(p) {
    const s = seed(p), v = Array.from({ length: 12 }, (_, i) => {
      const a = i < 7 ? mod(s.day - 1 + i, 7) + 1 : 0, b = mod(s.month - 1 + i, 12) + 1, c = mod(s.year - 1 + i, 12) + 1, sum = a + b + c, n = mod(sum - 1, 12) + 1;
      return { i, a, b, c, sum, v: n, zone: n >= 9 ? 2 : n >= 5 ? 1 : 0, link: 12 - n };
    });
    return { ...s, v };
  }

  /* ===== seven numbers: day, month and year base plus the total ===== */
  function seven(p) {
    const s = seed(p), row = (n) => Array.from({ length: 7 }, (_, i) => mod(n - 1 + i, 7) + 1), rows = [row(s.day), row(s.month), row(s.year)];
    return { ...s, rows, sum: rows[0].map((x, i) => x + rows[1][i] + rows[2][i]), groups: [1, 2, 3, 4, 5, 6, 7].map((n) => ({ n, at: rows.map((r) => r.indexOf(n)) })) };
  }

  /* ===== life timeline ===== */
  /* rule: [id, planet, counted from, houses entered, area, weight] */
  const RULES = [
    ['j2', 5, 'base', [1], 'money', 1], ['j4', 5, 'base', [3], 'home', 1], ['j5', 5, 'base', [4], 'love', 1], ['j7', 5, 'base', [6], 'love', 1],
    ['j9', 5, 'base', [8], 'far', 1], ['j10', 5, 'base', [9], 'work', 1], ['j11', 5, 'base', [10], 'money', 1],
    ['s4', 7, 'base', [3], 'home', -1], ['s7', 7, 'base', [6], 'love', -1], ['s10', 7, 'base', [9], 'work', -1], ['s11', 7, 'base', [10], 'work', 1],
    ['sm', 7, 'moon', [11, 0, 1], 'self', -2], ['r1', 8, 'base', [0], 'self', -1], ['r7', 8, 'base', [6], 'love', -1], ['r9', 8, 'base', [8], 'far', 1]];
  const cache = {};
  function timeline(p, now = A.today()) {
    const key = JSON.stringify([p.y, p.m, p.d, p.time, p.lat, p.lng, now]); if (cache[key]) return cache[key];
    const c = A.chart(p), t0 = c.date.getTime(), age = A.ageAt(p, now), end = Math.max(age + 16, 30), STEP = 10, n = Math.ceil((end * Y) / STEP);
    const sign = {}; for (const pl of [5, 7, 8]) sign[pl] = Array.from({ length: n + 1 }, (_, i) => Math.floor(A.sidereal(pl, new Date(t0 + i * STEP * DAY)) / 30));
    const ev = [];
    for (const [k, pl, from, hs, area, w] of RULES) {
      const b = from === 'moon' ? c.pos[2].sign : c.base; let run = null; const L = [];
      sign[pl].forEach((s, i) => { if (hs.includes(mod(s - b, 12))) { if (run && i - run.b <= 30) { run.b = i; run.n++; } else { run = { a: i, b: i, n: 1 }; L.push(run); } } });
      for (const r of L) if (r.n * STEP >= 90) ev.push({ k, p: pl, area, w, from: (r.a * STEP) / Y, to: Math.min(((r.b + 1) * STEP) / Y, end), open: r.b >= n, id: k + Math.round((r.a * STEP) / 30) });
    }
    /* milestones everyone meets at similar ages */
    for (const [k, b, ang, lo, hi, area] of [['m30', 6, 0, 27.5, 31.5, 'self'], ['m42', 7, 180, 38, 45, 'self'], ['m59', 6, 0, 56.5, 61, 'self']]) if (hi < end) { const r = K.returnAge(c.date, b, ang, lo, hi); if (r) ev.push({ k, p: b === 6 ? 7 : 0, area, w: 0, from: r.age - 0.5, to: r.age + 0.5, id: k, mark: true }); }
    ev.sort((x, y) => x.from - y.from || x.to - y.to);
    const chapters = A.taksaPeriods(c.planet, end), dateAt = (a) => A.thaiParts(new Date(t0 + a * Y * DAY));
    const chap = chapters.find((x) => age >= x.from && age < x.to) || chapters[0], sub = chap.subs.find((x) => age >= x.from && age < x.to) || chap.subs[0];
    /* score per calendar year: the share of the year covered by each period */
    const years = []; for (let y = p.y; y <= p.y + Math.floor(end); y++) { const a = (y - p.y) - ((p.m - 1) * 30.4 + p.d) / Y, b = a + 1; let s = 0; const by = {}; for (const e of ev) { const o = Math.min(b, e.to) - Math.max(a, e.from); if (o > 0) { s += o * e.w; if (e.w) by[e.area] = (by[e.area] || 0) + o * e.w; } } years.push({ y, s, by, age: y - p.y }); }
    return (cache[key] = { c, age, end, ev, chapters, chap, sub, years, dateAt, born: t0 });
  }
  const band = (a) => (a < 6 ? 0 : a < 13 ? 1 : a < 19 ? 2 : 3);

  /* ===== pairs by Four Pillars ===== */
  const HE6 = (a, b) => mod(a + b, 12) === 1, HE3 = (a, b) => a !== b && mod(a - b, 4) === 0, CHONG = (a, b) => mod(a - b, 12) === 6, HAI = (a, b) => mod(a + b, 12) === 7, HE5 = (a, b) => mod(a - b, 10) === 5;
  const PEACH = [9, 6, 3, 0]; /* Peach Blossom by the group of the day branch, mod 4 */
  const peach = (b) => PEACH[b % 4];
  const TH = (d, k) => (d <= k ? 1 - d / k : 0);
  function couple(a, b) {
    const x = C.bazi(a, a.time), y = C.bazi(b, b.time), na = K.natal(a), nb = K.natal(b), sep = (l, m) => Math.abs(K.arc(l, m));
    const hit = (l, m) => { const d = sep(l, m); return Math.max(TH(d, 9), TH(Math.abs(d - 120), 7), TH(Math.abs(d - 60), 5) * 0.7, TH(Math.abs(d - 90), 7) * 0.7, TH(Math.abs(d - 180), 8) * 0.9); };
    const vm = hit(na.pos[3].lon, nb.pos[4].lon) + hit(nb.pos[3].lon, na.pos[4].lon), vv = hit(na.pos[0].lon, nb.pos[1].lon) + hit(nb.pos[0].lon, na.pos[1].lon);
    const bd = [x.day.b, y.day.b], stem = HE5(x.dm, y.dm), rel = mod(y.el - x.el, 5);
    const cl = (v) => Math.round(Math.max(18, Math.min(97, v)));
    const pull = cl(46 + vm * 24 + (stem ? 22 : 0) + (peach(bd[0]) === bd[1] || peach(bd[1]) === bd[0] ? 12 : 0) + (CHONG(...bd) ? 8 : 0));
    const ease = cl(50 + vv * 14 + (HE6(...bd) ? 24 : HE3(...bd) ? 18 : CHONG(...bd) ? -18 : HAI(...bd) ? -12 : 0) + ([1, 4].includes(rel) ? 14 : rel === 0 ? 8 : -4));
    const fill = (p, q) => p.good.reduce((s, e) => s + q.pct[e], 0) / 100, yb = [x.year.b, y.year.b];
    const last = cl(30 + (fill(x, y) + fill(y, x)) * 34 + (HE6(...yb) || HE3(...yb) ? 12 : CHONG(...yb) ? -8 : 0) + (HE6(...bd) || HE3(...bd) ? 8 : 0));
    return { me: x, you: y, na, nb, pull, ease, last, total: Math.round(pull * 0.3 + ease * 0.4 + last * 0.3), seesMe: C.tenGod(y.dm, x.dm), seesYou: C.tenGod(x.dm, y.dm), stem, day: bd, fill: [fill(x, y), fill(y, x)] };
  }
  /* score of a day for approaching someone: their day branch weighs most */
  function windows(cp, from, days = 63) {
    return Array.from({ length: days }, (_, i) => {
      const d = A.addDays(from, i), g = C.dayPillar(d), why = [], yb = cp.you.day.b, mb = cp.me.day.b; let s = 0; const add = (v, t) => { s += v; why.push([v, t]); };
      if (HE6(g.b, yb)) add(4, 'he6'); else if (HE3(g.b, yb)) add(3, 'he3'); else if (CHONG(g.b, yb)) add(-5, 'chong'); else if (HAI(g.b, yb)) add(-2, 'hai');
      if (HE6(g.b, mb) || HE3(g.b, mb)) add(1.5, 'mine'); else if (CHONG(g.b, mb)) add(-2.5, 'mychong');
      if (HE5(g.s, cp.you.dm)) add(2, 'stem'); if (g.b === peach(yb) || g.b === peach(mb)) add(1.5, 'peach');
      const r = mod(C.STEM_EL[g.s] - cp.you.el, 5); if (r === 4) add(1, 'feed'); else if (r === 1) add(1, 'talk'); else if (r === 3) add(-1, 'press');
      return { d, g, s, why, lv: s >= 4 ? 3 : s >= 2 ? 2 : s <= -2 ? 0 : 1 };
    });
  }
  /* hours whose branch suits their day branch, 07:00-22:59 */
  const goodHours = (b) => [4, 5, 6, 7, 8, 9, 10, 11].filter((h) => HE6(h, b) || HE3(h, b));

  DD.life = { thaiLunar, seed, graph, seven, timeline, band, couple, windows, goodHours, peach, HE6, HE3, CHONG, HE5, TYPES };
  if (typeof module !== 'undefined') module.exports = DD.life;
})(typeof window !== 'undefined' ? window : globalThis);
