(function () {
const DD = window.DD, A = DD.astro, L = DD.life, U = DD.ui, art = DD.art, { $, $$ } = U, { cir, rect, ln, tx } = art;
const key = (p) => `tl.${p.y}-${p.m}-${p.d}`, BIG = { 5: 'Jupiter', 7: 'Saturn', 8: 'Rahu', 0: 'Uranus' };
let filt = 'all', open = false;
const my = (T, a) => { const d = T.dateAt(a); return `${DD.MONTHS_SHORT[d.m - 1]} ${d.y}`; };
const span = (T, e) => { const a = my(T, Math.max(0, e.from)), b = my(T, e.to); return a === b ? a : `${a} – ${b}`; };
const ages = (e) => { const a = Math.max(0, Math.floor(e.from)), b = Math.floor(e.to); return a === b ? `Age ${a}` : `Age ${a}–${b}`; };
const area = (e, a = e.from) => DD.AREA[e.area === 'love' && a < 13 ? 'friend' : e.area];
const chip = ([n, c, i]) => `<span class="tag" style="background:${c};color:${i}">${n}</span>`;
const isPast = (T, e) => e.from < T.age && (e.from + e.to) / 2 >= 6;
const checkable = isPast;
const pastTxt = (e) => DD.LINE[e.k][Math.max(1, L.band((e.from + e.to) / 2))] || DD.LINE[e.k][3];

/* ===== the whole life in one picture ===== */
function lifeSvg(T) {
  const a1 = Math.ceil(T.end / 5) * 5, W = 1060, X0 = 116, X = (a) => X0 + (a / a1) * (W - X0 - 14), rows = [['work', 'Work'], ['money', 'Money'], ['love', 'Love'], ['home', 'Home'], ['far', 'Far away'], ['self', 'Heart and self']];
  let s = rect(X(0), 34, X(T.age) - X(0), 430, 'var(--pink)', 0);
  for (let a = 0; a <= a1; a += 5) s += ln(`M${X(a)} 30V464`, 'var(--line)', 1) + (a % 10 === 0 ? tx(X(a), 22, a, 17, 'var(--soft)') : '');
  s += `<text x="0" y="22" font-size="17" fill="var(--soft)">Age</text><text x="0" y="68" font-size="18" fill="currentColor">Ruling planet</text>`;
  for (const c of T.chapters) { const x = X(c.from), w = X(Math.min(c.to, a1)) - x, P = DD.PLANETS[c.p]; if (w > 0) s += rect(x + 1, 42, w - 2, 40, P.c, 7) + (w > 60 ? tx(x + w / 2, 69, P.n, 18, P.ink) : w > 22 ? tx(x + w / 2, 69, P.num, 20, P.ink) : ''); }
  rows.forEach(([k, n], i) => {
    const y = 104 + i * 60; s += `<text x="0" y="${y + 26}" font-size="18" fill="currentColor">${n}</text>` + ln(`M${X0} ${y + 20}H${W - 14}`, 'var(--line)', 1);
    for (const e of T.ev.filter((q) => q.area === k)) { const x = X(Math.max(0, e.from)), w = Math.max(9, X(e.to) - x), good = e.w > 0; s += `<g data-e="${e.id}" class="pl">${e.mark ? `<path d="M${x + w / 2} ${y + 4}l15 16-15 16-15-16z" fill="var(--ink)"/>` : good ? rect(x, y + 4, w, 32, DD.AREA[k][1], 9) : `<rect x="${x + 1.5}" y="${y + 9}" width="${w - 3}" height="22" rx="5" fill="var(--paper)" fill-opacity=".55" stroke="${DD.AREA[k][1]}" stroke-width="3"/>`}${rect(x - 3, y - 4, w + 6, 48, 'transparent')}</g>`; }
  });
  s += ln(`M${X(T.age)} 28V464`, 'var(--ink)', 3) + rect(X(T.age) - 34, 462, 68, 26, 'var(--ink)', 13) + tx(X(T.age), 481, 'Now', 16, 'var(--paper)');
  return art.svg(W, 492, 'Chart of life periods by area', s, 0, 0, 'style="min-width:900px;width:100%;height:auto;display:block"');
}

/* ===== summary at the top ===== */
function summary(T) {
  const now = T.ev.filter((e) => e.from <= T.age && e.to > T.age && !e.mark), fut = T.ev.filter((e) => e.from > T.age), P = DD.PLANETS;
  const next = fut.find((e) => e.w > 0), f = (...k) => T.ev.find((e) => e.to > T.age && k.includes(e.k)), work = f('j10'), love = T.ev.filter((e) => e.to > T.age && (e.k === 'j7' || e.k === 'j5'))[0], when = (e) => (e.from <= T.age ? `now until ${my(T, e.to)}` : span(T, e));
  const yrs = T.years.filter((y) => y.y > T.dateAt(T.age).y && y.y <= T.dateAt(T.age).y + 15), top = yrs.slice().sort((a, b) => b.s - a.s)[0], ar = Object.entries(top.by).filter(([, v]) => v > 0.2).sort((a, b) => b[1] - a[1]).map(([k]) => DD.AREA[k][0]);
  const O = [['Now', `${P[T.chap.p].n} rules, with ${P[T.sub.p].n} as the sub-ruler until ${my(T, T.sub.to)}. ${DD.DASA[T.chap.p]}`]];
  const say = (L1) => L1.slice(0, 2).map((e) => `<b>${DD.LINE[e.k][0]}</b> until ${my(T, e.to)}. ${DD.LINE[e.k][4]}`).join('<br>'), h = now.filter((e) => e.w < 0), g = now.filter((e) => e.w > 0);
  if (h.length) O.push(['What weighs on you', say(h)]); if (g.length) O.push(['What supports you', say(g)]);
  if (next) O.push(['Coming next', `<b>${DD.LINE[next.k][0]}</b>, ${span(T, next)}. ${DD.LINE[next.k][4]}`]);
  if (work) O.push(['Work timing', `The best work window this round is <b>${when(work)}</b>.`]); if (love) O.push(['Love timing', `The door for a partner opens <b>${when(love)}</b>.`]);
  O.push(['Years to note', `<b>${top.y}</b> is the year you turn ${top.age}${ar.length ? `, with support in ${ar.slice(0, 3).join(', ').toLowerCase()}` : ''}.`]);
  return { O, now, top };
}

/* ===== direct questions ===== */
function qa(T, p) {
  const f = (k, after = T.age) => T.ev.find((e) => e.to > after && k.includes(e.k)), wh = (e) => (e ? (e.from <= T.age ? `now to ${my(T, e.to)}` : span(T, e)) : 'beyond the period calculated'), has = (...k) => T.ev.find((e) => e.from <= T.age && e.to > T.age && k.includes(e.k)), c = T.c, H = (n) => A.PLANETS.filter((q) => q < 9 && c.pos[q].house === n), nm = (a) => a.map((q) => DD.PLANETS[q].n).join(' and ');
  const mon = f(['j2', 'j11']), s10 = has('s10'), j10 = f(['j10']), Q = [], h2 = H(1), h7 = H(6), good2 = h2.filter((q) => [2, 4, 5, 6].includes(q));
  Q.push(['Will I be rich?', good2.length ? 'You earn better than most, but need a person or a system to help you keep it' : h2.includes(7) ? 'Wealth comes slowly but stays. Money comes from what you hold for a long time.' : 'Money follows skill, not one lucky lump', `${h2.length ? `Your money house holds ${nm(h2)}` : `Your money house has no planet, so look at its ruler, ${DD.PLANETS[DD.SIGNS[A.mod(c.base + 1, 12)].lord].n}`}. The next time money moves is ${wh(mon)}.`, DD.LINE[mon ? mon.k : 'j2'][5]]);
  Q.push(['Should I quit now?', has('j10') ? 'You can move if something new is waiting. People are opening doors for you now.' : s10 ? 'Do not leave without a plan. The hard work now is building your name.' : has('sm') ? 'A tired heart can make every place look bad. Rest first, then decide.' : 'You can leave once an offer is in hand. The planets neither push nor forbid.', `The best window to change jobs is ${wh(j10)}.`, 'Save six months of expenses before you hand in your notice']);
  const lv = f(['j7']), l5 = f(['j5']), s7 = has('s7', 'r7');
  Q.push(['When will I meet the right person?', `The clearest time is ${wh(lv)}`, `Jupiter enters your partner house about every 12 years. The time when your heart opens and people approach is ${wh(l5)}.${h7.length ? ` Your birth chart has ${nm(h7)} in the partner house.` : ''}`, h7.includes(7) ? 'Saturn is in the partner house. Love comes late but steady. Do not hurry to keep up with friends.' : 'Widen your social circles six months before that time']);
  Q.push(['Will my current relationship last?', s7 ? 'It is being tested. If you can talk about hard things, it can go a long way.' : 'No heavy planet presses on the partner area now. The result depends on what you both do.', `The ${s7 ? 'current' : 'next'} time that tests a relationship is ${wh(f(['s7', 'r7']))}.`, 'Compare two people on the pages Win their heart and Compatibility']);
  const sm = f(['sm']), hv = T.ev.filter((e) => e.w < 0 && e.from <= T.age && e.to > T.age);
  Q.push(['Why am I so tired lately?', hv.length ? `Because of ${hv.map((e) => DD.LINE[e.k][0]).join(' and ')} at once` : 'No slow planet is pressing on you. Look first at sleep, work and the people around you.', hv.length ? `It begins to lighten around ${my(T, Math.min(...hv.map((e) => e.to)))}` : `The next heavy period is ${wh(sm)}.`, 'If you are sad or cannot sleep for more than two weeks, talk to a doctor. In Thailand the mental health hotline 1323 is open all day.']);
  Q.push(['When should I move house or go abroad?', `Abroad: ${wh(f(['j9', 'r9']))}`, `Home and address: ${wh(f(['j4']))}. The time when home matters drain you is ${wh(f(['s4']))}.`, 'File documents in the first half of the period']);
  let best = null; for (let i = 0; i + 9 < T.years.length; i++) { const y = T.years[i]; if (y.age < 18) continue; const s = T.years.slice(i, i + 10).reduce((a, q) => a + q.s, 0); if (!best || s > best.s) best = { s, a: y.age, y: y.y }; }
  if (best) Q.push(['Where is the peak of my life?', `Age ${best.a}–${best.a + 9}, or ${best.y}–${best.y + 9}`, best.a + 9 < T.age ? 'One round has passed. Counted as supporting planets minus pressing planets over ten years in a row. The next round lies beyond the period calculated.' : best.a <= T.age ? 'You are in it now. Counted as supporting planets minus pressing planets over ten years in a row.' : 'It is still ahead. Counted as supporting planets minus pressing planets over ten years in a row.', 'Use the time before it to prepare skills and capital']);
  const bad = T.years.filter((y) => y.age > T.age && y.age < T.age + 6).sort((a, b) => a.s - b.s)[0];
  if (bad) Q.push(['Which of the next five years needs most care?', bad.s < -0.3 ? `${bad.y}, at age ${bad.age}` : 'No clearly heavy year in the next five', bad.s < -0.3 ? `Pressure comes from ${Object.entries(bad.by).filter(([, v]) => v < 0).sort((a, b) => a[1] - b[1]).map(([k]) => DD.AREA[k][0]).join(' and ')}` : `The year with least support is ${bad.y}`, 'Avoid large new debt, and have a health check before that year']);
  return Q;
}

/* ===== result of the ticks ===== */
function score(T, marks) {
  const L0 = T.ev.filter((e) => checkable(T, e)), done = L0.filter((e) => e.id in marks), yes = done.filter((e) => marks[e.id] === 1), by = [5, 7, 8].map((p) => { const d = done.filter((e) => e.p === p), y = d.filter((e) => marks[e.id] === 1); return [p, y.length, d.length]; }).filter((x) => x[2]);
  const best = by.filter((x) => x[2] >= 2).sort((a, b) => b[1] / b[2] - a[1] / a[2])[0], pct = done.length ? Math.round((yes.length / done.length) * 100) : 0;
  return `<p class="big"><b>${yes.length} true</b> of ${done.length} answered (${L0.length} in all)</p><div class="track" style="height:18px"><i style="width:${pct}%"></i></div>${done.length < 5 ? '<p>Answer at least 5 and you will see which planet reads you best</p>' : `<p>${by.map(([p, y, d]) => `${BIG[p]} true ${y}/${d}`).join(' · ')}</p><p>${pct >= 70 ? 'This chart fits your life quite well.' : pct >= 45 ? 'Some true, some not, which is close to an ordinary guess.' : 'Mostly not true. Check your birth time, or give this page little weight.'}${best && best[1] / best[2] >= 0.5 ? ` When you read the future, give weight to the rows of <b>${BIG[best[0]]}</b> over the others.` : ''}</p>`}<p class="small soft">Broad readings can fit anyone, so marking what is not true matters too. Answers stay on this device.</p>`;
}
const evRow = (T, e, marks) => { const d = checkable(T, e), m = marks[e.id]; return `<li class="tlr" id="e-${e.id}"><div><b>${span(T, e)}</b><small>${ages(e)}</small></div><div><div class="row" style="gap:8px">${chip(area(e))}<b>${DD.LINE[e.k][0]}</b><small>${BIG[e.p]}</small></div><p>${pastTxt(e)}</p></div>${d ? `<div class="row yn" role="group" aria-label="Does this match you?"><button class="chip" data-m="${e.id}" data-v="1" aria-pressed="${m === 1}">True</button><button class="chip" data-m="${e.id}" data-v="0" aria-pressed="${m === 0}">Not true</button></div>` : ''}</li>`; };
function pastHtml(T, marks) {
  return T.chapters.filter((c) => c.from < T.age).map((c) => {
    const L1 = T.ev.filter((e) => isPast(T, e) && e.from >= c.from && e.from < c.to), P = DD.PLANETS[c.p], cur = c === T.chap;
    return `<section class="chp"><header style="background:${P.c};color:${P.ink}"><span class="disc" style="background:${P.ink};color:${P.c}">${P.num}</span><div><h3>${P.n} rules, age ${Math.round(c.from)}–${Math.round(c.to)}${cur ? ' (now)' : ''}</h3><p>${DD.DASA[c.p]}</p></div></header><ul>${L1.map((e) => evRow(T, e, marks)).join('') || `<li style="padding:16px 18px">${c.to <= 6 ? 'You will not remember the years before 6. Ask your family whether the reading above fits.' : 'No slow planet reached a key point in this period'}</li>`}</ul></section>`;
  }).join('');
}
function futHtml(T) {
  const lim = open ? T.end : T.age + 3, F = T.ev.filter((e) => e.to > T.age && e.from < lim && (filt === 'all' || e.area === filt));
  return `<div class="scroll"><table class="stack"><thead><tr><th>When</th><th>Area</th><th>What is coming</th><th>What to do</th></tr></thead><tbody>${F.map((e) => `<tr class="${e.from <= T.age ? 'on' : ''}"><td><b>${e.from <= T.age ? `now – ${my(T, e.to)}` : span(T, e)}</b><br><small>${ages(e.from < T.age ? { from: T.age, to: e.to } : e)}</small></td><td data-l="Area">${chip(DD.AREA[e.area])}</td><td data-l="What is coming"><b>${DD.LINE[e.k][0]}</b> ${DD.LINE[e.k][4]} <small>(${BIG[e.p]})</small></td><td data-l="What to do">${DD.LINE[e.k][5]}</td></tr>`).join('') || '<tr><td colspan="4">No slow planet enters this area in the chosen period</td></tr>'}</tbody></table></div>`;
}
const pick = (T, e) => `<div class="row" style="gap:10px">${chip(area(e))}<b class="big">${DD.LINE[e.k][0]}</b><span>${span(T, e)} · ${ages(e)}</span></div><p>${e.from > T.age ? `${DD.LINE[e.k][4]} <b>What to do</b> ${DD.LINE[e.k][5]}` : pastTxt(e)}</p>`;

DD.pages.timeline = { title: 'Life timeline', html() {
  const p = U.getProfile(), T = L.timeline(p), S = summary(T), marks = U.store.get(key(p), {}), Q = qa(T, p), cur = S.now[0] || T.ev.find((e) => e.to > T.age);
  return U.head('timeline', 'Life timeline', 'Read your past first and check whether it fits, then see what lies ahead', true)
  + `<section class="band"><h2>You on one page</h2><dl class="sumr">${S.O.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${T.c.known ? '' : '<p class="small soft">Without a birth time, houses count from the Moon sign instead of the rising sign. Dates may shift a lot.</p>'}${U.shareRow}</section>`
  + `<section class="band pinkb stackv"><h2>Your life in one picture</h2><p>Solid bars are times of support, hollow bars are times that need effort. Tap a bar to read. Scroll sideways.</p><div class="panel" style="padding:14px"><div class="scroll" id="lv" tabindex="0" role="group" aria-label="Scrollable chart">${lifeSvg(T)}</div></div><div class="panel" id="lp" aria-live="polite">${pick(T, cur)}</div></section>`
  + `<section class="band stackv gap24"><div class="two l"><div class="stackv"><h2>The past: does it match you?</h2><p>Mark each period true or not true, then see how far to trust the future</p></div><div class="panel" id="sc" aria-live="polite">${score(T, marks)}</div></div>${pastHtml(T, marks)}</section>`
  + `<section class="band pinkb stackv"><h2>What lies ahead</h2><div class="chips" role="group" aria-label="Choose an area">${[['all', 'All'], ...['work', 'money', 'love', 'home', 'far', 'self'].map((k) => [k, DD.AREA[k][0]])].map(([k, n]) => `<button class="chip" data-f="${k}" aria-pressed="${k === filt}">${n}</button>`).join('')}</div><div id="fu">${futHtml(T)}</div><button class="btn line" id="more" style="justify-self:start">${open ? 'Next 3 years' : 'Up to 16 years'}</button></section>`
  + `<section class="band stackv"><h2>Questions you would not ask anyone</h2><div>${Q.map(([q, a, w, d], i) => `<details ${i ? '' : 'open'}><summary>${q}</summary><div><p class="big"><b>${a}</b></p><p>${w}</p><p><b>What you can do</b> ${d}</p></div></details>`).join('')}</div></section>`;
}, mount(m) {
  const p = U.getProfile(), T = L.timeline(p), S = summary(T), v = $('#lv'); v.scrollLeft = (T.age / Math.ceil(T.end / 5) / 5) * v.scrollWidth - v.clientWidth / 2;
  $$('[data-e]', m).forEach((g) => (g.onclick = () => { $('#lp').innerHTML = pick(T, T.ev.find((e) => e.id === g.dataset.e)); }));
  $$('[data-m]', m).forEach((b) => (b.onclick = () => { const k = U.store.get(key(p), {}), n = +b.dataset.v; if (k[b.dataset.m] === n) delete k[b.dataset.m]; else k[b.dataset.m] = n; U.store.set(key(p), k); $$(`[data-m="${b.dataset.m}"]`, m).forEach((x) => x.setAttribute('aria-pressed', k[b.dataset.m] === +x.dataset.v)); $('#sc').innerHTML = score(T, k); }));
  const fs = $$('[data-f]', m); fs.forEach((b) => (b.onclick = () => { filt = b.dataset.f; U.press(fs, b); $('#fu').innerHTML = futHtml(T); }));
  $('#more').onclick = () => { open = !open; $('#more').textContent = open ? 'Next 3 years' : 'Up to 16 years'; $('#fu').innerHTML = futHtml(T); };
  U.bindShare(m, 'Timeline', () => 'My life timeline', () => S.O.map(([a, b]) => `${a}: ${b.replace(/<br>/g, ' / ').replace(/<[^>]+>/g, '')}`).join('\n'));
} };
})();
