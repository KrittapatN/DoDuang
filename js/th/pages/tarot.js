(function () {
const DD = window.DD, U = DD.ui, { $, $$, esc } = U;
let spread = 'three', topic = 'all', deck = [], picked = [], q = '';
const TOP = { all: 'ภาพรวม', love: 'ความรัก', work: 'การงาน', money: 'การเงิน' };
const by = (id) => DD.SPREADS.find((s) => s.id === id);
const fresh = () => { deck = U.shuffle(DD.CARDS.map((c) => c.id)).map((id) => ({ id, rev: U.rnd(100) < 35 })); picked = []; };
const topicText = (c) => topic === 'all' ? '' : topic === 'love' ? c.love : topic === 'work' ? c.work : c.money || c.work;
function summary(cs) {
  const n = cs.length, mj = cs.filter((x) => x.c.major).length, rv = cs.filter((x) => x.rev).length, su = {}; cs.forEach((x) => x.c.suit && (su[x.c.suit] = (su[x.c.suit] || 0) + 1));
  const top = Object.entries(su).sort((a, b) => b[1] - a[1])[0], out = [];
  if (spread === 'yes') { const s = cs.reduce((t, x, i) => t + (x.rev ? -x.c.yn * 0.5 : x.c.yn) * (i === 2 ? 2 : 1), 0); out.push(s >= 1.5 ? 'คำตอบเอนไปทาง <b>ใช่</b> แรงหนุนมีมากกว่าแรงต้าน' : s <= -1 ? 'คำตอบเอนไปทาง <b>ไม่ใช่</b> หรือยังไม่ใช่ตอนนี้' : 'คำตอบคือ <b>ยังไม่แน่</b> ขึ้นกับสิ่งที่คุณทำต่อจากนี้'); }
  if (n > 1) {
    out.push(mj / n >= 0.5 ? `มีไพ่ชุดใหญ่ ${mj} จาก ${n} ใบ เรื่องนี้เป็นจุดเปลี่ยนสำคัญของชีวิต ไม่ใช่เรื่องผ่าน ๆ` : mj ? `มีไพ่ชุดใหญ่ ${mj} จาก ${n} ใบ ส่วนที่เหลือเป็นเรื่องที่คุณจัดการได้ในชีวิตประจำวัน` : 'ไม่มีไพ่ชุดใหญ่เลย ผลขึ้นกับการลงมือของคุณเองเกือบทั้งหมด');
    if (top && top[1] > 1) out.push(`${DD.SUITS[top[0]].n}มากที่สุด น้ำหนักจึงอยู่ที่${DD.SUITS[top[0]].about} ${DD.SUIT_DEEP[top[0]][2]}`);
    if (rv > n / 2) out.push('ไพ่กลับหัวมากกว่าครึ่ง พลังยังติดขัดหรือกำลังทำงานอยู่ข้างใน ให้เวลาและทบทวนก่อนเร่ง');
  }
  const rk = {}; cs.forEach((x) => x.c.rank && (rk[x.c.rank] = (rk[x.c.rank] || 0) + 1)); const same = Object.entries(rk).find((x) => x[1] > 1); if (same) { const R = DD.RANK_DEEP[same[0]]; out.push(`${R[0]}ออกมา ${same[1]} ครั้ง หมายถึง${R[1]} ${R[2]}`); }
  if (n > 2) { const a = cs[0], z = cs[n - 1], sc = (x) => (x.rev ? -x.c.yn : x.c.yn), d = sc(z) - sc(a); out.push(`ไพ่ชุดนี้เริ่มด้วย ${a.c.n} และจบด้วย ${z.c.n} ${d > 0 ? 'เส้นขึ้น ตอนจบจึงเบากว่าตอนเริ่ม' : d < 0 ? 'เส้นลง ให้ถือไพ่ใบสุดท้ายเป็นคำเตือนล่วงหน้าและปรับตั้งแต่ตอนนี้' : 'เส้นทรงตัว ความอดทนจึงสำคัญกว่าความเร็ว'}`); }
  const last = cs[n - 1]; out.push(`คำแนะนำส่งท้าย: ${last.c.tip || (last.rev ? last.c.rev : last.c.up)}`);
  return out;
}
function result() {
  const s = by(spread), cs = picked.map((i) => ({ c: DD.CARDS[deck[i].id], rev: deck[i].rev }));
  return `<section class="band pinkb stackv gap24"><h2>${s.n}</h2>${q ? `<p class="big">คำถาม: ${esc(q)}</p>` : ''}<div class="spread n${s.pos.length}">${cs.map((x, i) => `<figure style="animation-delay:${i * 0.12}s"><div class="${x.rev ? 'rev' : ''}">${DD.art.cardArt(x.c)}</div><figcaption>${s.pos[i][0]}<b>${x.c.n}</b>${x.rev ? 'กลับหัว' : ''}</figcaption></figure>`).join('')}</div></section>
  <section class="band deepb stackv"><h2>ภาพรวมของคำทำนาย</h2>${summary(cs).map((t) => `<p class="big">${t}</p>`).join('')}</section>
  <section class="band"><h2>อ่านทีละใบ</h2>${cs.map((x, i) => `<div class="read"><div class="${x.rev ? 'rev' : ''}">${DD.art.cardArt(x.c, true)}</div><div class="stackv" style="gap:8px"><h3>${s.pos[i][0]}: ${x.c.n}${x.rev ? ' กลับหัว' : ''}</h3><p class="small soft">${s.pos[i][1]} · ${x.c.key}</p><p>${x.rev ? x.c.rev : x.c.up}</p>${topic === 'all' ? '' : `<p><b>ด้าน${TOP[topic]}</b> ${topicText(x.c)}${x.rev ? ' เมื่อไพ่กลับหัว ให้อ่านว่าเรื่องนี้ล่าช้าหรือยังไม่เต็มที่' : ''}</p>`}${U.deep('อ่านไพ่ใบนี้แบบเจาะลึก', DD.D.card(x.c, x.rev, s.pos[i][0]), ['waite'], cs.length <= 3)}</div></div>`).join('')}<div style="margin-top:24px">${U.shareRow}</div></section>`;
}
function table() {
  const need = by(spread).pos.length;
  if (picked.length === need) return result();
  return `<section class="band pinkb stackv" id="table"><h2>${by(spread).pos[picked.length][0]}: เลือกใบที่ ${picked.length + 1} จาก ${need}</h2><p>ตั้งใจถึงคำถาม แล้วแตะไพ่ที่รู้สึกว่าใช่</p><div class="row"><button class="btn" id="auto">หยิบให้ฉัน</button><button class="btn line" id="shuf">สับใหม่</button></div><div class="fan">${deck.map((_, i) => `<button data-i="${i}" ${picked.includes(i) ? 'disabled' : ''} aria-label="ไพ่คว่ำใบที่ ${i + 1}">${DD.art.cardBack}</button>`).join('')}</div></section>`;
}
function draw(m, scroll) {
  const t = $('#tt', m); t.innerHTML = table();
  $$('[data-i]', t).forEach((b) => (b.onclick = () => { picked.push(+b.dataset.i); const done = picked.length === by(spread).pos.length; draw(m, done); if (!done) { const n = $(`[data-i="${b.dataset.i}"]`, m), nx = $$('.fan button:not([disabled])', m); (nx.find((x) => +x.dataset.i > +n.dataset.i) || nx[0]).focus({ preventScroll: true }); } }));
  if ($('#auto')) { $('#auto').onclick = () => { while (picked.length < by(spread).pos.length) { const i = U.rnd(78); if (!picked.includes(i)) picked.push(i); } draw(m, true); }; $('#shuf').onclick = () => { fresh(); draw(m); U.toast('สับไพ่ใหม่แล้ว'); }; }
  U.bindShare(t, 'ทาโรต์', () => `${by(spread).n}${q ? `: ${q}` : ''}`, () => picked.map((i, k) => { const c = DD.CARDS[deck[i].id], r = deck[i].rev; return `${by(spread).pos[k][0]}: ${c.n}${r ? ' (กลับหัว)' : ''}\n${r ? c.rev : c.up}${topic === 'all' ? '' : `\nด้าน${TOP[topic]}: ${topicText(c)}`}`; }).join('\n\n'));
  if (scroll) t.scrollIntoView();
}
function showCard(c) {
  const d = $('#menu');
  d.innerHTML = `<div class="dlg"><div class="dlgHead"><h2>${c.n}</h2><button class="x" aria-label="ปิด">×</button></div><div class="read" style="border:0;padding:0">${DD.art.cardArt(c, true)}<div class="stackv" style="gap:8px"><p class="soft">${c.key}</p><p><b>ตั้งตรง</b> ${c.up}</p><p><b>กลับหัว</b> ${c.rev}</p><p><b>ความรัก</b> ${c.love}</p><p><b>${c.major ? 'การงาน' : 'การงานและการเงิน'}</b> ${c.work}</p>${c.money ? `<p><b>การเงิน</b> ${c.money}</p>` : ''}${U.deep('อ่านไพ่ใบนี้แบบเจาะลึก', DD.D.card(c), ['waite'], true)}</div></div></div>`;
  $('.x', d).onclick = () => d.close(); d.showModal();
}
DD.pages.tarot = { title: 'ไพ่ทาโรต์', html() {
  if (!deck.length) fresh();
  return U.head('tarot', 'ไพ่ทาโรต์', 'สำรับเต็ม 78 ใบ เลือกรูปแบบ ตั้งคำถาม แล้วหยิบไพ่ด้วยตัวเอง')
  + `<section class="band stackv gap24"><div class="two"><fieldset class="stackv"><legend class="big">รูปแบบการวางไพ่</legend>${DD.SPREADS.map((s) => `<label class="check"><input type="radio" name="sp" id="sp-${s.id}" value="${s.id}" ${s.id === spread ? 'checked' : ''}><span><b>${s.n}</b> <span class="soft">${s.d}</span></span></label>`).join('')}</fieldset>
  <div class="stackv"><div class="field"><label for="tq">คำถามของคุณ (ไม่ใส่ก็ได้)</label><input id="tq" maxlength="120" value="${esc(q)}" placeholder="เช่น ควรเปลี่ยนงานช่วงนี้ไหม"></div><fieldset><legend>เรื่องที่อยากเน้น</legend><div class="chips" style="margin-top:6px">${Object.entries(TOP).map(([k, n]) => `<button type="button" class="chip" data-t="${k}" aria-pressed="${k === topic}">${n}</button>`).join('')}</div></fieldset><button class="btn" id="again" style="justify-self:start">เริ่มถามใหม่</button></div></div></section><div id="tt"></div>
  <section class="band stackv gap24"><h2>ความหมายไพ่ทั้ง 78 ใบ</h2><div class="chips" id="dk">${[['major', 'ชุดใหญ่'], ...Object.entries(DD.SUITS).map(([k, s]) => [k, s.n])].map(([k, n], i) => `<button class="chip" data-k="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div class="deck" id="deck"></div></section>`;
}, mount(m) {
  draw(m);
  $$('[name=sp]', m).forEach((r) => (r.onchange = () => { spread = r.value; fresh(); draw(m); }));
  $('#tq').oninput = (e) => { q = e.target.value.trim(); };
  const ts = $$('[data-t]', m); ts.forEach((b) => (b.onclick = () => { topic = b.dataset.t; U.press(ts, b); draw(m); }));
  $('#again').onclick = () => { fresh(); draw(m, true); };
  const ks = $$('[data-k]', m), show = (k) => { const L = DD.CARDS.filter((c) => (k === 'major' ? c.major : c.suit === k)); $('#deck').innerHTML = L.map((c) => `<button data-c="${c.id}">${DD.art.cardArt(c, true)}<span>${c.n}</span></button>`).join(''); $$('[data-c]', m).forEach((b) => (b.onclick = () => showCard(DD.CARDS[+b.dataset.c]))); };
  ks.forEach((b) => (b.onclick = () => { U.press(ks, b); show(b.dataset.k); })); show('major');
} };
})();
