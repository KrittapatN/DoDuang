/* Shared parts: storage, profile, page heads and HTML helpers */
(function () {
const DD = window.DD, A = DD.astro;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const mem = {};
const store = {
  get(k, d) { try { const v = localStorage.getItem('doduang.' + k); return v === null ? (k in mem ? mem[k] : d) : JSON.parse(v); } catch { return k in mem ? mem[k] : d; } },
  set(k, v) { mem[k] = v; try { localStorage.setItem('doduang.' + k, JSON.stringify(v)); } catch { /* storage blocked: keep it for this page only */ } }
};

const SAMPLE = { name: '', y: 1995, m: 4, d: 15, time: { h: 9, min: 30 }, prov: 0, sample: true };
function getProfile() {
  const p = store.get('profile', null) || SAMPLE, v = DD.PROVINCES[p.prov] || DD.PROVINCES[0];
  return { ...p, lat: v[1], lng: v[2], place: v[0] };
}
const thDate = (d, short) => `${d.d} ${(short ? DD.MONTHS_SHORT : DD.MONTHS)[d.m - 1]} ${d.y}`;
const dayDate = (d) => `${DD.DAYS[A.weekday(d)]} ${thDate(d)}`;
const pad = (n) => String(n).padStart(2, '0');
const hm = (h, m) => `${pad(h)}:${pad(m)}`;
const disc = (p) => `<span class="disc" style="background:${DD.PLANETS[p].c};color:${DD.PLANETS[p].ink}" aria-hidden="true">${DD.PLANETS[p].num}</span>`;
const bar = (label, v, text, max = 10) => `<div class="bar"><div class="t"><b>${label}</b><span>${Math.round(v)}/${max}</span></div><div class="track"><i style="width:${(v / max) * 100}%"></i></div>${text ? `<p>${text}</p>` : ''}</div>`;

/* birth date fields, years in CE */
function dateFields(id, v, legend) {
  const years = []; for (let b = A.today().y; b >= 1921; b--) years.push(b);
  return `<fieldset class="field"><legend>${legend}</legend><div class="f3">
  <select id="${id}-d" aria-label="${legend} day">${Array.from({ length: 31 }, (_, i) => `<option ${v.d === i + 1 ? 'selected' : ''}>${i + 1}</option>`).join('')}</select>
  <select id="${id}-m" aria-label="${legend} month">${DD.MONTHS.map((m, i) => `<option value="${i + 1}" ${v.m === i + 1 ? 'selected' : ''}>${m}</option>`).join('')}</select>
  <select id="${id}-y" aria-label="${legend} year">${years.map((b) => `<option value="${b}" ${v.y === b ? 'selected' : ''}>${b}</option>`).join('')}</select></div></fieldset>`;
}
function readDate(id, root = document) {
  const d = +$(`#${id}-d`, root).value, m = +$(`#${id}-m`, root).value, y = +$(`#${id}-y`, root).value;
  if (d > A.daysIn(y, m)) return { error: `${DD.MONTHS[m - 1]} ${y} has ${A.daysIn(y, m)} days` };
  const v = { y, m, d };
  if (A.serial(v) > A.serial(A.today())) return { error: 'That birth date is in the future. Please check the year.' };
  return v;
}
function readTime(id, root = document) {
  const v = $(`#${id}-t`, root).value, un = $(`#${id}-un`, root);
  if ((un && un.checked) || !v) return null;
  const [h, min] = v.split(':').map(Number); return { h, min };
}
function profileForm(id, compact) {
  const p = getProfile(), v = p;
  return `<form id="${id}" novalidate>
  ${compact ? '' : `<div class="field"><label for="${id}-n">Nickname (optional)</label><input id="${id}-n" maxlength="40" value="${esc(p.name || '')}" autocomplete="nickname"></div>`}
  ${dateFields(id, v, 'Date of birth')}
  <div class="f2"><div class="field"><label for="${id}-t">Birth time</label><input id="${id}-t" type="time" value="${p.time ? hm(p.time.h, p.time.min) : ''}" ${p.time ? '' : 'disabled'}></div>
  <div class="field"><label for="${id}-p">Place of birth</label><select id="${id}-p">${DD.PROVINCES.map((q, i) => `<option value="${i}" ${p.prov === i ? 'selected' : ''}>${q[0]}</option>`).join('')}</select></div></div>
  <label class="check"><input type="checkbox" id="${id}-un" ${p.time ? '' : 'checked'}>I don't know my birth time</label>
  ${compact ? '' : '<p class="small soft">Years are in CE. Thai year 2538 is 1995: subtract 543.</p>'}
  <p class="err" id="${id}-e" role="alert" hidden></p>
  <button class="btn yel">${compact ? 'Read my fortune' : 'Save birth details'}</button></form>`;
}
function bindProfile(id, done) {
  const f = $('#' + id), t = $(`#${id}-t`), un = $(`#${id}-un`);
  un.onchange = () => { t.disabled = un.checked; if (!un.checked) t.focus(); };
  f.onsubmit = (e) => {
    e.preventDefault(); const v = readDate(id, f), er = $(`#${id}-e`);
    const bad = v.error || (!un.checked && !t.value ? 'Enter a birth time, or tick that you don\'t know it' : '');
    er.hidden = !bad; er.textContent = bad; if (bad) return;
    const n = $(`#${id}-n`);
    store.set('profile', { name: n ? n.value.trim() : getProfile().name || '', ...v, time: readTime(id, f), prov: +$(`#${id}-p`).value, sample: false });
    done();
  };
}
function openProfile() {
  const d = $('#profileDlg');
  d.innerHTML = `<div class="dlg"><div class="dlgHead"><h2 id="pdTitle">Your birth details</h2><button class="x" aria-label="Close">×</button></div><p>Enter this once and every page will use it. Birth time sets your rising sign. If you don't know it, everything else still works.</p>${profileForm('pf')}</div>`;
  $('.x', d).onclick = () => d.close();
  bindProfile('pf', () => { d.close(); toast('Birth details saved'); DD.render(true); });
  d.showModal();
}
function meLine() {
  const p = getProfile();
  return `<div class="me"><span>${p.sample ? 'Example: ' : p.name ? `${esc(p.name)}, ` : ''}born ${thDate(p, true)}${p.time ? ` ${hm(p.time.h, p.time.min)}` : ''} ${p.place}</span><button type="button" data-profile>${p.sample ? 'Enter my birthday' : 'Edit'}</button></div>`;
}
const head = (id, title, intro, me) => `<section class="band phead"><div class="txt"><h1>${title}</h1><p class="big">${intro}</p>${me ? meLine() : ''}</div><div class="art">${DD.art.mini(id)}</div></section>`;

/* some Chinese texts use sex to set the luck direction and Kua number */
const sex = () => store.get('sex', getProfile().sample ? 'f' : null);
const sexRow = () => `<div class="sexrow" role="group" aria-label="Sex used by the texts"><span>This tradition uses different formulas for each sex</span>${[['f', 'Female'], ['m', 'Male']].map(([k, n]) => `<button type="button" class="chip" data-sex="${k}" aria-pressed="${sex() === k}">${n}</button>`).join('')}</div>`;
const bindSex = (root) => $$('[data-sex]', root).forEach((b) => (b.onclick = () => { store.set('sex', b.dataset.sex); DD.render(true); const n = $(`[data-sex=${b.dataset.sex}]`); if (n) n.focus({ preventScroll: true }); }));
const explain = (title, items, cls = 'pinkb') => `<section class="band ${cls} stackv gap24"><h2>${title}</h2><div class="expl">${items.map(([s, h, t]) => `<figure>${s}<figcaption><h3>${h}</h3><p>${t}</p></figcaption></figure>`).join('')}</div></section>`;
let tt; function toast(s) { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('Copied'); }
  catch { const a = document.createElement('textarea'); a.value = text; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); toast(ok ? 'Copied' : 'Could not copy. Please select the text yourself.'); }
}
function saveNote(kind, title, text) {
  const L = store.get('notes', []); L.unshift({ id: Date.now() + '' + Math.random().toString(36).slice(2, 6), at: Date.now(), kind, title, text }); store.set('notes', L.slice(0, 100)); toast('Saved to your journal');
}
const shareRow = '<div class="row"><button type="button" class="btn" data-save>Save to journal</button><button type="button" class="btn line" data-copy>Copy reading</button></div>';
function bindShare(root, kind, title, text) {
  const s = $('[data-save]', root), c = $('[data-copy]', root);
  if (s) s.onclick = () => { saveNote(kind, title(), text()); s.disabled = true; s.textContent = 'Saved'; };
  if (c) c.onclick = () => copy(`${title()}\n\n${text()}`);
}
/* unbiased random */
function rnd(n) { const u = new Uint32Array(1), lim = Math.floor(2 ** 32 / n) * n; do crypto.getRandomValues(u); while (u[0] >= lim); return u[0] % n; }
function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/* remember what was typed */
function keep(id) { const e = $('#' + id), v = store.get('f.' + id, null); if (v !== null) e.value = v; e.addEventListener('input', () => store.set('f.' + id, e.value)); }
function press(btns, on) { btns.forEach((b) => b.setAttribute('aria-pressed', b === on)); }

/* daily reading: Moon through the houses + Thaksa of the day + waxing or waning */
const TOPICS = ['Love', 'Work', 'Money', 'Health'];
function daily(profile, d) {
  const c = DD._chart && DD._chart.k === JSON.stringify(profile) ? DD._chart.v : A.chart(profile); DD._chart = { k: JSON.stringify(profile), v: c };
  const at = A.utc(d, 12), moon = A.sidereal(2, at), ti = A.tithi(at), house = A.mod(Math.floor(moon / 30) - c.base, 12);
  const dp = A.DAYPLANET[A.weekday(d)], role = A.taksaRole(c.planet, dp), M = DD.MOON[house], r = DD.ROLES[role];
  const scores = M.s.map((s, i) => Math.max(1, Math.min(10, s + r.s[i] * 0.8 + (ti.waxing ? 0.4 : -0.2))));
  return { c, at, moon, ti, house, dp, role, r, M, scores, avg: scores.reduce((a, b) => a + b) / 4, rerk: A.nakshatra(moon) % 9 };
}
const tithiText = (t) => `${t.waxing ? 'waxing' : 'waning'} ${t.day}`;
/* colours to wear, by the day's Thaksa */
function dayColors(wd) { const p = A.DAYPLANET[wd], at = (r) => A.TAKSA[(A.TAKSA.indexOf(p) + r) % 8]; return { power: at(2), money: at(3), help: at(6), bad: at(7) }; }

DD.ui = { $, $$, esc, store, getProfile, thDate, dayDate, pad, hm, disc, bar, dateFields, readDate, readTime, profileForm, bindProfile, openProfile, meLine, head, toast, copy, saveNote, shareRow, bindShare, rnd, shuffle, keep, press, sex, sexRow, bindSex, explain, daily, TOPICS, tithiText, dayColors };
DD.pages = {};
})();
