const test = require('node:test'), assert = require('node:assert');
const A = require('../js/astro.js'), C = require('../js/cn.js'), L = require('../js/life.js');
const D = (s) => { const [y, m, d] = s.split('-').map(Number); return { y, m, d }; };
const P = { y: 1995, m: 4, d: 15, time: { h: 9, min: 30 }, lat: 13.75, lng: 100.5 };

test('Thai lunar calendar matches real Visakha Bucha and Loy Krathong dates, 2010-2026', () => {
  for (const s of '2010-05-28 2011-05-17 2012-06-04 2013-05-24 2014-05-13 2015-06-01 2016-05-20 2017-05-10 2018-05-29 2019-05-18 2020-05-06 2021-05-26 2022-05-15 2023-06-03 2024-05-22 2025-05-11 2026-05-31'.split(' ')) { const q = L.thaiLunar(D(s)); assert.equal(q.day, 15, s); assert.ok([6, 7].includes(q.month), s); }
  for (const s of '2010-11-21 2011-11-10 2012-11-28 2013-11-17 2014-11-06 2015-11-25 2016-11-14 2017-11-03 2018-11-22 2019-11-11 2020-10-31 2021-11-19 2022-11-08 2023-11-27 2024-11-15 2025-11-05 2026-11-24'.split(' ')) { const q = L.thaiLunar(D(s)); assert.deepEqual([q.month, q.day], [12, 15], s); }
});

test('waxing 15 is near the real full Moon in every month, 1921-2057', () => {
  let n = 0; for (let d = { y: 1921, m: 1, d: 1 }; d.y < 2058; d = A.addDays(d, 1)) { const q = L.thaiLunar(d); assert.ok(q, JSON.stringify(d)); if (q.day !== 15) continue; n++; const e = A.tithi(A.utc(d)).el; assert.ok(Math.abs(e - 180) < 32, JSON.stringify(d) + e); }
  assert.ok(n > 1690);
});

test('seven numbers and life graph', () => {
  const s = L.seven({ ...P, d: 14, time: null }); /* Friday, month 5, Pig year */
  assert.deepEqual([s.day, s.month, s.year], [6, 5, 12]);
  assert.deepEqual(s.rows, [[6, 7, 1, 2, 3, 4, 5], [5, 6, 7, 1, 2, 3, 4], [5, 6, 7, 1, 2, 3, 4]]);
  assert.deepEqual(s.sum, [16, 19, 15, 4, 7, 10, 13]);
  for (const g of s.groups) g.at.forEach((c, r) => assert.equal(s.rows[r][c], g.n));
  const g = L.graph(P); assert.equal(g.v.length, 12); for (const v of g.v) { assert.ok(v.v >= 1 && v.v <= 12); assert.equal(v.link, 12 - v.v); assert.equal(v.sum % 12, v.v % 12); }
  assert.equal(L.seed({ ...P, time: { h: 3, min: 0 } }).day, L.seed(P).day - 1);
});

test('the life timeline is in order of age and reaches into the future', () => {
  for (const p of [P, { ...P, time: null }, { ...P, y: 1931 }, { ...P, y: 2025, m: 2 }]) {
    const t = L.timeline(p, { y: 2026, m: 12, d: 28 });
    assert.ok(t.ev.length > 8); for (let i = 1; i < t.ev.length; i++) assert.ok(t.ev[i].from >= t.ev[i - 1].from);
    for (const e of t.ev) { assert.ok(e.to > e.from, e.id); assert.ok(e.to - e.from < 9.5, e.id + (e.to - e.from)); }
    assert.equal(new Set(t.ev.map((e) => e.id)).size, t.ev.length);
    assert.ok(t.ev.some((e) => e.to > t.age + 10)); assert.ok(t.chap.from <= t.age && t.chap.to > t.age);
  }
});

test('pairs and golden days', () => {
  const q = { y: 1996, m: 11, d: 8, time: null, lat: 13.75, lng: 100.5 }, c = L.couple(P, q), r = L.couple(q, P);
  for (const k of ['pull', 'ease', 'last', 'total']) { assert.ok(c[k] >= 18 && c[k] <= 97); assert.equal(c[k], r[k], k); }
  assert.equal(c.seesMe, r.seesYou);
  const w = L.windows(c, { y: 2027, m: 1, d: 1 }); assert.equal(w.length, 63);
  for (const x of w) if (L.CHONG(x.g.b, c.you.day.b)) assert.ok(x.s < 0);
  assert.ok(w.some((x) => x.lv === 3)); for (let b = 0; b < 12; b++) assert.ok(L.goodHours(b).length >= 1);
  assert.deepEqual([0, 1, 2, 3].map(L.peach), [9, 6, 3, 0]);
});
