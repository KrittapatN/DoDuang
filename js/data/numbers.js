(function (root) {
const DD = (root.DD = root.DD || {});
/* Thai letter values and English letters in the Chaldean system */
const groups = { 1:'กดถทภฤฦาำุ่ๅAIJQY', 2:'ขชงบปเแู้BKR', 3:'ฃฆฑฒต๋CGLS', 4:'คฅธรญษโะิัDMT', 5:'ฉฌฎณนมหฮฬึEHNX', 6:'จลวอใUVW', 7:'ซศสีื๊OZ', 8:'ผฝพฟย็FP', 9:'ฏฐไ์' };
DD.LETTER_VALUE = {};
for (const v in groups) for (const ch of groups[v]) DD.LETTER_VALUE[ch] = +v;

/* pair meanings, order ignored: [score -3..3, title, explanation] */
DD.PAIR = {
'00':[-1,'Emptiness','A quiet, unpredictable life. Good for work with the mind, but money does not settle.'],
'01':[-1,'Alone at the summit','Able, but must do everything alone. Little help from elders.'],
'02':[-2,'Changing moods','Overthinks and is easily hurt. Relationships rise and fall with mood.'],
'03':[-2,'Force without thought','Sudden impatience. Beware of accidents and hasty decisions.'],
'04':[-1,'Words that misfire','Original ideas, incomplete messages. Paperwork often goes wrong.'],
'05':[0,'The solitary teacher','Drawn to deep subjects and the mind. Wise, not material.'],
'06':[-1,'Love in upheaval','Strong charm, but love and money come and go fast.'],
'07':[-2,'Silent burden','Built-up stress and loneliness. Take good care of your heart.'],
'08':[-1,'Dark shadow','Obsession and risk without noticing. A sixth sense.'],
'09':[1,'Premonition','Good hunches, drawn to the sacred. Suited to giving advice.'],
'11':[-1,'Twin pride','Very confident, able, and yields to no one. Better alone than in a team.'],
'12':[-1,'Light and shadow','Charming but restless. Work and love pull against each other.'],
'13':[-2,'Two tempers in conflict','Brave but rash. Clashes easily with authority.'],
'14':[3,'The wise leader','Speaks well, thinks in systems, is trusted. Strong in work and negotiation.'],
'15':[3,'Great patron pair','Backed by elders, secure work, integrity, respect'],
'16':[2,'Charm with class','Charm, taste and good money. Beware of complicated love.'],
'17':[-2,'Stressed by work','Heavy duties and pressure from above. Success is possible but tiring.'],
'18':[-2,'Lost in power','Daring and ambitious. Guard your reputation.'],
'19':[3,'Rank and prestige','Progress and protection. Suited to executives and officials.'],
'22':[2,'Doubly sweet','Soft charm that people love, but sensitive and slow to decide.'],
'23':[2,'Fighter\'s charm','Quick, good at selling, attractive to others'],
'24':[3,'Golden-tongued friends','People love how you speak and elders are fond of you. Strong in negotiation, money and love.'],
'25':[1,'Love versus reason','Kind-hearted, but heart and principle often disagree'],
'26':[2,'Charm that calls money','Sweet love and flowing cash. Beware of a soft heart.'],
'27':[-2,'Hurt and waiting','Overthinks. Love carries burdens. Practise saying what you need.'],
'28':[2,'The far-reaching pair','A wide network. Gains from people elsewhere and night work.'],
'29':[2,'Everyone\'s favourite','A sixth sense and people\'s kindness. Suited to service and foreign work.'],
'33':[-1,'Two fires','Very hardworking and very impatient. Needs an outlet.'],
'34':[-2,'Quick mouth','Blunt enough to cause trouble. Beware of lawsuits and arguments.'],
'35':[2,'The conquering pair','Diligent with principles, solves problems, promoted on results'],
'36':[3,'Love-and-wealth friends','Strong charm and good cash flow. Suited to entertainment and sales.'],
'37':[-3,'Force against a wall','Exhaustion, accidents and conflict. Needs great calm.'],
'38':[-2,'Brave beyond reason','Risky and defiant. Easily tangled with rough people.'],
'39':[2,'A fighter with a teacher','Brave and protected. Wins through competition.'],
'44':[2,'The communicator','Clever and fluent. Suited to sales, teaching and online work.'],
'45':[3,'Wisdom and speech','Good student, good negotiator, backed by elders. A lucky pair for work.'],
'46':[3,'Charming words','Sweet speech, good trade. Money comes through negotiation.'],
'47':[0,'Heavy words','Deep and serious. Suited to academic work, but sounds stiff.'],
'48':[-2,'Lost in words','Clever and a little reckless. Beware of being fooled or exaggerating.'],
'49':[2,'Forward thinker','Strong in technology, languages and foreign places. Learns fast.'],
'55':[3,'Double teacher','High virtue and intellect. A secure, respected life.'],
'56':[3,'Wealth and knowledge','Good money, good love, helpful elders. The most popular pair for wealth.'],
'57':[-1,'The long lesson','Secure in the long run but stressful, with elders to look after'],
'58':[-1,'Shaken faith','Wise but easily led. Beware of following others\' investments.'],
'59':[3,'Wisdom and the sacred','Protected and virtuous. Strong in education and the mind.'],
'66':[2,'Overflowing joy','Very good money and love, but high spending on pleasure'],
'67':[-2,'Love with a load','Love and money arrive with tears. Manage debt well.'],
'68':[-1,'Risky gains','Lump sums come and go fast. A mysterious charm.'],
'69':[2,'The artist with a teacher','Good for art, beauty and money, with a patron'],
'77':[-2,'Double weight','Supreme patience, needless fatigue. Beware of stress illness.'],
'78':[2,'Great-wealth friends','Large assets and property. Invests boldly and patiently.'],
'79':[0,'Waiting patiently','Protected in hard times. Slow but secure success.'],
'88':[-1,'Infatuation','A wide network and windfalls, but desire needs control'],
'89':[2,'Far-reaching prestige','Gains from other places and people\'s respect. Suited to large business.'],
'99':[2,'Divine protection','Progress, safety, interest in deep subjects, a strong spirit']
};

/* life path numbers */
DD.LIFE = {
1:['The Pioneer','You are here to stand on your own and lead others. You have original ideas and dislike following. Early on you often fight alone. When you trust yourself without pushing others down, success comes quickly.','Independent in love. Needs a partner who is proud of you.','Business owner, executive, inventor'],
2:['The Peacemaker','Your strength is sensitivity and helping people understand each other. You see what others miss. Your lesson is to value your own needs as much as theirs.','Loves deeply and needs emotional security','Adviser, diplomat, therapist, partnership work'],
3:['The Creator','You were born to express yourself in words, images, sound or humour, and you brighten the world around you. Your lesson is the discipline to take talent all the way.','Bright and playful. Needs mutual admiration.','Artist, writer, marketer, content creator'],
4:['The Builder','You turn dreams into real things. Systematic, patient, reliable. Your lesson is to bend, and to rest without guilt.','Loves through action and consistency','Engineer, accountant, project manager'],
5:['The Seeker','Freedom is the air you breathe. You learn from experience, adapt well and have charm. Your lesson is to choose, and stay with the choice long enough.','Needs excitement and space','Travel, sales, media, freelancing'],
6:['The Caretaker','Your heart lives in family, beauty and responsibility. People always lean on you. Your lesson is to help without controlling, and to look after yourself too.','Gives love fully and expects closeness','Teaching, nursing, food, interiors, community work'],
7:['The Knower','You ask why more than others do. You like silence, research and truth. Your lesson is to trust people and share your inner world.','Slow to open up. Needs someone who respects silence.','Researcher, analyst, spiritual work, technology'],
8:['The Empire Builder','You understand power, money and results, and can handle big things. Your lesson is to use power fairly and not measure your worth in numbers.','Loyal and steady, but must make time','Business, finance, law, management'],
9:['The Giver','You see humanity as a whole, with kindness and rich life experience. Your lesson is to release what has ended and give without expecting return.','Loves with understanding, sometimes seems distant','Social work, art, medicine, foreign work'],
11:['The Spark','A master number with very strong intuition. Your ideas inspire others, but your nerves are sensitive and you press yourself hard. You need quiet time every day.','Needs to be understood deeply','Coach, artist, thought leader'],
22:['The Master Builder','A master number with both vision and the ability to act. You build what outlasts you. Start small, then expand.','Steady and serious','Architect, founder, developer'],
33:['The Kind Teacher','A rare master number: healing and teaching through love. Do not carry the world alone.','Loves without conditions','Teacher, healer, social worker']
};
DD.PYEAR = { 1:'A new nine-year cycle begins. Plant seeds, set direction, start what you have been thinking about.', 2:'A year of patience and relationships. Cooperate, do not rush.', 3:'A year to be seen, create and socialise. Openings come through communication.', 4:'A year of effort and foundations. Put work, money and health in order.', 5:'A year of change and travel. Welcome the unplanned.', 6:'A year of family and responsibility: marriage, home, care.', 7:'A year of reflection and deep learning, away from the noise', 8:'A harvest year for work and money. Make the big decisions.', 9:'A year of closure. Release what is done, forgive, get ready to begin again.' };

DD.num = {
  digits: (s) => String(s).replace(/[๐-๙]/g, (c) => '๐๑๒๓๔๕๖๗๘๙'.indexOf(c)).replace(/\D/g, ''),
  pairKey: (a, b) => (a < b ? '' + a + b : '' + b + a),
  sum: (s) => [...String(s)].reduce((t, c) => t + (+c || 0), 0),
  reduce(n, masters) { while (n > 9 && !(masters && [11, 22, 33].includes(n))) n = DD.num.sum(n); return n; },
  life: (d) => DD.num.reduce(DD.num.sum(`${d.y}${d.m}${d.d}`), true),
  personalYear: (d, y) => DD.num.reduce(DD.num.sum(`${d.d}${d.m}${y}`)),
  name(s) {
    const parts = []; let total = 0;
    for (const ch of s.toUpperCase()) { const v = DD.LETTER_VALUE[ch]; if (v) { parts.push([ch, v]); total += v; } }
    return { parts, total };
  },
  /* two-digit totals are read as pairs, above one hundred the hundreds are dropped, single digits are read as planets */
  read(total) { const n = total % 100; return DD.PAIR[DD.num.pairKey(Math.floor(n / 10), n % 10)]; }
};
if (typeof module !== 'undefined') module.exports = DD;
})(typeof window !== 'undefined' ? window : globalThis);
