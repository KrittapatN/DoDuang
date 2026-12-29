/* reference values from the Swiss Ephemeris: 15 Apr 1995, 09:30 Thai time, 13.75N 100.5E */
const test = require('node:test'), assert = require('node:assert');
require('../js/astro.js'); require('../js/data/core.js');
const s = require('../js/sky.js');
for (const f of ['west', 'stars']) require(`../js/data/${f}.js`);
const D = globalThis.DD, near = (a, b, t, m) => assert.ok(Math.abs(s.arc(a, b)) < t, `${m}: ${a} is not near ${b}`);
const P = { y: 1995, m: 4, d: 15, time: { h: 9, min: 30 }, lat: 13.75, lng: 100.5 };
test('planets and houses match the Swiss Ephemeris', () => {
  const n = s.natal(P);
  [24.67, 199.207, 25.307, 351.48, 135.695, 255.096, 349.733, 300.303, 295.505, 240.132].forEach((v, i) => near(n.pos[i].lon, v, 0.02, 'planet ' + i));
  [77.776, 103.547, 129.845, 159.203, 192.158, 226.05, 257.776, 283.547, 309.845, 339.203, 12.158, 46.05].forEach((v, i) => near(n.H.cusps[i], v, 0.02, 'house ' + (i + 1)));
});
test('no birth time, no houses', () => { const n = s.natal({ ...P, time: null }); assert.equal(n.known, false); assert.ok(!n.H); assert.ok(n.pos.every((o) => o.house === null)); });
test('Saturn return and Mercury retrograde', () => {
  const r = s.returnAge(s.natal(P).date, 6, 0, 28, 31); assert.ok(r && r.age > 29 && r.age < 30.5);
  const m = s.retros(2, new Date('2024-03-20T00:00:00Z'), 60); assert.equal(m.length, 1); assert.ok(Math.abs(m[0].a - 12) < 2 && Math.abs(m[0].b - 36) < 2, JSON.stringify(m));
});
test('sky over Bangkok: the Pole Star is in the north, as high as the latitude', () => {
  const [e, n, z] = s.horizon(new Date('2024-01-01T13:00:00Z'), 13.75, 100.5)(s.unit(37.95, 89.26));
  assert.ok(n > 0.95 && Math.abs(e) < 0.03); assert.ok(Math.abs(Math.asin(z) * 180 / Math.PI - 13.75) < 1);
});
test('Western data is complete', () => {
  assert.equal(D.WP.length, 11); assert.equal(D.WHOUSE.length, 12); assert.equal(D.NAKT.length, 27); assert.equal(D.NAK_STAR.length, 27); assert.equal(D.PHASE.length, 8);
  for (const k of ['asc', 0, 1, 2, 3, 4, 5, 6]) assert.equal(D.WSIGN[k].length, 12, k);
  assert.equal(Object.keys(D.WPAIR).length, 42); assert.equal(D.STARS.length % 4, 0); assert.ok(D.STARS.length / 4 > 1000);
});
