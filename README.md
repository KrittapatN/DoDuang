# DoDuang

A fortune telling site in English and Thai that brings together Thai, Chinese, Korean and Western arts: 38 tools, each with an explanation in pictures and a longer reading "in depth". It is fully static. There is no server, no build step, and no birth data leaves the browser. Years are in CE in both languages.

## Run it

Open `index.html` in a browser, or start a local server:

```bash
npm start
```

Then open http://localhost:8000

It runs on any static host such as GitHub Pages, Netlify or Cloudflare Pages. Upload the whole folder.

## What is inside

| Page | What it does |
| --- | --- |
| Life timeline `#timeline` | Check your past, see the next 16 years, short answers to direct questions |
| Win their heart `#woo` | Two charts compared, a three-step plan, golden days for 9 weeks |
| Life graph `#graph` | 12 themes in three realms, every year from birth to 95 |
| Seven numbers `#seven` | Three bases, 21 boxes, and the partner described by the Patni box |
| Today `#today` | Love, work, money and health for 7 days, the month and the year |
| Thai birth chart `#chart` | Rising sign, 12 houses, planets, dignity and retrogrades |
| Day of birth `#birthday` | Thaksa, colours, letters, directions, ruling planets by age |
| Thai age wheel `#wheel` | The Phrommachat station of each running age |
| The 12 signs `#sign` | Character and the planets passing now |
| Tarot `#tarot` | 78 cards, 6 spreads, full library |
| Siamsi sticks `#siamsi` | 28 sticks and moon blocks |
| Numerology `#numbers` | Phone, name, plate, life number |
| Compatibility `#match` | Partner, friend, business partner |
| Auspicious times `#rerk` | Calendar for 10 activities and planetary hours |
| Dream meanings `#dream` | 87 dreams, searchable |
| Palm reading `#palm` | 5 lines and 4 hand shapes |
| Moles `#mole` | 25 points on the face, plus the body |
| Month by month `#months` | Every month to the end of the coming year |
| Your peak years `#peak` | Nine ten-year steps and the highest one |
| Your money type `#money` | How money comes and goes, best years and months |
| Your work engine `#work` | Roles, places, when to move or stay |
| When love comes `#lovetime` | Best years, the partner seat, Peach Blossom |
| Can we try again? `#reunion` | What is left, softer months, honest questions |
| Parent and child `#family` | How each sees the other, six talents |
| Your circle `#circle` | Up to 8 people on a map, and your Heavenly Noble |
| Face reading `#face` | Build a face from choices, no photo |
| Lucky charm `#charm` | A picture built on the element you need, to save or send |
| Three charts, one answer `#total` | BaZi, Purple Star and Thai astrology side by side |
| BaZi `#bazi` | Eight characters, five elements, Ten Gods, ten-year luck |
| Purple Star `#ziwei` | 12 palaces, 14 major stars, four transformations |
| I Ching `#iching` | Coins, changing lines, library of 64 hexagrams |
| Feng shui `#fengshui` | Kua number, 8 directions, yearly flying stars |
| Chinese almanac `#almanac` | Twelve day types, Yellow Path hours, clashes, 24 solar terms |
| Zodiac animals `#animal` | Uses the real Lunar New Year of each year |
| Western birth chart `#natal` | 10 planets and the node, 12 houses, aspects |
| Birth sky map `#sky` | 1,066 stars, movable time, the solar system at birth |
| Transits `#transit` | The next 12 months, retrogrades, life cycles |
| Birth Moon `#moon` | 8 phases and 27 lunar mansions |
| Journal `#journal` | Saved readings |

## Structure

```
index.html
css/style.css
js/boot.js         picks the language and loads the scripts in order
js/th/             Thai version of the pages, readings and shared texts, same file names as js/
js/astro.js        planets, rising sign, lunar day, Thaksa, Lunar New Year
js/cn.js           Four Pillars, Zi Wei, I Ching, feng shui, almanac
js/sky.js          Western chart, houses, aspects, transits, sky
js/life.js         Thai lunar calendar, timeline, life graph, seven numbers, pairs
js/saju.js         months, years and decades scored against the Four Pillars
js/art.js, art2.js SVG illustrations
js/ui.js           storage, birth form, shared helpers
js/deep.js         the "in depth" rows and their source lines
js/app.js          routes and menu
js/data/           all English readings, edit texts here (deep-*.js = longer texts, sources.js = sources)
js/pages/          code of each page
vendor/            Astronomy Engine 2.1.19 (MIT) and licence of the d3-celestial star data (BSD-3)
tests/             run with npm test
```

## Languages

The TH / EN button in the top bar reloads the same page in the other language and remembers the choice in the browser. `?lang=th` or `?lang=en` in the address opens a language directly. The first visit is in English. Birth details and the journal are shared by both.

`js/boot.js` lists every script. Files under `SHARED` hold calculations only; every other file has a Thai twin in `js/th/`. When you change a page or a reading, change both files. `tests/th.test.js` checks that the two stay the same shape. Fixed words in `index.html` carry their Thai text in `data-th`.

## Texts we studied

The longer readings are written by us after public-domain classics and a few Thai articles, among them Waite's *Pictorial Key to the Tarot*, the *Zhouyi*, *Ditian Sui*, *Yuanhai Ziping*, *Ziwei Doushu Quanshu*, Cheiro's *Palmistry for All* and Miller's *Ten Thousand Dreams Interpreted*. Old quotes are short and marked. The full list with links is on the page `#about` and in `js/data/sources.js`.

## Good to know

- Thai pages use sidereal signs (Lahiri ayanamsa). Results can differ from almanacs based on the Suriyayatra, mostly for planets near the end of a sign.
- Lunar days follow the real Moon and may differ from the official Thai calendar by a day.
- Schools count joint clashes and score number pairs differently. All scores here are this project's own formulas.
- The Western chart uses tropical signs and Placidus houses, so its signs differ from the Thai pages on purpose.
- BaZi changes the year at Lichun and the day at 23:00. Element weights and Day Master strength are short formulas of this project.
- Flying stars cover the yearly chart only, and the almanac uses the main Tong Shu rules only.
- If you add a new Chinese character, add it to `text=` in the Noto Serif TC font link in `index.html` too.
- The Thai lunar calendar is a table of year types in `js/life.js`, checked against Visakha Bucha and Loy Krathong for 2010 to 2026. Older years may be a day off where two months meet.
- Seven numbers uses three bases and their total, without bases 5 to 9, which schools calculate differently.
- The siamsi verses are newly written and do not come from a temple or shrine.
- Readings are belief and entertainment, not medical, legal or financial advice.
