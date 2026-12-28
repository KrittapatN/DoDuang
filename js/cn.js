/* Chinese engine: lunar calendar, Four Pillars, Zi Wei, feng shui, Tong Shu and I Ching.
   Stems 0=甲…9=癸, branches 0=子 (Rat)…11=亥 (Pig), elements 0 Wood 1 Fire 2 Earth 3 Metal 4 Water */
(function (root) {
  const DD = (root.DD = root.DD || {});
  const A = root.Astronomy || require('../vendor/astronomy.browser.min.js');
  const T = DD.astro || require('./astro.js');
  const { mod, serial } = T;
  const DAY = 864e5;

  /* ===== solar terms and months ===== */
  const sunLon = (date) => A.SunPosition(date).elon;
  const dateOf = (p, t) => T.utc(p, t ? t.h : 12, t ? t.min : 0);
  /* next or previous month-opening term (every 30 degrees), k = 0 is Lichun at longitude 315 */
  function jie(date, dir) {
    const off = mod(sunLon(date) - 315, 30), lon = mod(sunLon(date) - off + (dir > 0 ? 30 : 0), 360);
    const start = new Date(date.getTime() - (dir > 0 ? 0.01 : 33) * DAY);
    return A.SearchSunLongitude(lon, start, 36).date;
  }
  const termIndex = (date) => Math.floor(mod(sunLon(date) - 315, 360) / 15);
  function termDates(y) {
    const out = []; let s = new Date(Date.UTC(y, 0, 25));
    for (let k = 0; k < 24; k++) { const d = A.SearchSunLongitude(mod(315 + k * 15, 360), s, 25).date; out.push(d); s = new Date(d.getTime() + 10 * DAY); }
    return out;
  }

  /* ===== Four Pillars ===== */
  const gz = (n) => ({ i: mod(n, 60), s: mod(n, 10), b: mod(n, 12) });
  const dayPillar = (d) => gz(serial(d) + 17);
  const STEM_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
  const BRANCH_EL = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  const HIDDEN = [[9], [5, 9, 7], [0, 2, 4], [1], [4, 1, 9], [2, 6, 4], [3, 5], [5, 3, 1], [6, 8, 4], [7], [4, 7, 3], [8, 0]];
  const NAYIN_EL = [3, 1, 0, 2, 3, 1, 4, 2, 3, 0, 4, 2, 1, 0, 4, 3, 1, 0, 2, 3, 1, 4, 2, 3, 0, 4, 2, 1, 0, 4];
  /* Ten Gods: 0 Friend 1 Rob Wealth 2 Eating God 3 Hurting Officer 4 Indirect Wealth 5 Direct Wealth 6 Seven Killings 7 Direct Officer 8 Indirect Seal 9 Direct Seal */
  const tenGod = (dm, s) => mod(STEM_EL[s] - STEM_EL[dm], 5) * 2 + (dm % 2 === s % 2 ? 0 : 1);

  function pillars(p, t) {
    const date = dateOf(p, t), lon = sunLon(date);
    /* the year starts at Lichun (Sun at 315 degrees) */
    const y = p.m <= 2 && lon < 315 && lon > 180 ? p.y - 1 : p.y;
    const year = gz(y - 4), mi = Math.floor(mod(lon - 315, 360) / 30);
    const month = gz((year.s % 5) * 12 + 2 + mi);
    const day = dayPillar(t && t.h >= 23 ? T.addDays(p, 1) : p);
    const hb = t ? Math.floor(mod(t.h + 1, 24) / 2) : null;
    const hour = t ? gz((day.s % 5) * 12 + hb) : null;
    return { y, date, year, month, day, hour };
  }
  /* true solar time: longitude correction from the 105 degree meridian plus the equation of time */
  function trueSolar(p, t, lng) {
    const date = dateOf(p, t), ha = mod((A.SiderealTime(date) * 15 + lng) - A.Equator('Sun', date, new A.Observer(0, lng, 0), true, true).ra * 15, 360);
    const min = Math.round(mod(ha / 15 + 12, 24) * 60) % 1440;
    return { h: Math.floor(min / 60), min: min % 60, diff: mod(min - (t.h * 60 + t.min) + 720, 1440) - 720 };
  }
  /* element weights: 10 per stem, 10 per branch split over its hidden stems, month branch counts double */
  const SPLIT = { 1: [1], 2: [0.7, 0.3], 3: [0.6, 0.25, 0.15] };
  function bazi(p, t) {
    const P = pillars(p, t), list = [P.year, P.month, P.day, P.hour].filter(Boolean), w = [0, 0, 0, 0, 0], gods = Array(10).fill(0), dm = P.day.s;
    for (const q of list) {
      w[STEM_EL[q.s]] += 10; if (q !== P.day) gods[tenGod(dm, q.s)] += 10;
      const k = q === P.month ? 20 : 10, H = HIDDEN[q.b];
      H.forEach((s, i) => { w[STEM_EL[s]] += k * SPLIT[H.length][i]; gods[tenGod(dm, s)] += k * SPLIT[H.length][i]; });
    }
    const sum = w.reduce((a, b) => a + b), pct = w.map((x) => (x / sum) * 100), e = STEM_EL[dm];
    const support = pct[e] + pct[mod(e - 1, 5)], level = support >= 55 ? 'strong' : support >= 42 ? 'even' : 'weak';
    const res = mod(e - 1, 5), out = mod(e + 1, 5), wealth = mod(e + 2, 5), power = mod(e + 3, 5);
    let good = level === 'strong' ? [out, wealth, power] : level === 'weak' ? [res, e] : [0, 1, 2, 3, 4].sort((a, b) => pct[a] - pct[b]).slice(0, 2);
    const cold = [11, 0, 1].includes(P.month.b), hot = [5, 6, 7].includes(P.month.b);
    return { ...P, dm, el: e, pct, gods, support, level, good, bad: [0, 1, 2, 3, 4].filter((x) => !good.includes(x)), season: cold ? 'cold' : hot ? 'hot' : '' };
  }
  /* ten-year luck: forwards for Yang men and Yin women, three days to the next term make one year */
  function luck(P, sex, n = 9) {
    const fwd = (P.year.s % 2 === 0) === (sex === 'm'), j = jie(P.date, fwd ? 1 : -1);
    const start = Math.abs(j.getTime() - P.date.getTime()) / DAY / 3;
    return { fwd, start, list: Array.from({ length: n }, (_, k) => ({ ...gz(P.month.i + (fwd ? k + 1 : -k - 1)), from: start + k * 10, to: start + (k + 1) * 10 })) };
  }

  /* ===== Chinese lunar calendar (China time, UTC+8) ===== */
  const cnDay = (date) => Math.floor((date.getTime() + 8 * 36e5) / DAY);
  const suiCache = {};
  const solstice = (y) => cnDay(A.Seasons(y).dec_solstice.date);
  /* all months from month 11 of year y-1 up to month 11 of year y */
  function sui(y) {
    if (suiCache[y]) return suiCache[y];
    const s0 = solstice(y - 1), s1 = solstice(y);
    const next = (day) => { let d = A.SearchMoonPhase(0, new Date((day + 20) * DAY), 20).date; return cnDay(d); };
    let nm = cnDay(A.SearchMoonPhase(0, new Date((s0 - 33) * DAY), 35).date), n2 = next(nm);
    while (n2 <= s0) { nm = n2; n2 = next(nm); }
    const starts = [nm]; while (starts[starts.length - 1] <= s1) starts.push(next(starts[starts.length - 1]));
    /* the last month starting on or before the winter solstice is month 11 of the next cycle */
    starts.pop(); const n = starts.length - 1, months = []; let leap = -1;
    if (n === 13) {
      const zq = (day) => Math.floor(sunLon(new Date(day * DAY - 8 * 36e5)) / 30);
      for (let k = 1; k < 13; k++) if (zq(starts[k]) === zq(starts[k + 1])) { leap = k; break; }
    }
    let m = 11; for (let k = 0; k < n; k++) { if (k && k !== leap) m = (m % 12) + 1; months.push({ m, leap: k === leap, start: starts[k], len: starts[k + 1] - starts[k], y: k === 0 || m === 12 || (m === 11 && k <= 1) ? y - 1 : y }); }
    return (suiCache[y] = months);
  }
  function lunar(d) {
    const s = serial(d);
    for (const y of [d.y, d.y + 1]) for (const m of sui(y)) if (s >= m.start && s < m.start + m.len) return { y: m.y, m: m.m, leap: m.leap, d: s - m.start + 1, len: m.len };
    return null;
  }

  /* ===== Zi Wei Dou Shu ===== */
  const LU = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0], KUI = [1, 0, 11, 11, 1, 0, 1, 6, 3, 3], YUE = [7, 8, 9, 9, 7, 8, 7, 2, 5, 5];
  /* major stars 0-13: 紫微 天機 太陽 武曲 天同 廉貞 天府 太陰 貪狼 巨門 天相 天梁 七殺 破軍
     helper stars 14-23: 文昌 文曲 左輔 右弼 祿存 擎羊 陀羅 天魁 天鉞 火星 24: 鈴星 */
  const HUA = [[5, 13, 3, 2], [1, 11, 0, 7], [4, 1, 14, 5], [7, 4, 1, 9], [8, 7, 17, 1], [3, 8, 11, 15], [2, 3, 7, 4], [9, 2, 15, 14], [11, 0, 16, 3], [13, 9, 7, 8]];
  function ziwei(p, t, sex) {
    const h = Math.floor(mod(t.h + 1, 24) / 2), L = lunar(t.h >= 23 ? T.addDays(p, 1) : p);
    const m = L.leap && L.d > 15 ? (L.m % 12) + 1 : L.m, ys = mod(L.y - 4, 10), yb = mod(L.y - 4, 12);
    const ming = mod(2 + m - 1 - h, 12), body = mod(2 + m - 1 + h, 12);
    const stemAt = (b) => mod((ys % 5) * 2 + 2 + mod(b - 2, 12), 10);
    const pairIdx = (s, b) => { for (let i = 0; i < 60; i++) if (i % 10 === s && i % 12 === b) return i; };
    const bureau = [3, 6, 5, 4, 2][NAYIN_EL[Math.floor(pairIdx(stemAt(ming), ming) / 2)]];
    const q = Math.ceil(L.d / bureau), r = q * bureau - L.d, zw = mod(2 + q - 1 + (r % 2 ? -r : r), 12), tf = mod(4 - zw, 12);
    const at = {};
    [[0, 0], [1, -1], [2, -3], [3, -4], [4, -5], [5, -8]].forEach(([s, o]) => (at[s] = mod(zw + o, 12)));
    [[6, 0], [7, 1], [8, 2], [9, 3], [10, 4], [11, 5], [12, 6], [13, 10]].forEach(([s, o]) => (at[s] = mod(tf + o, 12)));
    at[14] = mod(10 - h, 12); at[15] = mod(4 + h, 12); at[16] = mod(4 + m - 1, 12); at[17] = mod(10 - m + 1, 12);
    at[18] = LU[ys]; at[19] = mod(LU[ys] + 1, 12); at[20] = mod(LU[ys] - 1, 12); at[21] = KUI[ys]; at[22] = YUE[ys];
    const g = yb % 4; /* 0 申子辰 1 巳酉丑 2 寅午戌 3 亥卯未 */
    at[23] = mod([2, 3, 1, 9][g] + h, 12); at[24] = mod([10, 10, 3, 10][g] + h, 12);
    const hua = {}; HUA[ys].forEach((s, i) => (hua[s] = i));
    const fwd = sex ? (ys % 2 === 0) === (sex === 'm') : null;
    const palaces = Array.from({ length: 12 }, (_, i) => {
      const b = mod(ming - i, 12), k = fwd === null ? null : fwd ? mod(b - ming, 12) : mod(ming - b, 12);
      return { i, b, s: stemAt(b), body: b === body, stars: Object.keys(at).map(Number).filter((s) => at[s] === b), age: k === null ? null : [bureau + k * 10, bureau + k * 10 + 9] };
    });
    return { L, m, ys, yb, h, ming, body, bureau, at, hua, palaces, fwd };
  }

  /* ===== feng shui ===== */
  /* trigram line bits, lower|middle|upper, by Kua number 1-9 */
  const GUA_BITS = { 1: [0, 1, 0], 2: [0, 0, 0], 3: [1, 0, 0], 4: [0, 1, 1], 6: [1, 1, 1], 7: [1, 1, 0], 8: [0, 0, 1], 9: [1, 0, 1] };
  const GUA_DIR = { 1: 0, 8: 1, 3: 2, 4: 3, 9: 4, 2: 5, 7: 6, 6: 7 }; /* 0 = north, clockwise in steps of 45 degrees */
  const FLIP = [[0, 0, 1], [1, 1, 0], [1, 1, 1], [0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]]; /* 生氣 天醫 延年 伏位 禍害 六煞 五鬼 絕命 */
  function kua(y, sex) { let k = sex === 'm' ? mod(11 - (y % 9) - 1, 9) + 1 : mod((y % 9) + 4 - 1, 9) + 1; if (k === 5) k = sex === 'm' ? 2 : 8; return k; }
  function mansions(k) {
    const out = Array(8);
    FLIP.forEach((f, i) => { const b = GUA_BITS[k].map((x, j) => x ^ f[j]).join(''); const g = Object.keys(GUA_BITS).find((q) => GUA_BITS[q].join('') === b); out[GUA_DIR[g]] = i; });
    return out;
  }
  /* yearly flying stars: centre, NW, W, NE, S, N, SW, E, SE */
  const PATH = [-1, 7, 6, 1, 4, 0, 5, 2, 3];
  function flying(y) { const c = kuaRaw(y), out = {}; PATH.forEach((d, i) => { const n = mod(c + i - 1, 9) + 1; if (d < 0) out.c = n; else out[d] = n; }); return out; }
  const kuaRaw = (y) => mod(11 - (y % 9) - 1, 9) + 1;

  /* ===== Tong Shu almanac ===== */
  const YELLOW = [1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0]; /* 青龍 明堂 天刑 朱雀 金匱 天德 白虎 玉堂 天牢 玄武 司命 勾陳 */
  const dragonStart = (b) => mod((b % 6) * 2 + 8, 12);
  function almanac(d) {
    const day = dayPillar(d), date = T.utc(d, 12), P = pillars(d, { h: 12, min: 0 }), next = termIndex(T.utc(T.addDays(d, 1), 0)), prev = termIndex(T.utc(d, 0));
    /* the day on which the term changes counts wholly to the new month */
    const mi = Math.floor(next / 2), mb = mod(2 + mi, 12);
    const officer = mod(day.b - mb, 12), god = mod(day.b - dragonStart(mb), 12);
    return { day, month: P.month, year: P.year, mb, officer, god, yellow: !!YELLOW[god], clash: mod(day.b + 6, 12), sha: [4, 2, 0, 6][day.b % 4], term: termIndex(date), termToday: next !== prev ? next : null,
      hours: Array.from({ length: 12 }, (_, h) => { const g = mod(h - dragonStart(day.b), 12); return { h, god: g, good: !!YELLOW[g], s: gz((day.s % 5) * 12 + h).s }; }), lunar: lunar(d) };
  }

  /* ===== I Ching: trigrams 0 Heaven 1 Lake 2 Fire 3 Thunder 4 Wind 5 Water 6 Mountain 7 Earth; table [lower][upper] ===== */
  const TRI = [[1, 1, 1], [1, 1, 0], [1, 0, 1], [1, 0, 0], [0, 1, 1], [0, 1, 0], [0, 0, 1], [0, 0, 0]];
  const KW = [[1, 43, 14, 34, 9, 5, 26, 11], [10, 58, 38, 54, 61, 60, 41, 19], [13, 49, 30, 55, 37, 63, 22, 36], [25, 17, 21, 51, 42, 3, 27, 24], [44, 28, 50, 32, 57, 48, 18, 46], [6, 47, 64, 40, 59, 29, 4, 7], [33, 31, 56, 62, 53, 39, 52, 15], [12, 45, 35, 16, 20, 8, 23, 2]];
  const triOf = (l) => TRI.findIndex((t) => t.join() === l.join());
  const hexNo = (lines) => KW[triOf(lines.slice(0, 3))][triOf(lines.slice(3))];
  const hexLines = (n) => { for (let l = 0; l < 8; l++) for (let u = 0; u < 8; u++) if (KW[l][u] === n) return [...TRI[l], ...TRI[u]]; };
  const hexTri = (n) => { for (let l = 0; l < 8; l++) for (let u = 0; u < 8; u++) if (KW[l][u] === n) return [l, u]; };
  /* line from three coins: 6 changing yin, 7 yang, 8 yin, 9 changing yang */
  function cast(v) { const a = v.map((x) => x % 2), b = v.map((x) => (x === 6 ? 1 : x === 9 ? 0 : x % 2)), moving = v.map((x, i) => (x === 6 || x === 9 ? i : -1)).filter((i) => i >= 0); return { no: hexNo(a), to: moving.length ? hexNo(b) : null, moving, lines: a, nuclear: hexNo([a[1], a[2], a[3], a[2], a[3], a[4]]) }; }

  DD.cn = { jie, termIndex, termDates, gz, dayPillar, STEM_EL, BRANCH_EL, HIDDEN, NAYIN_EL, tenGod, pillars, trueSolar, bazi, luck, lunar, sui, ziwei, HUA, kua, mansions, flying, GUA_BITS, GUA_DIR, YELLOW, almanac, TRI, KW, hexNo, hexLines, hexTri, cast, sunLon };
  if (typeof module !== 'undefined') module.exports = DD.cn;
})(typeof window !== 'undefined' ? window : globalThis);
