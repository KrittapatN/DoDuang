/* Four Pillars timing engine for the "Saju answers" group. Pure functions, no DOM.
   Stems 0-9, branches 0-11, elements 0 Wood 1 Fire 2 Earth 3 Metal 4 Water, Ten Gods 0-9 as in cn.js */
(function (root) {
  const DD = (root.DD = root.DD || {});
  if (typeof require !== 'undefined' && typeof window === 'undefined') { DD.astro = DD.astro || require('./astro.js'); DD.cn = DD.cn || require('./cn.js'); }
  const T = DD.astro, C = DD.cn, mod = (a, n) => ((a % n) + n) % n, clamp = (x, a = 5, b = 98) => Math.round(Math.max(a, Math.min(b, x)));
  /* Heavenly Noble (Tian Yi) branches by day stem, Peach Blossom and Travelling Horse by branch group */
  const NOBLE = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [6, 2], [5, 3], [5, 3]];
  const PEACH = [9, 6, 3, 0], HORSE = [2, 11, 8, 5];
  const peachOf = (b) => PEACH[mod(b, 4)], horseOf = (b) => HORSE[mod(b, 4)];
  const COMBINE = (a, b) => mod(a - b, 10) === 5;
  const group = (g) => Math.floor(g / 2);
  const W = { lakhap: 9, samhap: 7, kak: 1, chong: -13, hai: -5, heng: -4, po: -3 };
  const list = (Z) => [Z.year, Z.month, Z.day, Z.hour].map((p, i) => ({ p, i })).filter((q) => q.p);
  /* god group that stands for the partner: wealth for men, power for women, both when not chosen */
  const spouse = (sex) => (sex === 'm' ? [2] : sex === 'f' ? [3] : [2, 3]);

  /* how one incoming pillar (year, month or decade) meets the chart */
  function flow(Z, q, sex) {
    const es = C.STEM_EL[q.s], eb = C.BRANCH_EL[q.b], g = C.tenGod(Z.dm, q.s), g2 = C.tenGod(Z.dm, C.HIDDEN[q.b][0]), gs = [group(g), group(g2)];
    const has = (e) => Z.good.includes(e), fit = (has(es) ? 13 : -9) + (has(eb) ? 15 : -10);
    const links = list(Z).flatMap(({ p, i }) => T.animalLinks(q.b, p.b).map((k) => ({ i, k })));
    const L = links.reduce((a, { i, k }) => a + W[k] * [0.6, 0.9, 1.2, 0.6][i], 0), day = links.filter((x) => x.i === 2).map((x) => x.k);
    const noble = NOBLE[Z.dm].includes(q.b), peach = q.b === peachOf(Z.day.b) || q.b === peachOf(Z.year.b), horse = q.b === horseOf(Z.day.b) || q.b === horseOf(Z.year.b), comb = COMBINE(q.s, Z.dm);
    const s = clamp(52 + fit + L * 0.7 + (noble ? 7 : 0)), n = (...x) => gs.filter((v) => x.includes(v)).length, weak = Z.level === 'weak' ? 1 : 0;
    const SP = spouse(sex);
    const area = {
      work: clamp(46 + fit * 0.6 + n(3) * (weak ? 6 : 12) + n(4) * 9 + n(1) * 4 - n(0) * 3 + L * 0.35 + (noble ? 6 : 0) + (horse ? 4 : 0)),
      money: clamp(46 + fit * 0.6 + n(2) * (weak ? 6 : 14) + n(1) * 9 - n(0) * (weak ? 2 : 8) + n(4) * 1 + L * 0.3 + (noble ? 4 : 0)),
      love: clamp(44 + fit * 0.3 + n(...SP) * (SP.length === 1 ? 11 : 7) + (peach ? 13 : 0) + (comb ? 9 : 0) + day.reduce((a, k) => a + W[k] * 1.4, 0)),
      health: clamp(56 + fit * 0.8 + n(4) * 5 - n(3) * (weak ? 9 : 3) - (day.includes('chong') ? 12 : 0) + (day.includes('lakhap') ? 5 : 0)),
      people: clamp(48 + fit * 0.4 + n(4) * 7 + n(0) * 6 + (noble ? 14 : 0) + L * 0.5)
    };
    return { ...q, s: q.s, b: q.b, score: s, area, g, g2, es, eb, links, day, noble, peach, horse, comb, fits: [has(es), has(eb)] };
  }

  const noon = { h: 12, min: 0 };
  /* solar months: the pillar on the 15th stands for the calendar month, change is the day the new pillar starts */
  function monthFlow(Z, y, m, sex) {
    const q = C.pillars({ y, m, d: 15 }, noon), a = C.pillars({ y, m, d: 1 }, noon).month.i; let change = 1;
    for (let d = 2; d <= 14; d++) if (C.pillars({ y, m, d }, noon).month.i !== a) { change = d; break; }
    const f = flow(Z, q.month, sex), yr = flow(Z, q.year, sex), mix = (x, z) => clamp(x * 0.72 + z * 0.28);
    return { ...f, y, m, change, yr, score: mix(f.score, yr.score), area: Object.fromEntries(Object.keys(f.area).map((k) => [k, mix(f.area[k], yr.area[k])])) };
  }
  function months(Z, from, n, sex) { return Array.from({ length: n }, (_, k) => { const i = from.y * 12 + from.m - 1 + k; return monthFlow(Z, Math.floor(i / 12), (i % 12) + 1, sex); }); }
  const yearPillar = (y) => C.gz(y - 4);
  /* years y0..y1, mixed with the ten-year pillar when the direction of luck is known */
  function years(Z, y0, y1, sex, born) {
    const D = sex ? decades(Z, sex) : null;
    return Array.from({ length: y1 - y0 + 1 }, (_, k) => {
      const y = y0 + k, f = flow(Z, yearPillar(y), sex), age = born ? y + 0.5 - (born.y + (born.m - 1) / 12) : null, dec = D && age !== null ? D.find((d) => age >= d.from && age < d.to) : null;
      const mix = (a, b) => (b === undefined ? a : clamp(a * 0.68 + b * 0.32));
      return { ...f, y, age: born ? y - born.y : null, dec, score: mix(f.score, dec && dec.score), area: Object.fromEntries(Object.keys(f.area).map((a) => [a, mix(f.area[a], dec ? dec.area[a] : undefined)])) };
    });
  }
  function decades(Z, sex, n = 9) { return C.luck(Z, sex, n).list.map((q, i) => ({ ...flow(Z, q, sex), from: q.from, to: q.to, n: i })); }
  const peak = (D) => D.filter((d) => d.to > 20 && d.from < 80).reduce((a, d) => (d.score > a.score ? d : a));

  /* shares of the five god groups, 0-100 */
  function groups(Z) { const t = Z.gods.reduce((a, b) => a + b); return [0, 1, 2, 3, 4].map((g) => ((Z.gods[g * 2] + Z.gods[g * 2 + 1]) / t) * 100); }
  /* money type: 0 builder 1 trader 2 maker 3 manager 4 expert 5 partner */
  function moneyType(Z) {
    const G = groups(Z), dir = Z.gods[5], ind = Z.gods[4];
    if (G[2] >= 24) return ind > dir ? 1 : 0; if (G[1] >= 26) return 2; if (G[3] >= 28) return 3; if (G[4] >= 28) return 4; if (G[0] >= 28) return 5;
    return [5, 2, ind > dir ? 1 : 0, 3, 4][G.indexOf(Math.max(...G))];
  }
  /* work type by the leading group, with the second as support */
  function workType(Z) { const o = groups(Z).map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]); return { main: o[0][1], sub: o[1][1], low: o[4][1] }; }

  /* what person b gives person a, 0-100 */
  function gives(a, b) {
    const el = a.good.reduce((s, e) => s + b.pct[e], 0) / (a.good.length * 20), L = T.animalLinks(a.day.b, b.day.b), Y = T.animalLinks(a.year.b, b.year.b), sum = (K, f) => K.reduce((s, k) => s + W[k] * f, 0);
    const noble = NOBLE[a.dm].includes(b.day.b) || NOBLE[a.dm].includes(b.year.b), comb = COMBINE(a.dm, b.dm), helps = a.good.includes(b.el);
    return { score: clamp(38 + Math.min(26, el * 15) + sum(L, 1) + sum(Y, 0.8) + (noble ? 11 : 0) + (comb ? 9 : 0) + (helps ? 7 : -3)), noble, comb, helps, day: L, year: Y, god: C.tenGod(a.dm, b.dm) };
  }
  /* six talents, 0-100 */
  function talents(Z) {
    const G = groups(Z), P = Z.pct, f = (x) => clamp(28 + x, 20, 97);
    return [f(G[1] * 1.3 + P[1] * 0.7), f(G[4] * 1.4 + P[4] * 0.7), f(G[2] * 1.3 + P[3] * 0.8), f(G[3] * 1.2 + P[1] * 0.5 + P[3] * 0.3), f(P[0] * 0.8 + G[1] * 1.1), f(G[0] * 1.2 + P[2] * 0.9)];
  }
  /* element to add: the helpful one there is least of; season comes first */
  function need(Z) { if (Z.season === 'cold' && Z.pct[1] < 20) return 1; if (Z.season === 'hot' && Z.pct[4] < 20) return 4; return Z.good.slice().sort((a, b) => Z.pct[a] - Z.pct[b])[0]; }
  /* reunion: months in which the other person's day branch or stem is touched kindly */
  function reunion(A1, B, from, n, sa, sb) {
    return months(A1, from, n, sa).map((m) => {
      const o = flow(B, { s: m.s, b: m.b }, sb), k = o.day; let v = 0; const why = [];
      const add = (x, w) => { v += x; why.push([x, w]); };
      if (k.includes('lakhap')) add(26, 'heart'); if (k.includes('samhap')) add(17, 'ease'); if (k.includes('chong')) add(-28, 'clash'); if (k.includes('hai')) add(-12, 'hurt');
      if (o.comb) add(16, 'pull'); if (o.peach) add(8, 'bloom'); if (group(o.g) === 4) add(9, 'soft'); if (o.g === 6 || o.g === 3) add(-8, 'tense');
      if (m.day.includes('lakhap') || m.day.includes('samhap')) add(9, 'you'); if (m.day.includes('chong')) add(-13, 'youclash');
      return { ...m, open: clamp(48 + v), why };
    });
  }
  DD.saju = { NOBLE, peachOf, horseOf, COMBINE, group, list, flow, monthFlow, months, yearPillar, years, decades, peak, groups, moneyType, workType, gives, talents, need, reunion, spouse };
  if (typeof module !== 'undefined') module.exports = DD.saju;
})(typeof window !== 'undefined' ? window : globalThis);
