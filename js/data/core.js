(function (root) {
const DD = (root.DD = root.DD || {});

DD.MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
DD.MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
DD.DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

/* Thai planets 0-8 */
DD.PLANETS = {
  1: { n: 'Sun', num: '1', c: '#d8232f', ink: '#fff', color: 'red', el: 'Fire', mean: 'rank, honour, leadership, father, confidence' },
  2: { n: 'Moon', num: '2', c: '#ffd84d', ink: '#4a1016', color: 'yellow, cream', el: 'Earth', mean: 'emotion, charm, mother, gentleness, change' },
  3: { n: 'Mars', num: '3', c: '#f58ab0', ink: '#4a1016', color: 'pink', el: 'Air', mean: 'courage, hard work, competition, physical energy, impatience' },
  4: { n: 'Mercury', num: '4', c: '#2f9e5b', ink: '#fff', color: 'green', el: 'Water', mean: 'speech, negotiation, ideas, trade, learning' },
  5: { n: 'Jupiter', num: '5', c: '#f5832b', ink: '#4a1016', color: 'orange', el: 'Earth', mean: 'wisdom, teachers, virtue, helpful elders, success' },
  6: { n: 'Venus', num: '6', c: '#58b4e5', ink: '#4a1016', color: 'sky blue, blue', el: 'Water', mean: 'love, money, art, pleasure, beauty' },
  7: { n: 'Saturn', num: '7', c: '#7b4aa8', ink: '#fff', color: 'purple, black', el: 'Fire', mean: 'patience, duty, stability, property, lessons' },
  8: { n: 'Rahu', num: '8', c: '#565260', ink: '#fff', color: 'grey, black', el: 'Air', mean: 'obsession, foreign places, risk, quick wits, the unconventional' },
  0: { n: 'Uranus', num: '0', c: '#0e8f8a', ink: '#fff', color: 'teal', el: 'Air', mean: 'sudden change, technology, the new and strange' }
};

/* 12 signs (sidereal, approximate dates of the Sun's entry) */
DD.SIGNS = [
 { n:'Aries', el:'Fire', lord:3, dates:'14 Apr – 14 May', sym:'Ram', key:'Pioneering, direct, first to start',
   self:'You act before anyone else does. You think fast, decide fast and hate waiting. People trust your honesty, but blunt words can hurt those close to you without your noticing. Your energy comes in waves: blazing at the start, so you need discipline to carry you to the end.',
   love:'You show love openly and play no games. You like to make the first move. The right partner gives you room and does not nag. Watch for small arguments where you say more than you mean.',
   work:'Good at pioneering work, sales, competition, sport, engineering, the military, the police, or running your own business. Jobs with long approval chains burn you out fast.',
   money:'You earn well but spend quickly because you go with your first feeling. A 24-hour wait before any big purchase helps a lot.', health:'Head, migraines, built-up stress, and accidents caused by rushing', good:'Leo, Sagittarius, Gemini, Aquarius' },
 { n:'Taurus', el:'Earth', lord:6, dates:'15 May – 14 Jun', sym:'Bull', key:'Steady, patient, fond of comfort',
   self:'Others can lean on you. You move slowly but surely, and once your mind is made up few can change it. You have good taste and know what things and time are worth. Watch your quiet stubbornness: you may put up with something bad just because it is familiar.',
   love:'You fall slowly and stay long. You show love through food and daily care. You want certainty more than sweet words. Say it out loud when you feel jealous.',
   work:'Strong in finance, accounting, food, beauty, art, property, and work that needs steady attention to detail',
   money:'One of the best savers in the zodiac, suited to long-term assets. Your leaks are good food and beautiful things.', health:'Neck, throat, thyroid, weight', good:'Virgo, Capricorn, Cancer, Pisces' },
 { n:'Gemini', el:'Air', lord:4, dates:'15 Jun – 15 Jul', sym:'Twins', key:'Talkative, quick to learn, adaptable',
   self:'Your mind never stops. You follow many interests at once and link things others miss. You can talk to anyone of any age. Two sides of you sometimes pull apart, one wanting stability and the other freedom. Your challenge is to go deep enough into one thing.',
   love:'You need good conversation before love. Routine bores you. A partner who makes you think and laugh will last.',
   work:'Communication, writing, teaching, marketing, brokerage, interpreting, technology, or any job with new people and topics every day',
   money:'You have several incomes but often forget where the money went. A spending app will show clear results.', health:'Lungs, arms, shoulders, nervous system, sleeplessness from overthinking', good:'Libra, Aquarius, Aries, Leo' },
 { n:'Cancer', el:'Water', lord:2, dates:'16 Jul – 16 Aug', sym:'Crab', key:'Gentle, attached, long memory',
   self:'You sense what others feel before they say it. Family and close friends are the centre of your life. A hard shell protects a soft inside. You remember both the good and the hurtful, so practise letting some things go.',
   love:'You love by taking care of every detail and need reassurance more than once. If you feel hurt, say so rather than wait for them to guess.',
   work:'Service, nursing, teaching, food, hotels, homes and land, and any work caring for people',
   money:'Good at saving for family, but too soft about lending. Set a limit for helping others in advance.', health:'Stomach, digestion, chest, and symptoms that rise and fall with your mood', good:'Scorpio, Pisces, Taurus, Virgo' },
 { n:'Leo', el:'Fire', lord:1, dates:'17 Aug – 16 Sep', sym:'Lion', key:'Leader, generous, proud',
   self:'You carry your own light and people notice when you walk in. You are generous, protect your own, and like to do things with dignity. What hurts most is being overlooked, not failing. When you listen as much as you speak, people follow you gladly.',
   love:'Loyal and devoted. You need praise and respect in front of others. Do not let pride block an apology.',
   work:'Management, public service, performing, media, creative work, and anything with your name on it',
   money:'You spend on image and on treating others. Income often comes with position. Keep separate accounts for show and for security.', health:'Heart, back, blood pressure', good:'Aries, Sagittarius, Gemini, Libra' },
 { n:'Virgo', el:'Earth', lord:4, dates:'17 Sep – 16 Oct', sym:'Maiden', key:'Precise, analytical, dependable',
   self:'You see flaws others skip and cannot help fixing them. You work hard, stay modest, and care by helping more than by talking. High standards often turn into pressure on yourself. Finished beats perfect and never done.',
   love:'You choose slowly for fear of a mistake, then commit fully. Fewer criticisms and more thanks will lighten a relationship at once.',
   work:'Data analysis, accounting, medicine, pharmacy, editing, quality control, systems work',
   money:'A careful financial planner. Sometimes too careful to take a chance, so set aside a small amount to experiment with.', health:'Intestines, digestion, anxiety', good:'Taurus, Capricorn, Cancer, Scorpio' },
 { n:'Libra', el:'Air', lord:6, dates:'17 Oct – 15 Nov', sym:'Scales', key:'Diplomatic, tasteful, fair-minded',
   self:'You see both sides, which makes you a good go-between and easy to like. You love beauty, harmony and a good atmosphere. You decide slowly for fear of upsetting someone, and sometimes the one who ends up hurt is you.',
   love:'Made for love: romantic and respectful. Watch out for giving in on everything and then exploding all at once.',
   work:'Law, negotiation, design, fashion, public relations, consulting, and work done in pairs or partnerships',
   money:'Money comes through networks and business partners. Your big costs are beautiful things and socialising.', health:'Kidneys, waist, lower back, skin', good:'Gemini, Aquarius, Leo, Sagittarius' },
 { n:'Scorpio', el:'Water', lord:3, dates:'16 Nov – 15 Dec', sym:'Scorpion', key:'Deep, resolute, perceptive',
   self:'You do nothing by halves. When something interests you, you dig to the root. You read people well and keep secrets. You get back up in ways that amaze others. Look after your suspicion and grudges, since they drain you more than the other person.',
   love:'You love hard and guard hard. You need complete honesty. Trust is difficult to earn, but once earned you give everything.',
   work:'Investigation, research, medicine, psychology, advanced finance, crisis recovery',
   money:'You have luck with other people\'s money: inheritance, partnership, insurance, investment. Read every line of a contract.', health:'Reproductive and excretory systems, stress kept inside', good:'Cancer, Pisces, Virgo, Capricorn' },
 { n:'Sagittarius', el:'Fire', lord:5, dates:'16 Dec – 14 Jan', sym:'Archer', key:'Broad-minded, freedom-loving, optimistic',
   self:'You always need a distant target. You love travel, learning, and asking what life is for. Optimism gets you through hard times but also makes you promise too much. You speak bluntly with no harm meant, so check the moment before you speak.',
   love:'You want a travelling companion, not a supervisor. You love deeply as long as you still feel like yourself.',
   work:'Lecturing, tourism, foreign work, publishing, law, religion, and work that widens horizons',
   money:'Luck comes often and leaves easily. Automatic saving suits you best.', health:'Hips, thighs, liver, overeating and drinking', good:'Aries, Leo, Libra, Aquarius' },
 { n:'Capricorn', el:'Earth', lord:7, dates:'15 Jan – 12 Feb', sym:'Capricorn', key:'Disciplined, responsible, patient to the summit',
   self:'You were older than your age as a child and look better every year. You plan long and accept hard work now for ease later. People think you are cold when you are only careful. Make time for small pleasures, because the summit is not going anywhere.',
   love:'You show love through responsibility: few words, much action. Try saying what you feel. Your partner is waiting to hear it.',
   work:'Management, public service, construction, property, finance, long-term structural work',
   money:'You build wealth yourself. It comes late but stays. Land and long investments suit you.', health:'Knees, bones, joints, dry skin', good:'Taurus, Virgo, Scorpio, Pisces' },
 { n:'Aquarius', el:'Air', lord:8, dates:'13 Feb – 13 Mar', sym:'Water bearer', key:'Original, loyal to friends, always yourself',
   self:'You see several steps into the future, so people often find you odd. You value friendship and equality. You can help the whole world and forget the person next to you. Your good ideas pay off when you accept a few boring steps.',
   love:'It always starts with friendship. You need private space. Do not pull away in silence when you feel crowded.',
   work:'Technology, science, social work, innovation, online media, freelancing',
   money:'Income goes up and down. Luck comes from new things and people from elsewhere. Keep six months of savings.', health:'Ankles, circulation, irregular rest', good:'Gemini, Libra, Aries, Sagittarius' },
 { n:'Pisces', el:'Water', lord:5, dates:'14 Mar – 13 Apr', sym:'Two fish', key:'Kind, imaginative, intuitive',
   self:'You soak up the feelings around you like a sponge. Your imagination and kindness make people open up. The line between your feelings and others\' is thin, so you need time alone to clear your heart, and practice at saying no.',
   love:'You love in an idealistic, self-giving way. Beware of falling for who you want them to be instead of who they are.',
   work:'Art, music, film, healing, religion, charity, and work with the sea or liquids',
   money:'Money flows in and out with your kindness. Ask someone you trust to watch the numbers.', health:'Feet, lymphatic system, allergies, sleep', good:'Cancer, Scorpio, Taurus, Capricorn' }
];

/* 12 houses */
DD.HOUSES = [
 { n:'Self', th:'Tanu', about:'self, body, personality' }, { n:'Money', th:'Kadumpha', about:'money, income, assets' }, { n:'Siblings', th:'Sahatcha', about:'siblings, friends, communication' },
 { n:'Home', th:'Phanthu', about:'home, family, land, vehicles' }, { n:'Children', th:'Putta', about:'children, helpers, romance, creativity' }, { n:'Rivals', th:'Ari', about:'obstacles, debt, health, rivals' },
 { n:'Partner', th:'Patni', about:'spouse, partners, contracts' }, { n:'Change', th:'Morana', about:'change, inheritance, secrets' }, { n:'Fortune', th:'Supha', about:'fortune, elders, education, foreign lands' },
 { n:'Career', th:'Kamma', about:'career, position, reputation' }, { n:'Gains', th:'Lapha', about:'gains, lump sums, helpful friends' }, { n:'Loss', th:'Winat', about:'expenses, separation, letting go' }
];

/* planet in house: PH[planet][house] */
DD.PH = {
 1:['A dignified presence and clear leadership since childhood. People respect you, but watch your pride.','Income comes with position and reputation. You spend on appearances and save only when you have a big goal.','The leader among siblings and friends. Your words carry weight and you decide on others\' behalf.','Close to your father or an elder at home. You like being the pillar, and home is a matter of honour.','Outstanding creativity. When you love, you mean it. A child or student brings you honour.','You beat rivals by lasting longer. Strong in service or government. Beware of working until you fall ill.','A partner with status and a good job. It runs smoothly when you take turns leading.','Life has a major turning point that makes you stronger, linked to inheritance or other people\'s money.','Elders support you. Good fortune in education and long journeys. You hold to your principles.','The Sun\'s strongest place. You are likely to lead and be recognised in your career.','Friends who are senior or powerful. Gains come from leading teams and large projects.','Good behind the scenes and suited to foreign places. Make time to rebuild your confidence.'],
 2:['Gentle, charming, easy to approach. Your mood follows your surroundings.','Money comes and goes in cycles. Gains from service work or female customers.','Soft-spoken, close to siblings, often on short trips','A good place for the Moon. You love home and mother, and are likely to have a house you are happy in.','Poetic and fond of children. Love is sweet but wants attention.','You carry other people\'s problems until it hurts. Mind your stomach. Very good at caring work.','An attentive partner whose moods affect you a great deal. Talk often.','A sixth sense and a feel for mysteries. Emotional upheaval teaches you about life.','Charitable, interested in religion and culture, likely to live far from home','Work with the public. You change jobs often early on, but many people like you.','Many friends. Gains come through women friends and social networks.','You need calm and sleep badly when worried. Very self-giving.'],
 3:['Brave, direct, physically strong, impatient. Scars from a mischievous childhood.','You earn through effort and speed and spend fast. Beware of emotional investing.','Famously blunt, willing to take risks, competitive with siblings','A lively home with frequent repairs or moves. Watch for quarrels.','You love hard and meet strong lovers. Fond of sport. You raise children to fight for themselves.','A good place. You defeat rivals and obstacles. Suited to medicine, the military, sport.','An impatient or very hardworking partner. There is fire in the relationship, so set rules for arguments.','Take care with accidents and sharp objects. You recover from crises very well.','You go where no one goes. Strong beliefs that sometimes clash with elders.','Ambitious and hardworking, so you rise fast. Suited to technical trades, engineering, entrepreneurship.','Gains from effort and competition. Your friends are fighters.','You spend energy on things that do not matter. Pick your battles and watch silent anger.'],
 4:['Clever, articulate, younger-looking than your age, a lifelong learner','Money comes from speaking, writing and trading. Several income streams.','A good place for Mercury. Suited to media, sales, teaching.','A home full of books or conversation. You may work from home.','Creative and funny. You fall for people who are fun to talk to.','A good problem solver, but overthinking tires your nerves. Suited to analysis.','A clever or younger partner. Conversation is the heart of your marriage.','You like deep research. Suited to investigation, audit, tax, insurance.','Highly educated, good at languages, likely to work or study abroad','A career using mind and communication. You do several jobs at once.','A wide network. Gains from information and ideas.','Deep thoughts you rarely share. Keep a journal. Beware of misplaced documents.'],
 5:['Generous, moral, trusted and protected. You tend to be well built.','Good finances with help from elders. Knowledge grows your money.','A good adviser with good friends. Siblings help each other.','A warm family. You are likely to own a house and land, with a comfortable later life.','Good children or students. Creative intelligence. Love of quality.','Someone always helps when you are in trouble. Beware of illness from eating and of promising too much.','A good, educated partner, or one you can turn to for advice','Likely to inherit or benefit from a partner. You get through crises with a clear head.','Jupiter\'s very best place. Good fortune, supportive elders, strong education and faith.','Progress in work that uses knowledge and integrity. A good reputation.','Steady gains, many true friends. Your hopes usually come true.','Charitable. Help arrives unexpectedly. Suited to charity or foreign places.'],
 6:['Charming, well dressed, well liked, fond of comfort','Good money from beauty, art or entertainment. You spend on beautiful things.','Sweet-spoken and a charming communicator. Many friends of the opposite sex.','A beautiful, comfortable home. Likely to get a car or fine furnishings.','Love stands out. Romantic, with artistic skill.','Love comes with conditions to adjust to. Watch sweets and spending on pleasure.','A good place for Venus. A partner who loves and supports you. Partnerships pay.','Gains through a spouse or inheritance. Love runs deep and holds secrets.','You find love while travelling or studying. A life of good taste.','A career in beauty, entertainment, finance or service. People are kind to you at work.','Gains from friends and social life. Wishes in love can come true.','You love quietly and sacrifice for it. Money goes on private pleasures.'],
 7:['Serious, older than your years. Tiring early, secure later.','You earn through patience. It comes late but stays. Suited to long-term assets.','Few words, each with weight. Perhaps distant from siblings. Practice makes you truly skilled.','Duties at home and elders to care for. You earn your house or land yourself.','Serious about love. Children come late or are few. You make work that lasts.','A good place. You outlast every obstacle. Watch for chronic bone and joint trouble.','You marry late or marry someone older. The bond is solid once it passes its tests.','A long life. You take responsibility for others\' debts or property.','Faith built on real experience. You learn from strict teachers.','You climb high on results. It takes time but you do not fall easily.','Gains come late but large. Few friends, all true.','You need time alone. Learn to let go and stop carrying others\' problems.'],
 8:['An intriguing personality like no one else, ready to try new things','Money comes unexpectedly and leaves before you notice. Beware of gambling.','Quick-witted. You say what others dare not. Suited to online media.','You move house or live elsewhere. Home needs frequent adjusting.','You love someone of a different age or background. Unusual ideas.','A good place. You outwit rivals and shine at solving problems.','A partner from another place or culture. Be clear about faithfulness.','Interested in mysteries, with windfalls. Beware of addiction and risk.','Luck abroad. Unconventional beliefs.','You grow fast in new fields, technology or international companies.','A very good place. Gains from people of other places and from novelties.','Long journeys and a strong private world. Beware of trusting too easily.'],
 0:['Unique and free. You reinvent yourself several times in life.','Irregular income. Suited to freelancing and technology.','Ideas ahead of their time. You talk about things others have not caught up with.','Home life changes often. You need your own space.','Love strikes fast and without warning. Highly creative.','A working style like no one else\'s. Look after your rest.','A relationship needs freedom. You may meet your partner suddenly.','Big changes come unannounced and usually lead somewhere better.','Self-taught. You travel without a plan.','New professions. You change fields successfully.','Diverse friends. Gains from innovation.','Strong instincts. Ideas flash when you sit in silence.']
};

/* nine auspice groups */
DD.RERK = [
 { n:'Talitho', g:'The Petitioner', t:'Good for asking for help, applying for jobs, loans, proposals, negotiating debt', s:1 },
 { n:'Mahatthano', g:'The Millionaire', t:'Strong for wealth: opening a shop, investing, marrying, moving into a new home', s:3 },
 { n:'Choro', g:'The Thief', t:'Only for fierce competition. Avoid ceremonies and contracts.', s:-2 },
 { n:'Phumipalo', g:'The Guardian of the Land', t:'Lasting stability: building, buying land, taking delivery of a car, signing, marrying', s:3 },
 { n:'Thesatri', g:'The Traveller', t:'Lively: travel, opening a restaurant, entertainment, crowded events', s:1 },
 { n:'Thewi', g:'The Beauty', t:'Charm and love: engagement, marriage, opening a beauty business, doing your hair', s:3 },
 { n:'Phetchakhat', g:'The Executioner', t:'Good for cutting ties, dropping habits and lawsuits. Avoid ceremonies.', s:-3 },
 { n:'Racha', g:'The King', t:'Honour: meeting superiors, taking a post, every kind of ceremony', s:3 },
 { n:'Samano', g:'The Monk', t:'Peace: making merit, ordination, starting studies, honouring teachers', s:1 }
];
DD.NAK = ['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishta','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];

/* 77 provinces: approximate coordinates of the capital */
DD.PROVINCES = [['Bangkok',13.75,100.5],['Krabi',8.09,98.91],['Kanchanaburi',14.02,99.53],['Kalasin',16.43,103.51],['Kamphaeng Phet',16.48,99.52],['Khon Kaen',16.44,102.83],['Chanthaburi',12.61,102.1],['Chachoengsao',13.69,101.07],['Chon Buri',13.36,100.98],['Chai Nat',15.19,100.13],['Chaiyaphum',15.81,102.03],['Chumphon',10.49,99.18],['Chiang Rai',19.91,99.83],['Chiang Mai',18.79,98.98],['Trang',7.56,99.61],['Trat',12.24,102.52],['Tak',16.88,99.13],['Nakhon Nayok',14.21,101.21],['Nakhon Pathom',13.82,100.06],['Nakhon Phanom',17.39,104.77],['Nakhon Ratchasima',14.98,102.1],['Nakhon Si Thammarat',8.43,99.96],['Nakhon Sawan',15.7,100.14],['Nonthaburi',13.86,100.51],['Narathiwat',6.43,101.82],['Nan',18.78,100.78],['Bueng Kan',18.36,103.65],['Buri Ram',14.99,103.1],['Pathum Thani',14.02,100.53],['Prachuap Khiri Khan',11.81,99.8],['Prachin Buri',14.05,101.37],['Pattani',6.87,101.25],['Ayutthaya',14.35,100.57],['Phayao',19.17,99.9],['Phang Nga',8.45,98.53],['Phatthalung',7.62,100.07],['Phichit',16.44,100.35],['Phitsanulok',16.82,100.27],['Phetchaburi',13.11,99.94],['Phetchabun',16.42,101.16],['Phrae',18.14,100.14],['Phuket',7.88,98.39],['Maha Sarakham',16.18,103.3],['Mukdahan',16.54,104.72],['Mae Hong Son',19.3,97.97],['Yasothon',15.79,104.15],['Yala',6.54,101.28],['Roi Et',16.05,103.65],['Ranong',9.96,98.63],['Rayong',12.68,101.28],['Ratchaburi',13.54,99.82],['Lop Buri',14.8,100.65],['Lampang',18.29,99.49],['Lamphun',18.58,99.01],['Loei',17.49,101.73],['Si Sa Ket',15.12,104.32],['Sakon Nakhon',17.16,104.15],['Songkhla',7.2,100.6],['Satun',6.62,100.07],['Samut Prakan',13.6,100.6],['Samut Songkhram',13.41,100],['Samut Sakhon',13.55,100.27],['Sa Kaeo',13.82,102.06],['Saraburi',14.53,100.91],['Sing Buri',14.89,100.4],['Sukhothai',17.01,99.82],['Suphan Buri',14.47,100.12],['Surat Thani',9.14,99.33],['Surin',14.88,103.49],['Nong Khai',17.88,102.74],['Nong Bua Lam Phu',17.2,102.44],['Ang Thong',14.59,100.45],['Amnat Charoen',15.86,104.63],['Udon Thani',17.41,102.79],['Uttaradit',17.62,100.1],['Uthai Thani',15.38,100.02],['Ubon Ratchathani',15.24,104.85]];
if (typeof module !== 'undefined') module.exports = DD;
})(typeof window !== 'undefined' ? window : globalThis);
