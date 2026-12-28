const test = require('node:test'), assert = require('node:assert');
const a = require('../js/astro.js');
const near = (x, y, tol) => assert.ok(Math.abs(((x - y + 540) % 360) - 180) < tol, `${x} is not near ${y}`);

test('Lunar New Year falls on the real dates', () => {
  const real = { 1966: '1-21', 1985: '2-20', 1995: '1-31', 2000: '2-5', 2012: '1-23', 2015: '2-19', 2020: '1-25', 2023: '1-22', 2024: '2-10', 2025: '1-29', 2026: '2-17', 2027: '2-6', 2033: '1-31', 2034: '2-19' };
  for (const y in real) { const c = a.chineseNewYear(+y); assert.equal(`${c.m}-${c.d}`, real[y], y); }
});
test('zodiac years and clash years', () => {
  assert.equal(a.animalOfYear(2026), 6);
  const hit = (y) => [...Array(12).keys()].filter((k) => a.animalLinks(k, a.animalOfYear(y)).some((r) => ['chong', 'kak', 'hai', 'po'].includes(r)));
  assert.deepEqual(hit(2026), [0, 1, 3, 6]);
  assert.deepEqual(hit(2024), [1, 3, 4, 10]);
});
test('Moon and Sun: full Moon and equinox', () => {
  near(a.tithi(new Date('2024-04-23T23:49:00Z')).el, 180, 0.05);
  near(a.tropical(1, new Date('2024-03-20T03:06:00Z')), 0, 0.01);
});
test('Lahiri ayanamsa', () => near(a.ayanamsa(new Date('2000-01-01T12:00:00Z')), 23.853, 0.01));
test('the rising sign meets the Sun at sunrise', () => {
  const A = require('../vendor/astronomy.browser.min.js');
  for (const [lat, lng, iso] of [[13.75, 100.5, '2024-04-13T18:00:00Z'], [18.79, 98.98, '1995-12-01T18:00:00Z'], [7, 100.47, '1970-07-01T18:00:00Z']]) {
    const t = A.SearchAltitude('Sun', new A.Observer(lat, lng, 0), +1, new Date(iso), 1, 0).date;
    near(a.ascendant(t, lat, lng), a.sidereal(1, t), 0.1);
  }
});
test('Thai birth day', () => {
  const wed = { y: 2024, m: 5, d: 1 }, thu = { y: 2024, m: 5, d: 2 };
  assert.equal(a.birthPlanet(wed), 4);
  assert.equal(a.birthPlanet(wed, { h: 17, min: 59 }), 4);
  assert.equal(a.birthPlanet(wed, { h: 18, min: 0 }), 8);
  assert.equal(a.birthPlanet(thu, { h: 5, min: 59 }), 8);
  assert.equal(a.birthPlanet(thu, { h: 6, min: 0 }), 5);
});
test('Thaksa: Kalakini of each day and the 108-year round', () => {
  const kala = { 1: 6, 2: 1, 3: 2, 4: 3, 7: 4, 5: 7, 8: 5, 6: 8 };
  for (const b in kala) assert.equal(a.taksaRole(+b, kala[b]), 7);
  const t = a.taksaPeriods(3);
  assert.equal(t.at(-1).to, 108);
  for (const m of t) assert.ok(Math.abs(m.subs.at(-1).to - m.to) < 1e-9);
});
test('planetary hours', () => {
  assert.deepEqual(a.yams(1, false), [1, 6, 4, 2, 7, 5, 3, 1]);
  assert.deepEqual(a.yams(1, true), [1, 5, 2, 6, 3, 7, 4, 1]);
  for (let p = 1; p <= 7; p++) assert.equal(a.yams(p, false)[7], p);
});
