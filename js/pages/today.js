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
function dayHtml(p, d) {
  const { x, col, lucky, good } = read(p, d), isToday = A.serial(d) === A.serial(A.today());
  return `<section class="band"><div class="two l"><div class="stackv pin">
  <div class="row"><button class="btn line" data-go="-1" aria-label="วันก่อนหน้า">ก่อนหน้า</button>${isToday ? '' : '<button class="btn" data-go="0">วันนี้</button>'}<button class="btn line" data-go="1" aria-label="วันถัดไป">ถัดไป</button></div>
  <p class="soft">${U.dayDate(d)} · ${U.tithiText(x.ti)}</p><h2>${x.M.h}</h2><p>จันทร์จรเข้าราศี${DD.SIGNS[Math.floor(x.moon / 30)].n} ตรงกับภพ${DD.HOUSES[x.house].n}ของคุณ ซึ่งคุมเรื่อง${DD.HOUSES[x.house].about}</p>
  <p><b>ทักษาวันนี้คือ${x.r.n}</b> ${x.r.day}</p>
  <dl class="facts"><div><dt>เลขนำโชค</dt><dd>${lucky.join(' ')}</dd></div><div><dt>สีหนุนดวง</dt><dd>${DD.PLANETS[col.money].color}</dd></div><div><dt>สีควรเลี่ยง</dt><dd>${DD.PLANETS[col.bad].color}</dd></div></dl>
  <p><b>เวลาดีของคุณ</b> ${good.map(([q, i]) => `${span(i)} น.`).join(', ')}</p>
  ${U.shareRow}</div>
  <div class="bars">${U.TOPICS.map((n, i) => U.bar(n, x.scores[i], x.M.t[i])).join('')}</div></div></section>`;
}
function html() {
  day = day || A.today(); const p = U.getProfile(), t = A.today(), x = U.daily(p, t), c = x.c;
  const wk = Array.from({ length: 7 }, (_, i) => A.addDays(t, i));
  const noon = A.utc(t, 12), H = (q) => A.mod(Math.floor(A.sidereal(q, noon) / 30) - c.base, 12), sH = H(1), jH = H(5), kH = H(7);
  const n = A.daysIn(t.y, t.m), all = Array.from({ length: n }, (_, i) => ({ y: t.y, m: t.m, d: i + 1 })).map((d) => ({ d, a: U.daily(p, d).avg })), rank = [...all].sort((a, b) => b.a - a.a), byDay = (a) => a.sort((q, r) => q.d.d - r.d.d).map((q) => q.d.d).join(', ');
  const age = A.ageAt(p, t), cyc = age % 108, per = A.taksaPeriods(c.planet).find((q) => cyc < q.to), sub = per.subs.find((q) => cyc < q.to) || per.subs[7];
  return U.head('today', 'ดวงวันนี้', 'อ่านจากดวงจันทร์จริงของวันนั้นเทียบกับพื้นดวงคุณ รวมกับทักษาวันเกิด', true)
  + `<div id="dayBox">${dayHtml(p, day)}</div>
  <section class="band pinkb stackv gap24"><h2>เจ็ดวันข้างหน้า</h2><div class="week" role="group" aria-label="เลือกวัน">${wk.map((d) => { const y = U.daily(p, d); return `<button data-day="${A.serial(d)}" aria-pressed="${A.serial(d) === A.serial(day)}" aria-label="${U.dayDate(d)} คะแนน ${y.avg.toFixed(1)}"><span class="col"><i style="height:${y.avg * 10}%">${y.avg.toFixed(1)}</i></span><span>${DD.DAYS[A.weekday(d)].slice(0, 5) === 'พฤหัส' ? 'พฤหัส' : DD.DAYS[A.weekday(d)]}</span><b>${d.d}</b></button>`; }).join('')}</div><p class="small soft">คะแนนเฉลี่ยจากรัก งาน เงิน สุขภาพ แตะวันเพื่ออ่านรายละเอียด</p></section>
  <section class="band"><div class="two"><div class="stackv"><h2>เดือน${DD.MONTHS[t.m - 1]}นี้</h2><p class="big">${DD.SUN[sH]}</p><p>อาทิตย์จรอยู่ราศี${DD.SIGNS[Math.floor(A.sidereal(1, noon) / 30)].n} ภพ${DD.HOUSES[sH].n}</p><dl class="facts"><div><dt>วันเด่น</dt><dd>${byDay(rank.slice(0, 5))}</dd></div><div><dt>วันควรระวัง</dt><dd>${byDay(rank.slice(-4))}</dd></div></dl></div>
  <div class="stackv"><h2>ภาพรวมช่วงปีนี้</h2><div class="item">${U.disc(5)}<div><b>พฤหัสจรภพ${DD.HOUSES[jH].n}</b><p>${DD.JUP[jH]}</p></div></div><div class="item">${U.disc(7)}<div><b>เสาร์จรภพ${DD.HOUSES[kH].n}</b><p>${DD.SAT[kH]}</p></div></div><div class="item">${U.disc(per.p)}<div><b>ดาว${DD.PLANETS[per.p].n}เสวยอายุ ดาว${DD.PLANETS[sub.p].n}แทรก</b><p>${DD.DASA[per.p]}</p></div></div><div class="row"><a class="btn line" href="#birthday">ดูช่วงชีวิตทั้งหมด</a></div></div></div></section>`;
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
