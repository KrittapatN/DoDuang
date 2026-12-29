(function () {
const DD = window.DD, A = DD.astro, U = DD.ui, N = DD.num, { $, $$, esc } = U;
let tab = 'phone';
const TABS = { phone: 'เบอร์โทรศัพท์', name: 'ชื่อและนามสกุล', plate: 'ทะเบียนรถและบ้านเลขที่', life: 'เลขวันเกิด' };
const word = (s) => ({ 3: 'ดีมาก', 2: 'ดี', 1: 'ค่อนข้างดี', 0: 'กลาง ๆ', '-1': 'ควรระวัง', '-2': 'หนัก', '-3': 'ควรเลี่ยง' })[s];
const pairCard = (k, note) => { const [a, b] = [+k[0], +k[1]], P = DD.PAIR[N.pairKey(a, b)]; return `<div class="item"><span class="num">${k}</span><div><b>${P[1]}</b><span class="small soft">${note ? note + ' · ' : ''}${word(P[0])}</span><p>${P[2]}</p></div></div>`; };
function totalCard(label, t) {
  if (!t) return '';
  if (t < 10) return `<div class="item"><span class="num">${t}</span><div><b>${label}</b><p>พลังดาว${DD.PLANETS[t].n}: ${DD.PLANETS[t].mean}</p></div></div>`;
  const P = N.read(t); return `<div class="item"><span class="num">${t}</span><div><b>${label}: ${P[1]}</b><span class="small soft">${word(P[0])}${t > 99 ? ` · อ่านจาก ${U.pad(t % 100)}` : ''}</span><p>${P[2]}</p></div></div>`;
}
function phone(v) {
  const d = N.digits(v); if (!d) return '<p>ใส่เบอร์โทรศัพท์ 9 หรือ 10 หลัก ระบบอ่านคู่เลขเจ็ดหลักท้ายซึ่งมีผลมากที่สุด</p>';
  if (d.length < 9 || d.length > 10) return `<p class="err">ใส่มา ${d.length} หลัก เบอร์ไทยมี 9 หรือ 10 หลัก ไม่ต้องใส่ +66</p>`;
  const t = d.slice(-7), pairs = Array.from({ length: 6 }, (_, i) => t.slice(i, i + 2)), sc = pairs.map((k) => DD.PAIR[N.pairKey(+k[0], +k[1])][0]);
  const raw = sc.reduce((a, s, i) => a + s * (i === 5 ? 2 : 1), 0), pc = Math.round(((raw + 21) / 42) * 100), sum = N.sum(d);
  const best = [...pairs].sort((a, b) => DD.PAIR[N.pairKey(+b[0], +b[1])][0] - DD.PAIR[N.pairKey(+a[0], +a[1])][0])[0], bp = DD.PAIR[N.pairKey(+best[0], +best[1])];
  const g = pc >= 80 ? 'เบอร์ดีมาก' : pc >= 65 ? 'เบอร์ดี' : pc >= 48 ? 'เบอร์ปานกลาง' : 'เบอร์ที่ควรระวัง', bad = sc.filter((s) => s < 0).length;
  return `<div class="two l"><div class="deepb stackv" style="padding:26px;border-radius:16px"><p class="lab">คะแนนรวม</p><p class="score">${pc}</p><h3>${g}</h3><p>คู่ที่แรงที่สุดคือ ${best} ${bp[1][0].toLowerCase()}${bp[1].slice(1)} ${bad ? `มีคู่ที่ต้องระวัง ${bad} คู่` : 'ไม่มีคู่เลขลบเลย'}</p><p class="small soft">คู่สุดท้ายนับสองเท่า</p>${U.shareRow}</div><div class="stackv gap24">${totalCard('ผลรวมทั้งเบอร์', sum)}<div class="pairs">${pairs.map((k, i) => pairCard(k, i === 5 ? 'คู่ท้าย' : `คู่ที่ ${i + 1}`)).join('')}</div></div></div>`;
}
function nameR(a, b) {
  const x = N.name(a), y = N.name(b); if (!x.total && !y.total) return '<p>ใส่ชื่อจริงภาษาไทยหรืออังกฤษ ไม่ต้องใส่คำนำหน้า</p>';
  const bp = A.birthPlanet(U.getProfile(), U.getProfile().time), kala = A.TAKSA[(A.TAKSA.indexOf(bp) + 7) % 8], set = kala === 1 ? 'ะัาำิีึืุูเแโใไๅ' : DD.LETTERS[kala], isBad = (c) => set.includes(c);
  const hits = [...new Set([...x.parts, ...y.parts].map((q) => q[0]).filter(isBad))], first = [...a].find((c) => /[ก-ฮ]/.test(c)), fr = first && A.TAKSA.find((q) => q !== 1 && DD.LETTERS[q].includes(first));
  const row = (t, q) => q.parts.length ? `<div class="stackv" style="gap:8px"><b>${t} รวม ${q.total}</b><div class="letters">${q.parts.map(([c, v]) => `<span class="${isBad(c) ? 'bad' : ''}">${/[ัิ-ฺ็-๎]/.test(c) ? '◌' + c : c}<small>${v}</small></span>`).join('')}</div></div>` : '';
  return `<div class="two"><div class="stackv gap24">${row('ชื่อ', x)}${row('นามสกุล', y)}<p>${hits.length ? `<b>พบอักษรกาลกิณีของคนเกิด${DD.BIRTHDAYS[bp].day}</b> ได้แก่ ${hits.map((c) => (/[ัิ-ฺ็-๎]/.test(c) ? '◌' + c : c)).join(' ')} บางสำนักถือเฉพาะชื่อตัว ไม่ถือนามสกุล` : `<b>ไม่มีอักษรกาลกิณี</b> สำหรับคนเกิด${DD.BIRTHDAYS[bp].day}`}</p>${fr ? `<p>อักษรนำ <b>${first}</b> เป็น<b>${DD.ROLES[A.taksaRole(bp, fr)].n}</b> ${A.taksaRole(bp, fr) === 7 ? ' ตามตำราไม่นิยมใช้ขึ้นต้นชื่อ' : ` เด่นเรื่อง${DD.ROLES[A.taksaRole(bp, fr)].t}`}</p>` : ''}${U.shareRow}</div><div class="stackv gap24">${totalCard('ผลรวมชื่อ', x.total)}${totalCard('ผลรวมนามสกุล', y.total)}${x.total && y.total ? totalCard('ผลรวมชื่อและนามสกุล', x.total + y.total) : ''}</div></div>`;
}
function plate(v) {
  const s = v.trim(); if (!s) return '<p>ใส่ทะเบียน เช่น 1กข 4562 หรือบ้านเลขที่ เช่น 99/15</p>';
  const parts = [...s.toUpperCase().replace(/[๐-๙]/g, (c) => N.digits(c))].map((c) => [c, /\d/.test(c) ? +c : DD.LETTER_VALUE[c]]).filter((q) => q[1] !== undefined);
  if (!parts.length) return '<p class="err">ไม่พบตัวเลขหรือตัวอักษรที่คำนวณได้</p>';
  const t = parts.reduce((a, q) => a + q[1], 0), nums = N.digits((s.match(/[\d๐-๙]+(?!.*[\d๐-๙])/) || [''])[0]), ps = Array.from({ length: Math.max(0, nums.length - 1) }, (_, i) => nums.slice(i, i + 2));
  return `<div class="two"><div class="stackv"><div class="letters">${parts.map(([c, n]) => `<span>${c}<small>${n}</small></span>`).join('')}</div>${totalCard('ผลรวม', t)}<p>เลขลดรูปคือ ${N.reduce(t) || 0} พลังดาว${DD.PLANETS[N.reduce(t)].n} ${DD.PLANETS[N.reduce(t)].mean}</p>${U.shareRow}</div><div class="stackv gap24">${ps.map((k, i) => pairCard(k, `คู่ที่ ${i + 1} ของเลขท้าย`)).join('')}</div></div>`;
}
function life() {
  const p = U.getProfile(), l = N.life(p), L = DD.LIFE[l], y = A.today().y, bd = N.reduce(p.d, true), B = DD.LIFE[bd];
  return `${U.meLine().replace('class="me"', 'class="me" style="color:#fff;justify-self:start"')}<div class="two"><div class="stackv"><p class="lab">เลขเส้นทางชีวิต</p><p class="num" style="font-size:92px">${l}</p><h2>${L[0]}</h2><p>${L[1]}</p><p><b>ความรัก</b> ${L[2]}</p><p><b>งานที่เหมาะ</b> ${L[3]}</p>${U.deep(`เลข ${l} แบบเจาะลึก`, DD.D.num(l), [], true)}${U.shareRow}</div><div class="stackv gap24"><div class="stackv"><h3>วันที่เกิดให้เลขพรสวรรค์ ${bd}</h3><p><b>${B[0]}</b> ${B[1]}</p>${U.deep(`เลขพรสวรรค์ ${bd} แบบเจาะลึก`, DD.D.num(bd))}</div><div class="stackv"><h3>เลขปีส่วนตัว</h3>${[y, y + 1, y + 2].map((q) => { const n = N.personalYear(p, q); return `<div class="item"><span class="num">${n}</span><div><b>ปีที่ ${q}</b><p>${DD.PYEAR[n]}</p></div></div>`; }).join('')}</div><p class="small soft">บวกเลขทุกตัวของวัน เดือน และปีเกิด แล้วลดให้เหลือหลักเดียว ยกเว้น 11, 22 และ 33 ซึ่งเป็นเลขมาสเตอร์</p></div></div>`;
}
const INPUT = { phone: `<div class="field" style="max-width:420px"><label for="num-phone">เบอร์โทรศัพท์</label><input id="num-phone" inputmode="tel" maxlength="16" placeholder="08x-xxx-xxxx" autocomplete="off"></div>`, name: `<div class="f2 one" style="max-width:640px"><div class="field"><label for="num-first">ชื่อจริง</label><input id="num-first" maxlength="60" autocomplete="off"></div><div class="field"><label for="num-last">นามสกุล</label><input id="num-last" maxlength="60" autocomplete="off"></div></div>`, plate: `<div class="field" style="max-width:420px"><label for="num-plate">ทะเบียนรถหรือบ้านเลขที่</label><input id="num-plate" maxlength="20" autocomplete="off"></div>`, life: '' };
const EX = { phone: ['081 555 1742'], name: ['สมชาย', 'ใจดี'], plate: ['1กข 4565'] };
const IDS = { phone: ['num-phone'], name: ['num-first', 'num-last'], plate: ['num-plate'], life: [] }, FN = { phone, name: nameR, plate, life };
function draw(m) {
  const b = $('#nb', m); b.innerHTML = `${INPUT[tab]}<div id="nr" aria-live="polite"></div>`; b.setAttribute('aria-labelledby', 'tab-' + tab);
  const run = () => { let v = IDS[tab].map((i) => $('#' + i).value.trim()); const ex = v.length && !v.some(Boolean); if (ex) v = EX[tab]; $('#nr').innerHTML = (ex ? `<p class="soft" style="margin-bottom:18px">ตัวอย่างผลของ ${v.join(' ')} พิมพ์ของคุณด้านบนเพื่อดูผลจริง</p>` : '') + FN[tab](...v); U.bindShare($('#nr'), 'เลขศาสตร์', () => `${TABS[tab]}${v.length ? `: ${v.join(' ').trim()}` : ` เลข ${N.life(U.getProfile())}`}`, () => $('#nr').innerText.replace(/(บันทึกลงสมุดดวง|บันทึกแล้ว|คัดลอกคำทำนาย|ใส่วันเกิดของฉัน|แก้ไข)/g, '').replace(/\n{2,}/g, '\n').trim()); };
  IDS[tab].forEach((i) => { U.keep(i); $('#' + i).addEventListener('input', run); }); run();
}
DD.pages.numbers = { title: 'เลขศาสตร์', html: () => U.head('numbers', 'เลขศาสตร์', 'ตรวจเบอร์ ชื่อ ทะเบียน และเลขวันเกิด อ่านความหมายคู่เลขครบทุกคู่')
  + `<section class="band stackv gap24"><div class="chips" role="tablist" aria-label="เลือกสิ่งที่จะตรวจ">${Object.entries(TABS).map(([k, n]) => `<button class="chip" role="tab" id="tab-${k}" aria-controls="nb" aria-selected="${k === tab}" tabindex="${k === tab ? 0 : -1}">${n}</button>`).join('')}</div><div id="nb" role="tabpanel" class="stackv gap24"></div></section>
  <section class="band pinkb"><details><summary>ตารางความหมายคู่เลขทั้งหมด 55 คู่</summary><div class="pairs">${Object.keys(DD.PAIR).sort((a, b) => DD.PAIR[b][0] - DD.PAIR[a][0]).map((k) => pairCard(k, k[0] !== k[1] ? `รวม ${k[1]}${k[0]}` : '')).join('')}</div></details></section>`,
mount(m) {
  const ts = $$('[role=tab]', m), go = (b) => { tab = b.id.slice(4); ts.forEach((t) => { t.setAttribute('aria-selected', t === b); t.tabIndex = t === b ? 0 : -1; }); draw(m); };
  ts.forEach((b, i) => { b.onclick = () => go(b); b.onkeydown = (e) => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { const n = ts[(i + k + ts.length) % ts.length]; n.focus(); go(n); } }; }); draw(m);
} };
})();
