/* เส้นทางของหน้า (#ชื่อหน้า) เมนู และการเริ่มทำงาน */
(function () {
const DD = window.DD, { $, $$, openProfile, getProfile, thDate, esc } = DD.ui;
DD.MENU = [
 ['today','ดวงวันนี้','รายวัน 7 วัน เดือน และปี'],['chart','ผูกดวงชะตา','ลัคนา 12 ภพ ดาว 9 ดวง'],['birthday','ดวงตามวันเกิด','ทักษา สีมงคล ดาวเสวยอายุ'],['sign','ดวง 12 ราศี','นิสัย รัก งาน เงิน'],
 ['tarot','ไพ่ทาโรต์','78 ใบ 6 รูปแบบ'],['siamsi','เซียมซี','เขย่า 28 ใบ พร้อมไม้ปวย'],['numbers','เลขศาสตร์','เบอร์ ชื่อ ทะเบียน วันเกิด'],['match','ดวงสมพงษ์','ความเข้ากันของสองคน'],
 ['animal','ปีนักษัตรและปีชง','12 ปี พร้อมปีชงทุกปี'],['rerk','ฤกษ์มงคล','ปฏิทินฤกษ์และยามอัฐกาล'],['dream','ทำนายฝัน','ค้นได้ 87 ความฝัน'],['palm','ดูลายมือ','5 เส้นหลักและรูปมือ'],['mole','ดูไฝ','ใบหน้า 25 จุดและร่างกาย'],['journal','สมุดดวง','คำทำนายที่บันทึกไว้']];
const links = (cur) => DD.MENU.map(([id, n, d]) => `<li><a href="#${id}" ${id === cur ? 'aria-current="page"' : ''}><b>${n}</b><small>${d}</small></a></li>`).join('');
const cur = () => { const h = location.hash.slice(1); return DD.pages[h] ? h : 'home'; };
let last = null;
DD.render = (stay) => {
  const id = cur(), p = DD.pages[id], main = $('#main'), y = scrollY, pr = getProfile();
  main.innerHTML = p.html(); if (p.mount) p.mount(main);
  document.title = id === 'home' ? 'ดูดวงครบทุกศาสตร์' : `${p.title} | ดูดวง`;
  $('#who').textContent = pr.sample ? 'ใส่วันเกิด' : pr.name || thDate(pr, true);
  $('#quick').innerHTML = ['today', 'chart', 'tarot', 'siamsi', 'numbers', 'rerk'].map((k) => `<a href="#${k}" ${k === id ? 'aria-current="page"' : ''}>${DD.MENU.find((m) => m[0] === k)[1]}</a>`).join('');
  if (stay && last === id) scrollTo(0, y); else { scrollTo(0, 0); if (last !== null) main.focus({ preventScroll: true }); }
  last = id;
};
$('#footNav').innerHTML = DD.MENU.concat([['about', 'วิธีคำนวณ']]).map(([k, n]) => `<a href="#${k}">${n}</a>`).join('');
$('#who').onclick = openProfile;
$('#menuBtn').onclick = () => {
  const m = $('#menu');
  m.innerHTML = `<div class="dlg"><div class="dlgHead"><h2>เลือกวิธีดูดวง</h2><button class="x" aria-label="ปิด">×</button></div><ul>${links(cur())}</ul></div>`;
  $('.x', m).onclick = () => m.close(); $$('a', m).forEach((a) => (a.onclick = () => m.close())); m.showModal();
};
$$('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));
document.addEventListener('click', (e) => { if (e.target.closest('[data-profile]')) openProfile(); });
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h === 'main') return; DD.render(); });
DD.render();
})();
