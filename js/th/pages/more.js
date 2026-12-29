(function () {
const DD = window.DD, A = DD.astro, U = DD.ui, { $, $$, esc } = U;

/* ===== the 12 signs ===== */
const signBody = (i) => { const s = DD.SIGNS[i], L = DD.PLANETS[s.lord]; return `<div class="two"><div class="stackv"><h2>${s.n}</h2><p class="soft">${s.sym} · ${s.el} · ดาวเจ้าเรือนคือ${L.n} · ดวงอาทิตย์อยู่ที่นี่ราว ${s.dates}</p><p class="big">${s.key}</p><p>${s.self}</p></div><div class="stackv"><p><b>ความรัก</b> ${s.love}</p><p><b>การงาน</b> ${s.work}</p><p><b>การเงิน</b> ${s.money}</p><p><b>สุขภาพที่ควรดูแล</b> ${s.health}</p><p><b>เข้ากันดีกับ</b> ${s.good}</p><p><b>สีของดาวเจ้าเรือน</b> ${L.color}</p></div></div>${U.deep(`${s.n} แบบเจาะลึก`, DD.D.sign(i), [], true)}`; };
const now12 = (i) => { const t = A.utc(A.today()), H = (p) => A.mod(Math.floor(A.sidereal(p, t) / 30) - i, 12); return `<div class="two"><div class="stackv"><h2>ช่วงนี้ของราศี${DD.SIGNS[i].n}</h2><p><b>วันนี้: ${DD.MOON[H(2)].h}</b> ${DD.MOON[H(2)].t[1]}</p><p><b>เดือนนี้</b> ${DD.SUN[H(1)]}</p></div><div class="stackv"><p><b>พฤหัสจร</b> ${DD.JUP[H(5)]}</p><p><b>เสาร์จร</b> ${DD.SAT[H(7)]}</p></div></div>`; };
DD.pages.sign = { title: 'ดวง 12 ราศี', html() {
  const c = A.chart(U.getProfile()), i = c.pos[1].sign;
  return U.head('sign', 'ดวง 12 ราศี', 'ราศีแบบไทยใช้ตำแหน่งดาวจริง จึงต่างจากราศีสากลราวหนึ่งราศี', true)
  + `<section class="band stackv gap24"><div class="grid12" role="group" aria-label="เลือกราศี">${DD.SIGNS.map((s, k) => `<button data-s="${k}" aria-pressed="${k === i}">${DD.art.signIcon(k)}${s.n}</button>`).join('')}</div><p>ของคุณ: ราศีอาทิตย์ <b>${DD.SIGNS[i].n}</b> ราศีจันทร์ <b>${DD.SIGNS[c.pos[2].sign].n}</b>${c.known ? ` ลัคนา <b>${DD.SIGNS[c.base].n}</b>` : ''}</p><div id="sb">${signBody(i)}</div></section><section class="band pinkb" id="sn">${now12(i)}</section>`;
}, mount(m) { const bs = $$('[data-s]', m); bs.forEach((b) => (b.onclick = () => { U.press(bs, b); $('#sb').innerHTML = signBody(+b.dataset.s); $('#sn').innerHTML = now12(+b.dataset.s); })); } };

/* ===== animals and clash years ===== */
const EL5 = ['ไม้', 'ไฟ', 'ดิน', 'ทอง', 'น้ำ'];
const elOf = (y) => EL5[Math.floor(A.mod(y - 4, 10) / 2)];
let yr = null, an = null;
const anBody = (i) => { const a = DD.ANIMALS[i], g = (k) => DD.ANIMALS.filter((_, j) => A.animalLinks(i, j).includes(k)).map((x) => x.n).join(' '); return `<div class="two"><div class="stackv"><h2>${a.n}</h2><p>${a.self}</p><p><b>ความรัก</b> ${a.love}</p><p><b>การงาน</b> ${a.work}</p><p><b>การเงิน</b> ${a.money}</p></div><dl class="facts"><div><dt>ธาตุประจำปี</dt><dd>${a.el}</dd></div><div><dt>ซาฮะ</dt><dd>${g('samhap')}</dd></div><div><dt>หลักฮะ</dt><dd>${g('lakhap')}</dd></div><div><dt>ชง</dt><dd>${g('chong')}</dd></div></dl></div>${U.deep(`${a.n} แบบเจาะลึก`, DD.D.animal(i), [], true)}`; };
function clash() {
  const y = A.animalOfYear(yr), K = DD.YEAR_LINKS, rows = DD.ANIMALS.map((a, i) => ({ a, i, L: A.animalLinks(i, y).filter((k) => k !== 'chong' || true) })).map((r) => { const keys = r.L.includes('chong') ? ['chong'] : r.L; return { ...r, keys, s: keys.reduce((t, k) => t + K[k][2], 0) }; }).sort((p, q) => p.s - q.s);
  const c = A.chineseNewYear(yr), e = A.chineseNewYear(yr + 1), bad = rows.filter((r) => r.keys.includes('chong') || r.keys.some((k) => ['kak', 'heng', 'po', 'hai'].includes(k)) && r.s < 0);
  return `<h2>ปีชง ค.ศ. ${yr} ${elOf(yr)} ${DD.ANIMALS[y].n}</h2><p class="big">ชงตรง ${rows.find((r) => r.keys.includes('chong')).a.n} ชงร่วม ${bad.filter((r) => !r.keys.includes('chong')).map((r) => r.a.n).join(' ')}</p><p>นับจากตรุษจีนวันที่ ${U.thDate(c)} ถึงก่อนวันที่ ${U.thDate(e)} ${[2027, 2021, 2015, 2033].includes(yr) ? 'แต่ละสำนักนับปีชงร่วมไม่ตรงกัน บางแห่งใช้มะโรงแทนชวด เพราะนับกลุ่มธาตุดิน' : 'บางสำนักนับปีชงร่วมต่างจากนี้'}</p>
  <table class="stack"><thead><tr><th>ปีเกิด</th><th>ความสัมพันธ์</th><th>คำแนะนำ</th></tr></thead><tbody>${rows.map((r) => `<tr class="${r.i === an ? 'on' : ''}"><td><b>${r.a.n}</b></td><td data-l="ความสัมพันธ์">${r.keys.map((k) => K[k][0]).join(' ') || 'ปกติ'}</td><td data-l="คำแนะนำ">${r.keys.map((k) => K[k][1].replace(/\.$/, '')).join(' ') || 'ไม่ชงและไม่ใช่คู่สมพงษ์ เดินตามแผนปกติ'}</td></tr>`).join('')}</tbody></table>`;
}
DD.pages.animal = { title: 'ปีนักษัตรและปีชง', html() {
  const p = U.getProfile(), t = A.today(), cy = A.chineseYear(p), c0 = A.chineseYear(t); an = A.animalOfYear(cy);
  if (yr === null) yr = A.serial(A.chineseNewYear(c0 + 1)) - A.serial(t) < 90 ? c0 + 1 : c0;
  return U.head('animal', 'ปีนักษัตรและปีชง', 'นักษัตรนับตามตรุษจีนจริงของแต่ละปี เลือกดูปีชงได้ทุกปี', true)
  + `<section class="band stackv gap24"><p class="big">คุณเกิดปี${DD.ANIMALS[an].n} ธาตุ${elOf(cy)}${cy !== p.y ? ` เพราะเกิดก่อนตรุษจีน ${U.thDate(A.chineseNewYear(p.y))}` : ''}</p><div class="grid12" role="group" aria-label="เลือกนักษัตร">${DD.ANIMALS.map((a, i) => `<button data-n="${i}" aria-pressed="${i === an}">${a.n}</button>`).join('')}</div><div id="ab">${anBody(an)}</div></section>
  <section class="band pinkb stackv gap24"><div class="field" style="max-width:260px"><label for="yr">ดูปีชงของปี</label><select id="yr">${Array.from({ length: 14 }, (_, i) => c0 - 1 + i).map((y) => `<option value="${y}" ${y === yr ? 'selected' : ''}>${y} ${DD.ANIMALS[A.animalOfYear(y)].n}</option>`).join('')}</select></div><div id="cl" class="stackv" aria-live="polite">${clash()}</div></section>
  <section class="band"><div class="two"><div class="stackv"><h2>รับมือปีชง</h2><p>ครอบครัวไทยเชื้อสายจีนนิยมไหว้เทพไท้ส่วยหลังตรุษจีน ทำบุญ บริจาคเลือด และให้ตามกำลัง ไม่จำเป็นต้องจ่ายแพง</p></div><div class="stackv"><h2>ใช้ได้ทุกปี</h2><p>ตรวจสุขภาพประจำปี ทบทวนประกัน มีเงินสำรองฉุกเฉิน ขับรถระวัง และเลื่อนการตัดสินใจใหญ่เมื่ออารมณ์ยังแรง</p></div></div></section>`;
}, mount(m) { const bs = $$('[data-n]', m); bs.forEach((b) => (b.onclick = () => { U.press(bs, b); $('#ab').innerHTML = anBody(+b.dataset.n); })); $('#yr').onchange = (e) => { yr = +e.target.value; $('#cl').innerHTML = clash(); }; } };

/* ===== journal ===== */
const when = (ms) => { const p = A.thaiParts(new Date(ms)); return `${U.thDate(p, true)} ${U.hm(p.h, p.min)} น.`; };
let undo = null;
const notes = () => { const L = U.store.get('notes', []); return `${undo ? '<div class="row"><span>ลบบันทึกแล้ว</span><button class="btn line" id="undo">เอากลับมา</button></div>' : ''}${L.length ? L.map((n) => `<details><summary>${esc(n.title)} <span class="soft small">${esc(n.kind)} · ${when(n.at)}</span></summary><div><p style="white-space:pre-line">${esc(n.text)}</p><div class="row"><button class="btn line" data-cp="${esc(n.id)}">คัดลอก</button><button class="btn line" data-del="${esc(n.id)}">ลบบันทึกนี้</button></div></div></details>`).join('') : '<div class="stackv"><p class="big">ยังไม่มีคำทำนายที่บันทึกไว้</p><p>กด “บันทึกลงสมุดดวง” ใต้คำทำนายหน้าไหนก็ได้ แล้วกลับมาเทียบว่าตรงหรือไม่</p><div class="row"><a class="btn" href="#tarot">เริ่มจากไพ่ทาโรต์</a><a class="btn line" href="#today">ดวงวันนี้</a></div></div>'}`; };
DD.pages.journal = { title: 'สมุดดวง', html: () => { undo = null; return U.head('journal', 'สมุดดวง', 'คำทำนายที่คุณบันทึกไว้ เก็บในเบราว์เซอร์เครื่องนี้เท่านั้น สูงสุด 100 รายการ') + `<section class="band stackv" id="nl">${notes()}</section>`; },
mount(m) { const dr = () => { $('#nl').innerHTML = notes(); bind(); }, bind = () => {
  $$('[data-del]', m).forEach((b) => (b.onclick = () => { const L = U.store.get('notes', []), i = L.findIndex((n) => n.id === b.dataset.del); undo = [i, L[i]]; L.splice(i, 1); U.store.set('notes', L); dr(); $('#undo').focus(); }));
  $$('[data-cp]', m).forEach((b) => (b.onclick = () => { const n = U.store.get('notes', []).find((x) => x.id === b.dataset.cp); U.copy(`${n.title}\n\n${n.text}`); }));
  if ($('#undo')) $('#undo').onclick = () => { const L = U.store.get('notes', []); L.splice(undo[0], 0, undo[1]); U.store.set('notes', L); undo = null; dr(); }; }; bind(); } };

/* ===== how it works ===== */
DD.pages.about = { title: 'วิธีคำนวณ', html: () => `<section class="band redb stackv"><h1>คำนวณอย่างไร</h1><p class="big">แต่ละหน้าใช้อะไรเป็นฐาน และส่วนไหนเป็นการสุ่ม</p></section><section class="band"><div class="cols">${[
 ['ตำแหน่งดาว', 'ใช้ไลบรารี Astronomy Engine (สัญญาอนุญาต MIT) คำนวณตำแหน่งดาวจริง แล้วปรับเป็นราศีนิรายนะด้วยอายนางศะลาหิรี ผลอาจต่างจากปฏิทินโหรที่ใช้คัมภีร์สุริยยาตร์ โดยเฉพาะดาวที่อยู่ปลายราศี'],
 ['ลัคนาและภพ', 'คำนวณจากเวลาเกิดและพิกัดตัวจังหวัด ใช้เวลาไทย UTC+7 นับหนึ่งราศีเป็นหนึ่งภพ ถ้าลัคนาอยู่ใกล้รอยต่อราศี เวลาเกิดที่คลาดไม่กี่นาทีทำให้ลัคนาเปลี่ยนได้ ราหูใช้ตำแหน่งเฉลี่ย และไม่ได้รวมเกตุไทย'],
 ['วันเกิดทางโหร', 'วันใหม่เริ่ม 06:00 น. ผู้เกิดหลังเที่ยงคืนถึงก่อนหกโมงเช้านับเป็นวันก่อนหน้า วันพุธหลัง 18:00 น. นับเป็นราหู'],
 ['ดวงรายวัน', 'ไม่ได้สุ่ม ดูว่าดวงจันทร์ของวันนั้นเข้าภพไหนของคุณ รวมกับทักษาของวันและข้างขึ้นข้างแรม คะแนนเป็นสูตรของเว็บนี้ที่แปลงคำทำนายเป็นตัวเลขให้เทียบง่าย'],
 ['ฤกษ์', 'ฤกษ์บนมาจากนักษัตรที่ดวงจันทร์เสวยจริง ดิถีคิดจากมุมดวงจันทร์จริง จึงอาจต่างจากปฏิทินหลวงหนึ่งวัน'],
 ['ปีนักษัตร', 'เปลี่ยนปีที่วันตรุษจีนของแต่ละปี ตำราไทยบางสายเปลี่ยนที่ขึ้น 1 ค่ำ เดือน 5 หรือสงกรานต์'],
 ['เลขศาสตร์', 'ค่าตัวอักษรไทยเป็นชุดที่ใช้แพร่หลาย อักษรอังกฤษใช้แบบคาลเดียน แต่ละสำนักให้คะแนนคู่เลขต่างกัน คะแนนในเว็บนี้เป็นการประเมินของเราเอง'],
 ['ไพ่และเซียมซี', 'สุ่มด้วยตัวสุ่มของเบราว์เซอร์ ทุกใบมีโอกาสเท่ากัน ไพ่มีโอกาสกลับหัว 35% คำกลอนเซียมซีแต่งใหม่ ไม่ได้มาจากวัดหรือศาลเจ้าใด'],
 ['ปาจื้อและจื่อเวย', 'เสาปีเปลี่ยนที่สารทลี่ชุน เสาเดือนเปลี่ยนตามสารทจากตำแหน่งดวงอาทิตย์จริง เสาวันเปลี่ยนที่ 23:00 น. คะแนนธาตุและความแข็งแรงของดิถีเป็นสูตรย่อของเว็บนี้ ซินแสอาจชั่งน้ำหนักต่างออกไป จื่อเวยใช้วันจันทรคติจีนและการวางดาวแบบสามประสาน'],
 ['อี้จิง ฮวงจุ้ย และปฏิทินจีน', 'อี้จิงสุ่มเหรียญสามอัน โอกาสได้ 6 7 8 9 คือ 1 3 3 1 ใน 8 เลขกว้าใช้ปีเกิดตามลี่ชุน ดาวเหินคิดเฉพาะผังรายปี ไม่รวมผังบ้านตามปีสร้าง ปฏิทินจีนใช้วันสิบสองแบบ ทางเหลืองทางดำ และวันชง ตำราฉบับเต็มมีเงื่อนไขมากกว่านี้'],
 ['ดวงสากลและดาวจร', 'ใช้ราศีสายนะและภพแบบพลาซิดัส โหนดเหนือแบบเฉลี่ย มุมหลักห้าแบบ ดาวจรคิดจากดาวพฤหัสถึงพลูโตในระยะคลาดไม่เกิน 1.5 องศา'],
 ['แผนที่ฟ้า', 'ดาวฤกษ์ 1,066 ดวงและเส้นกลุ่มดาวจากโครงการ d3-celestial (สัญญาอนุญาต BSD) ดาวเคราะห์จาก Astronomy Engine ไม่ได้คิดการหักเหของแสงใกล้ขอบฟ้า และเส้นกลุ่มดาวเป็นแบบสากล'],
 ['เส้นเวลาชีวิต', 'ใช้ดาวเสวยอายุตามทักษาเป็นบท และใช้ตำแหน่งจริงของพฤหัส เสาร์ และราหูแบบนิรายนะที่เดินเข้าภพของคุณเป็นเหตุการณ์ คำอ่านเป็นข้อความตามช่วงวัย คะแนนตรงหรือไม่ตรงเป็นเพียงการนับคำตอบของคุณ'],
 ['กราฟชีวิตและเลข 7 ตัว', 'ตั้งเลขจากวันเกิด เดือนไทย และปีนักษัตรตามปฏิทินจันทรคติไทย ตารางปีตรวจกับวันวิสาขบูชาและวันลอยกระทงจริง ค.ศ. 2010–2026 เลข 7 ตัวใช้สามฐานหลักกับผลรวม ไม่รวมฐานที่ 5–9 เพราะแต่ละสำนักคิดต่างกัน'],
 ['กลยุทธ์มัดใจ', 'เทียบเสาวันแบบปาจื้อ กับศุกร์ อังคาร อาทิตย์ และจันทร์ของสองคน วันทองคิดจากกิ่งและก้านของวันนั้นเทียบกับเสาวันของเขา คะแนนเป็นสูตรของเว็บนี้ ไม่ได้วัดความรู้สึกจริงของใคร'],
 ['วงล้ออายุแบบไทย', 'ใช้อายุย่าง (ปีปัจจุบันลบปีเกิดบวกหนึ่ง) ชายและหญิงเดินสิบสองตำแหน่งคนละทาง ตามตำราพรหมชาติ'],
 ['ดูโหงวเฮ้งและยันต์นำโชค', 'โหงวเฮ้งใช้แค่สิ่งที่คุณเลือกเอง ไม่มีกล้อง ไม่มีรูปถ่าย ยันต์วาดในเบราว์เซอร์ของคุณ ลิงก์ที่คัดลอกมีคำขอและชื่อที่คุณพิมพ์'],
 ['ความเป็นส่วนตัว', 'วันเกิด ชื่อ ตัวเลข และคำทำนายที่บันทึกไว้อยู่ในเบราว์เซอร์ของคุณ ไม่มีการส่งไปที่เซิร์ฟเวอร์ ล้างทั้งหมดได้ด้วยปุ่มข้างล่าง']
].map(([a, b]) => `<div class="stackv" style="gap:6px"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section><section class="band pinkb stackv gap24"><h2>ตำราที่เราศึกษา</h2><p>คำอธิบายเราเขียนเองจากหนังสือและบทความเหล่านี้ ข้อความโบราณสั้น ๆ ที่ยกมามีการบอกไว้ และให้ชื่อผู้เขียน เนื้อหาเรื่องความตาย ความเจ็บป่วย หรือคุณค่าของคนถูกตัดออก</p><div class="pairs">${Object.values(DD.SRC).map(([t, w, h, l]) => `<div class="stackv" style="gap:4px"><h3><a href="${l}" target="_blank" rel="noopener">${t}</a></h3><p class="small soft">${w}</p><p>${h}</p></div>`).join('')}</div></section><section class="band"><button class="btn line" id="wipe">ล้างข้อมูลทั้งหมดในเครื่องนี้</button></section>`,
mount() { const b = $('#wipe'); let armed = false; b.onclick = () => { if (!armed) { armed = true; b.textContent = 'แตะอีกครั้งเพื่อลบวันเกิดและบันทึกทั้งหมด'; setTimeout(() => { if (b.isConnected) { armed = false; b.textContent = 'ล้างข้อมูลทั้งหมดในเครื่องนี้'; } }, 5000); return; } try { Object.keys(localStorage).filter((k) => k.startsWith('doduang.') && k !== 'doduang.lang').forEach((k) => localStorage.removeItem(k)); } catch { /* no storage */ } location.hash = 'home'; location.reload(); }; } };
})();
