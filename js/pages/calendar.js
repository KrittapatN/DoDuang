(function () {
const DD = window.DD, A = DD.astro, U = DD.ui, { $, $$ } = U;
let act = 'wedding', ym = null, sel = null;
const rerkAt = (d, h, m = 0) => A.nakshatra(A.sidereal(2, A.utc(d, h, m))) % 9;
function rate(d, a, bp) {
  const r = rerkAt(d, 9), wd = A.weekday(d), ti = A.tithi(A.utc(d, 9)), role = A.taksaRole(bp, A.DAYPLANET[wd]), why = []; let s = 0;
  if (a.good.includes(r)) { s += 3; why.push(`${DD.RERK[r].n} suits this`); } else if (a.bad.includes(r)) { s -= 3; why.push(`${DD.RERK[r].n} does not suit this`); } else why.push(`${DD.RERK[r].n} is neutral for this`);
  if (a.avoid.includes(wd)) { s -= 3; why.push(a.why); }
  if (a.moon === 1) { if (ti.waxing) { s += 1; why.push('Waxing Moon, supports growth'); } else if (ti.day >= 13) { s -= 1; why.push('End of the waning Moon, weak energy'); } }
  if (a.moon === -1 && !ti.waxing) { s += 1; why.push('Waning Moon, good for reducing and cutting'); }
  if (role === 7) { s -= 2; why.push('Your Kalakini day'); } else if ([2, 3, 6].includes(role)) { s += 1; why.push(`Your ${DD.ROLES[role].n} day`); }
  return { d, r, wd, ti, s, g: s >= 4 ? 3 : s >= 2 ? 2 : s >= 0 ? 1 : 0, why };
}
DD.rerkRate = rate;
const G = ['Avoid', 'Fair', 'Good', 'Very good'];
const month = () => { const p = U.getProfile(), bp = A.birthPlanet(p, p.time), a = DD.ACTS.find((x) => x.id === act); return Array.from({ length: A.daysIn(ym.y, ym.m) }, (_, i) => rate({ y: ym.y, m: ym.m, d: i + 1 }, a, bp)); };
/* find the moments when the auspice changes within a day */
function segs(d) { const out = []; for (let t = 360; t <= 1080; t += 10) { const r = rerkAt(d, 0, t); if (!out.length || out.at(-1).r !== r) out.push({ r, a: t, b: t }); else out.at(-1).b = t; } return out.map((s, i) => ({ r: s.r, a: s.a, b: i < out.length - 1 ? out[i + 1].a : 1080 })); }
const f = (m) => U.hm(Math.floor(m / 60), m % 60);
function cal() {
  const L = month(), lead = A.weekday(L[0].d), t = A.serial(A.today()), best = L.filter((x) => x.g >= 2 && A.serial(x.d) >= t).sort((a, b) => b.s - a.s || a.d.d - b.d.d).slice(0, 5).sort((a, b) => a.d.d - b.d.d);
  return `<div class="two"><div class="stackv"><div class="calnav"><button class="btn line" data-mv="-1" aria-label="Previous month">Back</button><h2>${DD.MONTHS[ym.m - 1]} ${ym.y}</h2><button class="btn line" data-mv="1" aria-label="Next month">Next</button></div>
  <div class="cal">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((x) => `<span>${x}</span>`).join('')}${'<span></span>'.repeat(lead)}${L.map((x) => `<button class="g${x.g}" data-d="${x.d.d}" aria-pressed="${sel === x.d.d}" aria-label="${U.dayDate(x.d)} ${G[x.g]}">${x.d.d}<small>${x.ti.waxing ? 'waxing' : 'waning'} ${x.ti.day}</small></button>`).join('')}</div>
  <div class="keyr"><span><i style="background:#c4202c"></i> Very good</span><span><i style="background:light-dark(#f58d94,#9c2a3c)"></i> Good</span><span><i style="background:var(--pink)"></i> Fair</span><span><i style="box-shadow:inset 0 0 0 1px var(--soft)"></i> Avoid</span></div>
  <div class="stackv" style="gap:6px"><h3>Recommended days</h3>${best.length ? best.map((x) => `<p><b>${DD.DAYS[x.wd]} ${x.d.d}</b> ${x.why.map((w) => w + '.').join(' ')}</p>`).join('') : '<p>No good days are left this month. Try the next one.</p>'}</div></div><div id="dd">${detail(L[sel - 1])}</div></div>`;
}
function detail(x) {
  const p = U.getProfile(), bp = A.birthPlanet(p, p.time), a = DD.ACTS.find((q) => q.id === act), dp = A.DAYPLANET[x.wd];
  const yam = (night) => A.yams(dp, night).map((q, i) => { const r = A.taksaRole(bp, q); return `<div class="${[2, 3, 6].includes(r) ? 'good' : ''}"><b>${DD.yamSpan(i, night ? 18 : 6)}</b><br>${DD.PLANETS[q].n} hour (${DD.ROLES[r].n})</div>`; }).join('');
  return `<div class="stackv gap24"><div class="stackv"><p class="soft">${U.dayDate(x.d)} · ${U.tithiText(x.ti)}${[8, 15].includes(x.ti.day) ? ' · about a Buddhist holy day' : ''}</p><h2>${G[x.g]} for ${a.n}</h2><ul class="stackv" style="gap:4px">${x.why.map((w) => `<li>${w}</li>`).join('')}</ul></div>
  <div class="stackv"><h3>Daytime auspices</h3>${segs(x.d).map((s) => `<p><b>${f(s.a)}–${f(s.b)} ${DD.RERK[s.r].n}</b> (${DD.RERK[s.r].g}) ${DD.RERK[s.r].t}</p>`).join('')}</div>
  <div class="stackv"><h3>Planetary hours by day</h3><div class="yam">${yam(false)}</div><h3>Planetary hours by night</h3><div class="yam">${yam(true)}</div><p class="small soft">Yellow boxes are your Det, Si or Montri hours</p></div></div>`;
}
function draw(m) {
  $('#cal').innerHTML = cal();
  $$('[data-mv]', m).forEach((b) => (b.onclick = () => { const k = +b.dataset.mv, n = ym.y * 12 + ym.m - 1 + k; ym = { y: Math.floor(n / 12), m: (n % 12) + 1 }; sel = 1; draw(m); $(`[data-mv="${k}"]`, m).focus({ preventScroll: true }); }));
  const ds = $$('[data-d]', m); ds.forEach((b) => (b.onclick = () => { sel = +b.dataset.d; U.press(ds, b); $('#dd').innerHTML = detail(month()[sel - 1]); if (innerWidth < 860) $('#dd').scrollIntoView(); }));
}
DD.pages.rerk = { title: 'Auspicious times', html() {
  const t = A.today(); if (!ym) { ym = { y: t.y, m: t.m }; sel = t.d; }
  return U.head('rerk', 'Auspicious times', 'Choose what you plan to do and see the days and hours that suit it, calculated from the Moon\'s real lunar mansion and your Thaksa', true)
  + `<section class="band stackv gap24"><div class="chips" role="group" aria-label="What you plan to do">${DD.ACTS.map((a) => `<button class="chip" data-a="${a.id}" aria-pressed="${a.id === act}">${a.n}</button>`).join('')}</div><div id="cal"></div></section>
  <section class="band pinkb stackv gap24"><h2>The nine auspice groups</h2><div class="pairs">${DD.RERK.map((r) => `<div><h3>${r.n}</h3><p class="small soft">${r.g}</p><p>${r.t}</p></div>`).join('')}</div><p>Results use the auspice at 09:00. For big events such as a wedding or housewarming, have an astrologer you trust check your chart as well.</p></section>`;
}, mount(m) { const as = $$('[data-a]', m); as.forEach((b) => (b.onclick = () => { act = b.dataset.a; U.press(as, b); draw(m); })); draw(m); } };
})();
