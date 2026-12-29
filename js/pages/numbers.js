(function () {
const DD = window.DD, A = DD.astro, U = DD.ui, N = DD.num, { $, $$, esc } = U;
let tab = 'phone';
const TABS = { phone: 'Phone number', name: 'First name and surname', plate: 'Licence plate and house number', life: 'Birth number' };
const word = (s) => ({ 3: 'Very good', 2: 'Good', 1: 'Fairly good', 0: 'Average', '-1': 'Take care', '-2': 'Heavy', '-3': 'Avoid' })[s];
const pairCard = (k, note) => { const [a, b] = [+k[0], +k[1]], P = DD.PAIR[N.pairKey(a, b)]; return `<div class="item"><span class="num">${k}</span><div><b>${P[1]}</b><span class="small soft">${note ? note + ' · ' : ''}${word(P[0])}</span><p>${P[2]}</p></div></div>`; };
function totalCard(label, t) {
  if (!t) return '';
  if (t < 10) return `<div class="item"><span class="num">${t}</span><div><b>${label}</b><p>Energy of ${DD.PLANETS[t].n}: ${DD.PLANETS[t].mean}</p></div></div>`;
  const P = N.read(t); return `<div class="item"><span class="num">${t}</span><div><b>${label}: ${P[1]}</b><span class="small soft">${word(P[0])}${t > 99 ? ` · read from ${U.pad(t % 100)}` : ''}</span><p>${P[2]}</p></div></div>`;
}
function phone(v) {
  const d = N.digits(v); if (!d) return '<p>Enter a phone number of 9 or 10 digits. The last seven digits, which matter most, are read in pairs.</p>';
  if (d.length < 9 || d.length > 10) return `<p class="err">You entered ${d.length} digits. Thai numbers have 9 or 10. Leave out +66.</p>`;
  const t = d.slice(-7), pairs = Array.from({ length: 6 }, (_, i) => t.slice(i, i + 2)), sc = pairs.map((k) => DD.PAIR[N.pairKey(+k[0], +k[1])][0]);
  const raw = sc.reduce((a, s, i) => a + s * (i === 5 ? 2 : 1), 0), pc = Math.round(((raw + 21) / 42) * 100), sum = N.sum(d);
  const best = [...pairs].sort((a, b) => DD.PAIR[N.pairKey(+b[0], +b[1])][0] - DD.PAIR[N.pairKey(+a[0], +a[1])][0])[0], bp = DD.PAIR[N.pairKey(+best[0], +best[1])];
  const g = pc >= 80 ? 'Very good number' : pc >= 65 ? 'Good number' : pc >= 48 ? 'Average number' : 'Number to be careful with', bad = sc.filter((s) => s < 0).length;
  return `<div class="two l"><div class="deepb stackv" style="padding:26px;border-radius:16px"><p class="lab">Total score</p><p class="score">${pc}</p><h3>${g}</h3><p>The strongest pair is ${best}, ${bp[1][0].toLowerCase()}${bp[1].slice(1)}. ${bad ? `Pairs that need care: ${bad}.` : 'No negative pairs at all.'}</p><p class="small soft">The last pair counts double</p>${U.shareRow}</div><div class="stackv gap24">${totalCard('Sum of the whole number', sum)}<div class="pairs">${pairs.map((k, i) => pairCard(k, i === 5 ? 'Last pair' : `Pair ${i + 1}`)).join('')}</div></div></div>`;
}
function nameR(a, b) {
  const x = N.name(a), y = N.name(b); if (!x.total && !y.total) return '<p>Enter your real name in Thai or English, without a title</p>';
  const bp = A.birthPlanet(U.getProfile(), U.getProfile().time), kala = A.TAKSA[(A.TAKSA.indexOf(bp) + 7) % 8], set = kala === 1 ? 'ะัาำิีึืุูเแโใไๅ' : DD.LETTERS[kala], isBad = (c) => set.includes(c);
  const hits = [...new Set([...x.parts, ...y.parts].map((q) => q[0]).filter(isBad))], first = [...a].find((c) => /[ก-ฮ]/.test(c)), fr = first && A.TAKSA.find((q) => q !== 1 && DD.LETTERS[q].includes(first));
  const row = (t, q) => q.parts.length ? `<div class="stackv" style="gap:8px"><b>${t} total ${q.total}</b><div class="letters">${q.parts.map(([c, v]) => `<span class="${isBad(c) ? 'bad' : ''}">${/[ัิ-ฺ็-๎]/.test(c) ? '◌' + c : c}<small>${v}</small></span>`).join('')}</div></div>` : '';
  return `<div class="two"><div class="stackv gap24">${row('First name', x)}${row('Surname', y)}<p>${hits.length ? `<b>Contains Kalakini letters for people born on ${DD.BIRTHDAYS[bp].day}</b>: ${hits.map((c) => (/[ัิ-ฺ็-๎]/.test(c) ? '◌' + c : c)).join(' ')}. Some schools count only the first name, not the surname.` : `<b>No Kalakini letters</b> for people born on ${DD.BIRTHDAYS[bp].day}.`}</p>${fr ? `<p>First letter <b>${first}</b> is <b>${DD.ROLES[A.taksaRole(bp, fr)].n}</b> ${A.taksaRole(bp, fr) === 7 ? '. The texts avoid it as a first letter.' : `. Strong in ${DD.ROLES[A.taksaRole(bp, fr)].t}.`}</p>` : ''}${U.shareRow}</div><div class="stackv gap24">${totalCard('First name total', x.total)}${totalCard('Surname total', y.total)}${x.total && y.total ? totalCard('Full name total', x.total + y.total) : ''}</div></div>`;
}
function plate(v) {
  const s = v.trim(); if (!s) return '<p>Enter a plate such as 1กข 4562, or a house number such as 99/15</p>';
  const parts = [...s.toUpperCase().replace(/[๐-๙]/g, (c) => N.digits(c))].map((c) => [c, /\d/.test(c) ? +c : DD.LETTER_VALUE[c]]).filter((q) => q[1] !== undefined);
  if (!parts.length) return '<p class="err">No numbers or letters found that can be calculated</p>';
  const t = parts.reduce((a, q) => a + q[1], 0), nums = N.digits((s.match(/[\d๐-๙]+(?!.*[\d๐-๙])/) || [''])[0]), ps = Array.from({ length: Math.max(0, nums.length - 1) }, (_, i) => nums.slice(i, i + 2));
  return `<div class="two"><div class="stackv"><div class="letters">${parts.map(([c, n]) => `<span>${c}<small>${n}</small></span>`).join('')}</div>${totalCard('Total', t)}<p>Reduced number ${N.reduce(t) || 0}, energy of ${DD.PLANETS[N.reduce(t)].n}. ${DD.PLANETS[N.reduce(t)].mean}</p>${U.shareRow}</div><div class="stackv gap24">${ps.map((k, i) => pairCard(k, `Pair ${i + 1} of the ending`)).join('')}</div></div>`;
}
function life() {
  const p = U.getProfile(), l = N.life(p), L = DD.LIFE[l], y = A.today().y, bd = N.reduce(p.d, true), B = DD.LIFE[bd];
  return `${U.meLine().replace('class="me"', 'class="me" style="color:#fff;justify-self:start"')}<div class="two"><div class="stackv"><p class="lab">Life path number</p><p class="num" style="font-size:92px">${l}</p><h2>${L[0]}</h2><p>${L[1]}</p><p><b>Love</b> ${L[2]}</p><p><b>Work that suits you</b> ${L[3]}</p>${U.deep(`Number ${l} in depth`, DD.D.num(l), [], true)}${U.shareRow}</div><div class="stackv gap24"><div class="stackv"><h3>Your day of birth gives you talent number ${bd}</h3><p><b>${B[0]}.</b> ${B[1]}</p>${U.deep(`Talent number ${bd} in depth`, DD.D.num(bd))}</div><div class="stackv"><h3>Personal year number</h3>${[y, y + 1, y + 2].map((q) => { const n = N.personalYear(p, q); return `<div class="item"><span class="num">${n}</span><div><b>Year ${q}</b><p>${DD.PYEAR[n]}</p></div></div>`; }).join('')}</div><p class="small soft">Add every digit of the day, month and year, then reduce to one digit. The exceptions are 11, 22 and 33, the master numbers.</p></div></div>`;
}
const INPUT = { phone: `<div class="field" style="max-width:420px"><label for="num-phone">Phone number</label><input id="num-phone" inputmode="tel" maxlength="16" placeholder="08x-xxx-xxxx" autocomplete="off"></div>`, name: `<div class="f2 one" style="max-width:640px"><div class="field"><label for="num-first">First name</label><input id="num-first" maxlength="60" autocomplete="off"></div><div class="field"><label for="num-last">Surname</label><input id="num-last" maxlength="60" autocomplete="off"></div></div>`, plate: `<div class="field" style="max-width:420px"><label for="num-plate">Licence plate or house number</label><input id="num-plate" maxlength="20" autocomplete="off"></div>`, life: '' };
const EX = { phone: ['081 555 1742'], name: ['Somchai', 'Jaidee'], plate: ['1กข 4565'] };
const IDS = { phone: ['num-phone'], name: ['num-first', 'num-last'], plate: ['num-plate'], life: [] }, FN = { phone, name: nameR, plate, life };
function draw(m) {
  const b = $('#nb', m); b.innerHTML = `${INPUT[tab]}<div id="nr" aria-live="polite"></div>`; b.setAttribute('aria-labelledby', 'tab-' + tab);
  const run = () => { let v = IDS[tab].map((i) => $('#' + i).value.trim()); const ex = v.length && !v.some(Boolean); if (ex) v = EX[tab]; $('#nr').innerHTML = (ex ? `<p class="soft" style="margin-bottom:18px">Example result for ${v.join(' ')}. Type yours above to see your own.</p>` : '') + FN[tab](...v); U.bindShare($('#nr'), 'Numerology', () => `${TABS[tab]}${v.length ? `: ${v.join(' ').trim()}` : ` number ${N.life(U.getProfile())}`}`, () => $('#nr').innerText.replace(/(Save to journal|Saved|Copy reading|Enter my birthday|Edit)/g, '').replace(/\n{2,}/g, '\n').trim()); };
  IDS[tab].forEach((i) => { U.keep(i); $('#' + i).addEventListener('input', run); }); run();
}
DD.pages.numbers = { title: 'Numerology', html: () => U.head('numbers', 'Numerology', 'Check phone, name, plate and birth numbers, with the meaning of every number pair')
  + `<section class="band stackv gap24"><div class="chips" role="tablist" aria-label="Choose what to check">${Object.entries(TABS).map(([k, n]) => `<button class="chip" role="tab" id="tab-${k}" aria-controls="nb" aria-selected="${k === tab}" tabindex="${k === tab ? 0 : -1}">${n}</button>`).join('')}</div><div id="nb" role="tabpanel" class="stackv gap24"></div></section>
  <section class="band pinkb"><details><summary>Table of all 55 number pairs</summary><div class="pairs">${Object.keys(DD.PAIR).sort((a, b) => DD.PAIR[b][0] - DD.PAIR[a][0]).map((k) => pairCard(k, k[0] !== k[1] ? `Total ${k[1]}${k[0]}` : '')).join('')}</div></details></section>`,
mount(m) {
  const ts = $$('[role=tab]', m), go = (b) => { tab = b.id.slice(4); ts.forEach((t) => { t.setAttribute('aria-selected', t === b); t.tabIndex = t === b ? 0 : -1; }); draw(m); };
  ts.forEach((b, i) => { b.onclick = () => go(b); b.onkeydown = (e) => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { const n = ts[(i + k + ts.length) % ts.length]; n.focus(); go(n); } }; }); draw(m);
} };
})();
