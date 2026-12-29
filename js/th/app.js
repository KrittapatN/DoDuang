/* Routes (#page), menu and start-up */
(function () {
const DD = window.DD, { $, $$, openProfile, getProfile, thDate, esc } = DD.ui;
DD.GROUPS = [
 { k: '', n: 'อ่านลึกทั้งชีวิต', t: 'เริ่มจากอดีตที่ตรวจได้ ต่อด้วยอนาคต ความรัก และกราฟชีวิต', m: [
  ['timeline','เส้นเวลาชีวิต','ย้อนอดีตให้เช็ก แล้วดู 16 ปีข้างหน้า'],['woo','กลยุทธ์มัดใจ','อ่านใจเขาและวันทองที่ควรลงมือ'],['graph','กราฟชีวิต','12 เรื่องขึ้นลงในรอบ 12 ปี'],['seven','เลข 7 ตัว','21 ช่องชีวิตและเนื้อคู่']] },
 { k: '', n: 'ศาสตร์ไทยและไพ่', t: 'ดวงดาวแบบโหรไทย ไพ่ เลข และลักษณะ', m: [
  ['today','ดวงวันนี้','รายวัน 7 วัน เดือน และปี'],['chart','ผูกดวงชะตา','ลัคนา 12 ภพ ดาว 9 ดวง'],['birthday','ดวงตามวันเกิด','ทักษา สีมงคล ดาวเสวยอายุ'],['wheel','วงล้ออายุแบบไทย','ปีนี้คุณอยู่ตำแหน่งไหน ตามตำราพรหมชาติ'],['sign','ดวง 12 ราศี','นิสัย รัก งาน เงิน'],
  ['tarot','ไพ่ทาโรต์','78 ใบ 6 รูปแบบ'],['siamsi','เซียมซี','เขย่า 28 ใบ พร้อมไม้ปวย'],['numbers','เลขศาสตร์','เบอร์ ชื่อ ทะเบียน วันเกิด'],['match','ดวงสมพงษ์','ความเข้ากันของสองคน'],
  ['rerk','ฤกษ์มงคล','ปฏิทินฤกษ์และยามอัฐกาล'],['dream','ทำนายฝัน','ค้นได้ 87 ความฝัน'],['palm','ดูลายมือ','5 เส้นหลักและรูปมือ'],['mole','ดูไฝ','ใบหน้า 25 จุดและร่างกาย']] },
 { k: 'kr', n: 'ถามซาจู', t: 'หน้าละหนึ่งคำถาม ตอบจากสี่เสาของคุณแบบที่หมอดูซาจูเกาหลีทำ', m: [
  ['months','ดวงรายเดือน','ทุกเดือนไปจนถึงสิ้นปีหน้า'],['peak','ช่วงพีคของชีวิต','ชีวิตทีละช่วงสิบปี'],['money','เงินแบบของคุณ','เงินมาอย่างไร หายไปทางไหน'],['work','เครื่องยนต์การงาน','ที่ไหนที่คุณโต ย้ายเมื่อไรดี'],
  ['lovetime','ความรักมาเมื่อไร','ปีที่ดีและคู่ในผังดวง'],['reunion','กลับมาคบกันได้ไหม','อะไรยังเหลือ และเดือนที่ใจอ่อน'],['family','พ่อแม่ลูก','พรสวรรค์หกด้านและมุมที่มองกัน'],['circle','วงคนรอบตัว','ใครให้แรงคุณในปีนี้'],
  ['face','ดูโหงวเฮ้ง','เลือกเค้าหน้าเอง ไม่ต้องใช้รูป'],['charm','ยันต์นำโชค','วาดจากธาตุที่คุณขาด'],['total','สามศาสตร์หนึ่งคำตอบ','ปาจื้อ จื่อเวย และไทย เทียบกัน']] },
 { k: 'cn', n: 'ศาสตร์จีน', t: 'สี่เสา ดาวจื่อเวย อี้จิง ฮวงจุ้ย และฤกษ์จีน', m: [
  ['bazi','ปาจื้อ สี่เสา','ธาตุทั้งห้า สิบเทพ วัยจร 10 ปี'],['ziwei','จื่อเวยโต่วซู่','12 วัง ดาวจักรพรรดิและบริวาร'],['iching','อี้จิง 64 กว้า','โยนเหรียญถามหนึ่งเรื่อง'],['fengshui','ฮวงจุ้ย','เลขกว้า 8 ทิศ ดาวเหินรายปี'],
  ['almanac','ปฏิทินจีน','วันดี ยามดี วันชง สารท 24'],['animal','ปีนักษัตรและปีชง','12 ปี พร้อมปีชงทุกปี']] },
 { k: 'star', n: 'ศาสตร์ดวงดาว', t: 'ดวงสากล ฟ้าจริงคืนเกิด และดาวที่กำลังเดิน', m: [
  ['natal','ดวงสากล','10 ดาว 12 ภพ และเส้นมุม'],['sky','แผนที่ฟ้าวันเกิด','ดาวจริงเหนือจังหวัดที่เกิด'],['transit','ดาวจรและวัฏจักรชีวิต','ปีนี้ดาวใหญ่กระทบอะไร'],['moon','จันทร์วันเกิด','เสี้ยวจันทร์และกลุ่มดาว 27']] }];
DD.MENU = DD.GROUPS.flatMap((g) => g.m).concat([['journal','สมุดดวง','คำทำนายที่บันทึกไว้']]);
const li = (L, cur) => `<ul>${L.map(([id, n, d]) => `<li><a href="#${id}" ${id === cur ? 'aria-current="page"' : ''}><b>${n}</b><small>${d}</small></a></li>`).join('')}</ul>`;
const links = (cur) => DD.GROUPS.map((g) => `<h3>${g.n}</h3>${li(g.m, cur)}`).join('') + `<h3>ของคุณ</h3>${li(DD.MENU.slice(-1).concat([['about', 'วิธีคำนวณ', 'หลักและแหล่งข้อมูลของทุกหน้า']]), cur)}`;
const kind = (id) => (DD.GROUPS.find((g) => g.m.some((m) => m[0] === id)) || { k: '' }).k;
const cur = () => { const [h, q] = location.hash.slice(1).split('?'); DD.arg = q || ''; return DD.pages[h] ? h : 'home'; };
let last = null;
DD.render = (stay) => {
  const id = cur(), p = DD.pages[id], main = $('#main'), y = scrollY, pr = getProfile();
  main.dataset.k = id === 'animal' ? '' : kind(id); main.innerHTML = p.html() + DD.guide(id); if (p.mount) p.mount(main);
  document.title = id === 'home' ? 'ดูดวงครบทุกศาสตร์' : `${p.title} | ดูดวง`;
  $('#who').textContent = pr.sample ? 'ใส่วันเกิด' : pr.name || thDate(pr, true);
  $('#quick').innerHTML = ['today', 'timeline', 'woo', 'chart', 'tarot', 'bazi', 'natal'].map((k) => `<a href="#${k}" ${k === id ? 'aria-current="page"' : ''}>${DD.MENU.find((m) => m[0] === k)[1]}</a>`).join('');
  if (stay && last === id) scrollTo(0, y); else { scrollTo(0, 0); if (last !== null) main.focus({ preventScroll: true }); }
  last = id;
};
$('#footNav').innerHTML = DD.GROUPS.concat([{ n: 'ของคุณ', m: [['journal', 'สมุดดวง'], ['about', 'วิธีคำนวณ']] }]).map((g) => `<div><b>${g.n}</b>${g.m.map(([k, n]) => `<a href="#${k}">${n}</a>`).join('')}</div>`).join('');
$('#who').onclick = openProfile;
$('#menuBtn').onclick = () => {
  const m = $('#menu');
  m.innerHTML = `<div class="dlg"><div class="dlgHead"><h2>เลือกวิธีดูดวง</h2><button class="x" aria-label="ปิด">×</button></div>${links(cur())}</div>`;
  $('.x', m).onclick = () => m.close(); $$('a', m).forEach((a) => (a.onclick = () => m.close())); m.showModal();
};
$$('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));
document.addEventListener('click', (e) => { if (e.target.closest('[data-profile]')) openProfile(); });
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h === 'main') return; DD.render(); });
DD.render();
})();
