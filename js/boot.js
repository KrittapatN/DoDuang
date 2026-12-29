/* Picks the language and loads the scripts in order. Thai versions of files live in js/th/, everything else is shared */
(function () {
const KEY = 'doduang.lang', root = document.documentElement, q = new URLSearchParams(location.search).get('lang');
const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const lang = q === 'th' || q === 'en' ? q : saved() === 'th' ? 'th' : 'en', th = lang === 'th';
/* files without a Thai version hold calculations only */
const SHARED = 'astro cn sky life saju'.split(' ');
const FILES = `
  astro data/core data/days data/numbers data/tarot data/siamsi data/dreams data/body data/cnread data/iching data/west
  data/stars data/liferead data/sajuread data/sources data/deep-tarot data/deep-yi data/deep-siamsi data/deep-dream
  data/deep-palm data/deep-th data/deep-cn data/deep-west cn sky life saju art art2 ui deep pages/home pages/today
  pages/timeline pages/woo pages/graph pages/chart pages/birthday pages/tarot pages/siamsi pages/numbers pages/match
  pages/calendar pages/dream pages/body pages/more pages/bazi pages/iching pages/fengshui pages/natal pages/skymap
  pages/saju pages/saju2 pages/guide app`.trim().split(/\s+/);
root.lang = lang; root.dataset.lang = lang;
if (th) {
  document.title = 'ดูดวงครบทุกศาสตร์';
  document.querySelectorAll('[data-th]').forEach((e) => (e.textContent = e.dataset.th));
  document.querySelectorAll('[data-th-label]').forEach((e) => e.setAttribute('aria-label', e.dataset.thLabel));
}
const b = document.getElementById('lang'), to = th ? 'en' : 'th';
b.querySelector(`[lang=${lang}]`).className = 'on';
b.setAttribute('aria-label', th ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย'); b.lang = to;
/* the page reloads in the other language and stays on the same tool; if storage is blocked, the address carries the choice */
b.onclick = () => {
  let ok = false; try { localStorage.setItem(KEY, JSON.stringify(to)); ok = saved() === to; } catch { /* storage blocked */ }
  const u = new URL(location.href); if (ok) u.searchParams.delete('lang'); else u.searchParams.set('lang', to);
  if (u.search === location.search) location.reload(); else location.href = u.href;
};
const add = (src) => { const s = document.createElement('script'); s.src = src; s.async = false; document.body.append(s); };
add('vendor/astronomy.browser.min.js'); FILES.forEach((f) => add(`js/${th && !SHARED.includes(f) ? 'th/' : ''}${f}.js`));
})();
