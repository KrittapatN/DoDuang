/* the "in depth" layer: every entry has its longer text */
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const dir = path.join(__dirname, '../js/data'); for (const f of fs.readdirSync(dir)) require(path.join(dir, f));
const D = globalThis.DD, full = (o, at = '') => { if (typeof o === 'string') assert.ok(o.trim().length > 1, at); else for (const k in o) if (o[k] !== null) full(o[k], `${at}.${k}`); };
test('one long text for every card, hexagram, stick, dream and palm line', () => {
  assert.equal(D.CARD_DEEP.length, 78); assert.equal(D.SIAMSI_DEEP.length, 28); assert.equal(D.DREAM_DEEP.length, D.DREAMS.length);
  for (let i = 1; i <= 64; i++) { assert.equal(D.YI[i].length, 8, i); full(D.YI[i], 'YI' + i); }
  for (const s of Object.values(D.SPREADS)) for (const p of s.pos) assert.ok(D.POS_DEEP[Array.isArray(p) ? p[0] : p], String(p));
  for (const l of D.PALM) if (D.PALM_DEEP[l.id]) assert.equal(D.PALM_DEEP[l.id].length, l.o.length, l.id);
});
test('one long text for every planet seat, period, stem, god, star, sign and animal', () => {
  for (let p = 1; p <= 8; p++) assert.equal(Object.keys(D.THAKSA[p]).length, 8, p);
  assert.equal(D.STEM_DEEP.length, 10); assert.equal(D.GOD_DEEP.length, 10); assert.equal(D.STAR_DEEP.length, 14); assert.equal(D.SIGN_DEEP.length, 12); assert.equal(D.ANIMAL_DEEP.length, 12); assert.equal(D.WP_DEEP.length, 11); assert.equal(D.WHOUSE_DEEP.length, 12);
  full(D.STEM_DEEP); full(D.GOD_DEEP); full(D.STAR_DEEP); full(D.SIGN_DEEP); full(D.ANIMAL_DEEP);
});
test('every source has a title, an origin, a use and a link', () => { for (const [k, s] of Object.entries(D.SRC)) { assert.equal(s.length, 4, k); assert.match(s[3], /^https:\/\//, k); } });
test('no Thai is left in the readings', () => {
  for (const f of fs.readdirSync(dir)) { const s = fs.readFileSync(path.join(dir, f), 'utf8').split('\n').filter((l) => !/LETTER/.test(l)).join('\n'), m = s.match(/[\u0e01-\u0e5b]{3,}/g); assert.ok(!m || ['numbers.js', 'days.js'].includes(f), `${f} ${m}`); }
});
