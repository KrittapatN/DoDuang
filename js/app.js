/* Routes (#page), menu and start-up */
(function () {
const DD = window.DD, { $, $$, openProfile, getProfile, thDate, esc } = DD.ui;
DD.GROUPS = [
 { k: '', n: 'Your whole life, in depth', t: 'Start with a past you can check, then the future, love and your life graph', m: [
  ['timeline','Life timeline','Check your past, then see 16 years ahead'],['woo','Win their heart','How they think, and the best days to act'],['graph','Life graph','12 themes rising and falling every 12 years'],['seven','Seven numbers','21 life boxes and your soulmate']] },
 { k: '', n: 'Thai arts and cards', t: 'Thai astrology, cards, numbers and features', m: [
  ['today','Today','7 days, this month and this year'],['chart','Thai birth chart','Rising sign, 12 houses, 9 planets'],['birthday','Day of birth','Thaksa, lucky colours, ruling planets by age'],['wheel','Thai age wheel','Your station this year, by the Phrommachat almanac'],['sign','The 12 signs','Character, love, work, money'],
  ['tarot','Tarot','78 cards, 6 spreads'],['siamsi','Siamsi sticks','Shake 28 sticks, with moon blocks'],['numbers','Numerology','Phone, name, plate, birthday'],['match','Compatibility','How well two people fit'],
  ['rerk','Auspicious times','Calendar and planetary hours'],['dream','Dream meanings','Search 87 dreams'],['palm','Palm reading','5 main lines and hand shapes'],['mole','Moles','25 points on the face, plus the body']] },
 { k: 'kr', n: 'Saju answers', t: 'One question per page, answered from your Four Pillars the way Korean saju readers do', m: [
  ['months','Month by month','Every month to the end of next year'],['peak','Your peak years','Life in ten-year steps'],['money','Your money type','How it comes, how it slips away'],['work','Your work engine','Where you grow, when to move'],
  ['lovetime','When love comes','Best years and the partner in your chart'],['reunion','Can we try again?','What is left, and softer months'],['family','Parent and child','Six talents and how you see each other'],['circle','Your circle','Who gives you strength this year'],
  ['face','Face reading','Build your face, no photo needed'],['charm','Lucky charm','Made from the element you need'],['total','Three charts, one answer','BaZi, Purple Star and Thai side by side']] },
 { k: 'cn', n: 'Chinese arts', t: 'Four Pillars, Purple Star, I Ching, feng shui and Chinese almanac', m: [
  ['bazi','BaZi Four Pillars','Five elements, Ten Gods, 10-year luck'],['ziwei','Purple Star (Zi Wei)','12 palaces, the Emperor star and its court'],['iching','I Ching, 64 hexagrams','Toss coins for one question'],['fengshui','Feng shui','Kua number, 8 directions, yearly flying stars'],
  ['almanac','Chinese almanac','Good days and hours, clashes, 24 solar terms'],['animal','Zodiac animals and clash years','12 animals, with clashes for every year']] },
 { k: 'star', n: 'Star arts', t: 'Western astrology, the real sky at your birth, and planets on the move', m: [
  ['natal','Western birth chart','10 planets, 12 houses and aspects'],['sky','Birth sky map','The real stars above your birthplace'],['transit','Transits and life cycles','What the big planets are touching this year'],['moon','Birth Moon','Moon phase and 27 lunar mansions']] }];
DD.MENU = DD.GROUPS.flatMap((g) => g.m).concat([['journal','Journal','Readings you have saved']]);
const li = (L, cur) => `<ul>${L.map(([id, n, d]) => `<li><a href="#${id}" ${id === cur ? 'aria-current="page"' : ''}><b>${n}</b><small>${d}</small></a></li>`).join('')}</ul>`;
const links = (cur) => DD.GROUPS.map((g) => `<h3>${g.n}</h3>${li(g.m, cur)}`).join('') + `<h3>Yours</h3>${li(DD.MENU.slice(-1).concat([['about', 'How it works', 'Method and sources for every page']]), cur)}`;
const kind = (id) => (DD.GROUPS.find((g) => g.m.some((m) => m[0] === id)) || { k: '' }).k;
const cur = () => { const [h, q] = location.hash.slice(1).split('?'); DD.arg = q || ''; return DD.pages[h] ? h : 'home'; };
let last = null;
DD.render = (stay) => {
  const id = cur(), p = DD.pages[id], main = $('#main'), y = scrollY, pr = getProfile();
  main.dataset.k = id === 'animal' ? '' : kind(id); main.innerHTML = p.html() + DD.guide(id); if (p.mount) p.mount(main);
  document.title = id === 'home' ? 'DoDuang | Fortune telling, East and West' : `${p.title} | DoDuang`;
  $('#who').textContent = pr.sample ? 'Enter birthday' : pr.name || thDate(pr, true);
  $('#quick').innerHTML = ['today', 'timeline', 'woo', 'chart', 'tarot', 'bazi', 'natal'].map((k) => `<a href="#${k}" ${k === id ? 'aria-current="page"' : ''}>${DD.MENU.find((m) => m[0] === k)[1]}</a>`).join('');
  if (stay && last === id) scrollTo(0, y); else { scrollTo(0, 0); if (last !== null) main.focus({ preventScroll: true }); }
  last = id;
};
$('#footNav').innerHTML = DD.GROUPS.concat([{ n: 'Yours', m: [['journal', 'Journal'], ['about', 'How it works']] }]).map((g) => `<div><b>${g.n}</b>${g.m.map(([k, n]) => `<a href="#${k}">${n}</a>`).join('')}</div>`).join('');
$('#who').onclick = openProfile;
$('#menuBtn').onclick = () => {
  const m = $('#menu');
  m.innerHTML = `<div class="dlg"><div class="dlgHead"><h2>Choose a reading</h2><button class="x" aria-label="Close">×</button></div>${links(cur())}</div>`;
  $('.x', m).onclick = () => m.close(); $$('a', m).forEach((a) => (a.onclick = () => m.close())); m.showModal();
};
$$('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));
document.addEventListener('click', (e) => { if (e.target.closest('[data-profile]')) openProfile(); });
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h === 'main') return; DD.render(); });
DD.render();
})();
