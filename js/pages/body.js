(function () {
const DD = window.DD, U = DD.ui, { $, $$ } = U;
const pick = U.store.get('palm', DD.PALM.map(() => 0)); let shape = U.store.get('palmShape', 0), focus = 0, mole = 18;
const handSvg = () => DD.art.hand(DD.PALM.map((l, i) => { const d = l.o[pick[i]][1]; return d ? `<path d="${d}" fill="none" stroke="${i === focus ? '#c4202c' : '#8a4b3a'}" stroke-width="${i === focus ? 6 : 3}" stroke-linecap="round"/>` : ''; }).join(''));
const res = () => `<h2>What your hand says</h2><h3>${DD.HANDS[shape][0]}</h3><p>${DD.HANDS[shape][2]}</p>${DD.PALM.map((l, i) => `<h3>${l.n}: ${l.o[pick[i]][0]}</h3><p>${l.o[pick[i]][2]}</p>${DD.D.palm(l.id, pick[i]).length ? U.deep(`More on your ${l.n.toLowerCase()}`, DD.D.palm(l.id, pick[i]), ['cheiro']) : ''}`).join('')}`;
DD.pages.palm = { title: 'Palm reading', html: () => U.head('palm', 'Palm reading', 'Open your dominant hand, compare it with the picture, and choose the line shapes that match best')
  + `<section class="band"><div class="two l"><div class="pin" id="hd" style="max-width:400px">${handSvg()}</div><div class="stackv gap24"><fieldset class="stackv"><legend class="big">Your hand shape</legend>${DD.HANDS.map((h, i) => `<label class="check"><input type="radio" name="shape" id="shape-${i}" value="${i}" ${i === shape ? 'checked' : ''}><span><b>${h[0]}</b> <span class="soft">${h[1]}</span></span></label>`).join('')}</fieldset>
  ${DD.PALM.map((l, i) => `<fieldset class="stackv" data-l="${i}" style="gap:6px"><legend class="big">${l.n}</legend><p class="small soft">${l.where}. It speaks of ${l.about}</p><div class="opts">${l.o.map((o, k) => `<label class="check"><input type="radio" name="l${i}" id="l${i}-${k}" value="${k}" ${pick[i] === k ? 'checked' : ''}>${o[0]}</label>`).join('')}</div></fieldset>`).join('')}</div></div></section>
  <section class="band deepb"><div class="stackv"><div class="stackv" id="pr" aria-live="polite">${res()}</div>${U.shareRow}</div></section>
  <section class="band"><div class="two"><div class="stackv"><h2>Left hand or right hand</h2><p>The dominant hand shows what you have built and the present. The other shows what you were born with. If they differ a lot, you have changed yourself a great deal.</p><p>${DD.PALM_HAND[0]}</p>${U.src('cheiro')}</div><div class="stackv"><h2>Can the lines change?</h2><p>Small lines change with use and age, so the texts suggest looking again every six months. A short life line does not mean a short life.</p><p>${DD.PALM_HAND[1]}</p></div></div></section>`,
mount(m) {
  const up = () => { $('#hd').innerHTML = handSvg(); $('#pr').innerHTML = res(); };
  $$('[name=shape]', m).forEach((r) => (r.onchange = () => { shape = +r.value; U.store.set('palmShape', shape); up(); }));
  DD.PALM.forEach((_, i) => $$(`[name=l${i}]`, m).forEach((r) => { r.onchange = () => { pick[i] = +r.value; focus = i; U.store.set('palm', pick); up(); }; r.onfocus = () => { if (focus !== i) { focus = i; $('#hd').innerHTML = handSvg(); } }; }));
  U.bindShare(m, 'Palm', () => 'My palm', () => $('#pr').innerText.replace(/\n{2,}/g, '\n'));
} };

const face = () => `<svg viewBox="24 0 252 340" role="group" aria-label="Face with mole positions">${DD.art.FACE}${DD.MOLES.map((o, i) => `<g class="mole" data-i="${i}" tabindex="0" role="button" aria-label="Mole: ${o[0]}" aria-pressed="${i === mole}"><circle class="ring" cx="${o[1]}" cy="${o[2]}" r="11" fill="${i === mole ? '#ffc727' : '#fff0'}"/><circle cx="${o[1]}" cy="${o[2]}" r="${i === mole ? 6 : 4.2}" fill="#3a0a12"/></g>`).join('')}</svg>`;
const W = { 2: 'Very good position', 1: 'Good position', 0: 'Good, with cautions', '-1': 'Needs care' };
const mres = () => { const o = DD.MOLES[mole]; return `<h2>Mole, ${o[0]}</h2><p class="soft">${W[o[3]]}</p><p class="big">${o[4]}</p>`; };
DD.pages.mole = { title: 'Moles', html: () => U.head('mole', 'Moles', 'Tap the point that matches your mole. Left and right are those of the face\'s owner.')
  + `<section class="band pinkb"><div class="two"><div id="fc" style="max-width:460px;width:100%;margin:auto">${face()}</div><div class="stackv gap24"><div class="stackv" id="mr2" aria-live="polite">${mres()}</div><div class="field"><label for="ms">Or choose from a list</label><select id="ms">${DD.MOLES.map((o, i) => `<option value="${i}" ${i === mole ? 'selected' : ''}>${o[0]}</option>`).join('')}</select></div><p>The texts say dark, round, raised, smooth moles act more strongly than faint ones. If a mole grows fast, changes colour, has uneven edges, itches or bleeds, see a dermatologist.</p></div></div></section>
  <section class="band stackv gap24"><h2>Moles on the body</h2><div class="pairs">${DD.BODY_MOLES.map((b) => `<p><b>${b[0]}</b><br>${b[1]}</p>`).join('')}</div></section>`,
mount(m) {
  const set = (i, f) => { mole = i; $('#fc').innerHTML = face(); $('#mr2').innerHTML = mres(); $('#ms').value = i; bind(); if (f) $(`.mole[data-i="${i}"]`, m).focus({ preventScroll: true }); };
  const bind = () => $$('.mole', m).forEach((g) => { g.onclick = () => set(+g.dataset.i, true); g.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(+g.dataset.i, true); } }; });
  $('#ms').onchange = (e) => set(+e.target.value); bind();
} };
})();
