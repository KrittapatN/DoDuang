/* I Ching, 64 hexagrams */
(function () {
const DD = window.DD, C = DD.cn, U = DD.ui, art = DD.art, { $, $$, esc } = U;
const han = (s) => `<span class="han" lang="zh-Hant">${s}</span>`;
let v = [], coins = null, busy = false, view = 1, q = '';
const VAL = { 6: ['Changing Yin', 'Broken line about to become solid'], 7: ['Yang', 'Solid line, stable'], 8: ['Yin', 'Broken line, stable'], 9: ['Changing Yang', 'Solid line about to break'] };
const hexCard = (no, moving = []) => { const H = DD.HEX[no], [l, u] = C.hexTri(no); return `<div class="stackv"><div class="scene">${art.hexScene(no)}</div><div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:20px"><div style="flex:none">${art.hexSvg(C.hexLines(no), moving, 'currentColor', 92)}</div><div class="stackv" style="gap:4px"><h2>${no}. ${H[2]} ${han(H[0])}</h2><p class="soft">${H[1]} · ${DD.TRIG[u].n} above ${DD.TRIG[l].n}</p><p><b>${DD.HEX_LEVEL[H[6]]}</b></p></div></div></div>`; };
const hexText = (no, lines) => { const H = DD.HEX[no], [l, u] = C.hexTri(no); return `<p class="big">${H[3]}</p><p><b>Love</b> ${H[4]}</p><p><b>Work and money</b> ${H[5]}</p><p class="soft"><b>Read the image</b> Inside (lower) is ${DD.TRIG[l].n}: ${DD.TRIG[l].q}. Outside (upper) is ${DD.TRIG[u].n}: ${DD.TRIG[u].q}.</p>${U.rows(DD.D.hex(no))}${lines ? U.deep('What the book says for each of the six lines', DD.D.hexLines(no)) : ''}${U.src('zhouyi')}`; };
function board() {
  const n = v.length;
  return `<div class="coins ${coins ? 'toss' : ''}">${(coins || [1, 0, 1]).map((c) => art.coin(c)).join('')}</div>
  <p style="text-align:center" class="big">${coins ? `${coins.map((c) => (c ? 3 : 2)).join(' + ')} = ${v[n - 1]} ${VAL[v[n - 1]][0]}` : 'The lettered side counts 3, the other side 2'}</p>
  <div class="hexbox">${n ? art.hexSvg(v.map((x) => x % 2), v.map((x, i) => (x === 6 || x === 9 ? i : -1)).filter((i) => i >= 0), '#ffe08a', 170) : ''}<span>${n ? `${n} of 6 lines, from bottom to top` : ''}</span></div>
  <div class="row" style="justify-content:center">${n < 6 ? `<button class="btn yel" id="toss">Toss line ${n + 1}</button><button class="btn line" id="all">Toss all at once</button>` : '<button class="btn yel" id="again">Ask something new</button>'}</div>`;
}
function result() {
  if (v.length < 6) return `<div class="stackv"><h2>Set one question</h2><p>“What should I do about this?” gives a more useful answer than a yes-or-no question. Then toss three coins six times. Each toss makes one line.</p><div class="field"><label for="iq">Your question (optional)</label><input id="iq" maxlength="120" value="${esc(q)}" placeholder="e.g. How should I handle a job change now?"></div><p class="soft">Totals of 6 and 9 are changing lines, where the matter is shifting. They are shown in red.</p></div>`;
  const r = C.cast(v);
  return `<div class="stackv gap24">${q ? `<p class="big">Asked: ${esc(q)}</p>` : ''}${hexCard(r.no, r.moving)}${hexText(r.no)}
  ${r.moving.length ? `<div class="panel"><h3>${r.moving.length} changing line${r.moving.length > 1 ? 's' : ''}</h3><p>${r.moving.length === 1 ? 'With a single changing line, that line is the heart of your answer.' : r.moving.length === 2 ? 'With two changing lines, read both and give the upper one more weight.' : r.moving.length === 3 ? 'With three changing lines, the old and the new hexagram weigh the same.' : 'With so many changing lines, the matter is turning over. Give the second hexagram more weight.'}</p>${r.moving.map((i) => `<div class="stackv" style="gap:6px"><p><b>${DD.HEX_POS[i][0]}.</b> ${v[i] === 9 ? 'Full Yang about to soften.' : 'Yin at its limit, about to harden.'} ${DD.HEX_POS[i][1]}</p>${U.rows([['The line says', DD.YI[r.no][2 + i], 'q']])}</div>`).join('')}</div><h3>The matter is moving towards</h3>${hexCard(r.to)}${hexText(r.to)}` : '<div class="panel"><h3>No changing lines</h3><p>The situation is stable. The answer lies in this one hexagram and will not change soon.</p></div>'}
  <div class="panel"><h3>The hidden core: ${DD.HEX[r.nuclear][2]} ${han(DD.HEX[r.nuclear][0])}</h3><p>The inner hexagram (lines 2 to 5 stacked again) shows what drives this from below. ${DD.HEX[r.nuclear][3]}</p></div>${U.shareRow}</div>`;
}
const detail = () => `<div class="two"><div>${hexCard(view)}</div><div class="stackv">${hexText(view, true)}</div></div>`;
function draw(focus) {
  $('#ib').innerHTML = board(); $('#ir').innerHTML = result();
  const iq = $('#iq'); if (iq) iq.oninput = () => { q = iq.value; };
  const one = () => { coins = [U.rnd(2), U.rnd(2), U.rnd(2)]; v.push(coins.reduce((s, c) => s + (c ? 3 : 2), 0)); };
  const t = $('#toss'), a = $('#all'), g = $('#again');
  if (t) t.onclick = () => { if (busy) return; one(); draw(true); end(); };
  if (a) a.onclick = () => { while (v.length < 6) one(); draw(true); end(); };
  if (g) g.onclick = () => { v = []; coins = null; q = ''; draw(true); };
  if (focus) ($('#toss') || $('#again')).focus({ preventScroll: true });
  if (v.length === 6) { const r = C.cast(v), H = DD.HEX[r.no]; U.bindShare($('#ir'), 'I Ching', () => `I Ching hexagram ${r.no} ${H[2]}${q ? `: ${q}` : ''}`, () => `${H[3]}\nLove: ${H[4]}\nWork and money: ${H[5]}${r.moving.length ? `\n${r.moving.map((i) => `Line ${i + 1}: ${DD.YI[r.no][2 + i]}`).join('\n')}\nMoving to hexagram ${r.to} ${DD.HEX[r.to][2]}: ${DD.HEX[r.to][3]}` : ''}`); }
}
const end = () => { if (v.length === 6 && innerWidth < 860) $('#ir').scrollIntoView(); };
DD.pages.iching = { title: 'I Ching, 64 hexagrams', html: () => U.head('iching', 'I Ching, 64 hexagrams', 'The Book of Changes. Toss three coins six times, then read the answer from an image of nature.')
  + `<section class="band"><div class="two l"><div class="deepb pin" style="padding:26px 18px;border-radius:18px" id="ib"></div><div id="ir" aria-live="polite"></div></div></section>`
  + U.explain('How six lines become an answer', [
    [art.svg(300, 200, 'Yang and Yin', art.rect(0, 0, 150, 200, '#ffe08a') + art.rect(150, 0, 150, 200, '#08352f') + art.rect(25, 60, 100, 18, '#08352f', 3) + art.rect(175, 60, 42, 18, '#ffe08a', 3) + art.rect(233, 60, 42, 18, '#ffe08a', 3) + art.tx(75, 116, 'Yang', 24, '#08352f', 'font-weight="700"') + art.tx(225, 116, 'Yin', 24, '#ffe08a', 'font-weight="700"') + art.tx(75, 146, 'active, bright', 15, '#08352f') + art.tx(225, 146, 'receptive, dark', 15, '#ffe08a')), 'Everything starts from two poles', 'A solid line is Yang, a broken line is Yin. Neither is better. There is only the right or wrong moment.'],
    [art.svg(300, 200, 'Eight trigrams', art.rect(0, 0, 300, 200, '#bfe5d6') + DD.TRIG.map((t, i) => { const x = 14 + (i % 4) * 72, y = 14 + Math.floor(i / 4) * 92; return art.rect(x, y, 58, 78, t.c, 9) + C.TRI[i].map((b, k) => { const yy = y + 40 - k * 13, c = i === 3 ? '#3a0a12' : '#fff'; return b ? art.rect(x + 9, yy, 40, 7, c, 1) : art.rect(x + 9, yy, 17, 7, c, 1) + art.rect(x + 32, yy, 17, 7, c, 1); }).join('') + art.tx(x + 29, y + 69, t.n, 12.5, i === 3 ? '#3a0a12' : '#fff', 'font-weight="700"'); }).join('')), 'Three lines are eight things in nature', 'Heaven, lake, fire, thunder, wind, water, mountain, earth. Each has its own nature.'],
    [art.hexScene(4), 'Two pictures make one story', 'A mountain above water is a spring that does not yet know its way, so it means the beginner. Every hexagram can be read from its picture like this.']])
  + `<section class="band stackv gap24"><h2>Read all 64 hexagrams</h2><div class="hex64" role="group" aria-label="Choose a hexagram">${DD.HEX.slice(1).map((H, i) => `<button data-h="${i + 1}" aria-pressed="${view === i + 1}">${art.hexSvg(C.hexLines(i + 1), [], 'currentColor', 40)}${han(H[0])}<span>${i + 1} ${H[2]}</span></button>`).join('')}</div><div id="hd" aria-live="polite">${detail()}</div><p class="small soft">All readings are newly written from the sense of each hexagram. The judgments, images and 384 lines are our own short English version of the old Chinese text, kept close to its pictures.</p></section>`,
mount(m) { draw(); const bs = $$('[data-h]', m); bs.forEach((b) => (b.onclick = () => { view = +b.dataset.h; U.press(bs, b); $('#hd').innerHTML = detail(); $('#hd').scrollIntoView({ block: 'nearest' }); })); } };
})();
