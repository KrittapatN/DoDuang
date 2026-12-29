(function () {
const DD = window.DD, U = DD.ui, { $, $$, esc } = U;
let cat = '', q = '';
const TONE = { 1: 'Good dream', 0: 'Depends on detail', '-1': 'Warning dream' };
const norm = (s) => s.toLowerCase().replace(/^(ฝันว่า|ฝันเห็น|ฝันถึง|ฝัน|(i )?(had a )?(dreamt|dreamed|dream|dreaming|saw)( (about|of|that))?( i was)?\s+)/, '').replace(/\b(a|an|the|my|me)\b/g, '').replace(/\s+/g, '');
function find(text) {
  const n = norm(text); if (!n) return DD.DREAMS;
  const terms = (d) => (d.n + ' ' + d.tags).split(/\s+/).filter(Boolean);
  const s = DD.DREAMS.map((d) => { const T = terms(d); let v = 0; for (const t of T) { if (t === n) v = Math.max(v, 100); else if (t.includes(n)) v = Math.max(v, 60); else if (t.length > 1 && n.includes(t)) v = Math.max(v, 40 + t.length); } if (!v && norm(d.t).includes(n)) v = 10; return [d, v]; }).filter((x) => x[1]).sort((a, b) => b[1] - a[1]);
  return s.map((x) => x[0]);
}
DD.dreamFind = find;
function list() {
  const L = find(q).filter((d) => !cat || d.cat === cat);
  if (!L.length) return `<p class="big">No reading for “${esc(q)}”${cat ? ` in ${cat}` : ''} yet. Try short words such as snake, water or teeth, or look at all groups.</p>`;
  return `<p class="soft">${L.length} dreams found</p><div class="dreams">${L.map((d, i) => `<details ${norm(q) && i < 2 ? 'open' : ''}><summary>${d.n}</summary><div><p>${d.t}</p>${U.rows(DD.D.dream(d.id))}${U.src('miller', 'sanook')}<p class="small"><b>${TONE[d.tone]}</b> · numbers people link to it: ${d.nums.split(' ').join(', ')}</p></div></details>`).join('')}</div>`;
}
DD.pages.dream = { title: 'Dream meanings', html: () => U.head('dream', 'Dream meanings', 'Type what you remember. Includes Thai tradition and a psychological view.')
  + `<section class="band stackv gap24"><div class="field" style="max-width:560px"><label for="dq">What did you dream?</label><input id="dq" type="search" value="${esc(q)}" placeholder="e.g. snake, teeth, flood" autocomplete="off"></div><div class="chips" role="group" aria-label="Group">${['', ...DD.DREAM_CATS].map((c) => `<button class="chip" data-c="${c}" aria-pressed="${c === cat}">${c || 'All'}</button>`).join('')}</div><div id="dl" aria-live="polite">${list()}</div></section>
  <section class="band pinkb"><div class="two"><div class="stackv"><h2>Which night?</h2><ul class="stackv" style="gap:6px">${DD.DREAM_DAYS.map((t) => `<li>${t}</li>`).join('')}</ul></div><div class="stackv"><h2>What time?</h2>${DD.DREAM_TIMES.map((t) => `<p><b>${t[0]} ${t[1]}</b> ${t[2]}</p>`).join('')}<h3>What to do after a bad dream</h3><p>Thais like to tell it to running water: turn on a tap and say it softly, then do a good deed or send kind wishes. If bad dreams often cost you sleep, talk to a doctor.</p></div></div></section>`,
mount(m) { const dr = () => { $('#dl').innerHTML = list(); }; $('#dq').oninput = (e) => { q = e.target.value.trim(); dr(); }; const cs = $$('[data-c]', m); cs.forEach((b) => (b.onclick = () => { cat = b.dataset.c; U.press(cs, b); dr(); })); } };
})();
