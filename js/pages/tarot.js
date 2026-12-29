(function () {
const DD = window.DD, U = DD.ui, { $, $$, esc } = U;
let spread = 'three', topic = 'all', deck = [], picked = [], q = '';
const TOP = { all: 'Overview', love: 'Love', work: 'Work', money: 'Money' };
const by = (id) => DD.SPREADS.find((s) => s.id === id);
const fresh = () => { deck = U.shuffle(DD.CARDS.map((c) => c.id)).map((id) => ({ id, rev: U.rnd(100) < 35 })); picked = []; };
const topicText = (c) => topic === 'all' ? '' : topic === 'love' ? c.love : topic === 'work' ? c.work : c.money || c.work;
function summary(cs) {
  const n = cs.length, mj = cs.filter((x) => x.c.major).length, rv = cs.filter((x) => x.rev).length, su = {}; cs.forEach((x) => x.c.suit && (su[x.c.suit] = (su[x.c.suit] || 0) + 1));
  const top = Object.entries(su).sort((a, b) => b[1] - a[1])[0], out = [];
  if (spread === 'yes') { const s = cs.reduce((t, x, i) => t + (x.rev ? -x.c.yn * 0.5 : x.c.yn) * (i === 2 ? 2 : 1), 0); out.push(s >= 1.5 ? 'The answer leans towards <b>yes</b>. Support outweighs resistance.' : s <= -1 ? 'The answer leans towards <b>no, or not yet</b>. The resistance is stronger than the support.' : 'The answer is <b>not certain</b>. It depends on what you do from here.'); }
  if (n > 1) {
    out.push(mj / n >= 0.5 ? `There are ${mj} major cards out of ${n}. This is an important turning point, not a passing matter.` : mj ? `There are ${mj} major cards out of ${n}. The rest is something you can handle in daily life.` : 'There are no major cards. The result depends almost entirely on what you do.');
    if (top && top[1] > 1) out.push(`${DD.SUITS[top[0]].n} are strongest, so the weight falls on ${DD.SUITS[top[0]].about}. ${DD.SUIT_DEEP[top[0]][2]}`);
    if (rv > n / 2) out.push('More than half the cards are reversed. Energy is still stuck or working inside. Give it time and review before you push.');
  }
  const rk = {}; cs.forEach((x) => x.c.rank && (rk[x.c.rank] = (rk[x.c.rank] || 0) + 1)); const same = Object.entries(rk).find((x) => x[1] > 1); if (same) { const R = DD.RANK_DEEP[same[0]]; out.push(`${R[0]} appears ${same[1]} times, and stands for ${R[1]}. ${R[2]}`); }
  if (n > 2) { const a = cs[0], z = cs[n - 1], sc = (x) => (x.rev ? -x.c.yn : x.c.yn), d = sc(z) - sc(a); out.push(`The spread begins with ${a.c.n} and ends with ${z.c.n}. ${d > 0 ? 'The line rises, so the end is lighter than the start.' : d < 0 ? 'The line falls, so take the last card as an early warning and adjust now.' : 'The line stays level, so patience counts more than speed.'}`); }
  const last = cs[n - 1]; out.push(`Closing advice: ${last.c.tip || (last.rev ? last.c.rev : last.c.up)}`);
  return out;
}
function result() {
  const s = by(spread), cs = picked.map((i) => ({ c: DD.CARDS[deck[i].id], rev: deck[i].rev }));
  return `<section class="band pinkb stackv gap24"><h2>${s.n}</h2>${q ? `<p class="big">Question: ${esc(q)}</p>` : ''}<div class="spread n${s.pos.length}">${cs.map((x, i) => `<figure style="animation-delay:${i * 0.12}s"><div class="${x.rev ? 'rev' : ''}">${DD.art.cardArt(x.c)}</div><figcaption>${s.pos[i][0]}<b>${x.c.n}</b>${x.rev ? 'reversed' : ''}</figcaption></figure>`).join('')}</div></section>
  <section class="band deepb stackv"><h2>The reading as a whole</h2>${summary(cs).map((t) => `<p class="big">${t}</p>`).join('')}</section>
  <section class="band"><h2>Card by card</h2>${cs.map((x, i) => `<div class="read"><div class="${x.rev ? 'rev' : ''}">${DD.art.cardArt(x.c, true)}</div><div class="stackv" style="gap:8px"><h3>${s.pos[i][0]}: ${x.c.n}${x.rev ? ', reversed' : ''}</h3><p class="small soft">${s.pos[i][1]} · ${x.c.key}</p><p>${x.rev ? x.c.rev : x.c.up}</p>${topic === 'all' ? '' : `<p><b>${TOP[topic]}</b> ${topicText(x.c)}${x.rev ? ' When a card is reversed, read this as delayed or not yet complete.' : ''}</p>`}${U.deep('Read this card in depth', DD.D.card(x.c, x.rev, s.pos[i][0]), ['waite'], cs.length <= 3)}</div></div>`).join('')}<div style="margin-top:24px">${U.shareRow}</div></section>`;
}
function table() {
  const need = by(spread).pos.length;
  if (picked.length === need) return result();
  return `<section class="band pinkb stackv" id="table"><h2>${by(spread).pos[picked.length][0]}: choose card ${picked.length + 1} of ${need}</h2><p>Hold your question in mind and tap the card that feels right</p><div class="row"><button class="btn" id="auto">Pick for me</button><button class="btn line" id="shuf">Reshuffle</button></div><div class="fan">${deck.map((_, i) => `<button data-i="${i}" ${picked.includes(i) ? 'disabled' : ''} aria-label="Face-down card ${i + 1}">${DD.art.cardBack}</button>`).join('')}</div></section>`;
}
function draw(m, scroll) {
  const t = $('#tt', m); t.innerHTML = table();
  $$('[data-i]', t).forEach((b) => (b.onclick = () => { picked.push(+b.dataset.i); const done = picked.length === by(spread).pos.length; draw(m, done); if (!done) { const n = $(`[data-i="${b.dataset.i}"]`, m), nx = $$('.fan button:not([disabled])', m); (nx.find((x) => +x.dataset.i > +n.dataset.i) || nx[0]).focus({ preventScroll: true }); } }));
  if ($('#auto')) { $('#auto').onclick = () => { while (picked.length < by(spread).pos.length) { const i = U.rnd(78); if (!picked.includes(i)) picked.push(i); } draw(m, true); }; $('#shuf').onclick = () => { fresh(); draw(m); U.toast('The cards have been reshuffled'); }; }
  U.bindShare(t, 'Tarot', () => `${by(spread).n}${q ? `: ${q}` : ''}`, () => picked.map((i, k) => { const c = DD.CARDS[deck[i].id], r = deck[i].rev; return `${by(spread).pos[k][0]}: ${c.n}${r ? ' (reversed)' : ''}\n${r ? c.rev : c.up}${topic === 'all' ? '' : `\n${TOP[topic]}: ${topicText(c)}`}`; }).join('\n\n'));
  if (scroll) t.scrollIntoView();
}
function showCard(c) {
  const d = $('#menu');
  d.innerHTML = `<div class="dlg"><div class="dlgHead"><h2>${c.n}</h2><button class="x" aria-label="Close">×</button></div><div class="read" style="border:0;padding:0">${DD.art.cardArt(c, true)}<div class="stackv" style="gap:8px"><p class="soft">${c.key}</p><p><b>Upright</b> ${c.up}</p><p><b>Reversed</b> ${c.rev}</p><p><b>Love</b> ${c.love}</p><p><b>${c.major ? 'Work' : 'Work and money'}</b> ${c.work}</p>${c.money ? `<p><b>Money</b> ${c.money}</p>` : ''}${U.deep('Read this card in depth', DD.D.card(c), ['waite'], true)}</div></div></div>`;
  $('.x', d).onclick = () => d.close(); d.showModal();
}
DD.pages.tarot = { title: 'Tarot', html() {
  if (!deck.length) fresh();
  return U.head('tarot', 'Tarot', 'A full deck of 78. Choose a spread, set a question, and pick the cards yourself.')
  + `<section class="band stackv gap24"><div class="two"><fieldset class="stackv"><legend class="big">Spread</legend>${DD.SPREADS.map((s) => `<label class="check"><input type="radio" name="sp" id="sp-${s.id}" value="${s.id}" ${s.id === spread ? 'checked' : ''}><span><b>${s.n}</b> <span class="soft">${s.d}</span></span></label>`).join('')}</fieldset>
  <div class="stackv"><div class="field"><label for="tq">Your question (optional)</label><input id="tq" maxlength="120" value="${esc(q)}" placeholder="e.g. Should I change jobs now?"></div><fieldset><legend>Area to focus on</legend><div class="chips" style="margin-top:6px">${Object.entries(TOP).map(([k, n]) => `<button type="button" class="chip" data-t="${k}" aria-pressed="${k === topic}">${n}</button>`).join('')}</div></fieldset><button class="btn" id="again" style="justify-self:start">Ask again</button></div></div></section><div id="tt"></div>
  <section class="band stackv gap24"><h2>Meanings of all 78 cards</h2><div class="chips" id="dk">${[['major', 'Major Arcana'], ...Object.entries(DD.SUITS).map(([k, s]) => [k, s.n])].map(([k, n], i) => `<button class="chip" data-k="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div class="deck" id="deck"></div></section>`;
}, mount(m) {
  draw(m);
  $$('[name=sp]', m).forEach((r) => (r.onchange = () => { spread = r.value; fresh(); draw(m); }));
  $('#tq').oninput = (e) => { q = e.target.value.trim(); };
  const ts = $$('[data-t]', m); ts.forEach((b) => (b.onclick = () => { topic = b.dataset.t; U.press(ts, b); draw(m); }));
  $('#again').onclick = () => { fresh(); draw(m, true); };
  const ks = $$('[data-k]', m), show = (k) => { const L = DD.CARDS.filter((c) => (k === 'major' ? c.major : c.suit === k)); $('#deck').innerHTML = L.map((c) => `<button data-c="${c.id}">${DD.art.cardArt(c, true)}<span>${c.n}</span></button>`).join(''); $$('[data-c]', m).forEach((b) => (b.onclick = () => showCard(DD.CARDS[+b.dataset.c]))); };
  ks.forEach((b) => (b.onclick = () => { U.press(ks, b); show(b.dataset.k); })); show('major');
} };
})();
