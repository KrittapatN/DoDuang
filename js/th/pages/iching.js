/* I Ching, 64 hexagrams */
(function () {
const DD = window.DD, C = DD.cn, U = DD.ui, art = DD.art, { $, $$, esc } = U;
const han = (s) => `<span class="han" lang="zh-Hant">${s}</span>`;
let v = [], coins = null, busy = false, view = 1, q = '';
const VAL = { 6: ['หยินแปร', 'เส้นขาดกำลังจะเป็นเส้นเต็ม'], 7: ['หยาง', 'เส้นเต็ม นิ่ง'], 8: ['หยิน', 'เส้นขาด นิ่ง'], 9: ['หยางแปร', 'เส้นเต็มกำลังจะเป็นเส้นขาด'] };
const hexCard = (no, moving = []) => { const H = DD.HEX[no], [l, u] = C.hexTri(no); return `<div class="stackv"><div class="scene">${art.hexScene(no)}</div><div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:20px"><div style="flex:none">${art.hexSvg(C.hexLines(no), moving, 'currentColor', 92)}</div><div class="stackv" style="gap:4px"><h2>${no} ${H[2]} ${han(H[0])}</h2><p class="soft">${H[1]} · ${DD.TRIG[u].n}อยู่เหนือ${DD.TRIG[l].n}</p><p><b>${DD.HEX_LEVEL[H[6]]}</b></p></div></div></div>`; };
const hexText = (no, lines) => { const H = DD.HEX[no], [l, u] = C.hexTri(no); return `<p class="big">${H[3]}</p><p><b>ความรัก</b> ${H[4]}</p><p><b>การงานและการเงิน</b> ${H[5]}</p><p class="soft"><b>อ่านภาพ</b> ข้างใน (ล่าง) คือ${DD.TRIG[l].n}: ${DD.TRIG[l].q} ข้างนอก (บน) คือ${DD.TRIG[u].n}: ${DD.TRIG[u].q}</p>${U.rows(DD.D.hex(no))}${lines ? U.deep('คัมภีร์พูดถึงแต่ละเส้นทั้งหกว่าอย่างไร', DD.D.hexLines(no)) : ''}${U.src('zhouyi')}`; };
function board() {
  const n = v.length;
  return `<div class="coins ${coins ? 'toss' : ''}">${(coins || [1, 0, 1]).map((c) => art.coin(c)).join('')}</div>
  <p style="text-align:center" class="big">${coins ? `${coins.map((c) => (c ? 3 : 2)).join(' + ')} = ${v[n - 1]} ${VAL[v[n - 1]][0]}` : 'ด้านมีอักษรนับ 3 อีกด้านนับ 2'}</p>
  <div class="hexbox">${n ? art.hexSvg(v.map((x) => x % 2), v.map((x, i) => (x === 6 || x === 9 ? i : -1)).filter((i) => i >= 0), '#ffe08a', 170) : ''}<span>${n ? `ได้ ${n} จาก 6 เส้น เรียงจากล่างขึ้นบน` : ''}</span></div>
  <div class="row" style="justify-content:center">${n < 6 ? `<button class="btn yel" id="toss">โยนเส้นที่ ${n + 1}</button><button class="btn line" id="all">โยนรวดเดียว</button>` : '<button class="btn yel" id="again">ถามเรื่องใหม่</button>'}</div>`;
}
function result() {
  if (v.length < 6) return `<div class="stackv"><h2>ตั้งคำถามหนึ่งเรื่อง</h2><p>ถามว่า “ควรทำอย่างไรกับเรื่องนี้” จะได้คำตอบที่ใช้ได้กว่าคำถามใช่หรือไม่ แล้วโยนเหรียญสามอันหกครั้ง แต่ละครั้งได้หนึ่งเส้น</p><div class="field"><label for="iq">คำถามของคุณ (ไม่ใส่ก็ได้)</label><input id="iq" maxlength="120" value="${esc(q)}" placeholder="เช่น ควรเปลี่ยนงานช่วงนี้อย่างไร"></div><p class="soft">ผลรวม 6 กับ 9 คือเส้นแปร เป็นจุดที่เรื่องกำลังเปลี่ยน แสดงเป็นสีแดง</p></div>`;
  const r = C.cast(v);
  return `<div class="stackv gap24">${q ? `<p class="big">ถาม: ${esc(q)}</p>` : ''}${hexCard(r.no, r.moving)}${hexText(r.no)}
  ${r.moving.length ? `<div class="panel"><h3>${r.moving.length} เส้นที่กำลังเปลี่ยน${r.moving.length > 1 ? 's' : ''}</h3><p>${r.moving.length === 1 ? 'เมื่อมีเส้นเปลี่ยนเส้นเดียว เส้นนั้นคือหัวใจของคำตอบ' : r.moving.length === 2 ? 'เมื่อมีเส้นเปลี่ยนสองเส้น อ่านทั้งคู่และให้น้ำหนักเส้นบนมากกว่า' : r.moving.length === 3 ? 'เมื่อมีเส้นเปลี่ยนสามเส้น บทเก่ากับบทใหม่หนักเท่ากัน' : 'เมื่อเส้นเปลี่ยนมากขนาดนี้ เรื่องกำลังพลิก ให้น้ำหนักบทที่สองมากกว่า'}</p>${r.moving.map((i) => `<div class="stackv" style="gap:6px"><p><b>${DD.HEX_POS[i][0]}</b> ${v[i] === 9 ? 'หยางเต็มกำลังจะอ่อนลง' : 'หยินสุดทางกำลังจะแข็งขึ้น'} ${DD.HEX_POS[i][1]}</p>${U.rows([['คำของเส้น', DD.YI[r.no][2 + i], 'q']])}</div>`).join('')}</div><h3>เรื่องกำลังเคลื่อนไปทาง</h3>${hexCard(r.to)}${hexText(r.to)}` : '<div class="panel"><h3>ไม่มีเส้นแปร</h3><p>สถานการณ์นิ่ง คำตอบอยู่ในกว้านี้กว้าเดียว ยังไม่เปลี่ยนในเร็ววัน</p></div>'}
  <div class="panel"><h3>แก่นที่ซ่อนอยู่ ${DD.HEX[r.nuclear][2]} ${han(DD.HEX[r.nuclear][0])}</h3><p>บทที่อยู่ข้างใน (เส้น 2 ถึง 5 เรียงซ้อนใหม่) บอกว่าอะไรขับเรื่องนี้จากข้างใต้ ${DD.HEX[r.nuclear][3]}</p></div>${U.shareRow}</div>`;
}
const detail = () => `<div class="two"><div>${hexCard(view)}</div><div class="stackv">${hexText(view, true)}</div></div>`;
function draw(focus) {
  $('#ib').innerHTML = board(); $('#ir').innerHTML = result();
  const iq = $('#iq'); if (iq) iq.oninput = () => { q = iq.value; };
  const one = () => { coins = [U.rnd(2), U.rnd(2), U.rnd(2)]; v.push(coins.reduce((s, c) => s + (c ? 3 : 2), 0)); };
  const t = $('#toss'), a = $('#all'), g = $('#again');
  if (t) t.onclick = () => { if (busy) return; one(); draw(true); end(); };
  if (a) a.onclick = () => { while (v.length < 6) one(); draw(true); end(); };
  if (g) g.onclick = () => { v = []; coins = null; q = ''; draw(true); };
  if (focus) ($('#toss') || $('#again')).focus({ preventScroll: true });
  if (v.length === 6) { const r = C.cast(v), H = DD.HEX[r.no]; U.bindShare($('#ir'), 'อี้จิง', () => `อี้จิงกว้า ${r.no} ${H[2]}${q ? `: ${q}` : ''}`, () => `${H[3]}\nความรัก: ${H[4]}\nงานและเงิน: ${H[5]}${r.moving.length ? `\n${r.moving.map((i) => `เส้นที่ ${i + 1}: ${DD.YI[r.no][2 + i]}`).join('\n')}\nเคลื่อนไปบทที่ ${r.to} ${DD.HEX[r.to][2]}: ${DD.HEX[r.to][3]}` : ''}`); }
}
const end = () => { if (v.length === 6 && innerWidth < 860) $('#ir').scrollIntoView(); };
DD.pages.iching = { title: 'อี้จิง 64 กว้า', html: () => U.head('iching', 'อี้จิง 64 กว้า', 'คัมภีร์แห่งการเปลี่ยนแปลง โยนเหรียญสามอันหกครั้ง แล้วอ่านคำตอบจากภาพธรรมชาติ')
  + `<section class="band"><div class="two l"><div class="deepb pin" style="padding:26px 18px;border-radius:18px" id="ib"></div><div id="ir" aria-live="polite"></div></div></section>`
  + U.explain('เส้นหกเส้นกลายเป็นคำตอบได้อย่างไร', [
    [art.svg(300, 200, 'หยางกับหยิน', art.rect(0, 0, 150, 200, '#ffe08a') + art.rect(150, 0, 150, 200, '#08352f') + art.rect(25, 60, 100, 18, '#08352f', 3) + art.rect(175, 60, 42, 18, '#ffe08a', 3) + art.rect(233, 60, 42, 18, '#ffe08a', 3) + art.tx(75, 116, 'หยาง', 24, '#08352f', 'font-weight="700"') + art.tx(225, 116, 'หยิน', 24, '#ffe08a', 'font-weight="700"') + art.tx(75, 146, 'รุก สว่าง เปิด', 15, '#08352f') + art.tx(225, 146, 'รับ มืด เก็บ', 15, '#ffe08a')), 'ทุกอย่างเริ่มจากสองขั้ว', 'เส้นเต็มคือหยาง เส้นขาดคือหยิน ไม่มีขั้วใดดีกว่า มีแต่จังหวะที่เหมาะหรือไม่เหมาะ'],
    [art.svg(300, 200, 'ตรีลักษณ์แปดแบบ', art.rect(0, 0, 300, 200, '#bfe5d6') + DD.TRIG.map((t, i) => { const x = 14 + (i % 4) * 72, y = 14 + Math.floor(i / 4) * 92; return art.rect(x, y, 58, 78, t.c, 9) + C.TRI[i].map((b, k) => { const yy = y + 40 - k * 13, c = i === 3 ? '#3a0a12' : '#fff'; return b ? art.rect(x + 9, yy, 40, 7, c, 1) : art.rect(x + 9, yy, 17, 7, c, 1) + art.rect(x + 32, yy, 17, 7, c, 1); }).join('') + art.tx(x + 29, y + 69, t.n, 12.5, i === 3 ? '#3a0a12' : '#fff', 'font-weight="700"'); }).join('')), 'สามเส้นคือธรรมชาติแปดอย่าง', 'ฟ้า บึง ไฟ ฟ้าร้อง ลม น้ำ ภูเขา ดิน แต่ละอย่างมีนิสัยของมัน'],
    [art.hexScene(4), 'ซ้อนสองภาพเป็นหนึ่งเรื่อง', 'ภูเขาอยู่เหนือน้ำ คือน้ำพุที่ยังไม่รู้ทางไหล จึงแปลว่าผู้เริ่มเรียน ทุกกว้าอ่านจากภาพแบบนี้ได้']])
  + `<section class="band stackv gap24"><h2>เปิดอ่านทั้ง 64 กว้า</h2><div class="hex64" role="group" aria-label="เลือกกว้า">${DD.HEX.slice(1).map((H, i) => `<button data-h="${i + 1}" aria-pressed="${view === i + 1}">${art.hexSvg(C.hexLines(i + 1), [], 'currentColor', 40)}${han(H[0])}<span>${i + 1} ${H[2]}</span></button>`).join('')}</div><div id="hd" aria-live="polite">${detail()}</div><p class="small soft">คำอ่านทั้งหมดเรียบเรียงใหม่เป็นภาษาไทยจากใจความของแต่ละกว้า คำอ่านเส้นแปรใช้ความหมายตามตำแหน่งเส้น ไม่ใช่คำแปลคัมภีร์ครบ 384 เส้น</p></section>`,
mount(m) { draw(); const bs = $$('[data-h]', m); bs.forEach((b) => (b.onclick = () => { view = +b.dataset.h; U.press(bs, b); $('#hd').innerHTML = detail(); $('#hd').scrollIntoView({ block: 'nearest' }); })); } };
})();
