const test = require('node:test'), assert = require('node:assert');
const a = require('../js/astro.js');
for (const f of ['core', 'days', 'numbers', 'tarot', 'siamsi', 'dreams', 'body']) require(`../js/data/${f}.js`);
const D = globalThis.DD;

test('every system has all its data', () => {
  assert.equal(D.CARDS.length, 78);
  assert.equal(new Set(D.CARDS.map((c) => c.en)).size, 78);
  assert.equal(D.SIAMSI.length, 28);
  assert.equal(D.PROVINCES.length, 77);
  assert.equal(D.SIGNS.length, 12);
  assert.equal(D.HOUSES.length, 12);
  assert.equal(D.ANIMALS.length, 12);
  assert.equal(D.NAK.length, 27);
  assert.equal(Object.keys(D.PAIR).length, 55);
  for (const p of a.PLANETS) assert.equal(D.PH[p].length, 12);
  for (const k of ['MOON', 'SUN', 'JUP', 'SAT']) assert.equal(D[k].length, 12, k);
  for (const m of D.MOON) { assert.equal(m.t.length, 4); assert.equal(m.s.length, 4); }
});

test('every Thai letter has a value and sits in exactly one Thaksa group', () => {
  for (const c of 'กขคฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ') {
    assert.ok(D.LETTER_VALUE[c], c);
    assert.equal(Object.keys(D.LETTERS).filter((k) => k !== '1' && D.LETTERS[k].includes(c)).length, 1, c);
  }
});

test('numerology', () => {
  assert.equal(D.num.name('สมชาย').total, 23);
  assert.equal(D.num.digits('๐๘๑-234 5678'), '0812345678');
  assert.equal(D.num.life({ y: 1995, m: 4, d: 15 }), 7);
  assert.equal(D.num.life({ y: 1992, m: 11, d: 5 }), 1);
  for (let t = 10; t < 250; t++) assert.ok(D.num.read(t), String(t));
});

test('a chart works with and without a birth time', () => {
  const p = { y: 1995, m: 4, d: 15, lat: 13.75, lng: 100.5 };
  const x = a.chart({ ...p, time: { h: 9, min: 30 } }), y = a.chart({ ...p, time: null });
  assert.equal(x.known, true);
  assert.equal(y.asc, null);
  assert.equal(y.base, y.pos[2].sign);
  for (const q of a.PLANETS) assert.ok(x.pos[q].house >= 0 && x.pos[q].house < 12);
});
