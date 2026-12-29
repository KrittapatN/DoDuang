(function () {
const DD = window.DD, A = DD.astro, L = DD.life, C = DD.cn, U = DD.ui, art = DD.art, { $, $$, esc } = U;
let sel = 0; const stage = () => U.store.get('stage', 'crush'), WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], LV = ['Avoid', 'Ordinary', 'Good', 'Golden day'];
const pair = () => { const b = U.store.get('partner', null); if (!b) return null; const a = U.getProfile(), c = L.couple(a, b); return { a, b, c, W: L.windows(c, A.today()) }; };
const who = (b) => (b.name ? esc(b.name) : 'This person');
/* pick three golden days at least five days apart, in date order */
function steps(W) { const g = W.map((x, i) => ({ ...x, i })).filter((x) => x.lv >= 2).sort((a, b) => b.s - a.s || a.i - b.i), o = []; for (const x of g) { if (o.length < 3 && o.every((y) => Math.abs(y.i - x.i) >= 5)) o.push(x); } return o.sort((a, b) => a.i - b.i); }
const hoursT = (c) => { const h = L.goodHours(c.you.day.b); return h.slice(0, 3).map((i) => DD.HOURS12[i]).join(' and '); };
const stemDisc = (s, n) => { const S = DD.STEMS[s], E = DD.EL5[C.STEM_EL[s]]; return `<figure class="stm"><span style="background:${E.c};color:${E.ink}"><b class="han">${S.h}</b></span><figcaption><b>${n}</b>${S.img} ${E.n}</figcaption></figure>`; };
function heart(c, na, nb) { /* two overlapping circles, more overlap for a higher score */
  const g = 152 - c.total * 1.05, E = [c.me, c.you].map((x) => DD.EL5[x.el]), { cir, tx, han } = art, x1 = 180 - g / 2, x2 = 180 + g / 2;
  return art.svg(360, 230, `Compatibility ${c.total} out of 100`, `<defs><clipPath id="hc"><circle cx="${x1}" cy="100" r="88"/></clipPath></defs>${cir(x1, 100, 88, E[0].c)}${cir(x2, 100, 88, E[1].c)}<circle cx="${x2}" cy="100" r="88" fill="#ffc727" clip-path="url(#hc)"/>${tx(180, 112, c.total, 44, '#3a0a12', 'font-family="Chonburi,serif"')}${tx(Math.max(50, x1 - 40), 214, na, 18, 'currentColor')}${tx(Math.min(310, x2 + 40), 214, nb, 18, 'currentColor')}`);
}
function cal(W) {
  const f = A.weekday(W[0].d);
  return `<div class="cal" role="group" aria-label="Choose a date">${WD.map((w) => `<span>${w}</span>`).join('')}${'<i></i>'.repeat(f)}${W.map((x, i) => `<button data-i="${i}" class="g${x.lv === 3 ? 3 : x.lv === 2 ? 2 : x.lv === 0 ? 0 : 1}" aria-pressed="${i === sel}" aria-label="${U.dayDate(x.d)} ${LV[x.lv]}">${x.d.d}<small>${x.d.d === 1 || i === 0 ? DD.MONTHS_SHORT[x.d.m - 1] : x.lv === 3 ? 'Gold' : x.lv === 2 ? 'Good' : x.lv === 0 ? 'Avoid' : '·'}</small></button>`).join('')}</div>`;
}
const dayBox = (x, c) => `<h3>${U.dayDate(x.d)}</h3><p class="big"><b>${LV[x.lv]}</b></p>${x.why.length ? `<ul class="stackv" style="gap:6px">${x.why.map(([v, k]) => `<li>${v > 0 ? 'For:' : 'Against:'} ${DD.WOO_WHY[k][0].toLowerCase()}${DD.WOO_WHY[k].slice(1)}.</li>`).join('')}</ul>` : '<p>No strong pull either way. Fine for ordinary talk.</p>'}${x.lv ? `<p><b>Good time</b> ${hoursT(c)}</p>` : '<p>Keep important matters for another day</p>'}`;
function result() {
  const P = pair(); if (!P) return '<section class="band pinkb"><p class="big">Enter their birthday above, then press See strategy</p></section>';
  const { b, c, W } = P, n = who(b), st = stage(), W1 = DD.WOO[c.you.dm], R = DD.WOO_REL[DD.GODS10[c.seesMe].g], R2 = DD.WOO_REL[DD.GODS10[c.seesYou].g], pl = DD.WOO_PLAN[st], S = steps(W), v = c.total >= 70 ? ['Go ahead, you start with an advantage', 'Your charts are open to each other. The task is choosing the moment, not forcing it.'] : c.total >= 55 ? ['Possible, if you follow their rhythm', 'There is both pull and difference. Follow the three-step plan below one step at a time.'] : ['Needs more time and sincerity than most', 'Your natures clearly differ. Even a small response from them means something.'];
  const low = [['Attraction', c.pull], ['Comfort', c.ease], ['Staying power', c.last]].sort((x, y) => x[1] - y[1]);
  sel = S[0] ? S[0].i : 0;
  return `<section class="band deepb"><div class="two l" style="align-items:center"><div>${heart(c, 'You', n)}</div><div class="stackv"><h2>${v[0]}</h2><p class="big">${v[1]}</p><div class="bars">${U.bar('Attraction', c.pull, 'From Venus and Mars, and both day stems', 100)}${U.bar('Comfort', c.ease, 'From the Moon, day branches and day elements', 100)}${U.bar('Long term', c.last, 'From elements that fill each other, and birth years', 100)}</div><p>What needs most effort is <b>${low[0][0].toLowerCase()}</b>, and what you already have is <b>${low[2][0].toLowerCase()}</b>.</p>${U.shareRow}</div></div></section>
  <section class="band stackv gap24"><h2>${n}'s heart</h2><div class="two l"><div class="row" style="justify-content:center;gap:28px">${stemDisc(c.me.dm, 'You')}${stemDisc(c.you.dm, n)}</div><div class="stackv"><h3>${R[0]}</h3><p class="big">${R[1]}</p><p><b>Where it usually breaks</b> ${R[2]}</p><p class="soft"><b>In your own heart</b> ${R2[3]}</p>${U.deep(`${n} in depth`, DD.D.stem(c.you.dm).slice(1), ['ditian'])}${c.stem ? '<p><b>Your day stems combine.</b> The texts call this a pair drawn together even without meaning to be.</p>' : ''}</div></div>
  <div class="big3"><div class="panel"><h3>What opens their heart</h3><p>${W1.open}</p></div><div class="panel"><h3>What closes it</h3><p>${W1.shut}</p></div><div class="panel"><h3>Signs of interest</h3><p>${W1.sign}</p></div></div>
  <div class="two"><div class="stackv"><h3>How they love</h3><p>Venus in ${DD.SIGNS[c.nb.pos[3].sign].n}. ${DD.WSIGN[3][c.nb.pos[3].sign]}</p><p>Moon in ${DD.SIGNS[c.nb.pos[1].sign].n}. ${DD.WSIGN[1][c.nb.pos[1].sign]}</p>${b.time ? '' : '<p class="small soft">Their birth time is unknown, so the Moon sign may be one sign off</p>'}</div><div class="stackv"><h3>Where to invite them</h3><p class="big">${W1.date}</p><h3>A first message that reaches them</h3><blockquote class="say">${W1.say}</blockquote><button class="btn line" id="cpSay" style="justify-self:start">Copy message</button></div></div></section>
  <section class="band pinkb stackv gap24"><div class="stackv"><h2>Three-step plan</h2><p class="big">${DD.WOO_PACE[c.you.el]}</p></div><ol class="plan">${[0, 1, 2].map((i) => `<li><span class="num">${i + 1}</span><h3>${pl[i][0]}</h3><p>${pl[i][1]}</p><p>${S[i] ? `<b>Act on ${U.dayDate(S[i].d)}</b><br>${hoursT(c)}` : 'Wait for the next good day.'}</p></li>`).join('')}</ol><p class="big"><b>What not to do now</b> ${pl[3]}</p></section>
  <section class="band"><div class="two r"><div class="stackv"><h2>Golden windows, 9 weeks</h2>${cal(W)}<div class="keyr"><span><i style="background:var(--g3,var(--red))"></i> Golden day</span><span><i style="background:var(--g2,light-dark(#f58d94,#9c2a3c))"></i> Good</span><span><i style="background:var(--pink)"></i> Ordinary</span><span><i style="box-shadow:inset 0 0 0 1px var(--line)"></i> Avoid</span></div></div><div class="panel pin" id="wd" aria-live="polite">${dayBox(W[sel], c)}</div></div></section>
  <section class="band deepb"><div class="stackv" style="max-width:760px"><h2>A line not to cross</h2><p class="big">A chart can show timing, but it gives you no right over anyone's heart. If they say no or seem uneasy, stop at once, however golden the day.</p></div></section>`;
}
DD.pages.woo = { title: 'Win their heart', html() {
  const b = U.store.get('partner', null), v = b || { y: 1996, m: 11, d: 8, time: null }, st = stage();
  return U.head('woo', 'Win their heart', 'Read their heart, find what opens it, and choose the day to act', true)
  + `<section class="band"><form id="wf" class="stackv gap24" novalidate style="max-width:820px"><div class="stackv"><h2>Where do the two of you stand?</h2><div class="stg" role="group" aria-label="Relationship stage">${DD.STAGE.map(([k, n, d]) => `<button type="button" data-s="${k}" aria-pressed="${k === st}"><b>${n}</b><small>${d}</small></button>`).join('')}</div></div>
  <div class="stackv"><h2>Their birthday</h2><div class="field"><label for="wo-n">Name (optional)</label><input id="wo-n" maxlength="40" value="${esc(v.name || '')}" autocomplete="off"></div>${U.dateFields('wo', v, 'Their birth date')}<div class="field"><label for="wo-t">Birth time (leave blank if unknown)</label><input id="wo-t" type="time" value="${v.time ? U.hm(v.time.h, v.time.min) : ''}"></div><p class="err" id="wo-e" role="alert" hidden></p><button class="btn" style="justify-self:start">See strategy</button></div></form></section><div id="wr">${result()}</div>`;
}, mount(m) {
  const bind = () => {
    const P = pair(); if (!P) return; const { b, c, W } = P;
    const bs = $$('#wr [data-i]'); bs.forEach((x) => (x.onclick = () => { sel = +x.dataset.i; U.press(bs, x); $('#wd').innerHTML = dayBox(W[sel], c); }));
    $('#cpSay').onclick = () => U.copy(DD.WOO[c.you.dm].say);
    U.bindShare($('#wr'), 'Win their heart', () => `Win ${b.name ? `${b.name}'s` : 'their'} heart`, () => { const pl = DD.WOO_PLAN[stage()], S = steps(W), w = DD.WOO[c.you.dm]; return `Score ${c.total}/100. Attraction ${c.pull}, comfort ${c.ease}, long term ${c.last}\nOpen their heart with: ${w.open}\nAvoid: ${w.shut}\n${[0, 1, 2].map((i) => `${i + 1}. ${pl[i][0]}${S[i] ? ` (${U.dayDate(S[i].d)})` : ''}: ${pl[i][1]}`).join('\n')}`; });
  };
  const redraw = () => { $('#wr').innerHTML = result(); bind(); };
  const ss = $$('[data-s]', m); ss.forEach((x) => (x.onclick = () => { U.store.set('stage', x.dataset.s); U.press(ss, x); redraw(); }));
  $('#wf').onsubmit = (e) => { e.preventDefault(); const v = U.readDate('wo'), er = $('#wo-e'); er.hidden = !v.error; er.textContent = v.error || ''; if (v.error) return; U.store.set('partner', { ...v, name: $('#wo-n').value.trim(), time: U.readTime('wo'), prov: 0, lat: 13.75, lng: 100.5 }); redraw(); $('#wr').scrollIntoView(); };
  bind();
} };
})();
