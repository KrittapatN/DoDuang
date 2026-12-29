(function () {
const DD = window.DD, A = DD.astro, U = DD.ui, { $, $$ } = U;
let day = null;
function read(p, d) {
  const x = U.daily(p, d), wd = A.weekday(d), col = U.dayColors(wd), T = A.TAKSA, at = (r) => T[(T.indexOf(x.c.planet) + r) % 8];
  const lucky = [...new Set([at(3), at(6), x.dp])];
  const good = A.yams(x.dp, false).map((q, i) => [q, i]).filter(([q]) => [2, 3, 6].includes(A.taksaRole(x.c.planet, q)));
  return { x, col, lucky, good };
}
const span = (i, base = 6) => { const s = base * 60 + i * 90, f = (m) => U.hm(Math.floor(m / 60) % 24, m % 60); return `${f(s)}–${f(s + 90)}`; };
function why(p, x, d) {
  const q = x.dp, N = A.nakshatra(x.moon), R = DD.RERK[x.rerk], hi = U.TOPICS[x.scores.indexOf(Math.max(...x.scores))], lo = U.TOPICS[x.scores.indexOf(Math.min(...x.scores))], X = DD.ROLE_DEEP[x.role];
  const DO = { ความรัก: 'ให้เวลากับคนหนึ่งคนและวางโทรศัพท์ไว้ก่อน', การงาน: 'ทำงานที่ยากที่สุดก่อน แล้วเอาผลให้ใครสักคนดู', การเงิน: 'จ่ายบิลให้จบ บอกราคาของคุณ หรือเทียบข้อเสนอ', สุขภาพ: 'ขยับตัว กินให้ดี และเข้านอนตรงเวลา' }, NO = { ความรัก: 'เก็บเรื่องใหญ่ของความสัมพันธ์ไว้คุยวันอื่น', การงาน: 'ปิดงานเก่าและอย่ารับปากงานใหม่', การเงิน: 'อย่าซื้อตามอารมณ์และอย่าให้ใครยืม', สุขภาพ: 'ค่อย ๆ ไป วันนี้ร่างกายมีแรงสำรองน้อยกว่าปกติ' };
  return [['ดาวเจ้าวัน', `${DD.PLANETS[q].n} ครองวัน${DD.DAYS[A.weekday(d)]} สำหรับคนเกิด${DD.BIRTHDAYS[x.c.planet].day} ดาวนี้อยู่ในตำแหน่ง${x.r.n} ${DD.THAKSA[q][x.role]}`], ['วิธีใช้ตำแหน่งนี้', x.role === 7 ? X[2] : `${X[1]} ${X[2]}`],
    ['ดวงจันทร์คืนนี้', `${DD.NAK[N]} เป็นฤกษ์${R.n} (${R.g.replace(/^The /, '')}) ${R.t.replace(/\.$/, '')} ${x.ti.waxing ? 'ดวงจันทร์กำลังขึ้น สิ่งที่เริ่มมักโตต่อ' : 'ดวงจันทร์กำลังแรม เหมาะกับการปิดงาน จัดของ และพัก'}`],
    ['เรื่องที่ดีที่สุด', `${hi} ${DO[hi]}`], ['เรื่องที่ควรประคอง', `${lo} ${NO[lo]}`], ['ถามตัวเอง', ['วันนี้อยากเป็นคนแบบไหน', 'วันนี้อะไรคุ้มค่ากับเงินของเรา', 'ควรทักหาใคร', 'บ้านต้องการอะไร', 'อะไรจะสนุก', 'ปิดเรื่องอะไรให้จบได้บ้าง', 'คู่ของเราอยากได้ยินอะไร', 'อะไรเปลี่ยนได้บ้าง', 'เรียนจากใครได้บ้าง', 'อยากให้คนจำเราเรื่องอะไร', 'เพื่อนคนไหนเปิดประตูให้ได้', 'คืนนี้ปล่อยอะไรลงได้บ้าง'][x.house]]];
}
function dayHtml(p, d) {
  const { x, col, lucky, good } = read(p, d), isToday = A.serial(d) === A.serial(A.today());
  return `<section class="band"><div class="two l"><div class="stackv pin">
  <div class="row"><button class="btn line" data-go="-1" aria-label="วันก่อนหน้า">วันก่อน</button>${isToday ? '' : '<button class="btn" data-go="0">วันนี้</button>'}<button class="btn line" data-go="1" aria-label="วันถัดไป">วันถัดไป</button></div>
  <p class="soft">${U.dayDate(d)} · ${U.tithiText(x.ti)}</p><h2>${x.M.h}</h2><p>ดวงจันทร์อยู่ราศี${DD.SIGNS[Math.floor(x.moon / 30)].n} เป็นภพ${DD.HOUSES[x.house].n}ของคุณ วันนี้จึงวนอยู่กับเรื่อง${U.lst(DD.HOUSES[x.house].about)}</p>
  <p><b>ทักษาของวันคือ${x.r.n}</b> ${x.r.day}</p>
  <dl class="facts"><div><dt>เลขนำโชค</dt><dd>${lucky.join(' ')}</dd></div><div><dt>สีนำโชค</dt><dd>${DD.PLANETS[col.money].color}</dd></div><div><dt>สีที่ควรเลี่ยง</dt><dd>${DD.PLANETS[col.bad].color}</dd></div></dl>
  <p><b>ช่วงเวลาดีของคุณ</b> ${good.map(([q, i]) => `${span(i)} น.`).join(', ')}</p>
  ${U.shareRow}</div>
  <div class="bars">${U.TOPICS.map((n, i) => U.bar(n, x.scores[i], x.M.t[i])).join('')}${U.deep('ทำไมวันนี้ถึงอ่านได้แบบนี้', why(p, x, d), ['thaksa'], true)}</div></div></section>`;
}
function html() {
  day = day || A.today(); const p = U.getProfile(), t = A.today(), x = U.daily(p, t), c = x.c;
  const wk = Array.from({ length: 7 }, (_, i) => A.addDays(t, i));
  const noon = A.utc(t, 12), H = (q) => A.mod(Math.floor(A.sidereal(q, noon) / 30) - c.base, 12), sH = H(1), jH = H(5), kH = H(7);
  const n = A.daysIn(t.y, t.m), all = Array.from({ length: n }, (_, i) => ({ y: t.y, m: t.m, d: i + 1 })).map((d) => ({ d, a: U.daily(p, d).avg })), rank = [...all].sort((a, b) => b.a - a.a), byDay = (a) => a.sort((q, r) => q.d.d - r.d.d).map((q) => q.d.d).join(', ');
  const age = A.ageAt(p, t), cyc = age % 108, per = A.taksaPeriods(c.planet).find((q) => cyc < q.to), sub = per.subs.find((q) => cyc < q.to) || per.subs[7];
  return U.head('today', 'ดวงวันนี้', 'อ่านจากดวงจันทร์จริงของวันนั้นเทียบกับพื้นดวงคุณ รวมกับทักษาวันเกิด', true)
  + `<div id="dayBox">${dayHtml(p, day)}</div>
  <section class="band pinkb stackv gap24"><h2>เจ็ดวันข้างหน้า</h2><div class="week" role="group" aria-label="เลือกวัน">${wk.map((d) => { const y = U.daily(p, d); return `<button data-day="${A.serial(d)}" aria-pressed="${A.serial(d) === A.serial(day)}" aria-label="${U.dayDate(d)} คะแนน ${y.avg.toFixed(1)}"><span class="col"><i style="height:${y.avg * 10}%">${y.avg.toFixed(1)}</i></span><span>${['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'][A.weekday(d)]}</span><b>${d.d}</b></button>`; }).join('')}</div><p class="small soft">ค่าเฉลี่ยของความรัก การงาน การเงิน และสุขภาพ แตะวันเพื่อดูรายละเอียด</p></section>
  <section class="band"><div class="two"><div class="stackv"><h2>เดือน${DD.MONTHS[t.m - 1]}</h2><p class="big">${DD.SUN[sH]}</p><p>ดวงอาทิตย์อยู่ราศี${DD.SIGNS[Math.floor(A.sidereal(1, noon) / 30)].n} เป็นภพ${DD.HOUSES[sH].n}ของคุณ เดือนนี้คนจะสังเกตว่าคุณจัดการเรื่อง${U.lst(DD.HOUSES[sH].about)}</p><dl class="facts"><div><dt>วันที่แรง</dt><dd>${byDay(rank.slice(0, 5))}</dd></div><div><dt>วันที่ควรระวัง</dt><dd>${byDay(rank.slice(-4))}</dd></div></dl></div>
  <div class="stackv"><h2>ช่วงนี้ของปี</h2><div class="item">${U.disc(5)}<div><b>พฤหัสในภพ${DD.HOUSES[jH].n}</b><p>${DD.JUP[jH]}</p></div></div><div class="item">${U.disc(7)}<div><b>เสาร์ในภพ${DD.HOUSES[kH].n}</b><p>${DD.SAT[kH]}</p></div></div><div class="item">${U.disc(per.p)}<div><b>${DD.PLANETS[per.p].n}เสวย ${DD.PLANETS[sub.p].n}แทรก</b><p>${DD.DASA[per.p]}</p>${U.deep('ควรทำอะไรในช่วงนี้', DD.D.dasa(per.p), ['maha'])}</div></div><div class="row"><a class="btn line" href="#birthday">ดูทั้งชีวิตเป็นช่วง ๆ</a></div></div></div></section>`;
}
function mount(m) {
  const p = U.getProfile();
  const bind = () => {
    $$('[data-go]', m).forEach((b) => (b.onclick = () => { const g = +b.dataset.go; set(g ? A.addDays(day, g) : A.today(), g); }));
    U.bindShare($('#dayBox'), 'ดวงรายวัน', () => `ดวง${U.dayDate(day)}`, () => { const { x, lucky } = read(p, day); return `${x.M.h}\n${x.r.day}\n${U.TOPICS.map((n, i) => `${n} ${Math.round(x.scores[i])}/10 ${x.M.t[i]}`).join('\n')}\nเลขนำโชค ${lucky.join(' ')}`; });
  };
  const set = (d, g) => { day = d; $('#dayBox').innerHTML = dayHtml(p, d); $$('[data-day]', m).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.day === A.serial(d))); bind(); if (g) $(`[data-go="${g}"]`, m).focus({ preventScroll: true }); };
  $$('[data-day]', m).forEach((b) => (b.onclick = () => { set(A.addDays(A.today(), +b.dataset.day - A.serial(A.today()))); $('#dayBox').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }));
  bind();
}
DD.pages.today = { title: 'ดวงวันนี้', html, mount };
DD.yamSpan = span;
})();
