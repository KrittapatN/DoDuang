/* the Thai version keeps the same shape as the English one: data, files and page hooks */
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const js = path.join(__dirname, '../js'), files = fs.readdirSync(path.join(js, 'data')), read = (f) => fs.readFileSync(path.join(js, f), 'utf8');
const load = (dir) => { globalThis.DD = undefined; for (const f of files) { const p = path.join(js, dir, f); delete require.cache[p]; require(p); } return globalThis.DD; };
const EN = load('data'), TH = load('th/data');
const boot = read('boot.js'), list = boot.match(/FILES = `([^`]+)`/)[1].trim().split(/\s+/), shared = boot.match(/SHARED = '([^']+)'/)[1].split(' ');
test('every script the loader asks for exists in both languages', () => {
  for (const f of list) { assert.ok(fs.existsSync(path.join(js, f + '.js')), f); assert.equal(fs.existsSync(path.join(js, 'th', f + '.js')), !shared.includes(f), 'th/' + f); }
  for (const f of files) assert.ok(list.includes('data/' + f.replace('.js', '')), f);
});
test('Thai data has the same keys and lengths, and no empty text', () => {
  const walk = (a, b, at) => {
    if (a === null || typeof a !== 'object') { assert.equal(typeof b, typeof a, at); if (typeof a === 'number') assert.equal(b, a, at); if (typeof a === 'string' && a.trim()) assert.ok(b.trim(), at); return; }
    if (at === 'DD.POS_DEEP') return assert.equal(Object.keys(b).length, Object.keys(a).length);
    assert.deepEqual(Object.keys(b), Object.keys(a), at); for (const k in a) walk(a[k], b[k], `${at}.${k}`);
  };
  walk(EN, TH, 'DD');
});
test('every Thai spread position has its reading', () => { for (const s of Object.values(TH.SPREADS)) for (const p of s.pos) assert.ok(TH.POS_DEEP[Array.isArray(p) ? p[0] : p], String(p)); });
test('no English sentence is left in the Thai data', () => {
  const bad = []; const walk = (x, at) => { if (typeof x === 'string') { const m = x.match(/(?:\b[a-z]{2,}\b[ ,]+){3,}[a-z]{2,}/); if (m) bad.push(`${at}: ${m[0]}`); } else if (x && typeof x === 'object') for (const k in x) walk(x[k], `${at}.${k}`); };
  for (const k in TH) if (k !== 'SRC') walk(TH[k], k);
  assert.deepEqual(bad, []);
});
test('Thai pages keep the ids and data hooks of the English pages', () => {
  const hooks = (s) => [...new Set(s.match(/ id="[^"$]+"| data-[a-z]+(?==)|DD\.pages\.\w+/g) || [])].sort();
  for (const f of list.filter((f) => /^(pages\/|app|ui|deep)/.test(f))) assert.deepEqual(hooks(read(`th/${f}.js`)), hooks(read(f + '.js')), f);
});
