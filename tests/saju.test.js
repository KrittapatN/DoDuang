const test = require('node:test'), assert = require('node:assert');
const S = require('../js/saju.js');
for (const f of ['core', 'cnread', 'sajuread', 'deep-th']) require(`../js/data/${f}.js`);
const D = globalThis.DD, C = D.cn, Z = C.bazi({ y: 1995, m: 4, d: 15 }, { h: 9, min: 30 });
const range = (n) => [...Array(n).keys()];
const people = range(120).map((i) => C.bazi({ y: 1940 + (i * 7) % 84, m: 1 + (i % 12), d: 1 + ((i * 5) % 28) }, i % 3 ? { h: (i * 5) % 24, min: 10 } : null));

test('month pillars change on the real solar term', () => {
  const gz = (q) => D.STEMS[q.s].h + D.BRANCHES[q.b].h, m = S.months(Z, { y: 2026, m: 12 }, 13, 'f');
  assert.equal(m.length, 13); assert.equal(gz(m[0]), '庚子'); assert.equal(gz(m[2]), '壬寅'); assert.deepEqual([m[12].y, m[12].m], [2027, 12]);
  assert.equal(m[2].change, 4); /* Lichun 2027 is on 4 February */
  for (let i = 1; i < 13; i++) assert.equal((m[i].i - m[i - 1].i + 60) % 60, 1);
});
test('every score stays between 5 and 98', () => {
  for (const z of people) for (const sx of ['m', 'f', null]) for (const x of [...S.months(z, { y: 2027, m: 1 }, 12, sx), ...S.years(z, 2027, 2036, sx, { y: 1980, m: 5 }), ...(sx ? S.decades(z, sx) : [])]) for (const v of [x.score, ...Object.values(x.area)]) assert.ok(v >= 5 && v <= 98 && Number.isInteger(v), String(v));
});
test('decades follow each other and the peak is one of them', () => {
  for (const z of people) for (const sx of ['m', 'f']) { const d = S.decades(z, sx), p = S.peak(d); assert.equal(d.length, 9); assert.ok(d[0].from >= 0 && d[0].from < 11); for (let i = 1; i < 9; i++) assert.ok(Math.abs(d[i].from - d[i - 1].to) < 1e-9); assert.ok(d.every((q) => q.score <= p.score || q.from >= 80 || q.to <= 20)); }
});
test('god groups add up to one hundred and types exist', () => {
  for (const z of people) { assert.ok(Math.abs(S.groups(z).reduce((a, b) => a + b) - 100) < 0.01); assert.ok(D.MONEY[S.moneyType(z)]); const w = S.workType(z); assert.ok(D.WORKT[w.main] && D.WORKSUB[w.sub] && D.WORKLOW[w.low]); assert.equal(new Set([w.main, w.sub, w.low]).size, 3); assert.equal(S.talents(z).length, 6); assert.ok(D.CHARM[S.need(z)]); }
});
test('helpful people and second chances', () => {
  assert.deepEqual(S.NOBLE[2], [11, 9]); /* Bing: Pig and Rooster */
  assert.deepEqual([0, 1, 2, 3].map(S.peachOf), [9, 6, 3, 0]); assert.deepEqual([0, 1, 2, 3].map(S.horseOf), [2, 11, 8, 5]);
  for (const z of people) { const g = S.gives(Z, z); assert.ok(g.score >= 5 && g.score <= 98); }
  const r = S.reunion(Z, people[3], { y: 2027, m: 1 }, 12, 'f', 'm'); assert.equal(r.length, 12); for (const x of r) { assert.ok(x.open >= 5 && x.open <= 98); for (const [, w] of x.why) assert.ok(D.REUNION_WHY[w], w); }
});
test('texts for the saju pages are complete', () => {
  assert.equal(D.GOD_TIME.length, 10); for (const g of D.GOD_TIME) assert.equal(g.length, 8);
  for (const k of ['chong', 'lakhap', 'samhap', 'hai']) assert.equal(D.TOUCH[k].length, 4);
  assert.equal(D.KIN.length, 10); assert.equal(D.KIN_UP.length, 10); assert.equal(D.ROLE_OF.length, 10); assert.equal(D.ROLE_USE.length, 10); assert.equal(D.HELPER.length, 12); assert.equal(D.CHARM.length, 5); assert.equal(D.TALENT.length, 6);
  for (const w of Object.values(D.WISH)) assert.equal(w[1].length, 3);
  assert.equal(D.FACE_PARTS.length, 9); for (const p of D.FACE_PARTS) for (const o of p[2]) assert.equal(o.length, 4);
  assert.equal(D.WHEEL.length, 12); for (const w of D.WHEEL) assert.equal(w.length, 6);
});
