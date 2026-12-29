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
  <dl class="facts"><div><dt>ราศีเกิด (อาทิตย์)</dt><dd>${S[c.pos[1].sign].n}</dd></div><div><dt>ราศีจันทร์</dt><dd>${S[c.pos[2].sign].n}</dd></div><div><dt>นักษัตรฤกษ์</dt><dd>${DD.NAK[c.nak]}</dd></div><div><dt>วันทางจันทรคติ</dt><dd>${U.tithiText(c.tithi)}</dd></div><div><dt>วันเกิดทางโหร</dt><dd>${DD.BIRTHDAYS[c.planet].day}</dd></div><div><dt>ธาตุ</dt><dd>${L.el}</dd></div></dl>
  ${U.deep(`${L.n} แบบเจาะลึก`, DD.D.sign(c.base))}<p class="small soft">ตัวเลขในวงล้อคือดาว ๑ อาทิตย์ ๒ จันทร์ ๓ อังคาร ๔ พุธ ๕ พฤหัส ๖ ศุกร์ ๗ เสาร์ ๘ ราหู ๐ มฤตยู${c.known ? ' และ ล คือลัคนา' : ''}</p>${U.shareRow}</div></div></section>
  <section class="band pinkb"><div class="cols">${[['ความรัก', L.love, 6], ['การงาน', L.work, 9], ['การเงิน', L.money, 1], ['สุขภาพ', `จุดที่ควรดูแล: ${L.health}`, 5]].map(([n, t, i]) => `<div class="stackv" style="gap:6px"><h3>${n}</h3><p>${t}</p><p>${i === 6 || i === 9 || i === 1 || i === 5 ? houseLine(houses[i]) : ''}</p></div>`).join('')}</div></section>
  <section class="band stackv gap24"><h2>ดาวแต่ละดวงบอกอะไร</h2><p>เปิดดาวดวงไหนก็ได้เพื่อดูเหตุผลของคำทำนาย</p>${lp ? `<p class="big">${c.known ? 'ลัคนา' : 'ราศีจันทร์'}ของคุณมี${DD.PLANETS[lord].n}เป็นเจ้าเรือน และดาวไปอยู่ในภพ${DD.HOUSES[lp.house].n} ชีวิตจึงวนอยู่กับเรื่อง${U.lst(DD.HOUSES[lp.house].about)} ${DD.D.lord(0, lp.house)}</p>` : ''}
  <div class="cols">${order.map((q) => { const o = c.pos[q], g = dignity(q, o.sign); return `<div class="item">${U.disc(q)}<div><h3>${DD.PLANETS[q].n}ในภพ${DD.HOUSES[o.house].n}</h3><p class="small soft">${S[o.sign].n} ${deg(o.deg)}${o.retro ? ' พักร์ (ถอยหลัง)' : ''}${g ? ` · ${DIG[g][0]}` : ''}</p><p>${DD.PH[q][o.house]}</p>${g ? `<p class="small"><b>${DIG[g][0]}</b> ${DIG[g][1].replace(/\.$/, '')}</p>` : ''}${U.deep('ทำไมจึงเป็นแบบนี้ และใช้อย่างไร', planetDeep(c, q, o, g))}</div></div>`; }).join('')}</div></section>
  <section class="band deepb stackv gap24"><h2>สิบสองภพของคุณ</h2><p>แต่ละภพอ่านสองขั้น เริ่มจากดาวที่อยู่ข้างใน แล้วดูว่าดาวเจ้าเรือนย้ายไปอยู่ภพไหน ขั้นที่สองบอกว่าผลของเรื่องนี้ไปโผล่ที่ไหน</p><div class="pairs">${houses.map((h) => `<div class="stackv" style="gap:4px"><div class="row"><h3>${h.n} <small class="soft">${h.th}</small></h3>${h.in.map(U.disc).join('')}</div><p class="small soft">${h.about}</p><p>${S[h.sign].n} ${h.in.length ? `มี${h.in.map((q) => DD.PLANETS[q].n).join(' ')}` : `ไม่มีดาวสถิต ดูดาว${DD.PLANETS[S[h.sign].lord].n}เจ้าเรือน ซึ่งอยู่ภพ${DD.HOUSES[c.pos[S[h.sign].lord].house].n}`}</p><p>${S[h.sign].lord === undefined ? '' : DD.D.lord(h.i, c.pos[S[h.sign].lord].house)}</p></div>`).join('')}</div></section>
  <section class="band"><div class="two"><div class="stackv"><h2>ดาวที่แข็งแรงและดาวที่ต้องฝึก</h2>${digs.length ? digs.map(([q, g]) => `<div class="item">${U.disc(q)}<p><b>${DD.PLANETS[q].n} ${DIG[g][0].toLowerCase()}</b> ดูแลเรื่อง${DD.PLANETS[q].mean} ${DIG[g][1]}</p></div>`).join('') : '<p>ไม่มีดาวในตำแหน่งเกษตร อุจ ประ หรือนิจ ดวงค่อนข้างสมดุล ผลขึ้นกับภพที่ดาวอยู่</p>'}</div>
  <div class="stackv"><h2>ราศีที่เข้ากัน</h2><p class="big">${L.good}</p><p>เป็นแนวทางเบื้องต้นเท่านั้น ถ้าจะเทียบสองคนให้ละเอียด ใช้หน้าดวงสมพงษ์</p>${U.src('bphs', 'thaksa')}<div class="row"><a class="btn" href="#match">ดูดวงสมพงษ์</a><a class="btn line" href="#about">คำนวณอย่างไร</a></div></div></div></section>`;
}
const TONEP = { 1: 'ศักดิ์ศรีและการนำ', 2: 'ความรู้สึกและการดูแล', 3: 'แรงขับและความกล้า', 4: 'คำพูดและการเรียนรู้', 5: 'ปัญญาและการเติบโต', 6: 'ความสุขและรสนิยม', 7: 'ความอดทนและหน้าที่', 8: 'ความอยากและสิ่งที่ไม่ธรรมดา', 0: 'ความประหลาดใจและการเปลี่ยนแปลง' };
const USEP = { 1: 'รับบทที่คนมองเห็นในเรื่องนี้ และยอมรับว่าจะมีคนตัดสินคุณ', 2: 'สร้างกิจวัตรเล็ก ๆ ทุกวันรอบเรื่องนี้ ความสม่ำเสมอหล่อเลี้ยงดวงจันทร์', 3: 'ให้มีการแข่งขัน กำหนดเวลา หรืองานที่ใช้แรงกาย', 4: 'เขียน ถาม และเทียบ ข้อตกลงให้ลงกระดาษ', 5: 'เรียนให้จริงจัง แล้วสอนสิ่งที่ได้เรียน', 6: 'ทำให้สวยและน่าอยู่ และตั้งงบไว้', 7: 'ให้เวลาเป็นปี ไม่ใช่สัปดาห์ กันเวลาประจำไว้ให้เรื่องนี้', 8: 'ลองทางที่ไม่ธรรมดา แต่ตรวจข้อเท็จจริงสองรอบก่อนกระโดด', 0: 'เผื่อที่ให้ทดลอง และเลี่ยงแผนยาวที่แข็งเกินไป' };
function planetDeep(c, q, o, g) {
  const mates = [1, 2, 3, 4, 5, 6, 7, 8, 0].filter((x) => x !== q && c.pos[x].house === o.house), opp = [1, 2, 3, 4, 5, 6, 7, 8, 0].filter((x) => c.pos[x].house === (o.house + 6) % 12), s = DD.SIGNS[o.sign], r = q ? A.taksaRole(c.planet, q) : null;
  return [['เหตุผล', `${DD.PLANETS[q].n}แทนเรื่อง${U.lst(DD.PLANETS[q].mean)} ส่วนภพ${DD.HOUSES[o.house].n}เป็นเรื่องของ${U.lst(DD.HOUSES[o.house].about)} รวมกันแล้วหมายถึง${TONEP[q]}ในชีวิตด้านนี้`],
    ['ลีลา', `${s.n}มีลักษณะ${s.key.toLowerCase().replace(/\.$/, '')} ดาวจึงทำงานในลีลานั้น${o.retro ? ' ดาวเดินถอยหลัง ผลจึงมาหลังการมองครั้งที่สองหรือความพยายามครั้งที่สอง' : ''}`],
    r !== null && ['ตำแหน่งทักษา', `${DD.ROLES[r].n} ${DD.THAKSA[q][r]}`],
    mates.length && ['อยู่ภพเดียวกับ', `${mates.map((x) => DD.PLANETS[x].n).join('และ')} จึงผสมกับ${mates.map((x) => TONEP[x]).join(' และ')}`],
    opp.length && ['ฝั่งตรงข้าม', `${opp.map((x) => DD.PLANETS[x].n).join('และ')}ในภพ${DD.HOUSES[(o.house + 6) % 12].n} ฝั่งนั้นดึงกลับ รักษาสมดุลของทั้งสองเรื่อง`],
    ['ใช้ให้เป็น', g === 'nij' || g === 'pra' ? 'ฝึกอย่างตั้งใจ ก้าวเล็ก ๆ มีครู และไม่รีบ สิ่งที่เรียนช้ามักอยู่นาน' : USEP[q]]];
}
const houseLine = (h) => h.in.length ? `ภพ${h.n.toLowerCase()}ของคุณมี${h.in.map((q) => DD.PLANETS[q].n).join(' และ')}: ${DD.PH[h.in[0]][h.i]}` : `ภพ${h.n.toLowerCase()}ของคุณอยู่ราศี${DD.SIGNS[h.sign].n}: ${DD.SIGNS[h.sign].key.toLowerCase()}`;
function mount(m) {
  const p = U.getProfile(), c = A.chart(p), L = DD.SIGNS[c.base];
  U.bindShare(m, 'ผูกดวง', () => `${c.known ? 'ลัคนา' : 'ราศีจันทร์'} ${L.n}: เกิด ${U.thDate(p)}`, () => `${L.self}\nความรัก: ${L.love}\nการงาน: ${L.work}\nการเงิน: ${L.money}\n` + A.PLANETS.map((q) => `${DD.PLANETS[q].n} ราศี${DD.SIGNS[c.pos[q].sign].n} ภพ${DD.HOUSES[c.pos[q].house].n}: ${DD.PH[q][c.pos[q].house]}`).join('\n'));
}
DD.pages.chart = { title: 'ผูกดวงชะตา', html, mount };
})();
