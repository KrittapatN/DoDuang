/* Core engine: real planet positions from astronomy-engine, turned into sidereal signs (Lahiri ayanamsa).
   Every function takes dates as {y,m,d} in CE and Thai time, UTC+7 */
(function (root) {
  const DD = (root.DD = root.DD || {});
  const A = root.Astronomy || (typeof require === 'function' ? require('../vendor/astronomy.browser.min.js') : null);
  const RAD = Math.PI / 180;
  const mod = (a, n) => ((a % n) + n) % n;
  const TZ = 7;

  const utc = (d, h = 12, min = 0) => new Date(Date.UTC(d.y, d.m - 1, d.d, h - TZ, min));
  const thaiParts = (date) => {
    const t = new Date(date.getTime() + TZ * 3600e3);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), h: t.getUTCHours(), min: t.getUTCMinutes() };
  };
  const today = () => { const p = thaiParts(new Date()); return { y: p.y, m: p.m, d: p.d }; };
  const addDays = (d, n) => {
    const t = new Date(Date.UTC(d.y, d.m - 1, d.d + n));
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
  };
  const weekday = (d) => new Date(Date.UTC(d.y, d.m - 1, d.d)).getUTCDay();
  const daysIn = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
  const serial = (d) => Date.UTC(d.y, d.m - 1, d.d) / 864e5;

  const centuries = (date) => (date.getTime() / 864e5 + 2440587.5 - 2451545) / 36525;
  const ayanamsa = (date) => { const T = centuries(date); return 23.85306 + 1.39697 * T + 0.000308 * T * T; };

  /* tropical longitude in degrees, by Thai planet number */
  const BODY = { 2: 'Moon', 3: 'Mars', 4: 'Mercury', 5: 'Jupiter', 6: 'Venus', 7: 'Saturn', 0: 'Uranus' };
  function tropical(p, date) {
    if (p === 1) return A.SunPosition(date).elon;
    if (p === 8) { const T = centuries(date); return mod(125.04452 - 1934.136261 * T + 0.0020708 * T * T, 360); }
    return A.Ecliptic(A.GeoVector(BODY[p], date, true)).elon;
  }
  const sidereal = (p, date) => mod(tropical(p, date) - ayanamsa(date), 360);
  const PLANETS = [1, 2, 3, 4, 5, 6, 7, 8, 0];
  function positions(date) {
    const out = {};
    for (const p of PLANETS) { const lon = sidereal(p, date); out[p] = { p, lon, sign: Math.floor(lon / 30), deg: lon % 30 }; }
    return out;
  }
  function retrograde(p, date) {
    if (p === 1 || p === 2 || p === 8) return false;
    const b = sidereal(p, new Date(date.getTime() + 432e5)), a = sidereal(p, new Date(date.getTime() - 432e5));
    return mod(b - a + 180, 360) - 180 < 0;
  }
  function ascendant(date, lat, lng) {
    const th = mod(A.SiderealTime(date) * 15 + lng, 360) * RAD;
    const T = centuries(date), e = (23.4392911 - 0.0130042 * T) * RAD, f = lat * RAD;
    const asc = Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(e) + Math.tan(f) * Math.sin(e))) / RAD;
    return mod(asc - ayanamsa(date), 360);
  }

  /* lunar day from the real Moon-Sun angle */
  function tithi(date) {
    const el = mod(tropical(2, date) - tropical(1, date), 360);
    const n = Math.floor(el / 12);
    return { el, n: n + 1, waxing: n < 15, day: (n % 15) + 1, illum: (1 - Math.cos(el * RAD)) / 2 };
  }
  const nakshatra = (moonLon) => Math.floor(moonLon / (360 / 27));

  /* Thai birth day: a new day starts at 06:00, and Wednesday after 18:00 is Rahu */
  const DAYPLANET = [1, 2, 3, 4, 5, 6, 7];
  function birthPlanet(d, time) {
    let wd = weekday(d);
    if (!time) return DAYPLANET[wd];
    if (time.h < 6) { wd = mod(wd - 1, 7); if (wd === 3) return 8; }
    else if (time.h >= 18 && wd === 3) return 8;
    return DAYPLANET[wd];
  }

  /* Thaksa */
  const TAKSA = [1, 2, 3, 4, 7, 5, 8, 6];
  const TAKSA_YEARS = { 1: 6, 2: 15, 3: 8, 4: 17, 7: 10, 5: 19, 8: 12, 6: 21 };
  const taksaRole = (birthP, p) => mod(TAKSA.indexOf(p) - TAKSA.indexOf(birthP), 8);
  function taksaPeriods(birthP, limit = 108) {
    const out = []; let age = 0, i = TAKSA.indexOf(birthP);
    while (age < limit) {
      const p = TAKSA[i % 8], yrs = TAKSA_YEARS[p], subs = []; let s = age;
      for (let k = 0; k < 8; k++) {
        const q = TAKSA[(i + k) % 8], len = (yrs * TAKSA_YEARS[q]) / 108;
        subs.push({ p: q, from: s, to: s + len }); s += len;
      }
      out.push({ p, from: age, to: age + yrs, subs }); age += yrs; i++;
    }
    return out;
  }
  const ageAt = (b, t) => (serial(t) - serial(b)) / 365.2425;
  function fullAge(b, t) { return t.y - b.y - (t.m < b.m || (t.m === b.m && t.d < b.d) ? 1 : 0); }

  /* planetary hours: 8 by day, 8 by night, 90 minutes each from 06:00 / 18:00, starting with the day's planet */
  const YAM_DAY = [1, 6, 4, 2, 7, 5, 3], YAM_NIGHT = [1, 5, 2, 6, 3, 7, 4];
  const yams = (p, night) => { const s = night ? YAM_NIGHT : YAM_DAY, i = s.indexOf(p); return Array.from({ length: 8 }, (_, k) => s[(i + k) % 7]); };

  /* Lunar New Year: second new Moon after the month that holds the winter solstice (China time, UTC+8) */
  const cnDay = (date) => Math.floor((date.getTime() + 8 * 3600e3) / 864e5);
  const cnyCache = {};
  function chineseNewYear(y) {
    if (cnyCache[y]) return cnyCache[y];
    const sol = cnDay(A.Seasons(y - 1).dec_solstice.date);
    let nm = A.SearchMoonPhase(0, new Date(Date.UTC(y - 1, 10, 15)), 40).date, last = nm;
    while (cnDay(nm) <= sol) { last = nm; nm = A.SearchMoonPhase(0, new Date(nm.getTime() + 25 * 864e5), 10).date; }
    let k = y === 2034 ? 3 : 2; /* 2033 has two eleventh months */
    for (nm = last; k > 0; k--) nm = A.SearchMoonPhase(0, new Date(nm.getTime() + 25 * 864e5), 10).date;
    const t = new Date(cnDay(nm) * 864e5);
    return (cnyCache[y] = { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() });
  }
  const animalOfYear = (y) => mod(y - 4, 12);
  function chineseYear(d) { return serial(d) < serial(chineseNewYear(d.y)) ? d.y - 1 : d.y; }

  /* zodiac animal relations (0 = Rat … 11 = Pig) */
  const HAI = [7, 6, 5, 4, 3, 2, 1, 0, 11, 10, 9, 8];
  const PO = [9, 4, 11, 6, 1, 8, 3, 10, 5, 0, 7, 2];
  const HENG = [[3], [10, 7], [5, 8], [0], [4], [2, 8], [6], [1, 10], [2, 5], [9], [1, 7], [11]];
  function animalLinks(a, b) {
    const r = [];
    if (mod(a - b, 12) === 6) r.push('chong');
    if (a === b) r.push('kak');
    else if (HENG[a].includes(b)) r.push('heng');
    if (PO[a] === b) r.push('po');
    if (HAI[a] === b) r.push('hai');
    if (a !== b && mod(a - b, 4) === 0) r.push('samhap');
    if (mod(a + b, 12) === 1) r.push('lakhap');
    return r;
  }

  /* cast the chart */
  function chart(profile) {
    const known = !!profile.time, t = profile.time || { h: 12, min: 0 };
    const date = utc(profile, t.h, t.min), pos = positions(date);
    for (const p of PLANETS) pos[p].retro = retrograde(p, date);
    const asc = known ? ascendant(date, profile.lat, profile.lng) : null;
    const base = known ? Math.floor(asc / 30) : pos[2].sign;
    for (const p of PLANETS) pos[p].house = mod(pos[p].sign - base, 12);
    return { date, known, asc, base, pos, planet: birthPlanet(profile, profile.time), nak: nakshatra(pos[2].lon), tithi: tithi(date) };
  }

  DD.astro = { mod, utc, thaiParts, today, addDays, weekday, daysIn, serial, ayanamsa, tropical, sidereal, positions, retrograde, ascendant,
    tithi, nakshatra, birthPlanet, TAKSA, TAKSA_YEARS, taksaRole, taksaPeriods, ageAt, fullAge, yams, chineseNewYear, animalOfYear, chineseYear,
    animalLinks, chart, PLANETS, DAYPLANET };
  if (typeof module !== 'undefined') module.exports = DD.astro;
})(typeof window !== 'undefined' ? window : globalThis);
