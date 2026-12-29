/* The "read deeper" layer: turns the deep data files into rows, with a source line under each */
(function () {
const DD = window.DD, U = DD.ui, A = DD.astro;
const link = (id) => `<a href="#about">${DD.SRC[id][0]}</a>`;
/* row = [label, text] or [label, text, 'q'] for an old text quoted in short form */
const rows = (R) => `<dl class="dp">${R.filter((r) => r && r[1]).map(([a, b, q]) => `<div${q ? ' class="q"' : ''}><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const src = (...ids) => `<p class="src">เรียบเรียงจาก ${ids.map(link).join(', ')}</p>`;
const deep = (title, R, ids = [], open = false) => `<details class="deep"${open ? ' open' : ''}><summary>${title}</summary><div>${rows(R)}${ids.length ? src(...ids) : ''}</div></details>`;
/* 'a, b, c' -> 'a, b and c' */
const lst = (s) => s.replace(/\.$/, '').replace(/, (?=[^,]*$)/, ' และ ');
Object.assign(U, { lst, rows, src, deep });
/* Thai needs no full stops */
const stop = (t) => t;
const fix = (o, keys) => { if (!o) return; for (const x of Array.isArray(o) ? o : Object.values(o)) if (x) for (const k of keys) if (typeof x[k] === 'string') x[k] = stop(x[k]); };
fix(DD.ANIMALS, ['love', 'work', 'money']); fix(DD.BIRTHDAYS, ['weak', 'strong', 'love', 'work']); Object.values(DD.PH).forEach((h) => Object.keys(h).forEach((k) => (h[k] = stop(h[k]))));
fix(DD.DREAMS, ['t']); fix(DD.CARDS, ['up', 'rev', 'love', 'work', 'money', 'tip']); fix(DD.HEX, [3, 4, 5]); fix(DD.SIAMSI, [2, 3, 4, 5, 6]); fix(DD.NAKT, [2, 3, 4]); fix(DD.PHASE, [2, 3]); fix(DD.LIFE, [1, 2, 3]); fix(DD.PAIR, [2]);
fix(DD.RERK, ['t']); fix(DD.MANSIONS, ['t', 'use']); fix(DD.GODS10, ['t', 'much']); fix(DD.STEMS, ['love', 'work']); fix(DD.ZW_STARS, ['self', 'love', 'work', 'money', 'body', 'ppl']); Object.keys(DD.ZW_EMPTY).forEach((k) => (DD.ZW_EMPTY[k] = stop(DD.ZW_EMPTY[k])));
Object.values(DD.LINE).forEach((L) => [1, 2, 3, 4, 5].forEach((k) => (L[k] = stop(L[k])))); fix(DD.GRAPH, [2, 3, 4]); Object.values(DD.WSIGN).forEach((L) => L.forEach((t, i) => (L[i] = stop(t)))); fix(DD.WPAIR, [0, 1]); fix(DD.MATE, [0, 1, 2, 3, 4]); fix(DD.WOO, ['open', 'shut', 'sign', 'date']);
[DD.TR, DD.RETRO].forEach((o) => fix(o, [1, 2])); fix(DD.YEAR_LINKS, [1]); fix(DD.WOO_REL, [1, 2, 3]); Object.values(DD.WOO_PLAN).forEach((L) => { fix(L.slice(0, 3), [1]); L[3] = stop(L[3]); }); DD.MATE_A.forEach((t, i) => (DD.MATE_A[i] = stop(t))); DD.MATE_C.forEach((t, i) => (DD.MATE_C[i] = stop(t))); fix(DD.EL5, ['over', 'lack']);
DD.GLINK.forEach((t, i) => (DD.GLINK[i] = stop(t))); DD.PALM.forEach((l) => fix(l.o, [2]));
fix(DD.BODY_MOLES, [1]); fix(DD.MOLES, [4]);


const P = (q) => DD.PLANETS[q], role = (b, r) => A.TAKSA[(A.TAKSA.indexOf(b) + r) % 8];
/* what a planet likes to do, in the words of the Thaksa table */
const D = DD.D = {
  /* ---- cards and oracles ---- */
  card(c, rev, pos) {
    const K = DD.CARD_DEEP[c.id], R = c.suit && DD.RANK_DEEP[c.rank], S = c.suit && DD.SUIT_DEEP[c.suit];
    return [pos && ['ในตำแหน่งนี้', DD.POS_DEEP[pos]], ['ภาพบนไพ่', K[2]], ['ความหมายเดิม', rev ? K[1] : K[0], 'q'],
      K[3] && ['เกิดขึ้นจริงอย่างไร', K[3]], R && ['ตัวเลข', `${R[0]} คือ${R[1]} ${R[2]}`], S && ['ชุดไพ่', `${S[0]} ${S[2]}`],
      ['อีกด้านหนึ่ง', rev ? `ถ้าไพ่ตั้งตรง ความหมายเดิมคือ ${K[0]}` : K[4] || `ถ้าไพ่กลับหัว ความหมายเดิมคือ ${K[1]}`],
      S && ['จังหวะเวลา', `${S[1][0].toUpperCase()}${S[1].slice(1)}`], ['ควรทำ', c.tip || `${R[3]} ${S[3]}`], ['ถามตัวเอง', K[5]]];
  },
  hex(no) { const Y = DD.YI[no]; return [['คำตัดสิน', Y[0], 'q'], ['ภาพของบท', Y[1], 'q']]; },
  hexLines(no) { return ['เส้นที่ 1 (ล่างสุด)', 'เส้นที่ 2', 'เส้นที่ 3', 'เส้นที่ 4', 'เส้นที่ 5', 'เส้นที่ 6 (บนสุด)'].map((n, i) => [n, DD.YI[no][2 + i], 'q']); },
  stick(i) { const S = DD.SIAMSI_DEEP[i]; return [['ภาพในคำกลอน', S[0]], ['ควรทำ', S[1]], ['ควรเลี่ยง', S[2]], ['จังหวะเวลา', S[3]], ['ถามตัวเอง', S[4]]]; },
  dream(id) { const S = DD.DREAM_DEEP[id]; return [['รายละเอียดที่เปลี่ยนความหมาย', S[1]], ['อาจสะท้อนเรื่องอะไร', S[2]], ['Miller ค.ศ. 1901', S[0], 'q'], ['ถามหรือทำ', S[3]]]; },
  palm(line, k) { const S = DD.PALM_DEEP[line] && DD.PALM_DEEP[line][k]; return S ? [['Cheiro', S[0]], ['ในชีวิตประจำวัน', S[1]], ['เคล็ดลับ', S[2]]] : []; },
  /* ---- Thai ---- */
  roleRows(b, r) { const q = role(b, r), X = DD.ROLE_DEEP[r]; return [['ครอบคลุมเรื่องอะไร', X[0]], [`${P(q).n}อยู่ตรงนี้`, DD.THAKSA[q][r]], ['ใช้อย่างไร', X[1]], ['ข้อควรระวัง', X[2]]]; },
  dasa(q) { const X = DD.DASA_DEEP[q]; return [['ความรัก', X[0]], ['การงาน', X[1]], ['การเงิน', X[2]], ['สุขภาพ', X[3]], ['ควรทำ', X[4]], ['ควรเลี่ยง', X[5]]]; },
  /* the ruler of house i sits in house j */
  lord(i, j) { const L = DD.LORD_IN[j]; return i === j ? 'ดาวเจ้าเรือนอยู่บ้านตัวเอง เรื่องนี้ยืนได้ด้วยตัวมันเองและขึ้นกับคุณเป็นหลัก' : `${DD.LORD_FROM[i]} ${L[0]} ${L[1]}`; },
  /* ---- Chinese ---- */
  stem(s) { const X = DD.STEM_DEEP[s]; return [['คัมภีร์ตีเทียนสุ่ย', X[0], 'q'], ['กลอนนี้หมายถึงคุณอย่างไร', X[1]], ['ฤดูที่เกิด', X[2]], ['เมื่อถูกกดดัน', X[3]], ['คนอื่นเข้าถึงคุณอย่างไร', X[4]], ['ร่างกายและการพัก', X[5]], ['ถามตัวเอง', X[6]]]; },
  god(g) { const X = DD.GOD_DEEP[g]; return [['คำโบราณ', X[0], 'q'], ['ความรัก', X[1]], ['การงาน', X[2]], ['การเงิน', X[3]], ['ครอบครัว', X[4]], ['ถ้ามีมากไป', X[5]], ['ถ้ามีน้อยไป', X[6]]]; },
  star(s) { const X = DD.STAR_DEEP[s]; return X ? [['ข้อความเดิม', X[0], 'q'], ['หมายความว่าอะไร', X[1]], ['ด้านสว่าง', X[2]], ['ด้านมืด', X[3]], ['ดาวที่เข้ากันดี', X[4]], ['ถามตัวเอง', X[5]]] : []; },
  /* ---- Western ---- */
  planet(q) { const X = DD.WP_DEEP[q]; return [['คำสำคัญ', X[0]], ['เมื่อไหลลื่น', X[1]], ['เมื่อติดขัด', X[2]], ['ใช้อย่างไร', X[3]], ['ถามตัวเอง', X[4]]]; },
  sign(i) { const X = DD.SIGN_DEEP[i]; return [['ธรรมชาติ', X[0]], ['สิ่งที่คุณต้องการ', X[1]], ['เมื่อเครียด', X[2]], ['วิธีง้อคุณ', X[3]], ['การเติบโต', X[4]], ['ถามตัวเอง', X[5]]]; },
  num(n) { const X = DD.NUM_DEEP[n]; return [['ภาพ', X[0]], ['เงา', X[1]], ['การเงิน', X[2]], ['ตอนเป็นเด็ก', X[3]], ['บทเรียน', X[4]], ['ถามตัวเอง', X[5]]]; },
  animal(i) { const X = DD.ANIMAL_DEEP[i]; return [['ตำแหน่งในวงรอบ', X[0]], ['ของขวัญของคุณ', X[1]], ['เมื่อเครียด', X[2]], ['นิสัยเรื่องเงิน', X[3]], ['ในความรัก', X[4]], ['คำแนะนำ', X[5]]]; }
};
DD.taksaPlanet = role;
})();
