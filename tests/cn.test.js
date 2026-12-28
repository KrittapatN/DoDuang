/* reference values from the lunar-javascript library (used only when writing the tests, not part of the site) */
const test = require('node:test'), assert = require('node:assert');
require('../js/astro.js'); require('../js/data/core.js');
const c = require('../js/cn.js');
for (const f of ['cnread', 'iching']) require(`../js/data/${f}.js`);
const D = globalThis.DD, gz = (p) => D.STEMS[p.s].h + D.BRANCHES[p.b].h;

const KNOWN = [
  [1995, 4, 15, 9, 30, '乙亥 庚辰 丙子 癸巳', '1995/3/16'], [1984, 2, 4, 23, 10, '甲子 丙寅 己巳 甲子', '1984/1/3'],
  [2000, 1, 1, 12, 0, '己卯 丙子 戊午 戊午', '1999/11/25'], [1962, 2, 5, 6, 0, '壬寅 壬寅 甲戌 丁卯', '1962/1/1'],
  [2023, 3, 22, 15, 0, '癸卯 乙卯 己卯 壬申', '2023/-2/1'], [2024, 2, 29, 0, 5, '甲辰 丙寅 癸亥 壬子', '2024/1/20'],
  [1950, 12, 31, 23, 59, '庚寅 戊子 辛丑 戊子', '1950/11/23'], [1976, 9, 1, 3, 3, '丙辰 丙申 丙辰 庚寅', '1976/8/8'],
  [2033, 12, 25, 18, 0, '癸丑 甲子 庚戌 乙酉', '2033/-11/4'], [1988, 8, 8, 8, 8, '戊辰 庚申 乙未 庚辰', '1988/6/26']];
test('Four Pillars and Chinese lunar dates', () => {
  for (const [y, m, d, h, min, want, lu] of KNOWN) {
    const P = c.pillars({ y, m, d }, { h, min }), L = c.lunar({ y, m, d });
    assert.equal([P.year, P.month, P.day, P.hour].map(gz).join(' '), want);
    assert.equal(`${L.y}/${L.leap ? -L.m : L.m}/${L.d}`, lu);
  }
});
test('elements add up to one hundred and there is always a helpful one', () => {
  for (const [y, m, d, h, min] of KNOWN) for (const t of [{ h, min }, null]) {
    const Z = c.bazi({ y, m, d }, t);
    assert.ok(Math.abs(Z.pct.reduce((a, b) => a + b) - 100) < 1.5, Z.pct.join()); assert.ok(Z.good.length > 0);
  }
});
test('hexagram table matches the classical names', () => {
  const T = '乾兌離震巽坎艮坤';
  for (const [no, up, lo, han] of [[1, 0, 0, '乾'], [2, 7, 7, '坤'], [3, 5, 3, '屯'], [4, 6, 5, '蒙'], [11, 7, 0, '泰'], [12, 0, 7, '否'], [31, 1, 6, '咸'], [47, 1, 5, '困'], [63, 5, 2, '既濟'], [64, 2, 5, '未濟']]) {
    assert.deepEqual(c.hexTri(no), [lo, up], `${no} ${T[up]}${T[lo]}`); assert.equal(D.HEX[no][0], han);
  }
  const seen = new Set(); for (let n = 1; n <= 64; n++) { assert.equal(c.hexNo(c.hexLines(n)), n); seen.add(c.hexLines(n).join('')); } assert.equal(seen.size, 64);
});
test('changing lines lead to the next hexagram', () => {
  const r = c.cast([8, 6, 9, 7, 7, 8]); assert.equal(r.no, 31); assert.equal(r.to, 47); assert.deepEqual(r.moving, [1, 2]);
  assert.equal(c.cast([9, 9, 9, 9, 9, 9]).to, 2);
});
test('Kua numbers and flying stars', () => {
  assert.equal(c.kua(1995, 'm'), 2); assert.equal(c.kua(1995, 'f'), 1); assert.equal(c.kua(1990, 'm'), 1);
  assert.deepEqual([...c.mansions(1)].sort(), [0, 1, 2, 3, 4, 5, 6, 7]);
  assert.equal(c.flying(2024).c, 3); assert.equal(c.flying(2026).c, 1); assert.equal(c.flying(2026)[4], 5);
});
test('solar terms, and the data is complete', () => {
  assert.equal(c.termIndex(new Date('2024-02-04T09:00:00Z')), 0); assert.equal(c.termIndex(new Date('2024-02-04T07:00:00Z')), 23);
  assert.equal(D.TERMS.length, 24); assert.equal(D.OFFICERS.length, 12); assert.equal(D.DAYGODS.length, 12); assert.equal(D.HEX.length, 65);
  for (let i = 1; i < 65; i++) { assert.equal(D.HEX[i].length, 7); assert.ok(D.HEX_LEVEL[D.HEX[i][6]], i); }
});
test('Zi Wei places all fourteen major stars', () => {
  for (const [y, m, d, h, min] of KNOWN) { const Z = c.ziwei({ y, m, d }, { h, min }, 'f'), all = Z.palaces.flatMap((p) => p.stars); for (let s = 0; s < 14; s++) assert.equal(all.filter((q) => q === s).length, 1, `${y} star ${s}`); }
});
