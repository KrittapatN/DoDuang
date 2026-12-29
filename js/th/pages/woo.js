(function () {
const DD = window.DD, A = DD.astro, L = DD.life, C = DD.cn, U = DD.ui, art = DD.art, { $, $$, esc } = U;
let sel = 0; const stage = () => U.store.get('stage', 'crush'), WD = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'], LV = ['ควรเลี่ยง', 'ธรรมดา', 'ดี', 'วันทอง'];
const pair = () => { const b = U.store.get('partner', null); if (!b) return null; const a = U.getProfile(), c = L.couple(a, b); return { a, b, c, W: L.windows(c, A.today()) }; };
const who = (b) => (b.name ? esc(b.name) : 'เขา');
/* pick three golden days at least five days apart, in date order */
function steps(W) { const g = W.map((x, i) => ({ ...x, i })).filter((x) => x.lv >= 2).sort((a, b) => b.s - a.s || a.i - b.i), o = []; for (const x of g) { if (o.length < 3 && o.every((y) => Math.abs(y.i - x.i) >= 5)) o.push(x); } return o.sort((a, b) => a.i - b.i); }
const hoursT = (c) => { const h = L.goodHours(c.you.day.b); return h.slice(0, 3).map((i) => DD.HOURS12[i]).join(' และ '); };
const stemDisc = (s, n) => { const S = DD.STEMS[s], E = DD.EL5[C.STEM_EL[s]]; return `<figure class="stm"><span style="background:${E.c};color:${E.ink}"><b class="han">${S.h}</b></span><figcaption><b>${n}</b>${S.img} ธาตุ${E.n}</figcaption></figure>`; };
function heart(c, na, nb) { /* two overlapping circles, more overlap for a higher score */
  const g = 152 - c.total * 1.05, E = [c.me, c.you].map((x) => DD.EL5[x.el]), { cir, tx, han } = art, x1 = 180 - g / 2, x2 = 180 + g / 2;
  return art.svg(360, 230, `ความเข้ากัน ${c.total} จาก 100`, `<defs><clipPath id="hc"><circle cx="${x1}" cy="100" r="88"/></clipPath></defs>${cir(x1, 100, 88, E[0].c)}${cir(x2, 100, 88, E[1].c)}<circle cx="${x2}" cy="100" r="88" fill="#ffc727" clip-path="url(#hc)"/>${tx(180, 112, c.total, 44, '#3a0a12', 'font-family="Chonburi,serif"')}${tx(Math.max(50, x1 - 40), 214, na, 18, 'currentColor')}${tx(Math.min(310, x2 + 40), 214, nb, 18, 'currentColor')}`);
}
function cal(W) {
  const f = A.weekday(W[0].d);
  return `<div class="cal" role="group" aria-label="เลือกวัน">${WD.map((w) => `<span>${w}</span>`).join('')}${'<i></i>'.repeat(f)}${W.map((x, i) => `<button data-i="${i}" class="g${x.lv === 3 ? 3 : x.lv === 2 ? 2 : x.lv === 0 ? 0 : 1}" aria-pressed="${i === sel}" aria-label="${U.dayDate(x.d)} ${LV[x.lv]}">${x.d.d}<small>${x.d.d === 1 || i === 0 ? DD.MONTHS_SHORT[x.d.m - 1] : x.lv === 3 ? 'ทอง' : x.lv === 2 ? 'ดี' : x.lv === 0 ? 'เลี่ยง' : '·'}</small></button>`).join('')}</div>`;
}
const dayBox = (x, c) => `<h3>${U.dayDate(x.d)}</h3><p class="big"><b>${LV[x.lv]}</b></p>${x.why.length ? `<ul class="stackv" style="gap:6px">${x.why.map(([v, k]) => `<li>${v > 0 ? 'หนุน' : 'ต้าน'} ${DD.WOO_WHY[k][0].toLowerCase()}${DD.WOO_WHY[k].slice(1)}</li>`).join('')}</ul>` : '<p>ไม่มีแรงหนุนหรือแรงต้านเด่น คุยเรื่องทั่วไปได้</p>'}${x.lv ? `<p><b>เวลาที่เหมาะ</b> ${hoursT(c)} น.</p>` : '<p>เก็บเรื่องสำคัญไว้วันอื่น</p>'}`;
function result() {
  const P = pair(); if (!P) return '<section class="band pinkb"><p class="big">ใส่วันเกิดของเขาด้านบน แล้วกดดูกลยุทธ์</p></section>';
  const { b, c, W } = P, n = who(b), st = stage(), W1 = DD.WOO[c.you.dm], R = DD.WOO_REL[DD.GODS10[c.seesMe].g], R2 = DD.WOO_REL[DD.GODS10[c.seesYou].g], pl = DD.WOO_PLAN[st], S = steps(W), v = c.total >= 70 ? ['ลุยได้ มีทุนเดิมดี', 'พื้นดวงเปิดให้กัน สิ่งที่ต้องทำคือเลือกจังหวะ ไม่ใช่ฝืน'] : c.total >= 55 ? ['ไปได้ ถ้าเล่นตามจังหวะเขา', 'มีทั้งแรงดึงและจุดที่ต่าง ทำตามแผนสามขั้นด้านล่างทีละขั้น'] : ['ต้องใช้เวลาและความจริงใจมากกว่าคู่อื่น', 'ธรรมชาติต่างกันชัด ถ้าเขาตอบรับแม้เพียงเล็กน้อยก็มีความหมาย'];
  const low = [['แรงดึงดูด', c.pull], ['ความสบายใจ', c.ease], ['การไปได้ยาว', c.last]].sort((x, y) => x[1] - y[1]);
  sel = S[0] ? S[0].i : 0;
  return `<section class="band deepb"><div class="two l" style="align-items:center"><div>${heart(c, 'คุณ', n)}</div><div class="stackv"><h2>${v[0]}</h2><p class="big">${v[1]}</p><div class="bars">${U.bar('แรงดึงดูด', c.pull, 'จากศุกร์กับอังคาร และก้านวันของทั้งสอง', 100)}${U.bar('ความสบายใจ', c.ease, 'จากจันทร์ กิ่งวัน และธาตุวัน', 100)}${U.bar('ไปได้ยาว', c.last, 'จากธาตุที่เติมให้กัน และปีเกิด', 100)}</div><p>สิ่งที่ต้องลงแรงมากที่สุดคือ<b>${low[0][0].toLowerCase()}</b> ส่วนสิ่งที่มีอยู่แล้วคือ<b>${low[2][0].toLowerCase()}</b></p>${U.shareRow}</div></div></section>
  <section class="band stackv gap24"><h2>หัวใจของ ${n}</h2><div class="two l"><div class="row" style="justify-content:center;gap:28px">${stemDisc(c.me.dm, 'คุณ')}${stemDisc(c.you.dm, n)}</div><div class="stackv"><h3>${R[0]}</h3><p class="big">${R[1]}</p><p><b>มักสะดุดตรงไหน</b> ${R[2]}</p><p class="soft"><b>ในใจของคุณเอง</b> ${R2[3]}</p>${U.deep(`${n} แบบเจาะลึก`, DD.D.stem(c.you.dm).slice(1), ['ditian'])}${c.stem ? '<p><b>ก้านวันของสองคนรวมกันได้</b> ตำราถือเป็นคู่ที่ดึงกันเข้าหาแม้ไม่ได้ตั้งใจ</p>' : ''}</div></div>
  <div class="big3"><div class="panel"><h3>อะไรเปิดใจเขา</h3><p>${W1.open}</p></div><div class="panel"><h3>อะไรปิดใจเขา</h3><p>${W1.shut}</p></div><div class="panel"><h3>สัญญาณว่าสนใจ</h3><p>${W1.sign}</p></div></div>
  <div class="two"><div class="stackv"><h3>เขารักแบบไหน</h3><p>ศุกร์ในราศี${DD.SIGNS[c.nb.pos[3].sign].n} ${DD.WSIGN[3][c.nb.pos[3].sign]}</p><p>จันทร์ในราศี${DD.SIGNS[c.nb.pos[1].sign].n} ${DD.WSIGN[1][c.nb.pos[1].sign]}</p>${b.time ? '' : '<p class="small soft">ไม่ทราบเวลาเกิดของเขา ราศีจันทร์อาจคลาดได้หนึ่งราศี</p>'}</div><div class="stackv"><h3>ชวนไปที่ไหนดี</h3><p class="big">${W1.date}</p><h3>ข้อความแรกที่เข้าถึงใจเขา</h3><blockquote class="say">${W1.say}</blockquote><button class="btn line" id="cpSay" style="justify-self:start">คัดลอกข้อความ</button></div></div></section>
  <section class="band pinkb stackv gap24"><div class="stackv"><h2>แผนสามขั้น</h2><p class="big">${DD.WOO_PACE[c.you.el]}</p></div><ol class="plan">${[0, 1, 2].map((i) => `<li><span class="num">${i + 1}</span><h3>${pl[i][0]}</h3><p>${pl[i][1]}</p><p>${S[i] ? `<b>ลงมือ ${U.dayDate(S[i].d)}</b><br>${hoursT(c)} น.` : 'รอวันที่ดีในรอบถัดไป'}</p></li>`).join('')}</ol><p class="big"><b>ตอนนี้ยังไม่ควรทำอะไร</b> ${pl[3]}</p></section>
  <section class="band"><div class="two r"><div class="stackv"><h2>หน้าต่างทอง 9 สัปดาห์</h2>${cal(W)}<div class="keyr"><span><i style="background:var(--g3,var(--red))"></i> วันทอง</span><span><i style="background:var(--g2,light-dark(#f58d94,#9c2a3c))"></i> ดี</span><span><i style="background:var(--pink)"></i> ธรรมดา</span><span><i style="box-shadow:inset 0 0 0 1px var(--line)"></i> ควรเลี่ยง</span></div></div><div class="panel pin" id="wd" aria-live="polite">${dayBox(W[sel], c)}</div></div></section>
  <section class="band deepb"><div class="stackv" style="max-width:760px"><h2>เส้นที่ไม่ควรข้าม</h2><p class="big">ผังดวงบอกจังหวะเวลาได้ แต่ไม่ได้ให้สิทธิ์เหนือใจใคร ถ้าเขาบอกว่าไม่หรือดูไม่สบายใจ ให้หยุดทันที ไม่ว่าวันจะทองแค่ไหน</p></div></section>`;
}
DD.pages.woo = { title: 'กลยุทธ์มัดใจ', html() {
  const b = U.store.get('partner', null), v = b || { y: 1996, m: 11, d: 8, time: null }, st = stage();
  return U.head('woo', 'กลยุทธ์มัดใจ', 'อ่านใจเขา หาสิ่งที่เปิดใจ แล้วเลือกวันที่ควรลงมือ', true)
  + `<section class="band"><form id="wf" class="stackv gap24" novalidate style="max-width:820px"><div class="stackv"><h2>ตอนนี้สองคนอยู่ตรงไหน</h2><div class="stg" role="group" aria-label="สถานะความสัมพันธ์">${DD.STAGE.map(([k, n, d]) => `<button type="button" data-s="${k}" aria-pressed="${k === st}"><b>${n}</b><small>${d}</small></button>`).join('')}</div></div>
  <div class="stackv"><h2>วันเกิดของเขา</h2><div class="field"><label for="wo-n">ชื่อ (ไม่ใส่ก็ได้)</label><input id="wo-n" maxlength="40" value="${esc(v.name || '')}" autocomplete="off"></div>${U.dateFields('wo', v, 'วันเกิดของเขา (ค.ศ.)')}<div class="field"><label for="wo-t">เวลาเกิด (ไม่ทราบให้เว้นว่าง)</label><input id="wo-t" type="time" value="${v.time ? U.hm(v.time.h, v.time.min) : ''}"></div><p class="err" id="wo-e" role="alert" hidden></p><button class="btn" style="justify-self:start">ดูกลยุทธ์</button></div></form></section><div id="wr">${result()}</div>`;
}, mount(m) {
  const bind = () => {
    const P = pair(); if (!P) return; const { b, c, W } = P;
    const bs = $$('#wr [data-i]'); bs.forEach((x) => (x.onclick = () => { sel = +x.dataset.i; U.press(bs, x); $('#wd').innerHTML = dayBox(W[sel], c); }));
    $('#cpSay').onclick = () => U.copy(DD.WOO[c.you.dm].say);
    U.bindShare($('#wr'), 'มัดใจ', () => `กลยุทธ์มัดใจ${b.name || 'เขา'}`, () => { const pl = DD.WOO_PLAN[stage()], S = steps(W), w = DD.WOO[c.you.dm]; return `คะแนน ${c.total}/100 แรงดึงดูด ${c.pull} ความสบายใจ ${c.ease} ไปได้ยาว ${c.last}\nเปิดใจด้วย: ${w.open}\nเลี่ยง: ${w.shut}\n${[0, 1, 2].map((i) => `${i + 1} ${pl[i][0]}${S[i] ? ` (${U.dayDate(S[i].d)})` : ''}: ${pl[i][1]}`).join('\n')}`; });
  };
  const redraw = () => { $('#wr').innerHTML = result(); bind(); };
  const ss = $$('[data-s]', m); ss.forEach((x) => (x.onclick = () => { U.store.set('stage', x.dataset.s); U.press(ss, x); redraw(); }));
  $('#wf').onsubmit = (e) => { e.preventDefault(); const v = U.readDate('wo'), er = $('#wo-e'); er.hidden = !v.error; er.textContent = v.error || ''; if (v.error) return; U.store.set('partner', { ...v, name: $('#wo-n').value.trim(), time: U.readTime('wo'), prov: 0, lat: 13.75, lng: 100.5 }); redraw(); $('#wr').scrollIntoView(); };
  bind();
} };
})();
