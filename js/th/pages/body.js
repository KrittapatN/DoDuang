(function () {
const DD = window.DD, U = DD.ui, { $, $$ } = U;
const pick = U.store.get('palm', DD.PALM.map(() => 0)); let shape = U.store.get('palmShape', 0), focus = 0, mole = 18;
const handSvg = () => DD.art.hand(DD.PALM.map((l, i) => { const d = l.o[pick[i]][1]; return d ? `<path d="${d}" fill="none" stroke="${i === focus ? '#c4202c' : '#8a4b3a'}" stroke-width="${i === focus ? 6 : 3}" stroke-linecap="round"/>` : ''; }).join(''));
const res = () => `<h2>คำทำนายจากมือของคุณ</h2><p><b>${DD.HANDS[shape][0]}</h3><p>${DD.HANDS[shape][2]}</p>${DD.PALM.map((l, i) => `<h3>${l.n}: ${l.o[pick[i]][0]}</h3><p>${l.o[pick[i]][2]}</p>${DD.D.palm(l.id, pick[i]).length ? U.deep(`รายละเอียดเพิ่มเรื่อง${l.n.toLowerCase()}`, DD.D.palm(l.id, pick[i]), ['cheiro']) : ''}`).join('')}`;
DD.pages.palm = { title: 'ดูลายมือ', html: () => U.head('palm', 'ดูลายมือ', 'แบมือข้างที่ถนัด เทียบกับภาพ แล้วเลือกลักษณะเส้นที่ใกล้เคียงที่สุด')
  + `<section class="band"><div class="two l"><div class="pin" id="hd" style="max-width:400px">${handSvg()}</div><div class="stackv gap24"><fieldset class="stackv"><legend class="big">รูปมือของคุณ</legend>${DD.HANDS.map((h, i) => `<label class="check"><input type="radio" name="shape" id="shape-${i}" value="${i}" ${i === shape ? 'checked' : ''}><span><b>${h[0]}</b> <span class="soft">${h[1]}</span></span></label>`).join('')}</fieldset>
  ${DD.PALM.map((l, i) => `<fieldset class="stackv" data-l="${i}" style="gap:6px"><legend class="big">${l.n}</legend><p class="small soft">${l.where} บอกเรื่อง${l.about}</p><div class="opts">${l.o.map((o, k) => `<label class="check"><input type="radio" name="l${i}" id="l${i}-${k}" value="${k}" ${pick[i] === k ? 'checked' : ''}>${o[0]}</label>`).join('')}</div></fieldset>`).join('')}</div></div></section>
  <section class="band deepb"><div class="stackv"><div class="stackv" id="pr" aria-live="polite">${res()}</div>${U.shareRow}</div></section>
  <section class="band"><div class="two"><div class="stackv"><h2>มือซ้ายหรือมือขวา</h2><p>มือข้างถนัดบอกสิ่งที่คุณสร้างและปัจจุบัน อีกข้างบอกสิ่งที่ติดตัวมา ถ้าต่างกันมากแปลว่าคุณเปลี่ยนตัวเองมามาก</p><p>${DD.PALM_HAND[0]}</p>${U.src('cheiro')}</div><div class="stackv"><h2>เส้นลายมือเปลี่ยนได้ไหม</h2><p>เส้นเล็กเปลี่ยนตามการใช้งานและวัย ตำราจึงแนะให้ดูใหม่ทุกหกเดือน เส้นชีวิตสั้นไม่ได้แปลว่าอายุสั้น</p><p>${DD.PALM_HAND[1]}</p></div></div></section>`,
mount(m) {
  const up = () => { $('#hd').innerHTML = handSvg(); $('#pr').innerHTML = res(); };
  $$('[name=shape]', m).forEach((r) => (r.onchange = () => { shape = +r.value; U.store.set('palmShape', shape); up(); }));
  DD.PALM.forEach((_, i) => $$(`[name=l${i}]`, m).forEach((r) => { r.onchange = () => { pick[i] = +r.value; focus = i; U.store.set('palm', pick); up(); }; r.onfocus = () => { if (focus !== i) { focus = i; $('#hd').innerHTML = handSvg(); } }; }));
  U.bindShare(m, 'ลายมือ', () => 'ลายมือของฉัน', () => $('#pr').innerText.replace(/\n{2,}/g, '\n'));
} };

const face = () => `<svg viewBox="24 0 252 340" role="group" aria-label="ใบหน้าพร้อมตำแหน่งไฝ">${DD.art.FACE}${DD.MOLES.map((o, i) => `<g class="mole" data-i="${i}" tabindex="0" role="button" aria-label="ไฝ${o[0]}" aria-pressed="${i === mole}"><circle class="ring" cx="${o[1]}" cy="${o[2]}" r="11" fill="${i === mole ? '#ffc727' : '#fff0'}"/><circle cx="${o[1]}" cy="${o[2]}" r="${i === mole ? 6 : 4.2}" fill="#3a0a12"/></g>`).join('')}</svg>`;
const W = { 2: 'ตำแหน่งดีมาก', 1: 'ตำแหน่งดี', 0: 'มีทั้งดีและต้องระวัง', '-1': 'ตำแหน่งที่ต้องดูแล' };
const mres = () => { const o = DD.MOLES[mole]; return `<h2>ไฝ${o[0]}</h2><p class="soft">${W[o[3]]}</p><p class="big">${o[4]}</p>`; };
DD.pages.mole = { title: 'ดูไฝ', html: () => U.head('mole', 'ดูไฝ', 'แตะจุดบนใบหน้าที่ตรงกับไฝของคุณ ซ้ายขวานับตามเจ้าของใบหน้า')
  + `<section class="band pinkb"><div class="two"><div id="fc" style="max-width:460px;width:100%;margin:auto">${face()}</div><div class="stackv gap24"><div class="stackv" id="mr2" aria-live="polite">${mres()}</div><div class="field"><label for="ms">หรือเลือกจากรายชื่อ</label><select id="ms">${DD.MOLES.map((o, i) => `<option value="${i}" ${i === mole ? 'selected' : ''}>${o[0]}</option>`).join('')}</select></div><p>ตำราเชื่อว่าไฝสีเข้ม กลม นูน ผิวเรียบให้ผลชัดกว่าไฝจาง ถ้าไฝโตเร็ว เปลี่ยนสี ขอบไม่เรียบ คัน หรือมีเลือดออก ควรพบแพทย์ผิวหนัง</p></div></div></section>
  <section class="band stackv gap24"><h2>ไฝบนร่างกาย</h2><div class="pairs">${DD.BODY_MOLES.map((b) => `<p><b>${b[0]}</b><br>${b[1]}</p>`).join('')}</div></section>`,
mount(m) {
  const set = (i, f) => { mole = i; $('#fc').innerHTML = face(); $('#mr2').innerHTML = mres(); $('#ms').value = i; bind(); if (f) $(`.mole[data-i="${i}"]`, m).focus({ preventScroll: true }); };
  const bind = () => $$('.mole', m).forEach((g) => { g.onclick = () => set(+g.dataset.i, true); g.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(+g.dataset.i, true); } }; });
  $('#ms').onchange = (e) => set(+e.target.value); bind();
} };
})();
