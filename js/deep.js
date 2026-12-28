/* The "read deeper" layer: turns the deep data files into rows, with a source line under each */
(function () {
const DD = window.DD, U = DD.ui, A = DD.astro;
const link = (id) => `<a href="#about">${DD.SRC[id][0]}</a>`;
/* row = [label, text] or [label, text, 'q'] for an old text quoted in short form */
const rows = (R) => `<dl class="dp">${R.filter((r) => r && r[1]).map(([a, b, q]) => `<div${q ? ' class="q"' : ''}><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const src = (...ids) => `<p class="src">After: ${ids.map(link).join(', ')}</p>`;
const deep = (title, R, ids = [], open = false) => `<details class="deep"${open ? ' open' : ''}><summary>${title}</summary><div>${rows(R)}${ids.length ? src(...ids) : ''}</div></details>`;
/* 'a, b, c' -> 'a, b and c' */
const lst = (s) => s.replace(/\.$/, '').replace(/, (?=[^,]*$)/, ' and ');
Object.assign(U, { lst, rows, src, deep });
/* give every sentence-like reading a full stop, so texts can be joined safely */
const stop = (t) => (typeof t === 'string' && /[A-Za-z0-9)]$/.test(t) && t.includes(' ') ? t + '.' : t);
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
    return [pos && ['In this place', DD.POS_DEEP[pos]], ['The picture', K[2]], ['Old meaning', rev ? K[1] : K[0], 'q'],
      K[3] && ['How it plays out', K[3]], R && ['The number', `${R[0]} is ${R[1]}. ${R[2]}`], S && ['The suit', `${S[0]}. ${S[2]}`],
      ['The other side', rev ? `Upright, the old meaning is: ${K[0]}` : K[4] || `Reversed, the old meaning is: ${K[1]}`],
      S && ['Timing', `${S[1][0].toUpperCase()}${S[1].slice(1)}.`], ['Do', c.tip || `${R[3]} ${S[3]}.`], ['Ask yourself', K[5]]];
  },
  hex(no) { const Y = DD.YI[no]; return [['The judgment', Y[0], 'q'], ['The image', Y[1], 'q']]; },
  hexLines(no) { return ['Line 1 (bottom)', 'Line 2', 'Line 3', 'Line 4', 'Line 5', 'Line 6 (top)'].map((n, i) => [n, DD.YI[no][2 + i], 'q']); },
  stick(i) { const S = DD.SIAMSI_DEEP[i]; return [['The picture', S[0]], ['Do', S[1]], ['Avoid', S[2]], ['Timing', S[3]], ['Ask yourself', S[4]]]; },
  dream(id) { const S = DD.DREAM_DEEP[id]; return [['Details that change it', S[1]], ['What it may mirror', S[2]], ['Miller, 1901', S[0], 'q'], ['To ask or do', S[3]]]; },
  palm(line, k) { const S = DD.PALM_DEEP[line] && DD.PALM_DEEP[line][k]; return S ? [['Cheiro', S[0]], ['In daily life', S[1]], ['Tip', S[2]]] : []; },
  /* ---- Thai ---- */
  roleRows(b, r) { const q = role(b, r), X = DD.ROLE_DEEP[r]; return [['What it covers', X[0]], [`${P(q).n} here`, DD.THAKSA[q][r]], ['Use it', X[1]], ['Watch out', X[2]]]; },
  dasa(q) { const X = DD.DASA_DEEP[q]; return [['Love', X[0]], ['Work', X[1]], ['Money', X[2]], ['Health', X[3]], ['Do', X[4]], ['Avoid', X[5]]]; },
  /* the ruler of house i sits in house j */
  lord(i, j) { const L = DD.LORD_IN[j]; return i === j ? 'The ruler is at home. This area stands on its own feet and depends mostly on you.' : `${DD.LORD_FROM[i]} ${L[0]}. ${L[1]}`; },
  /* ---- Chinese ---- */
  stem(s) { const X = DD.STEM_DEEP[s]; return [['Drops of Heaven\'s Marrow', X[0], 'q'], ['What the verse means for you', X[1]], ['Season', X[2]], ['Under pressure', X[3]], ['How others reach you', X[4]], ['Body and rest', X[5]], ['Ask yourself', X[6]]]; },
  god(g) { const X = DD.GOD_DEEP[g]; return [['Old saying', X[0], 'q'], ['Love', X[1]], ['Work', X[2]], ['Money', X[3]], ['Family', X[4]], ['Too much of it', X[5]], ['Too little of it', X[6]]]; },
  star(s) { const X = DD.STAR_DEEP[s]; return X ? [['Old text', X[0], 'q'], ['What it means', X[1]], ['Bright side', X[2]], ['Dim side', X[3]], ['Good company', X[4]], ['Ask yourself', X[5]]] : []; },
  /* ---- Western ---- */
  planet(q) { const X = DD.WP_DEEP[q]; return [['Keywords', X[0]], ['When it flows', X[1]], ['When it strains', X[2]], ['How to use it', X[3]], ['Ask yourself', X[4]]]; },
  sign(i) { const X = DD.SIGN_DEEP[i]; return [['Nature', X[0]], ['What you need', X[1]], ['Under stress', X[2]], ['How to win you back', X[3]], ['Growth', X[4]], ['Ask yourself', X[5]]]; },
  num(n) { const X = DD.NUM_DEEP[n]; return [['Image', X[0]], ['Shadow', X[1]], ['Money', X[2]], ['As a child', X[3]], ['Lesson', X[4]], ['Ask yourself', X[5]]]; },
  animal(i) { const X = DD.ANIMAL_DEEP[i]; return [['Place in the cycle', X[0]], ['Your gift', X[1]], ['Under stress', X[2]], ['Money habit', X[3]], ['In love', X[4]], ['Advice', X[5]]]; }
};
DD.taksaPlanet = role;
})();
