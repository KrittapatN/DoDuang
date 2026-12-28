(function () {
const DD = window.DD, A = DD.astro, U = DD.ui;
const EXALT = { 1: 0, 2: 1, 3: 9, 4: 5, 5: 3, 6: 11, 7: 6, 8: 7 };
const DIG = { kaset: ['เกษตร', 'อยู่บ้านตัวเอง มั่นคง ให้ผลเต็มที่'], uj: ['อุจ', 'สูงส่ง ให้ผลเด่นเป็นพิเศษ'], pra: ['ประ', 'อยู่ตรงข้ามบ้าน ต้องปรับตัวและออกแรงมากขึ้น'], nij: ['นิจ', 'อ่อนกำลัง เรียนรู้จากเรื่องนี้มากกว่าคนอื่น'] };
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
  return U.head('chart', 'ผูกดวงชะตา', 'ลัคนา ราศี และดาวเก้าดวงในสิบสองภพ คำนวณแบบนิรายนะจากตำแหน่งดาวจริงตอนคุณเกิด', true)
  + `<section class="band"><div class="two"><div>${DD.art.wheel({ pos: c.pos, asc: c.asc, base: c.base, el: c.tithi.el, label: `ผังดวงชะตา ${c.known ? 'ลัคนาราศี' + L.n : 'จันทร์ราศี' + L.n}` })}</div>
  <div class="stackv"><h2>${c.known ? `ลัคนาราศี${L.n}` : `ราศีจันทร์คือ${L.n}`}</h2>${c.known ? '' : '<p><b>ยังไม่มีเวลาเกิด</b> จึงใช้ราศีจันทร์เป็นภพแรกแทนลัคนา และคิดตำแหน่งดาวตอนเที่ยงวัน</p>'}
  <p class="big">${L.key}</p><p>${L.self}</p>
  <dl class="facts"><div><dt>ราศีอาทิตย์</dt><dd>${S[c.pos[1].sign].n}</dd></div><div><dt>ราศีจันทร์</dt><dd>${S[c.pos[2].sign].n}</dd></div><div><dt>นักษัตรฤกษ์</dt><dd>${DD.NAK[c.nak]}</dd></div><div><dt>ดิถี</dt><dd>${U.tithiText(c.tithi)}</dd></div><div><dt>วันทางโหร</dt><dd>${DD.BIRTHDAYS[c.planet].day.replace('วัน', '')}</dd></div><div><dt>ธาตุ</dt><dd>${L.el}</dd></div></dl>
  <p class="small soft">เลขในวงคือดาว: ๑ อาทิตย์ ๒ จันทร์ ๓ อังคาร ๔ พุธ ๕ พฤหัสบดี ๖ ศุกร์ ๗ เสาร์ ๘ ราหู ๐ มฤตยู${c.known ? ' และ ล คือลัคนา' : ''}</p>${U.shareRow}</div></div></section>
  <section class="band pinkb"><div class="cols">${[['ความรัก', L.love, 6], ['การงาน', L.work, 9], ['การเงิน', L.money, 1], ['สุขภาพ', `จุดที่ควรดูแล: ${L.health}`, 5]].map(([n, t, i]) => `<div class="stackv" style="gap:6px"><h3>${n}</h3><p>${t}</p><p>${i === 6 || i === 9 || i === 1 || i === 5 ? houseLine(houses[i]) : ''}</p></div>`).join('')}</div></section>
  <section class="band stackv gap24"><h2>ดาวแต่ละดวงบอกอะไร</h2>${lp ? `<p class="big">ดาวเจ้าเรือน${c.known ? 'ลัคนา' : 'ราศีจันทร์'}คือ${DD.PLANETS[lord].n} อยู่ภพ${DD.HOUSES[lp.house].n} ชีวิตจึงหมุนรอบเรื่อง${DD.HOUSES[lp.house].about}</p>` : ''}
  <div class="cols">${order.map((q) => { const o = c.pos[q], g = dignity(q, o.sign); return `<div class="item">${U.disc(q)}<div><h3>${DD.PLANETS[q].n}ในภพ${DD.HOUSES[o.house].n}</h3><p class="small soft">ราศี${S[o.sign].n} ${deg(o.deg)}${o.retro ? ' พักร์ (ถอยหลัง)' : ''}${g ? ` · ${DIG[g][0]}` : ''}</p><p>${DD.PH[q][o.house]}</p>${g ? `<p class="small"><b>${DIG[g][0]}</b> ${DIG[g][1]}</p>` : ''}</div></div>`; }).join('')}</div></section>
  <section class="band deepb stackv gap24"><h2>สิบสองภพของคุณ</h2><div class="pairs">${houses.map((h) => `<div class="stackv" style="gap:4px"><div class="row"><h3>${h.n}</h3>${h.in.map(U.disc).join('')}</div><p class="small soft">${h.about}</p><p>ราศี${S[h.sign].n} ${h.in.length ? `มี${h.in.map((q) => DD.PLANETS[q].n).join(' ')}` : `ไม่มีดาวสถิต ดูดาว${DD.PLANETS[S[h.sign].lord].n}เจ้าเรือน ซึ่งอยู่ภพ${DD.HOUSES[c.pos[S[h.sign].lord].house].n}`}</p></div>`).join('')}</div></section>
  <section class="band"><div class="two"><div class="stackv"><h2>ดาวเด่นและดาวที่ต้องฝึก</h2>${digs.length ? digs.map(([q, g]) => `<div class="item">${U.disc(q)}<p><b>${DD.PLANETS[q].n}${DIG[g][0]}</b> เรื่อง${DD.PLANETS[q].mean} ${DIG[g][1]}</p></div>`).join('') : '<p>ไม่มีดาวในตำแหน่งเกษตร อุจ ประ หรือนิจ ดวงค่อนข้างสมดุล ผลขึ้นกับภพที่ดาวอยู่</p>'}</div>
  <div class="stackv"><h2>ราศีที่เข้ากันได้</h2><p class="big">${L.good}</p><p>ใช้เป็นแนวทางเบื้องต้น ถ้าต้องการเทียบสองคนอย่างละเอียดให้ใช้หน้าดวงสมพงษ์</p><div class="row"><a class="btn" href="#match">ดูดวงสมพงษ์</a><a class="btn line" href="#about">วิธีคำนวณ</a></div></div></div></section>`;
}
const houseLine = (h) => h.in.length ? `ภพ${h.n}มี${h.in.map((q) => DD.PLANETS[q].n).join(' ')}: ${DD.PH[h.in[0]][h.i]}` : `ภพ${h.n}อยู่ราศี${DD.SIGNS[h.sign].n} มีลักษณะ${DD.SIGNS[h.sign].key}`;
function mount(m) {
  const p = U.getProfile(), c = A.chart(p), L = DD.SIGNS[c.base];
  U.bindShare(m, 'ผูกดวง', () => `${c.known ? 'ลัคนา' : 'ราศีจันทร์'} ${L.n}: เกิด ${U.thDate(p)}`, () => `${L.self}\nความรัก: ${L.love}\nการงาน: ${L.work}\nการเงิน: ${L.money}\n` + A.PLANETS.map((q) => `${DD.PLANETS[q].n} ราศี${DD.SIGNS[c.pos[q].sign].n} ภพ${DD.HOUSES[c.pos[q].house].n}: ${DD.PH[q][c.pos[q].house]}`).join('\n'));
}
DD.pages.chart = { title: 'ผูกดวงชะตา', html, mount };
})();
