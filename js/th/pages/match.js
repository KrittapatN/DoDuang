(function () {
const DD = window.DD, A = DD.astro, U = DD.ui, { $, $$, esc } = U;
const MODE = { love: 'คนรัก', friend: 'เพื่อน', biz: 'หุ้นส่วนธุรกิจ' }; let mode = 'love';
const EL = { ไฟไฟ: 13, ดินดิน: 14, ลมลม: 13, น้ำน้ำ: 14, ไฟลม: 15, ดินน้ำ: 15, ไฟดิน: 8, ลมน้ำ: 8, ดินลม: 6, ไฟน้ำ: 5 };
function calc(a, b) {
  const ca = A.chart(a), cb = A.chart(b), out = [];
  const k = [ca.planet, cb.planet].sort().join(''), P = DD.PAIRS, same = ca.planet === cb.planet;
  const d = same ? [17, 'เกิดวันทางโหรเดียวกัน เข้าใจกันเร็วเพราะคิดคล้ายกัน แต่ดื้อเรื่องเดียวกันด้วย'] : P.mit.includes(k) ? [25, 'เป็นคู่มิตร ส่งเสริมกัน อยู่ใกล้แล้วชีวิตดีขึ้นทั้งสองฝ่าย'] : P.power.includes(k) ? [22, 'เป็นคู่สมพล รวมแรงกันแล้วทำเรื่องใหญ่ได้'] : k === '25' ? [14, 'เป็นทั้งคู่ธาตุและคู่ศัตรู ผูกพันลึกแต่ขัดกันเรื่องอารมณ์กับเหตุผล'] : P.el.includes(k) ? [20, 'เป็นคู่ธาตุ พื้นฐานชีวิตไปในทางเดียวกัน'] : P.foe.includes(k) ? [8, 'เป็นคู่ศัตรูตามตำรา มองโลกต่างกันมาก ต้องฟังให้จบก่อนเถียง'] : [14, 'ไม่ได้เป็นทั้งคู่มิตรและคู่ศัตรู ความสัมพันธ์ขึ้นกับการดูแลของทั้งสอง'];
  out.push(['วันเกิด', d[0], 25, `${DD.BIRTHDAYS[ca.planet].day}กับ${DD.BIRTHDAYS[cb.planet].day} ${d[1]}`]);
  const ma = ca.pos[2].sign, mb = cb.pos[2].sign, g = A.mod(mb - ma, 12), dist = Math.min(g, 12 - g), M = [[20, 'จันทร์ราศีเดียวกัน อ่านอารมณ์กันออก'], [11, 'จันทร์อยู่ราศีติดกัน จังหวะอารมณ์ต่างกันเล็กน้อย ต้องบอกความรู้สึกออกมา'], [21, 'จันทร์ห่างกันสามราศี คุยกันถูกคอ เป็นเพื่อนที่ดีต่อกัน'], [14, 'จันทร์ทำมุมฉาก มีแรงดึงดูดพร้อมแรงเสียดทาน'], [25, 'จันทร์เป็นตรีโกณ อารมณ์ไหลไปด้วยกัน สบายใจเมื่ออยู่ใกล้'], [7, 'จันทร์อยู่ตำแหน่งหกและแปดต่อกัน ความต้องการทางใจต่างกันมาก ต้องเรียนรู้กันนาน'], [20, 'จันทร์เล็งกัน เติมเต็มสิ่งที่อีกฝ่ายขาด']][dist];
  out.push(['อารมณ์และใจ', M[0], 25, `ราศี${DD.SIGNS[ma].n}กับราศี${DD.SIGNS[mb].n} ${M[1]}`]);
  const ya = A.animalOfYear(A.chineseYear(a)), yb = A.animalOfYear(A.chineseYear(b)), L = A.animalLinks(ya, yb);
  const n = L.includes('samhap') ? [25, 'อยู่กลุ่มสามสมพงษ์ ส่งเสริมกันระยะยาว'] : L.includes('lakhap') ? [25, 'เป็นคู่สมพงษ์ ช่วยเหลือกันโดยธรรมชาติ'] : L.includes('chong') ? [6, 'เป็นคู่ชง พลังปะทะกัน แบ่งหน้าที่และพื้นที่ให้ชัดจะเบาลง'] : L.includes('kak') ? [16, 'นักษัตรเดียวกัน เข้าใจกันแต่จุดอ่อนก็ตรงกัน'] : L.length ? [10, 'มีแรงเบียดกันเล็กน้อย ระวังคำพูดและเรื่องคนกลาง'] : [16, 'ไม่ขัดกัน อยู่ร่วมกันได้ด้วยความเคารพ'];
  out.push(['ปีนักษัตร', n[0], 25, `ปี${DD.ANIMALS[ya].n}กับปี${DD.ANIMALS[yb].n} ${n[1]}`]);
  const ea = DD.SIGNS[ca.pos[1].sign].el, eb = DD.SIGNS[cb.pos[1].sign].el, e = EL[ea + eb] || EL[eb + ea];
  out.push(['ธาตุ', e, 15, `ธาตุ${ea}กับธาตุ${eb} ${e >= 13 ? 'หล่อเลี้ยงกัน แนวทางใช้ชีวิตเข้ากันได้' : e >= 8 ? 'ใช้ความเร็วต่างกัน ปรับจังหวะแล้วจะเสริมกัน' : 'ธรรมชาติต่างกันชัด ต้องเห็นค่าความต่าง'}`]);
  const la = DD.num.life(a), lb = DD.num.life(b), gr = (x) => [[1, 5, 7], [2, 4, 8], [3, 6, 9]].findIndex((q) => q.includes(DD.num.reduce(x)));
  out.push(['เลขชีวิต', gr(la) === gr(lb) ? 10 : 6, 10, `เลข ${la} ${DD.LIFE[la][0]} กับเลข ${lb} ${DD.LIFE[lb][0]} ${gr(la) === gr(lb) ? 'มองเป้าหมายชีวิตคล้ายกัน' : 'มีเป้าหมายต่างกัน คุยเรื่องอนาคตให้ชัด'}`]);
  return { out, total: out.reduce((s, q) => s + q[1], 0) };
}
DD.matchCalc = calc;
const LV = (t) => t >= 80 ? 0 : t >= 62 ? 1 : 2;
const TXT = { love: [['คู่ที่เกื้อหนุนกัน', 'พื้นดวงเข้ากันดีมาก สิ่งที่ต้องระวังคือความเคยชิน อย่าหยุดขอบคุณและจีบกัน'], ['คู่ที่เติบโตไปด้วยกัน', 'มีทั้งจุดที่ลงตัวและจุดที่ต้องปรับ คุยเรื่องเงิน เวลา และครอบครัวตั้งแต่เนิ่น ๆ'], ['คู่ที่ต้องใช้ความเข้าใจ', 'ต่างกันมากไม่ได้แปลว่าไปกันไม่ได้ แต่ต้องมีกติกาเวลาทะเลาะและพื้นที่ส่วนตัวที่ชัดเจน']], friend: [['เพื่อนคู่คิด', 'อยู่ด้วยแล้วสบายใจ เป็นเพื่อนที่พึ่งกันได้ยาว'], ['เพื่อนที่ดีต่อกัน', 'สนุกเมื่อทำสิ่งที่ชอบร่วมกัน เรื่องที่เห็นต่างให้หัวเราะแล้วข้ามไป'], ['เพื่อนต่างขั้ว', 'ได้เรียนรู้มุมใหม่จากกัน เลี่ยงให้ยืมเงินและพูดเรื่องอ่อนไหวตอนโกรธ']], biz: [['หุ้นส่วนที่ลงตัว', 'วิธีคิดเสริมกัน เริ่มด้วยสัญญาชัดเจนแล้วเดินหน้าได้เลย'], ['หุ้นส่วนที่ต้องแบ่งหน้าที่', 'แยกอำนาจตัดสินใจคนละด้าน และดูตัวเลขร่วมกันทุกเดือน'], ['หุ้นส่วนที่ควรทดลองก่อน', 'เริ่มจากโครงการเล็กและมีกำหนดเวลา ก่อนลงทุนร่วมกันระยะยาว']] };
function together(a, b) {
  const ca = A.chart(a), cb = A.chart(b), nm = b.name ? esc(b.name) : 'อีกฝ่าย', X = (c) => DD.SIGN_DEEP[c.pos[2].sign], ma = DD.PLANETS[ca.planet].n, mb = DD.PLANETS[cb.planet].n, r = A.taksaRole(ca.planet, cb.planet), r2 = A.taksaRole(cb.planet, ca.planet), SEAT = ['คนในวงของคุณที่คุณดูแล', 'คนที่มีผลต่อนิสัยและสุขภาพของคุณ', 'คนที่ให้ความกล้าและบารมีแก่คุณ', 'คนที่นำโชคและเสน่ห์มา', 'คนที่ช่วยคุณสร้างฐาน', 'คนที่ทำให้คุณขยันขึ้น', 'คนที่หนุนคุณเหมือนผู้ใหญ่', 'คนที่แตะจุดเจ็บของคุณ'];
  return [['คุณต้องการ', `${X(ca)[1]} ดวงจันทร์ของคุณอยู่ราศี${DD.SIGNS[ca.pos[2].sign].n}`], [`${nm} ต้องการ`, `${X(cb)[1]} ดวงจันทร์ของเขาอยู่ราศี${DD.SIGNS[cb.pos[2].sign].n}`], ['เมื่อคุณเจ็บ', X(ca)[2]], ['เมื่อเขาเจ็บ', X(cb)[2]], ['วิธีง้อคุณ', X(ca)[3]], ['วิธีง้อเขา', X(cb)[3]],
    ['เขาเป็นอะไรสำหรับคุณ', `ในทักษาของคุณ ดาวของเขาคือ${mb} อยู่ตำแหน่ง${DD.ROLES[r].n}: ${SEAT[r]}`], ['คุณเป็นอะไรสำหรับเขา', `ในทักษาของเขา ดาวของคุณคือ${ma} อยู่ตำแหน่ง${DD.ROLES[r2].n} สำหรับเขา คุณคือ${SEAT[r2].replace(/คุณ/g, 'เขา')}`],
    ['ควรตกลงกันแต่เนิ่น ๆ', mode === 'love' ? 'เรื่องเงิน เวลากับครอบครัว และแต่ละคนทำอย่างไรเวลาโกรธ' : mode === 'biz' ? 'ใครตัดสินใจเรื่องอะไร แบ่งกำไรอย่างไร และถ้าใครจะออกให้ออกอย่างไร' : 'อยากซื่อตรงต่อกันแค่ไหน และเงินที่ให้ยืมให้ถือเป็นของขวัญ']];
}
function result() {
  const a = U.getProfile(), b = U.store.get('partner', null); if (!b) return '';
  const r = calc(a, b), T = TXT[mode][LV(r.total)], s = [...r.out].sort((x, y) => y[1] / y[2] - x[1] / x[2]);
  return `<section class="band deepb"><div class="two l"><div class="stackv"><p class="lab">คะแนนความเข้ากัน เต็ม 100</p><p class="score">${r.total}</p><h2>${T[0]}</h2><p class="big">${T[1]}</p><p>จุดแข็งของคุณสองคนคือ<b>${s[0][0].toLowerCase()}</b> ส่วนที่ต้องดูแลคือ<b>${s[4][0].toLowerCase()}</b></p>${U.shareRow}</div><div class="bars">${r.out.map(([n, v, x, t]) => U.bar(n, v, t, x)).join('')}</div>${U.deep('อยู่ด้วยกัน แต่ละคนต้องการอะไร', together(a, b), [], true)}</div></section>`;
}
DD.pages.match = { title: 'ดวงสมพงษ์', html() {
  const b = U.store.get('partner', null), v = b || { y: 1996, m: 11, d: 8, time: null };
  return U.head('match', 'ดวงสมพงษ์', 'เทียบสองคนด้วยวันเกิด ราศีจันทร์ ปีนักษัตร ธาตุ และเลขชีวิต', true)
  + `<section class="band"><form id="mf" class="stackv" novalidate style="max-width:680px"><h2>อีกคนคือใคร</h2><div class="chips" role="group" aria-label="ความสัมพันธ์">${Object.entries(MODE).map(([k, n]) => `<button type="button" class="chip" data-m="${k}" aria-pressed="${k === mode}">${n}</button>`).join('')}</div><div class="field"><label for="pt-n">ชื่อ (ไม่ใส่ก็ได้)</label><input id="pt-n" maxlength="40" value="${esc(v.name || '')}" autocomplete="off"></div>${U.dateFields('pt', v, 'วันเกิดของอีกคน (ค.ศ.)')}<div class="field"><label for="pt-t">เวลาเกิด (ไม่ทราบให้เว้นว่าง)</label><input id="pt-t" type="time" value="${v.time ? U.hm(v.time.h, v.time.min) : ''}"></div><p class="err" id="pt-e" role="alert" hidden></p><button class="btn" style="justify-self:start">ดูความเข้ากัน</button></form></section><div id="mr">${result()}</div>`;
}, mount(m) {
  const bind = () => { const b = U.store.get('partner', null); if (b) U.bindShare($('#mr'), 'สมพงษ์', () => `ดวงสมพงษ์${b.name ? `กับ${b.name}` : ''} (${MODE[mode]})`, () => { const r = calc(U.getProfile(), b); return `คะแนน ${r.total}/100 ${TXT[mode][LV(r.total)].join(' ')}\n${r.out.map((q) => `${q[0]} ${q[1]}/${q[2]}: ${q[3]}`).join('\n')}`; }); };
  const ms = $$('[data-m]', m); ms.forEach((b) => (b.onclick = () => { mode = b.dataset.m; U.press(ms, b); $('#mr').innerHTML = result(); bind(); }));
  $('#mf').onsubmit = (e) => { e.preventDefault(); const v = U.readDate('pt'), er = $('#pt-e'); er.hidden = !v.error; er.textContent = v.error || ''; if (v.error) return; U.store.set('partner', { ...v, name: $('#pt-n').value.trim(), time: U.readTime('pt'), prov: 0, lat: 13.75, lng: 100.5 }); $('#mr').innerHTML = result(); bind(); $('#mr').scrollIntoView(); };
  bind();
} };
})();
