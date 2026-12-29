(function () {
const DD = window.DD, U = DD.ui, { $, $$ } = U;
let got = null, poe = null, busy = false;
const cup = (n) => `<svg viewBox="0 0 300 330" role="img" aria-label="Siamsi cup${n ? `, stick number ${n}` : ''}"><g class="cupIn">${[-52, -38, -25, -12, 14, 27, 40, 53].map((x, i) => `<g transform="rotate(${x / 8} 150 300)"><rect x="${143 + x}" y="${66 + (i % 3) * 14}" width="14" height="110" rx="6" fill="${i % 2 ? '#ffc727' : '#ffd75e'}"/><rect x="${143 + x}" y="${66 + (i % 3) * 14}" width="14" height="26" rx="6" fill="#5a0d1a"/></g>`).join('')}${n ? `<g class="pop"><rect x="134" y="4" width="32" height="220" rx="9" fill="#fff3c4"/><rect x="134" y="4" width="32" height="14" rx="6" fill="#c4202c"/><text x="150" y="58" text-anchor="middle" font-family="Chonburi,serif" font-size="${n > 9 ? 23 : 30}" fill="#5a0d1a">${n}</text></g>` : ''}<path d="M72 140H228L212 322H88Z" fill="#5a0d1a"/><path d="M160 140h68l-16 182h-52z" fill="#3a0a12"/><rect x="62" y="130" width="176" height="24" rx="10" fill="#f5832b"/><rect x="82" y="296" width="136" height="16" fill="#ffc727"/>${DD.art.petals(150, 224, 14, 24, 9, 12, '#ffc727')}<circle cx="150" cy="224" r="12" fill="#c4202c"/></g></svg>`;
const block = (up) => `<svg viewBox="0 0 110 70" width="110" role="img" aria-label="${up ? 'Up' : 'Down'}"><path d="M6 20C14 74 96 74 104 20C90 38 20 38 6 20Z" fill="${up ? '#ff8f8f' : '#7a1223'}"/>${up ? '<path d="M16 30c14 28 64 28 78 0-20 12-58 12-78 0z" fill="#ffd3d6"/>' : '<path d="M20 42c16 16 54 16 70 0" stroke="#c4202c" stroke-width="5" fill="none" stroke-linecap="round"/>'}</svg>`;
const POE = { yes: ['One up, one down', 'Confirmed. This stick is your answer.'], smile: ['Both up', 'The spirits smile. The question is not clear yet. Focus, ask again and toss once more.'], no: ['Both down', 'Not this stick. You can shake the cup again.'] };
function slip() {
  if (!got) return `<div class="stackv"><h2>How it works</h2><p>Think of your name, birthday and one question, then press shake. The first numbered stick to fall out is yours.</p><p>If you are unsure, toss the moon blocks to confirm, as in a Chinese shrine. One up and one down means yes.</p></div>`;
  const s = DD.SIAMSI[got - 1], P = poe && POE[poe];
  return `<div class="stackv"><article class="slip"><div class="row" style="justify-content:space-between"><h2>Stick ${got}</h2><b class="big">${DD.SIAMSI_LEVEL[s[0]]}</b></div><p class="verse">${s[1].split('|').map((w) => `<span>${w}</span>`).join('')}</p><p>${s[2]}</p>${[['Love', s[3]], ['Work and money', s[4]], ['Health', s[5]], ['Lost items and people far away', s[6]]].map(([k, v]) => `<p><b>${k}</b> ${v}</p>`).join('')}${U.deep('Understand this verse', DD.D.stick(got - 1), [], true)}</article>
  <div class="stackv">${P ? `<div class="row">${block(poe !== 'no')}${block(poe === 'smile')}<p><b>${P[0]}</b><br>${P[1]}</p></div>` : ''}<div class="row"><button class="btn yel" id="poe">${poe ? 'Toss the moon blocks again' : 'Toss the moon blocks to confirm'}</button></div>${U.shareRow}</div></div>`;
}
function draw() {
  $('#cup').innerHTML = cup(got); $('#slip').innerHTML = slip();
  bind();
}
function bind() {
  const b = $('#poe'); if (b) b.onclick = () => { const a = U.rnd(2), c = U.rnd(2); poe = a !== c ? 'yes' : a ? 'smile' : 'no'; $('#slip').innerHTML = slip(); bind(); $('#poe').focus({ preventScroll: true }); };
  if (got) { const s = DD.SIAMSI[got - 1]; U.bindShare($('#slip'), 'Siamsi sticks', () => `Siamsi stick ${got} (${DD.SIAMSI_LEVEL[s[0]]})`, () => `${s[1].split('|').join('\n')}\n\n${s[2]}\nLove: ${s[3]}\nWork and money: ${s[4]}\nHealth: ${s[5]}\nLost items and people far away: ${s[6]}`); }
}
DD.pages.siamsi = { title: 'Siamsi sticks', html: () => U.head('siamsi', 'Siamsi sticks', '28 fortune sticks with newly written verses and a reading for every side of life')
  + `<section class="band redb"><div class="two"><div class="stackv"><div class="cup" id="cup"></div><button class="btn yel" id="shake" style="justify-self:center">Shake the cup</button></div><div id="slip" aria-live="polite"></div></div></section>
  <section class="band"><details><summary>Read all 28 sticks</summary><div class="cols">${DD.SIAMSI.map((s, i) => `<div><h3>Stick ${i + 1} · ${DD.SIAMSI_LEVEL[s[0]]}</h3><p>${s[1].split('|').join('<br>')}</p><p class="soft">${s[2]}</p>${U.deep('Understand this verse', DD.D.stick(i))}</div>`).join('')}</div></details></section>`,
mount() {
  busy = false; draw();
  $('#shake').onclick = (e) => { if (busy) return; busy = true; got = null; poe = null; draw(); const b = e.currentTarget; b.disabled = true; $('#cup').classList.add('shake'); if (navigator.vibrate) navigator.vibrate([60, 40, 60, 40, 60]);
    setTimeout(() => { busy = false; got = 1 + U.rnd(28); if (!b.isConnected) return; $('#cup').classList.remove('shake'); b.disabled = false; b.textContent = 'Shake again'; draw(); if (innerWidth < 860) $('#slip').scrollIntoView(); }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 200 : 1500); };
} };
})();
