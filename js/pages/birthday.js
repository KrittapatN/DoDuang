(function () {
const DD = window.DD, A = DD.astro, U = DD.ui, { $, $$ } = U;
let sel = null;
const ORDER = [1, 2, 3, 4, 8, 5, 6, 7], DIR = { 8: 'ตะวันตกเฉียงเหนือ', 6: 'เหนือ', 1: 'ตะวันออกเฉียงเหนือ', 5: 'ตะวันตก', 2: 'ตะวันออก', 7: 'ตะวันตกเฉียงใต้', 4: 'ใต้', 3: 'ตะวันออกเฉียงใต้' };
function body(b) {
  const D = DD.BIRTHDAYS[b], role = (r) => A.TAKSA[(A.TAKSA.indexOf(b) + r) % 8], P = DD.PLANETS;
  const pals = (k) => DD.PAIRS[k].filter((s) => s.includes(b)).map((s) => +s.replace(b, '')).map((q) => DD.BIRTHDAYS[q].day).join(' และ ') || 'ไม่มี';
  return `<section class="band"><div class="two"><div class="stackv"><div class="row">${U.disc(b)}<h2>คนเกิด${D.day}</h2></div><p>${D.self}</p><p><b>จุดแข็ง</b> ${D.strong}</p><p><b>จุดที่ควรระวัง</b> ${D.weak}</p><p><b>ความรัก</b> ${D.love}</p><p><b>อาชีพที่เหมาะ</b> ${D.work}</p><p><b>การเงิน</b> ${D.money}</p></div>
  <div class="stackv"><h2>ทักษา ๘ ทิศ</h2><div class="taksa">${[8, 6, 1, 5, null, 2, 7, 4, 3].map((q) => { if (q === null) return '<div><b>ทิศเหนือ<br>อยู่ด้านบน</b></div>'; const r = A.taksaRole(b, q); return `<div class="${r === 7 ? 'bad' : ''}" style="background:${P[q].c};color:${P[q].ink}"><b>${DD.ROLES[r].n}</b><span>${P[q].n}</span></div>`; }).join('')}</div><p class="small soft">ช่องเส้นประคือกาลกิณี ควรเลี่ยงทั้งสี อักษร และทิศ</p></div></div></section>
  <section class="band pinkb stackv gap24"><h2>สี อักษร และทิศ</h2><div class="scroll"><table class="stack"><thead><tr><th>ทักษา</th><th>เด่นเรื่อง</th><th>สี</th><th>อักษร</th><th>ทิศ</th></tr></thead><tbody>${DD.ROLES.map((r, i) => { const q = role(i); return `<tr class="${i === 3 ? 'on' : ''}"><td><b>${r.n}</b></td><td data-l="เด่นเรื่อง">${r.t}</td><td data-l="สี"><span class="row"><span class="sw" style="background:${P[q].c}"></span>${P[q].color}</span></td><td data-l="อักษร">${[...DD.LETTERS[q]].length > 9 ? DD.LETTERS[q] : [...DD.LETTERS[q]].join(' ')}</td><td data-l="ทิศ">${DIR[q]}</td></tr>`; }).join('')}</tbody></table></div><p>ตั้งชื่อควรขึ้นต้นด้วยอักษรเดช ศรี หรือมนตรี และไม่มีอักษรกาลกิณี ตรวจชื่อของคุณได้ที่หน้า <a href="#numbers">เลขศาสตร์</a></p></section>
  <section class="band"><div class="two"><div class="stackv"><h2>พระประจำวัน</h2><p class="big">${D.buddha}</p><p>กำลังพระเคราะห์ ${D.chant} นิยมสวดบทประจำวัน ${D.chant} จบ หรือทำทานเป็นจำนวน ${D.chant}</p></div>
  <div class="stackv"><h2>เข้ากับคนวันไหน</h2><p><b>คู่มิตร</b> ${pals('mit')}</p><p><b>คู่สมพล</b> ${pals('power')}</p><p><b>คู่ธาตุ</b> ${pals('el')}</p><p><b>คู่ที่ต้องปรับตัว</b> ${pals('foe')}</p></div></div></section>`;
}
function dasa(p, b) {
  const per = A.taksaPeriods(b), age = A.ageAt(p, A.today()), cyc = age % 108, base = Math.floor(age / 108) * 108, P = DD.PLANETS, yr = (a) => Math.floor(p.y + 543 + (p.m - 1) / 12 + a);
  return `<section class="band deepb stackv gap24"><h2>ดาวเสวยอายุตลอดชีวิต</h2><p>มหาทักษาแบ่งชีวิตเป็นแปดช่วง รวม 108 ปี ตอนนี้คุณอายุ ${A.fullAge(p, A.today())} ปี</p>
  <div class="life" aria-hidden="true">${per.map((q) => `<span class="${cyc >= q.from && cyc < q.to ? 'now' : ''}" style="width:${((q.to - q.from) / 108) * 100}%;background:${P[q.p].c};color:${P[q.p].ink}">${P[q.p].num}</span>`).join('')}</div>
  <div>${per.map((q) => { const now = cyc >= q.from && cyc < q.to; return `<details ${now ? 'open' : ''}><summary>ดาว${P[q.p].n} อายุ ${base + q.from}–${base + q.to} ปี (พ.ศ. ${yr(base + q.from)}–${yr(base + q.to)})${now ? ' · ช่วงปัจจุบัน' : ''}</summary><div><p>${DD.DASA[q.p]}</p><p class="small">ดาวแทรก: ${q.subs.map((s) => { const on = now && cyc >= s.from && cyc < s.to; return `${on ? '<b>' : ''}${P[s.p].n} ถึงอายุ ${(base + s.to).toFixed(1)}${on ? ' (ตอนนี้)</b>' : ''}`; }).join(' · ')}</p></div></details>`; }).join('')}</div></section>`;
}
DD.pages.birthday = { title: 'ดวงตามวันเกิด', html() {
  const p = U.getProfile(), mine = A.birthPlanet(p, p.time); sel = mine;
  return U.head('birthday', 'ดวงตามวันเกิด', 'ทักษา สีและอักษรมงคล พระประจำวัน และดาวที่กำลังเสวยอายุ', true)
  + `<section class="band" style="padding-bottom:0"><div class="chips" role="group" aria-label="เลือกวันเกิด">${ORDER.map((b) => `<button class="chip" data-b="${b}" aria-pressed="${b === mine}">${DD.BIRTHDAYS[b].day.replace('วัน', '')}</button>`).join('')}</div>${!p.time && A.weekday(p) === 3 ? '<p style="margin-top:12px">คุณเกิดวันพุธแต่ไม่ได้ใส่เวลา ระบบนับเป็นพุธกลางวัน ถ้าเกิดหลัง 18:00 น. ให้เลือกพุธกลางคืน</p>' : ''}</section><div id="bd">${body(mine)}</div>${dasa(p, mine)}`;
}, mount(m) { const bs = $$('[data-b]', m); bs.forEach((b) => (b.onclick = () => { sel = +b.dataset.b; U.press(bs, b); $('#bd').innerHTML = body(sel); })); } };
})();
