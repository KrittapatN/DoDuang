(function () {
const DD = window.DD, A = DD.astro, U = DD.ui;
const EXALT = { 1: 0, 2: 1, 3: 9, 4: 5, 5: 3, 6: 11, 7: 6, 8: 7 };
const DIG = { kaset: ['Own sign', 'At home, secure, gives full results'], uj: ['Exalted', 'Raised high, gives outstanding results'], pra: ['Detriment', 'Opposite its home, needs adjusting and more effort'], nij: ['Fallen', 'Weak. You learn from this area more than others do.'] };
function dignity(p, s) {
  if (p === 0) return null;
  if (DD.SIGNS[s].lord === p) return 'kaset'; if (EXALT[p] === s) return 'uj';
  if (DD.SIGNS[(s + 6) % 12].lord === p) return 'pra'; if (EXALT[p] === (s + 6) % 12) return 'nij'; return null;
}
DD.dignity = dignity;
const deg = (x) => `${Math.floor(x)}° ${U.pad(Math.floor((x % 1) * 60))}′`;
function html() {
  const p = U.getProfile(), c = A.chart(p), S = DD.SIGNS, L = S[c.base], order = [1, 2, 3, 4, 5, 6, 7, 8, 0];
  const digs = order.map((q) => [q, dignity(q, c.pos[q].sign)]).filter((q) => q[1]);
  const lord = L.lord, lp = c.pos[lord], houses = DD.HOUSES.map((h, i) => ({ ...h, i, sign: (c.base + i) % 12, in: order.filter((q) => c.pos[q].house === i) }));
  return U.head('chart', 'Thai birth chart', 'Your rising sign, signs and nine planets in twelve houses, calculated sidereally from real planet positions at your birth', true)
  + `<section class="band"><div class="two"><div>${DD.art.wheel({ pos: c.pos, asc: c.asc, base: c.base, el: c.tithi.el, label: `Birth chart ${c.known ? 'Rising sign ' + L.n : 'Moon in ' + L.n}` })}</div>
  <div class="stackv"><h2>${c.known ? `Rising in ${L.n}` : `Moon in ${L.n}`}</h2>${c.known ? '' : '<p><b>No birth time yet</b>, so the Moon sign serves as the first house, and planets are taken at noon.</p>'}
  <p class="big">${L.key}</p><p>${L.self}</p>
  <dl class="facts"><div><dt>Sun sign</dt><dd>${S[c.pos[1].sign].n}</dd></div><div><dt>Moon sign</dt><dd>${S[c.pos[2].sign].n}</dd></div><div><dt>Lunar mansion</dt><dd>${DD.NAK[c.nak]}</dd></div><div><dt>Lunar day</dt><dd>${U.tithiText(c.tithi)}</dd></div><div><dt>Astrological day</dt><dd>${DD.BIRTHDAYS[c.planet].day}</dd></div><div><dt>Element</dt><dd>${L.el}</dd></div></dl>
  ${U.deep(`${L.n} in depth`, DD.D.sign(c.base))}<p class="small soft">Numbers in the wheel are planets: 1 Sun, 2 Moon, 3 Mars, 4 Mercury, 5 Jupiter, 6 Venus, 7 Saturn, 8 Rahu, 0 Uranus${c.known ? ', and L is the rising sign' : ''}</p>${U.shareRow}</div></div></section>
  <section class="band pinkb"><div class="cols">${[['Love', L.love, 6], ['Work', L.work, 9], ['Money', L.money, 1], ['Health', `Look after: ${L.health}`, 5]].map(([n, t, i]) => `<div class="stackv" style="gap:6px"><h3>${n}</h3><p>${t}</p><p>${i === 6 || i === 9 || i === 1 || i === 5 ? houseLine(houses[i]) : ''}</p></div>`).join('')}</div></section>
  <section class="band stackv gap24"><h2>What each planet says</h2><p>Open any planet to see the reasoning behind its reading.</p>${lp ? `<p class="big">${c.known ? 'Your rising sign' : 'Your Moon sign'} is ruled by ${DD.PLANETS[lord].n}, which sits in the house of ${DD.HOUSES[lp.house].n}, so life turns around ${U.lst(DD.HOUSES[lp.house].about)}. ${DD.D.lord(0, lp.house)}</p>` : ''}
  <div class="cols">${order.map((q) => { const o = c.pos[q], g = dignity(q, o.sign); return `<div class="item">${U.disc(q)}<div><h3>${DD.PLANETS[q].n} in ${DD.HOUSES[o.house].n}</h3><p class="small soft">${S[o.sign].n} ${deg(o.deg)}${o.retro ? ', retrograde' : ''}${g ? ` · ${DIG[g][0]}` : ''}</p><p>${DD.PH[q][o.house]}</p>${g ? `<p class="small"><b>${DIG[g][0]}.</b> ${DIG[g][1].replace(/\.$/, '')}.</p>` : ''}${U.deep('Why, and how to use it', planetDeep(c, q, o, g))}</div></div>`; }).join('')}</div></section>
  <section class="band deepb stackv gap24"><h2>Your twelve houses</h2><p>Each house is read in two steps: the planets inside it, then the house its ruler has moved to. The second step says where the results of this area show up.</p><div class="pairs">${houses.map((h) => `<div class="stackv" style="gap:4px"><div class="row"><h3>${h.n} <small class="soft">${h.th}</small></h3>${h.in.map(U.disc).join('')}</div><p class="small soft">${h.about}</p><p>${S[h.sign].n}. ${h.in.length ? `Holds ${h.in.map((q) => DD.PLANETS[q].n).join(', ')}.` : `No planet here. Look at its ruler ${DD.PLANETS[S[h.sign].lord].n}, in ${DD.HOUSES[c.pos[S[h.sign].lord].house].n}.`}</p><p>${S[h.sign].lord === undefined ? '' : DD.D.lord(h.i, c.pos[S[h.sign].lord].house)}</p></div>`).join('')}</div></section>
  <section class="band"><div class="two"><div class="stackv"><h2>Strong planets and planets to train</h2>${digs.length ? digs.map(([q, g]) => `<div class="item">${U.disc(q)}<p><b>${DD.PLANETS[q].n}, ${DIG[g][0].toLowerCase()}</b> Area: ${DD.PLANETS[q].mean}. ${DIG[g][1]}</p></div>`).join('') : '<p>No planet is in its own sign, exalted, in detriment or fallen. The chart is fairly balanced and results depend on the houses.</p>'}</div>
  <div class="stackv"><h2>Compatible signs</h2><p class="big">${L.good}</p><p>A first guide only. To compare two people in detail, use the compatibility page.</p>${U.src('bphs', 'thaksa')}<div class="row"><a class="btn" href="#match">See compatibility</a><a class="btn line" href="#about">How it works</a></div></div></div></section>`;
}
const TONEP = { 1: 'pride and leadership', 2: 'feeling and care', 3: 'drive and courage', 4: 'words and learning', 5: 'wisdom and growth', 6: 'pleasure and taste', 7: 'patience and duty', 8: 'desire and the unusual', 0: 'surprise and change' };
const USEP = { 1: 'Take a visible role in this area and accept that you will be judged.', 2: 'Build a small daily ritual around it. Steadiness feeds the Moon.', 3: 'Give it a contest, a deadline or physical work.', 4: 'Write, ask and compare. Put agreements on paper.', 5: 'Study it properly, then teach what you learned.', 6: 'Make it beautiful and pleasant, and set a budget.', 7: 'Give it years, not weeks. Keep a fixed hour for it.', 8: 'Try the unusual way, but check facts twice before you jump.', 0: 'Leave room for experiments and avoid long, rigid plans here.' };
function planetDeep(c, q, o, g) {
  const mates = [1, 2, 3, 4, 5, 6, 7, 8, 0].filter((x) => x !== q && c.pos[x].house === o.house), opp = [1, 2, 3, 4, 5, 6, 7, 8, 0].filter((x) => c.pos[x].house === (o.house + 6) % 12), s = DD.SIGNS[o.sign], r = q ? A.taksaRole(c.planet, q) : null;
  return [['Why', `${DD.PLANETS[q].n} stands for ${U.lst(DD.PLANETS[q].mean)}. The house of ${DD.HOUSES[o.house].n} is about ${U.lst(DD.HOUSES[o.house].about)}. Put together, that means ${TONEP[q]} in this area of life.`],
    ['Manner', `${s.n} is ${s.key.toLowerCase().replace(/\.$/, '')}, so the planet acts in that style.${o.retro ? ' It is retrograde, so results come after a second look or a second attempt.' : ''}`],
    r !== null && ['Its Thaksa seat', `${DD.ROLES[r].n}. ${DD.THAKSA[q][r]}`],
    mates.length && ['In the same house', `${mates.map((x) => DD.PLANETS[x].n).join(' and ')}. It mixes with ${mates.map((x) => TONEP[x]).join(', and with ')}.`],
    opp.length && ['Across the wheel', `${opp.map((x) => DD.PLANETS[x].n).join(' and ')} in ${DD.HOUSES[(o.house + 6) % 12].n}. That side pulls back, so keep both areas in balance.`],
    ['Use it', g === 'nij' || g === 'pra' ? 'Train it on purpose: small steps, a teacher, and no rush. What is learned late often lasts.' : USEP[q]]];
}
const houseLine = (h) => h.in.length ? `Your ${h.n.toLowerCase()} house holds ${h.in.map((q) => DD.PLANETS[q].n).join(' and ')}: ${DD.PH[h.in[0]][h.i]}` : `Your ${h.n.toLowerCase()} house is in ${DD.SIGNS[h.sign].n}: ${DD.SIGNS[h.sign].key.toLowerCase()}`;
function mount(m) {
  const p = U.getProfile(), c = A.chart(p), L = DD.SIGNS[c.base];
  U.bindShare(m, 'Birth chart', () => `${c.known ? 'Rising in' : 'Moon in'} ${L.n}: born ${U.thDate(p)}`, () => `${L.self}\nLove: ${L.love}\nWork: ${L.work}\nMoney: ${L.money}\n` + A.PLANETS.map((q) => `${DD.PLANETS[q].n} in ${DD.SIGNS[c.pos[q].sign].n}, ${DD.HOUSES[c.pos[q].house].n}: ${DD.PH[q][c.pos[q].house]}`).join('\n'));
}
DD.pages.chart = { title: 'Thai birth chart', html, mount };
})();
