(function () {
const DD = window.DD, A = DD.astro, U = DD.ui, { $, $$ } = U;
let day = null;
function read(p, d) {
  const x = U.daily(p, d), wd = A.weekday(d), col = U.dayColors(wd), T = A.TAKSA, at = (r) => T[(T.indexOf(x.c.planet) + r) % 8];
  const lucky = [...new Set([at(3), at(6), x.dp])];
  const good = A.yams(x.dp, false).map((q, i) => [q, i]).filter(([q]) => [2, 3, 6].includes(A.taksaRole(x.c.planet, q)));
  return { x, col, lucky, good };
}
const span = (i, base = 6) => { const s = base * 60 + i * 90, f = (m) => U.hm(Math.floor(m / 60) % 24, m % 60); return `${f(s)}–${f(s + 90)}`; };
function why(p, x, d) {
  const q = x.dp, N = A.nakshatra(x.moon), R = DD.RERK[x.rerk], hi = U.TOPICS[x.scores.indexOf(Math.max(...x.scores))], lo = U.TOPICS[x.scores.indexOf(Math.min(...x.scores))], X = DD.ROLE_DEEP[x.role];
  const DO = { Love: 'Make time for one person and leave the phone aside.', Work: 'Put the hardest task first and show someone the result.', Money: 'Settle a bill, ask your price, or compare an offer.', Health: 'Move, eat properly, and go to bed on time.' }, NO = { Love: 'Leave big relationship talks for another day.', Work: 'Finish old tasks and do not promise new ones.', Money: 'Do not buy on impulse and do not lend.', Health: 'Go gently. Your body has less in reserve today.' };
  return [['Ruler of the day', `${DD.PLANETS[q].n} rules ${DD.DAYS[A.weekday(d)]}. For people born on ${DD.BIRTHDAYS[x.c.planet].day} it holds the ${x.r.n} seat. ${DD.THAKSA[q][x.role]}`], ['How to use the seat', x.role === 7 ? X[2] : `${X[1]} ${X[2]}`],
    ['The Moon tonight', `${DD.NAK[N]}, one of the ${R.n} mansions (${R.g.replace(/^The /, 'the ')}). ${R.t.replace(/\.$/, '')}. ${x.ti.waxing ? 'The Moon is waxing, so things that you begin tend to grow.' : 'The Moon is waning, so it is easier to finish, clear out and rest.'}`],
    ['Best area', `${hi}. ${DO[hi]}`], ['Area to protect', `${lo}. ${NO[lo]}`], ['Ask yourself', ['Who do I want to be today?', 'What is worth my money today?', 'Whom should I write to?', 'What does my home need?', 'What would be fun?', 'What can I finish off?', 'What does my partner need to hear?', 'What may change?', 'Whom can I learn from?', 'What do I want to be known for?', 'Which friend can open a door?', 'What can I let go of tonight?'][x.house]]];
}
function dayHtml(p, d) {
  const { x, col, lucky, good } = read(p, d), isToday = A.serial(d) === A.serial(A.today());
  return `<section class="band"><div class="two l"><div class="stackv pin">
  <div class="row"><button class="btn line" data-go="-1" aria-label="Previous day">Previous</button>${isToday ? '' : '<button class="btn" data-go="0">Today</button>'}<button class="btn line" data-go="1" aria-label="Next day">Next</button></div>
  <p class="soft">${U.dayDate(d)} · ${U.tithiText(x.ti)}</p><h2>${x.M.h}</h2><p>The Moon is in ${DD.SIGNS[Math.floor(x.moon / 30)].n}, your house of ${DD.HOUSES[x.house].n}, so the day turns around ${U.lst(DD.HOUSES[x.house].about)}.</p>
  <p><b>The Thaksa of the day is ${x.r.n}.</b> ${x.r.day}</p>
  <dl class="facts"><div><dt>Lucky number</dt><dd>${lucky.join(' ')}</dd></div><div><dt>Lucky colour</dt><dd>${DD.PLANETS[col.money].color}</dd></div><div><dt>Colour to avoid</dt><dd>${DD.PLANETS[col.bad].color}</dd></div></dl>
  <p><b>Your good hours</b> ${good.map(([q, i]) => `${span(i)}`).join(', ')}</p>
  ${U.shareRow}</div>
  <div class="bars">${U.TOPICS.map((n, i) => U.bar(n, x.scores[i], x.M.t[i])).join('')}${U.deep('Why the day reads this way', why(p, x, d), ['thaksa'], true)}</div></div></section>`;
}
function html() {
  day = day || A.today(); const p = U.getProfile(), t = A.today(), x = U.daily(p, t), c = x.c;
  const wk = Array.from({ length: 7 }, (_, i) => A.addDays(t, i));
  const noon = A.utc(t, 12), H = (q) => A.mod(Math.floor(A.sidereal(q, noon) / 30) - c.base, 12), sH = H(1), jH = H(5), kH = H(7);
  const n = A.daysIn(t.y, t.m), all = Array.from({ length: n }, (_, i) => ({ y: t.y, m: t.m, d: i + 1 })).map((d) => ({ d, a: U.daily(p, d).avg })), rank = [...all].sort((a, b) => b.a - a.a), byDay = (a) => a.sort((q, r) => q.d.d - r.d.d).map((q) => q.d.d).join(', ');
  const age = A.ageAt(p, t), cyc = age % 108, per = A.taksaPeriods(c.planet).find((q) => cyc < q.to), sub = per.subs.find((q) => cyc < q.to) || per.subs[7];
  return U.head('today', 'Today', 'Read from the real Moon of the day against your chart, together with the Thaksa of your birth day', true)
  + `<div id="dayBox">${dayHtml(p, day)}</div>
  <section class="band pinkb stackv gap24"><h2>The next seven days</h2><div class="week" role="group" aria-label="Choose a date">${wk.map((d) => { const y = U.daily(p, d); return `<button data-day="${A.serial(d)}" aria-pressed="${A.serial(d) === A.serial(day)}" aria-label="${U.dayDate(d)} score ${y.avg.toFixed(1)}"><span class="col"><i style="height:${y.avg * 10}%">${y.avg.toFixed(1)}</i></span><span>${DD.DAYS[A.weekday(d)].slice(0, 3)}</span><b>${d.d}</b></button>`; }).join('')}</div><p class="small soft">Average of love, work, money and health. Tap a day for detail.</p></section>
  <section class="band"><div class="two"><div class="stackv"><h2>This ${DD.MONTHS[t.m - 1]}</h2><p class="big">${DD.SUN[sH]}</p><p>The Sun is in ${DD.SIGNS[Math.floor(A.sidereal(1, noon) / 30)].n}, your house of ${DD.HOUSES[sH].n}. This month people notice how you handle ${U.lst(DD.HOUSES[sH].about)}.</p><dl class="facts"><div><dt>Strong days</dt><dd>${byDay(rank.slice(0, 5))}</dd></div><div><dt>Days to be careful</dt><dd>${byDay(rank.slice(-4))}</dd></div></dl></div>
  <div class="stackv"><h2>This time of your year</h2><div class="item">${U.disc(5)}<div><b>Jupiter in ${DD.HOUSES[jH].n}</b><p>${DD.JUP[jH]}</p></div></div><div class="item">${U.disc(7)}<div><b>Saturn in ${DD.HOUSES[kH].n}</b><p>${DD.SAT[kH]}</p></div></div><div class="item">${U.disc(per.p)}<div><b>${DD.PLANETS[per.p].n} rules, ${DD.PLANETS[sub.p].n} enters</b><p>${DD.DASA[per.p]}</p>${U.deep('What to do in this period', DD.D.dasa(per.p), ['maha'])}</div></div><div class="row"><a class="btn line" href="#birthday">See your whole life in periods</a></div></div></div></section>`;
}
function mount(m) {
  const p = U.getProfile();
  const bind = () => {
    $$('[data-go]', m).forEach((b) => (b.onclick = () => { const g = +b.dataset.go; set(g ? A.addDays(day, g) : A.today(), g); }));
    U.bindShare($('#dayBox'), 'Daily reading', () => `${U.dayDate(day)}`, () => { const { x, lucky } = read(p, day); return `${x.M.h}\n${x.r.day}\n${U.TOPICS.map((n, i) => `${n} ${Math.round(x.scores[i])}/10 ${x.M.t[i]}`).join('\n')}\nLucky number ${lucky.join(' ')}`; });
  };
  const set = (d, g) => { day = d; $('#dayBox').innerHTML = dayHtml(p, d); $$('[data-day]', m).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.day === A.serial(d))); bind(); if (g) $(`[data-go="${g}"]`, m).focus({ preventScroll: true }); };
  $$('[data-day]', m).forEach((b) => (b.onclick = () => { set(A.addDays(A.today(), +b.dataset.day - A.serial(A.today()))); $('#dayBox').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }));
  bind();
}
DD.pages.today = { title: 'Today', html, mount };
DD.yamSpan = span;
})();
