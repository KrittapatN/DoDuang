(function () {
const DD = window.DD, A = DD.astro, L = DD.life, U = DD.ui, art = DD.art, { $, $$ } = U, { cir, rect, ln, tx } = art;
const ZN = ['นรกภูมิ', 'โลกมนุษย์', 'แดนสวรรค์'], ZL = ['ช่วงต่ำ', 'ช่วงกลาง', 'ช่วงสูง'], ZC = ['#8a1a2b', '#f5a623', '#ffe08a'];
let cyc = null, sel = null, tri = null;
const seedLine = (s) => `วัน${DD.DAYS[s.day - 1]} เดือน ${s.month}${s.L.second ? ' หลัง' : ''} ${s.L.waxing ? 'ขึ้น' : 'แรม'} ${s.L.n} ค่ำ ปี${DD.ANIMALS[s.year - 1].n}`;
const seedNote = (s, p) => `<p class="small soft">ตั้งเลขจาก${seedLine(s)} นับวันใหม่ที่ 06:00 น. และเปลี่ยนปีนักษัตรที่ขึ้น 1 ค่ำ เดือน 5${s.L.edge ? ' วันเกิดคุณอยู่รอยต่อเดือนไทย ตำราที่ใช้ปฏิทินต่างกันอาจได้อีกเดือนหนึ่ง' : ''}</p>`;
const ageNow = (p) => A.today().y - p.y;

/* ===== life graph ===== */
function graphSvg(G, p) {
  const X = (i) => 104 + i * 76, Yv = (v) => 372 - v * 28, W = 1000; let s = '';
  [0, 1, 2].forEach((z) => (s += rect(66, Yv(z * 4 + 4) - 14, 912, 112, ZC[z]) + `<text transform="translate(40 ${Yv(z * 4 + 2.5)}) rotate(-90)" text-anchor="middle" font-size="19" fill="currentColor">${ZN[z]}</text>`));
  for (let v = 1; v < 12; v++) if (v % 4) s += ln(`M66 ${Yv(v) - 14}H978`, '#ffffff66', 1);
  s += `<rect x="${X(sel) - 36}" y="22" width="72" height="336" rx="10" fill="#fff" fill-opacity=".34"/>` + ln('M' + G.v.map((q) => `${X(q.i)} ${Yv(q.v)}`).join('L'), '#3a0a12', 7) + ln('M' + G.v.map((q) => `${X(q.i)} ${Yv(q.v)}`).join('L'), '#fff', 3);
  const an = ageNow(p); G.v.forEach((q) => { const age = cyc * 12 + q.i, now = age === an, on = q.i === sel; s += `<g data-g="${q.i}" class="pl">${rect(X(q.i) - 37, 14, 74, 462, 'transparent')}${cir(X(q.i), Yv(q.v), on ? 23 : 19, on ? '#c4202c' : '#3a0a12', now ? 'stroke="#fff" stroke-width="5"' : '')}${tx(X(q.i), Yv(q.v) + 7, q.v, 20, '#fff', 'font-family="Chonburi,serif"')}${tx(X(q.i), 402, DD.GRAPH[q.i][0], 18, 'currentColor', on ? 'font-weight="700"' : '')}${now ? rect(X(q.i) - 32, 412, 64, 50, '#ffc727', 8) : ''}${tx(X(q.i), 432, age, 18, now ? '#3a0a12' : 'currentColor', 'font-weight="700"')}${tx(X(q.i), 454, p.y + age, 15, now ? '#3a0a12' : 'var(--soft)')}</g>`; });
  s += '<text x="0" y="432" font-size="17" fill="var(--soft)">อายุ</text><text x="0" y="454" font-size="17" fill="var(--soft)">ค.ศ.</text>';
  return art.svg(W, 474, 'กราฟชีวิตสิบสองช่อง', s, 0, 0, 'style="min-width:760px;width:100%;height:auto;display:block"');
}
function gBox(G, p) { const q = G.v[sel], H = DD.GRAPH[q.i], K = DD.GRAPH[q.link], age = cyc * 12 + q.i; return `<p class="lab">อายุ ${age} หรือ ค.ศ. ${p.y + age}</p><h3>${H[0]} ปี${ZL[q.zone]} (${q.v}/12)</h3><p class="big">${H[2 + q.zone]}</p><p><b>${H[0]}และความเชื่อมโยงกับ${K[0]}</b> ${DD.GLINK[q.link]}</p>${U.rows([['เปรียบเทียบ', cmpG(G, q)], ['ควรทำอะไร', ['ทำเรื่องนี้ให้เรียบง่าย ขอความช่วยเหลือแต่เนิ่น ๆ และกันเงินหรือเวลาไว้ให้', 'ทำสม่ำเสมอ ออกแรงเพิ่มนิดเดียวตอนนี้เห็นผลชัด', 'ใช้ลมที่มา เริ่ม ขอ และขยาย แล้วเก็บส่วนหนึ่งของผลได้ไว้'][q.zone]], ['ตัวปีเอง', yearG(p, age)]])}<p class="soft">จุดนี้เป็นเรื่องของ${H[1]} เวียนกลับมาทุก 12 ปี${age >= 12 ? ` ลองนึกถึงตอนอายุ ${age - 12} ว่าเรื่องนี้เป็นอย่างไร` : '.'}</p>`; }
const cmpG = (G, q) => { const nx = G.v[(q.i + 1) % 12], pv = G.v[(q.i + 11) % 12], w = (d) => (d > 1 ? 'ขึ้น' : d < -1 ? 'ลง' : 'ทรงตัว'); return `จากปีก่อนหน้า (${DD.GRAPH[pv.i][0]} ${pv.v}/12) เส้น${w(q.v - pv.v)} และเข้าสู่ปีถัดไป (${DD.GRAPH[nx.i][0]} ${nx.v}/12) เส้น${w(nx.v - q.v)}${nx.v - q.v < -1 ? ' เตรียมเบาะรองไว้ก่อนสิ้นปี' : nx.v - q.v > 1 ? ' ปลูกตอนนี้เพื่อปีถัดไป' : ''}`; };
const yearG = (p, age) => { const y = p.y + age, n = DD.num.personalYear(p, y); return `${y} เป็นปี${DD.ANIMALS[A.animalOfYear(y)].n} และเป็นเลข ${n} ในรอบเก้าปีของคุณ ${DD.PYEAR[n]}`; };
DD.pages.graph = { title: 'กราฟชีวิต', html() {
  const p = U.getProfile(), G = L.graph(p), an = ageNow(p); if (cyc === null) cyc = Math.floor(an / 12); sel = an % 12;
  const o = G.v.slice().sort((a, b) => b.v - a.v), hi = o.filter((q) => q.zone === 2), lo = o.filter((q) => q.zone === 0).reverse(), nxt = (i) => { let a = an + 1; while (a % 12 !== i) a++; return `ตอนอายุ ${a} (${p.y + a})`; }, avg = G.v.reduce((a, q) => a + q.v, 0) / 12;
  return U.head('graph', 'กราฟชีวิต', 'ชีวิตขึ้นลงเป็นรอบ 12 ปี ดูว่าปีไหนอยู่แดนไหน และเรื่องใดเป็นตัวเด่น', true)
  + `<section class="band stackv"><h2>รอบชีวิตของคุณ</h2><div class="chips" role="group" aria-label="เลือกรอบอายุ">${Array.from({ length: 8 }, (_, i) => `<button class="chip" data-c="${i}" aria-pressed="${i === cyc}">${i * 12}–${i * 12 + 11} ปี</button>`).join('')}</div><div class="scroll" id="gs" tabindex="0" role="group" aria-label="กราฟเลื่อนได้">${graphSvg(G, p)}</div><div class="panel" id="gb" aria-live="polite">${gBox(G, p)}</div>${seedNote(G, p)}</section>`
  + `<section class="band deepb"><div class="two"><div class="stackv"><h2>ภาพรวม</h2><p class="big">${hi.length >= 5 ? 'กราฟของคุณอยู่แดนสวรรค์หลายช่อง ชีวิตมีแรงหนุนบ่อย แต่ช่วงตกจะรู้สึกแรงกว่าคนอื่น' : lo.length >= 5 ? 'กราฟของคุณมีหลายช่องที่ต้องลงแรงเอง คนแบบนี้มักสำเร็จช้าแต่ฐานแน่น' : 'กราฟของคุณขึ้นลงสมดุล ใช้ปีสูงเก็บไว้เผื่อปีต่ำแล้วจะไม่สะดุด'} ค่าเฉลี่ย ${avg.toFixed(1)} จาก 12</p>${U.shareRow}</div><div class="two"><div class="stackv"><h3>เรื่องที่ดวงหนุน</h3><ul class="stackv">${hi.slice(0, 4).map((q) => `<li><b>${DD.GRAPH[q.i][0]}</b> รอบหน้า${nxt(q.i)}</li>`).join('') || '<li>ไม่มีช่องที่เด่นโดด</li>'}</ul></div><div class="stackv"><h3>เรื่องที่ต้องประคอง</h3><ul class="stackv">${lo.slice(0, 4).map((q) => `<li><b>${DD.GRAPH[q.i][0]}</b> รอบหน้า${nxt(q.i)}</li>`).join('') || '<li>ไม่มีช่องที่ตกหนัก</li>'}</ul></div></div></div></section>`
  + `<section class="band stackv"><h2>พื้นดวง 12 เรื่องที่ผูกกัน</h2><div class="pairs">${G.v.map((q) => `<div class="stackv" style="gap:4px"><h3>${DD.GRAPH[q.i][0]} <span style="color:var(--soft)">↔</span> ${DD.GRAPH[q.link][0]}</h3><p>${DD.GLINK[q.link]}</p></div>`).join('')}</div></section>`;
}, mount(m) {
  const p = U.getProfile(), G = L.graph(p), bs = $$('[data-c]', m);
  const draw = () => { const g = $('#gs'), x = g.scrollLeft; g.innerHTML = graphSvg(G, p); g.scrollLeft = x; $('#gb').innerHTML = gBox(G, p); $$('[data-g]', m).forEach((b) => (b.onclick = () => { sel = +b.dataset.g; draw(); })); };
  bs.forEach((b) => (b.onclick = () => { cyc = +b.dataset.c; U.press(bs, b); draw(); })); draw(); const g = $('#gs'); g.scrollLeft = ((104 + sel * 76) / 1000) * g.scrollWidth - g.clientWidth / 2;
  U.bindShare(m, 'กราฟชีวิต', () => 'กราฟชีวิตของฉัน', () => G.v.map((q) => `${DD.GRAPH[q.i][0]} ${q.v}/12 ${DD.GRAPH[q.i][2 + q.zone]}`).join('\n'));
} };

/* ===== seven numbers ===== */
const NM = ['ฐานวัน', 'ฐานเดือน', 'ฐานปี'], cell = (r, c) => DD.SEVEN[r][c];
const tone = (g) => g.at.reduce((s, c, r) => s + cell(r, c)[3], 0);
const readG = (g) => { const [a, b, c] = g.at.map((x, r) => cell(r, x)); return `${a[2]} ${b[2]} ${DD.SEVEN_P[g.n]} ${c[2]}`; };
function tri3(S) {
  return `<div class="svn">${S.rows.map((r, i) => `<b class="lab">${NM[i]}</b>${r.map((n, c) => { const P = DD.PLANETS[n]; return `<button data-n="${n}" aria-pressed="${n === tri}" aria-label="${cell(i, c)[0]} เลข ${n}"><i style="background:${P.c};color:${P.ink}">${P.num}</i><b>${cell(i, c)[0]}</b><small>${cell(i, c)[1]}</small></button>`; }).join('')}`).join('')}<b class="lab">ผลรวม</b>${S.sum.map((v) => `<div class="sm"><span><i style="height:${Math.round((v / 21) * 100)}%"></i></span><b>${v}</b></div>`).join('')}</div>`;
}
const triBox = (S) => { const g = S.groups[tri - 1], P = DD.PLANETS[tri], t = tone(g); return `<div class="item"><span class="disc" style="background:${P.c};color:${P.ink};font-size:26px">${P.num}</span><div><h3>${g.at.map((c, r) => cell(r, c)[0]).join(' · ')}</h3><p class="soft">${P.n} ${t >= 2 ? 'กลุ่มนี้หนุน' : t <= -1 ? 'กลุ่มนี้ต้องระวัง' : 'กลุ่มนี้มีได้มีเสีย'}</p></div></div><p class="big">${readG(g)}</p>${U.rows(g.at.map((c, r) => [`${cell(r, c)[0]} ${cell(r, c)[1]}`, `${r === 1 ? 'กลุ่มของ' : ''}${cell(r, c)[2].replace(/\.$/, '')}${DD.SEVEN_MS[r][c][tri] ? ` สมุดข่อยเขียนว่า “${DD.SEVEN_MS[r][c][tri]}”` : ''}`]).concat([['เลข ' + tri, `ในสมุดข่อย เลขนี้คือ${DD.SEVEN_EMBLEM[tri][0].toLowerCase()}ในราชสำนัก และเป็น${DD.SEVEN_EMBLEM[tri][1]}ของต้นไม้ ${DD.SEVEN_EMBLEM[tri][2]}`]]))}${U.src('seven')}`; };
DD.pages.seven = { title: 'เลข 7 ตัว', html() {
  const p = U.getProfile(), S = L.seven(p), pn = S.rows[1][6], M = DD.MATE[pn], g = S.groups[pn - 1], P = DD.PLANETS[pn], mx = S.sum.indexOf(Math.max(...S.sum)), mn = S.sum.indexOf(Math.min(...S.sum)); tri = S.rows[0][0];
  const L1 = S.groups.slice().sort((a, b) => tone(b) - tone(a)), col = (c) => [0, 1, 2].map((r) => cell(r, c)[0]).join(', ');
  return U.head('seven', 'เลข 7 ตัว', 'ถอดวัน เดือน ปีไทยเป็นตัวเลข 21 ช่อง แล้วดูว่าเรื่องไหนใช้ดาวดวงเดียวกัน', true)
  + `<section class="band"><div class="two r"><div class="stackv"><h2>ตารางเลขของคุณ</h2><p>แตะช่องใดก็ได้ ช่องที่เลขเหมือนกันคือเรื่องที่ผูกกัน</p><div id="sv">${tri3(S)}</div>${seedNote(S, p)}</div><div class="panel pin" id="sb" aria-live="polite">${triBox(S)}</div></div></section>`
  + `<section class="band deepb"><div class="two l"><div class="stackv"><h2>เนื้อคู่ของคุณ</h2><div class="item"><span class="disc" style="background:${P.c};color:${P.ink};font-size:34px">${P.num}</span><div><b class="big">ช่องปัตนิได้ดาว${P.n}</b><p>${DD.MATE_A[g.at[0]]} ${DD.MATE_C[g.at[2]]}</p></div></div>${U.shareRow}</div><dl class="facts" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${[['รูปร่างหน้าตา', M[0]], ['นิสัย', M[1]], ['อาชีพที่มักพบ', M[2]], ['มักเจอกันที่', M[3]], ['ข้อควรจำ', M[4]]].map(([a, b]) => `<div><dt>${a}</dt><dd style="font:400 18px/1.6 var(--body)">${b}</dd></div>`).join('')}</dl></div></section>`
  + `<section class="band stackv"><h2>เจ็ดเรื่องที่ผูกกันในชีวิตคุณ</h2><p>เรียงจากกลุ่มที่หนุนมากที่สุด</p><div class="pairs" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))">${L1.map((q) => { const Q = DD.PLANETS[q.n]; return `<div class="item"><span class="disc" style="background:${Q.c};color:${Q.ink};font-size:20px">${Q.num}</span><div><h3>${q.at.map((c, r) => cell(r, c)[0]).join(' · ')}</h3><p>${readG(q)}</p></div></div>`; }).join('')}</div></section>`
  + `<section class="band pinkb"><div class="two"><div class="stackv"><h3>แถวตั้งที่แรงที่สุด ${S.sum[mx]}</h3><p class="big">${col(mx)}</p><p>สามเรื่องนี้ออกผลเร็วและเห็นชัด ลงแรงตรงนี้ก่อน</p></div><div class="stackv"><h3>แถวตั้งที่เบาที่สุด ${S.sum[mn]}</h3><p class="big">${col(mn)}</p><p>สามเรื่องนี้ต้องใช้เวลานาน อย่าเทียบกับคนอื่น</p></div></div></section>`;
}, mount(m) {
  const S = L.seven(U.getProfile()), draw = () => { $('#sv').innerHTML = tri3(S); $('#sb').innerHTML = triBox(S); bind(); }, bind = () => $$('[data-n]', m).forEach((b, i) => (b.onclick = () => { tri = +b.dataset.n; draw(); $$('[data-n]', m)[i].focus({ preventScroll: true }); }));
  bind(); U.bindShare(m, 'เลข 7 ตัว', () => 'เลข 7 ตัวของฉัน', () => { const n = S.rows[1][6], M = DD.MATE[n]; return `${S.groups.map((g) => `${g.at.map((c, r) => cell(r, c)[0]).join('-')}: ${readG(g)}`).join('\n')}\nเนื้อคู่: ${M[0]} ${M[1]}`; });
} };
})();
