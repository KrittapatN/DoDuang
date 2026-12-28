(function () {
const DD = window.DD, A = DD.astro, L = DD.life, U = DD.ui, art = DD.art, { $, $$ } = U, { cir, rect, ln, tx } = art;
const key = (p) => `tl.${p.y}-${p.m}-${p.d}`, BIG = { 5: 'พฤหัส', 7: 'เสาร์', 8: 'ราหู', 0: 'ยูเรนัส' };
let filt = 'all', open = false;
const my = (T, a) => { const d = T.dateAt(a); return `${DD.MONTHS_SHORT[d.m - 1]} ${d.y + 543}`; };
const span = (T, e) => { const a = my(T, Math.max(0, e.from)), b = my(T, e.to); return a === b ? a : `${a} – ${b}`; };
const ages = (e) => { const a = Math.max(0, Math.floor(e.from)), b = Math.floor(e.to); return a === b ? `อายุ ${a}` : `อายุ ${a}–${b}`; };
const area = (e, a = e.from) => DD.AREA[e.area === 'love' && a < 13 ? 'friend' : e.area];
const chip = ([n, c, i]) => `<span class="tag" style="background:${c};color:${i}">${n}</span>`;
const isPast = (T, e) => e.from < T.age && (e.from + e.to) / 2 >= 6;
const checkable = isPast;
const pastTxt = (e) => DD.LINE[e.k][Math.max(1, L.band((e.from + e.to) / 2))] || DD.LINE[e.k][3];

/* ===== ภาพเดียวทั้งชีวิต ===== */
function lifeSvg(T) {
  const a1 = Math.ceil(T.end / 5) * 5, W = 1060, X0 = 116, X = (a) => X0 + (a / a1) * (W - X0 - 14), rows = [['work', 'การงาน'], ['money', 'การเงิน'], ['love', 'ความรัก'], ['home', 'บ้าน'], ['far', 'ไปไกล'], ['self', 'ใจและตัวตน']];
  let s = rect(X(0), 34, X(T.age) - X(0), 430, 'var(--pink)', 0);
  for (let a = 0; a <= a1; a += 5) s += ln(`M${X(a)} 30V464`, 'var(--line)', 1) + (a % 10 === 0 ? tx(X(a), 22, a, 17, 'var(--soft)') : '');
  s += `<text x="0" y="22" font-size="17" fill="var(--soft)">อายุ</text><text x="0" y="68" font-size="18" fill="currentColor">เสวยอายุ</text>`;
  for (const c of T.chapters) { const x = X(c.from), w = X(Math.min(c.to, a1)) - x, P = DD.PLANETS[c.p]; if (w > 0) s += rect(x + 1, 42, w - 2, 40, P.c, 7) + (w > 60 ? tx(x + w / 2, 69, P.n, 18, P.ink) : w > 22 ? tx(x + w / 2, 69, P.num, 20, P.ink) : ''); }
  rows.forEach(([k, n], i) => {
    const y = 104 + i * 60; s += `<text x="0" y="${y + 26}" font-size="18" fill="currentColor">${n}</text>` + ln(`M${X0} ${y + 20}H${W - 14}`, 'var(--line)', 1);
    for (const e of T.ev.filter((q) => q.area === k)) { const x = X(Math.max(0, e.from)), w = Math.max(9, X(e.to) - x), good = e.w > 0; s += `<g data-e="${e.id}" class="pl">${e.mark ? `<path d="M${x + w / 2} ${y + 4}l15 16-15 16-15-16z" fill="var(--ink)"/>` : good ? rect(x, y + 4, w, 32, DD.AREA[k][1], 9) : `<rect x="${x + 1.5}" y="${y + 9}" width="${w - 3}" height="22" rx="5" fill="var(--paper)" fill-opacity=".55" stroke="${DD.AREA[k][1]}" stroke-width="3"/>`}${rect(x - 3, y - 4, w + 6, 48, 'transparent')}</g>`; }
  });
  s += ln(`M${X(T.age)} 28V464`, 'var(--ink)', 3) + rect(X(T.age) - 34, 462, 68, 26, 'var(--ink)', 13) + tx(X(T.age), 481, 'ตอนนี้', 16, 'var(--paper)');
  return art.svg(W, 492, 'แผนภาพช่วงชีวิตแยกตามด้าน', s, 0, 0, 'style="min-width:900px;width:100%;height:auto;display:block"');
}

/* ===== สรุปบนสุด ===== */
function summary(T) {
  const now = T.ev.filter((e) => e.from <= T.age && e.to > T.age && !e.mark), fut = T.ev.filter((e) => e.from > T.age), P = DD.PLANETS;
  const next = fut.find((e) => e.w > 0), f = (...k) => T.ev.find((e) => e.to > T.age && k.includes(e.k)), work = f('j10'), love = T.ev.filter((e) => e.to > T.age && (e.k === 'j7' || e.k === 'j5'))[0], when = (e) => (e.from <= T.age ? `กำลังอยู่ในช่วงนี้ถึง ${my(T, e.to)}` : span(T, e));
  const yrs = T.years.filter((y) => y.y > T.dateAt(T.age).y && y.y <= T.dateAt(T.age).y + 15), top = yrs.slice().sort((a, b) => b.s - a.s)[0], ar = Object.entries(top.by).filter(([, v]) => v > 0.2).sort((a, b) => b[1] - a[1]).map(([k]) => DD.AREA[k][0]);
  const O = [['ตอนนี้', `${P[T.chap.p].n}เสวยอายุ มี${P[T.sub.p].n}เข้าแทรกถึง ${my(T, T.sub.to)} ${DD.DASA[T.chap.p]}`]];
  const say = (L1) => L1.slice(0, 2).map((e) => `<b>${DD.LINE[e.k][0]}</b> ถึง ${my(T, e.to)} ${DD.LINE[e.k][4]}`).join('<br>'), h = now.filter((e) => e.w < 0), g = now.filter((e) => e.w > 0);
  if (h.length) O.push(['สิ่งที่กดอยู่', say(h)]); if (g.length) O.push(['สิ่งที่หนุนอยู่', say(g)]);
  if (next) O.push(['กำลังจะมา', `<b>${DD.LINE[next.k][0]}</b> ${span(T, next)} ${DD.LINE[next.k][4]}`]);
  if (work) O.push(['จังหวะงาน', `หน้าต่างงานที่ดีที่สุดรอบนี้คือ <b>${when(work)}</b>`]); if (love) O.push(['จังหวะรัก', `ประตูเรื่องคู่เปิด <b>${when(love)}</b>`]);
  O.push(['ปีที่ควรจดไว้', `<b>พ.ศ. ${top.y + 543}</b> ปีที่คุณอายุครบ ${top.age}${ar.length ? ` แรงหนุนมาจากด้าน${ar.slice(0, 3).join(' ')}` : ''}`]);
  return { O, now, top };
}

/* ===== คำถามตรง ๆ ===== */
function qa(T, p) {
  const f = (k, after = T.age) => T.ev.find((e) => e.to > after && k.includes(e.k)), wh = (e) => (e ? (e.from <= T.age ? `ตอนนี้ถึง ${my(T, e.to)}` : span(T, e)) : 'ไกลกว่าช่วงที่คำนวณ'), has = (...k) => T.ev.find((e) => e.from <= T.age && e.to > T.age && k.includes(e.k)), c = T.c, H = (n) => A.PLANETS.filter((q) => q < 9 && c.pos[q].house === n), nm = (a) => a.map((q) => DD.PLANETS[q].n).join(' ');
  const mon = f(['j2', 'j11']), s10 = has('s10'), j10 = f(['j10']), Q = [], h2 = H(1), h7 = H(6), good2 = h2.filter((q) => [2, 4, 5, 6].includes(q));
  Q.push(['ฉันจะรวยไหม', good2.length ? 'หาเงินได้ดีกว่าคนส่วนใหญ่ แต่ต้องมีคนหรือระบบช่วยเก็บ' : h2.includes(7) ? 'รวยช้าแต่อยู่นาน เงินมาจากของที่ถือยาว' : 'เงินมาตามฝีมือ ไม่ใช่โชคก้อนเดียว', `${h2.length ? `ภพกดุมภะของคุณมี${nm(h2)}` : `ภพกดุมภะไม่มีดาว ให้ดูเจ้าเรือนคือ${DD.PLANETS[DD.SIGNS[A.mod(c.base + 1, 12)].lord].n}`} ช่วงเงินขยับรอบถัดไปคือ ${wh(mon)}`, DD.LINE[mon ? mon.k : 'j2'][5]]);
  Q.push(['ควรลาออกตอนนี้ไหม', has('j10') ? 'ย้ายได้ ถ้ามีที่ใหม่รออยู่ ช่วงนี้คนเปิดประตูให้' : s10 ? 'ยังไม่ควรออกแบบไม่มีแผน งานหนักช่วงนี้กำลังสร้างชื่อให้คุณ' : has('sm') ? 'ใจล้าอาจทำให้ทุกที่ดูแย่ พักก่อนแล้วค่อยตัดสินใจ' : 'ออกได้เมื่อมีข้อเสนอในมือ ดาวไม่ได้เร่งและไม่ได้ห้าม', `หน้าต่างเปลี่ยนงานที่ดีที่สุดคือ ${wh(j10)}`, 'เก็บเงินสำรองหกเดือนก่อนยื่นใบลา']);
  const lv = f(['j7']), l5 = f(['j5']), s7 = has('s7', 'r7');
  Q.push(['เมื่อไรจะเจอคนที่ใช่', `ช่วงที่ชัดที่สุดคือ ${wh(lv)}`, `พฤหัสเข้าภพปัตนิของคุณราว 12 ปีครั้ง ช่วงที่ใจเปิดและมีคนเข้ามาคุยคือ ${wh(l5)}${h7.length ? ` ในดวงเกิดมี${nm(h7)}อยู่ภพคู่` : ''}`, h7.includes(7) ? 'เสาร์อยู่ภพคู่ รักช้าแต่มั่นคง อย่าเร่งตามเพื่อน' : 'คบหลายวงสังคมไว้ก่อนถึงช่วงนั้นครึ่งปี']);
  Q.push(['คนที่คบอยู่จะไปรอดไหม', s7 ? 'กำลังถูกทดสอบ ถ้าคุยเรื่องยากได้ก็ไปต่อได้ยาว' : 'ไม่มีดาวหนักกดเรื่องคู่ตอนนี้ ผลขึ้นกับสิ่งที่สองคนทำ', `ช่วงทดสอบความสัมพันธ์รอบ${s7 ? 'นี้' : 'หน้า'}คือ ${wh(f(['s7', 'r7']))}`, 'เทียบสองคนได้ที่หน้ากลยุทธ์มัดใจและดวงสมพงษ์']);
  const sm = f(['sm']), hv = T.ev.filter((e) => e.w < 0 && e.from <= T.age && e.to > T.age);
  Q.push(['ทำไมช่วงนี้เหนื่อยจัง', hv.length ? `เพราะ${hv.map((e) => DD.LINE[e.k][0]).join(' และ')} ซ้อนอยู่` : 'ดาวใหญ่ไม่ได้กดคุณ ลองดูเรื่องนอน งาน และคนรอบตัวก่อน', hv.length ? `จะเริ่มเบาเมื่อถึง ${my(T, Math.min(...hv.map((e) => e.to)))}` : `ช่วงหนักใจรอบใหญ่ถัดไปคือ ${wh(sm)}`, 'ถ้าเศร้าหรือนอนไม่หลับเกินสองสัปดาห์ ควรคุยกับแพทย์ โทรสายด่วนสุขภาพจิต 1323 ได้ตลอดวัน']);
  Q.push(['ย้ายบ้านหรือไปต่างประเทศเมื่อไรดี', `ต่างประเทศ ${wh(f(['j9', 'r9']))}`, `เรื่องบ้านและที่อยู่ ${wh(f(['j4']))} ส่วนช่วงที่เรื่องบ้านเปลืองแรงคือ ${wh(f(['s4']))}`, 'ยื่นเอกสารให้ทันครึ่งแรกของช่วง']);
  let best = null; for (let i = 0; i + 9 < T.years.length; i++) { const y = T.years[i]; if (y.age < 18) continue; const s = T.years.slice(i, i + 10).reduce((a, q) => a + q.s, 0); if (!best || s > best.s) best = { s, a: y.age, y: y.y }; }
  if (best) Q.push(['ช่วงพีคของชีวิตอยู่ตรงไหน', `อายุ ${best.a}–${best.a + 9} หรือ พ.ศ. ${best.y + 543}–${best.y + 552}`, best.a + 9 < T.age ? 'ผ่านมาแล้วหนึ่งรอบ นับจากดาวที่หนุนลบดาวที่กดในสิบปีติดกัน รอบถัดไปอยู่ไกลกว่าช่วงที่คำนวณ' : best.a <= T.age ? 'คุณอยู่ในช่วงนั้นแล้ว นับจากดาวที่หนุนลบดาวที่กดในสิบปีติดกัน' : 'ยังมาไม่ถึง นับจากดาวที่หนุนลบดาวที่กดในสิบปีติดกัน', 'ใช้ช่วงก่อนหน้าเตรียมทักษะและเงินทุน']);
  const bad = T.years.filter((y) => y.age > T.age && y.age < T.age + 6).sort((a, b) => a.s - b.s)[0];
  if (bad) Q.push(['ปีไหนควรระวังที่สุดในห้าปีนี้', bad.s < -0.3 ? `พ.ศ. ${bad.y + 543} ตอนอายุ ${bad.age}` : 'ห้าปีข้างหน้าไม่มีปีที่หนักชัดเจน', bad.s < -0.3 ? `แรงกดมาจากด้าน${Object.entries(bad.by).filter(([, v]) => v < 0).sort((a, b) => a[1] - b[1]).map(([k]) => DD.AREA[k][0]).join(' และ')}` : `ปีที่แรงหนุนน้อยที่สุดคือ พ.ศ. ${bad.y + 543}`, 'เลี่ยงหนี้ก้อนใหม่ และตรวจสุขภาพก่อนเข้าปีนั้น']);
  return Q;
}

/* ===== ผลการติ๊ก ===== */
function score(T, marks) {
  const L0 = T.ev.filter((e) => checkable(T, e)), done = L0.filter((e) => e.id in marks), yes = done.filter((e) => marks[e.id] === 1), by = [5, 7, 8].map((p) => { const d = done.filter((e) => e.p === p), y = d.filter((e) => marks[e.id] === 1); return [p, y.length, d.length]; }).filter((x) => x[2]);
  const best = by.filter((x) => x[2] >= 2).sort((a, b) => b[1] / b[2] - a[1] / a[2])[0], pct = done.length ? Math.round((yes.length / done.length) * 100) : 0;
  return `<p class="big"><b>${yes.length} ตรง</b> จาก ${done.length} ข้อที่ตอบ (มี ${L0.length} ข้อ)</p><div class="track" style="height:18px"><i style="width:${pct}%"></i></div>${done.length < 5 ? '<p>ตอบอย่างน้อย 5 ข้อ แล้วจะบอกว่าดาวดวงไหนทายคุณแม่นที่สุด</p>' : `<p>${by.map(([p, y, d]) => `${BIG[p]} ตรง ${y}/${d}`).join(' · ')}</p><p>${pct >= 70 ? 'ดวงนี้เข้ากับชีวิตคุณค่อนข้างมาก' : pct >= 45 ? 'ตรงบ้างไม่ตรงบ้าง ซึ่งใกล้เคียงกับการเดาทั่วไป' : 'ส่วนใหญ่ไม่ตรง ลองตรวจเวลาเกิด หรือไม่ต้องให้น้ำหนักกับหน้านี้มาก'}${best && best[1] / best[2] >= 0.5 ? ` เวลาอ่านอนาคต ให้น้ำหนักแถวของดาว<b>${BIG[best[0]]}</b>มากกว่าดวงอื่น` : ''}</p>`}<p class="small soft">คำทำนายกว้าง ๆ มีโอกาสตรงกับใครก็ได้ การติ๊กข้อที่ไม่ตรงด้วยจึงสำคัญ คำตอบอยู่ในเครื่องนี้เท่านั้น</p>`;
}
const evRow = (T, e, marks) => { const d = checkable(T, e), m = marks[e.id]; return `<li class="tlr" id="e-${e.id}"><div><b>${span(T, e)}</b><small>${ages(e)}</small></div><div><div class="row" style="gap:8px">${chip(area(e))}<b>${DD.LINE[e.k][0]}</b><small>${e.p === 0 ? '' : 'ดาว'}${BIG[e.p]}</small></div><p>${pastTxt(e)}</p></div>${d ? `<div class="row yn" role="group" aria-label="ตรงกับคุณไหม"><button class="chip" data-m="${e.id}" data-v="1" aria-pressed="${m === 1}">ตรง</button><button class="chip" data-m="${e.id}" data-v="0" aria-pressed="${m === 0}">ไม่ตรง</button></div>` : ''}</li>`; };
function pastHtml(T, marks) {
  return T.chapters.filter((c) => c.from < T.age).map((c) => {
    const L1 = T.ev.filter((e) => isPast(T, e) && e.from >= c.from && e.from < c.to), P = DD.PLANETS[c.p], cur = c === T.chap;
    return `<section class="chp"><header style="background:${P.c};color:${P.ink}"><span class="disc" style="background:${P.ink};color:${P.c}">${P.num}</span><div><h3>${P.n}เสวยอายุ ${Math.round(c.from)}–${Math.round(c.to)} ปี${cur ? ' (ตอนนี้)' : ''}</h3><p>${DD.DASA[c.p]}</p></div></header><ul>${L1.map((e) => evRow(T, e, marks)).join('') || `<li style="padding:16px 18px">${c.to <= 6 ? 'ก่อนอายุ 6 ปีเป็นช่วงที่คุณจำไม่ได้ ลองถามคนที่บ้านว่าตรงกับคำอ่านด้านบนไหม' : 'ไม่มีดาวใหญ่เข้าจุดสำคัญในช่วงนี้'}</li>`}</ul></section>`;
  }).join('');
}
function futHtml(T) {
  const lim = open ? T.end : T.age + 3, F = T.ev.filter((e) => e.to > T.age && e.from < lim && (filt === 'all' || e.area === filt));
  return `<div class="scroll"><table class="stack"><thead><tr><th>เมื่อไร</th><th>ด้าน</th><th>สิ่งที่กำลังจะมา</th><th>ควรทำอะไร</th></tr></thead><tbody>${F.map((e) => `<tr class="${e.from <= T.age ? 'on' : ''}"><td><b>${e.from <= T.age ? `ตอนนี้ – ${my(T, e.to)}` : span(T, e)}</b><br><small>${ages(e.from < T.age ? { from: T.age, to: e.to } : e)}</small></td><td data-l="ด้าน">${chip(DD.AREA[e.area])}</td><td data-l="สิ่งที่จะมา"><b>${DD.LINE[e.k][0]}</b> ${DD.LINE[e.k][4]} <small>(${BIG[e.p]})</small></td><td data-l="ควรทำ">${DD.LINE[e.k][5]}</td></tr>`).join('') || '<tr><td colspan="4">ไม่มีดาวใหญ่เข้าด้านนี้ในช่วงที่เลือก</td></tr>'}</tbody></table></div>`;
}
const pick = (T, e) => `<div class="row" style="gap:10px">${chip(area(e))}<b class="big">${DD.LINE[e.k][0]}</b><span>${span(T, e)} · ${ages(e)}</span></div><p>${e.from > T.age ? `${DD.LINE[e.k][4]} <b>ควรทำ</b> ${DD.LINE[e.k][5]}` : pastTxt(e)}</p>`;

DD.pages.timeline = { title: 'เส้นเวลาชีวิต', html() {
  const p = U.getProfile(), T = L.timeline(p), S = summary(T), marks = U.store.get(key(p), {}), Q = qa(T, p), cur = S.now[0] || T.ev.find((e) => e.to > T.age);
  return U.head('timeline', 'เส้นเวลาชีวิต', 'อ่านอดีตให้คุณตรวจก่อนว่าตรงไหม แล้วค่อยดูว่าข้างหน้ามีอะไรรออยู่', true)
  + `<section class="band"><h2>คุณในหนึ่งหน้า</h2><dl class="sumr">${S.O.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${T.c.known ? '' : '<p class="small soft">ไม่ทราบเวลาเกิด จึงนับภพจากราศีจันทร์แทนลัคนา ช่วงเวลาอาจเลื่อนได้มาก</p>'}${U.shareRow}</section>`
  + `<section class="band pinkb stackv"><h2>ชีวิตของคุณในภาพเดียว</h2><p>แท่งทึบคือช่วงที่ดาวหนุน แท่งโปร่งคือช่วงที่ต้องใช้แรง แตะแท่งเพื่ออ่าน เลื่อนซ้ายขวาได้</p><div class="panel" style="padding:14px"><div class="scroll" id="lv" tabindex="0" role="group" aria-label="แผนภาพเลื่อนได้">${lifeSvg(T)}</div></div><div class="panel" id="lp" aria-live="polite">${pick(T, cur)}</div></section>`
  + `<section class="band stackv gap24"><div class="two l"><div class="stackv"><h2>ที่ผ่านมา ตรงกับคุณไหม</h2><p>เลือกตรงหรือไม่ตรงในแต่ละช่วง แล้วดูว่าควรเชื่อส่วนอนาคตแค่ไหน</p></div><div class="panel" id="sc" aria-live="polite">${score(T, marks)}</div></div>${pastHtml(T, marks)}</section>`
  + `<section class="band pinkb stackv"><h2>ข้างหน้าจะเป็นอย่างไร</h2><div class="chips" role="group" aria-label="เลือกด้าน">${[['all', 'ทั้งหมด'], ...['work', 'money', 'love', 'home', 'far', 'self'].map((k) => [k, DD.AREA[k][0]])].map(([k, n]) => `<button class="chip" data-f="${k}" aria-pressed="${k === filt}">${n}</button>`).join('')}</div><div id="fu">${futHtml(T)}</div><button class="btn line" id="more" style="justify-self:start">${open ? 'ดูแค่ 3 ปี' : 'ดูยาวถึง 16 ปี'}</button></section>`
  + `<section class="band stackv"><h2>คำถามที่ไม่กล้าถามใคร</h2><div>${Q.map(([q, a, w, d], i) => `<details ${i ? '' : 'open'}><summary>${q}</summary><div><p class="big"><b>${a}</b></p><p>${w}</p><p><b>ทำอะไรได้</b> ${d}</p></div></details>`).join('')}</div></section>`;
}, mount(m) {
  const p = U.getProfile(), T = L.timeline(p), S = summary(T), v = $('#lv'); v.scrollLeft = (T.age / Math.ceil(T.end / 5) / 5) * v.scrollWidth - v.clientWidth / 2;
  $$('[data-e]', m).forEach((g) => (g.onclick = () => { $('#lp').innerHTML = pick(T, T.ev.find((e) => e.id === g.dataset.e)); }));
  $$('[data-m]', m).forEach((b) => (b.onclick = () => { const k = U.store.get(key(p), {}), n = +b.dataset.v; if (k[b.dataset.m] === n) delete k[b.dataset.m]; else k[b.dataset.m] = n; U.store.set(key(p), k); $$(`[data-m="${b.dataset.m}"]`, m).forEach((x) => x.setAttribute('aria-pressed', k[b.dataset.m] === +x.dataset.v)); $('#sc').innerHTML = score(T, k); }));
  const fs = $$('[data-f]', m); fs.forEach((b) => (b.onclick = () => { filt = b.dataset.f; U.press(fs, b); $('#fu').innerHTML = futHtml(T); }));
  $('#more').onclick = () => { open = !open; $('#more').textContent = open ? 'ดูแค่ 3 ปี' : 'ดูยาวถึง 16 ปี'; $('#fu').innerHTML = futHtml(T); };
  U.bindShare(m, 'เส้นเวลา', () => 'เส้นเวลาชีวิตของฉัน', () => S.O.map(([a, b]) => `${a}: ${b.replace(/<br>/g, ' / ').replace(/<[^>]+>/g, '')}`).join('\n'));
} };
})();
