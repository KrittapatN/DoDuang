(function (root) {
const DD = (root.DD = root.DD || {});
/* palm: each line has choices [name, SVG path on the hand, reading] (hand viewBox 320x420, thumb on the left) */
DD.PALM = [
 { id:'heart', n:'Heart line', where:'The top line below the fingers, starting from the little-finger side', about:'love, emotion, how you attach', o:[
  ['Long curve ending under the index finger','M246 232C205 246 150 240 118 204','You love with ideals: choosy but sincere. You respect your partner and expect high standards. Love goes well once you accept that no one is perfect.'],
  ['Curves up between index and middle fingers','M246 232C214 246 170 238 143 202','Heart and reason in balance, warm, lasting love. The texts rate this the best shape.'],
  ['Short, ending under the middle finger','M246 232C224 243 194 238 170 220','You express yourself physically more than in words. You need clarity and dislike things dragging on.'],
  ['Nearly straight','M246 230C200 232 160 230 120 226','You keep feelings in and think before you love. People see you as calm while you feel a great deal. Try saying what you need.'],
  ['Broken or chained','M246 232C232 240 220 242 208 242M198 241C184 239 172 234 162 227M153 220C146 214 140 208 136 202','You have known disappointment or ups and downs, which helps you understand others. Later love is usually better than the first.']]},
 { id:'head', n:'Head line', where:'The middle line, starting between thumb and index finger', about:'thinking, learning, deciding', o:[
  ['Long and straight across the palm','M96 246C140 252 190 262 240 272','You think in systems and use reason. Suited to business, science and planning.'],
  ['Curves down towards the wrist','M96 246C140 252 190 274 222 314','Highly imaginative. Suited to art, writing and design. Beware of thinking yourself into sadness.'],
  ['Short, ending mid-palm','M96 246C120 249 142 254 164 260','You think and decide fast and focus on doing. It does not mean less intelligent, as many people believe.'],
  ['Forked at the end','M96 246C140 252 170 260 196 268M196 268C212 272 224 274 238 276M196 268C210 280 218 292 224 306','You see two sides. Suited to writers, lawyers, or people with several careers.'],
  ['Separate from the life line at the start','M98 230C140 240 190 256 238 270','Independent since childhood, making your own decisions, sometimes impatient']]},
 { id:'life', n:'Life line', where:'The curve around the base of the thumb', about:'physical energy, lifestyle, change. It does not show lifespan.', o:[
  ['Wide, deep and clear','M96 246C142 256 172 306 158 384','Good vitality, fast recovery, love of life, warmth with family'],
  ['Close to the thumb, narrow','M96 246C124 262 136 312 124 378','You conserve energy and need enough rest. Spend it on what truly matters.'],
  ['Short','M96 246C132 254 152 282 154 314','It does not mean a short life. It means early independence and clear changes of direction.'],
  ['Broken, then restarting','M96 246C130 254 150 278 155 306M166 298C172 326 168 356 160 384','A major turning point such as moving, changing career or recovering from something heavy, followed by a good restart'],
  ['A parallel line inside','M96 246C142 256 172 306 158 384M92 268C122 280 142 318 134 376','Known as the guardian line. Someone or something good protects you, with high reserves of energy.']]},
 { id:'fate', n:'Fate line', where:'The vertical line from the wrist towards the middle finger', about:'career, stability, the path you choose', o:[
  ['Clear and long, reaching under the middle finger','M176 388C172 330 168 270 168 214','Clear goals from a young age, a stable career, steady drive'],
  ['Starts mid-palm','M172 300C170 270 168 244 168 214','Success comes later than for others but is self-made, usually clear after thirty-five'],
  ['Starts from the life line','M150 346C156 306 164 262 168 214','Pushed on by family, or achieved purely by your own effort'],
  ['Broken in places','M176 388C174 360 172 342 171 326M178 314C176 292 174 278 173 266M166 254C167 238 168 226 168 214','You change jobs or fields several times, each one closer to what fits'],
  ['Absent or very faint','','Free, not tied to one path. Your choices shape your life more than fate does.']]},
 { id:'sun', n:'Success line', where:'The vertical line under the ring finger', about:'reputation, happiness in work', o:[
  ['Long and clear','M206 330C208 290 208 250 206 212','Fame or happiness from what you do, recognition, public charm'],
  ['Short, under the ring finger','M206 244C207 232 207 222 206 212','Success and ease come in the later part of life'],
  ['Many small lines','M198 242C199 230 199 222 198 212M206 244C207 232 207 222 206 212M215 242C215 230 215 222 214 212','Many interests and talents. Choose one to take deep.'],
  ['Absent','','It does not mean failure. You value peace over fame.']]}
];
DD.HANDS = [
 ['Earth hand','Square palm, short fingers','Steady, hands-on, honest, fond of nature and routine. Suited to crafts, farming, construction.'],
 ['Air hand','Square palm, long fingers','Thoughtful, talkative, curious. Suited to communication, teaching and technology.'],
 ['Water hand','Long palm, long fingers','Sensitive, imaginative, understanding. Suited to art, healing and care.'],
 ['Fire hand','Long palm, short fingers','Enthusiastic, brave, a leader, easily bored. Suited to sales, business and performing.']
];

/* moles on the face [place, x, y (viewBox 300x380), score, reading]; left and right are the owner's */
DD.MOLES = [
 ['Centre of forehead',150,78,1,'Intelligent, with a leader\'s manner, but often at odds with elders in youth. Self-made success.'],
 ['Left forehead',198,86,1,'A good thinker and planner, with chances to travel or work far from home'],
 ['Right forehead',102,86,1,'Luck at work and support from seniors. Better off after thirty.'],
 ['Between the eyebrows',150,126,1,'Strong-willed and fortunate, but tested first. Control your stubbornness.'],
 ['Left eyebrow',192,122,1,'Hidden wealth. The texts consider a mole inside the brow very good.'],
 ['Right eyebrow',108,122,1,'Siblings and friends help. A partner who supports you.'],
 ['Under left eye',190,170,-1,'Sensitive, cries easily, worries a lot about family'],
 ['Under right eye',110,170,-1,'Soft-hearted in love. Choose someone who values you.'],
 ['Outer left eye',222,152,0,'Attractive to others. Keep your boundaries clear.'],
 ['Outer right eye',78,152,0,'Your spouse plays a large role in life. Travel brings luck.'],
 ['Bridge of nose',150,178,-1,'Ups and downs in middle age. Look after health and money.'],
 ['Tip of nose',150,206,0,'Strong charm. Money comes in well and goes out well. Have someone help you save.'],
 ['Left nostril',168,208,-1,'Money leaks through small things. Keeping accounts helps.'],
 ['Right nostril',132,208,-1,'You spend a lot on others. Set a clear limit.'],
 ['Left cheekbone',214,196,1,'Natural authority and respect. Beware of envy.'],
 ['Right cheekbone',86,196,1,'Decisive. Suited to management.'],
 ['Left cheek',204,238,1,'Charming, sociable, a warm family'],
 ['Right cheek',96,238,1,'Many friends, luck with food, and people fond of you everywhere'],
 ['Above the lip',164,238,2,'Never short of food or money, charming in speech. Thai texts call this the mole of wealth.'],
 ['Lip',142,254,1,'Talkative, loves food, charming in words. Your voice can earn your living.'],
 ['Corner of mouth',182,254,0,'A good cook\'s charm. Beware of your words being repeated and stretched.'],
 ['Chin',150,292,2,'A secure later life with house and land, and good people around you'],
 ['Left jaw',206,276,0,'Patient. Many moves early, settled later.'],
 ['Right jaw',94,276,0,'Serious about work. You earn through effort.'],
 ['Ear',240,184,2,'Clever, blessed by old merit, loved by elders, long-lived']
];
DD.BODY_MOLES = [['Neck','People listen when you speak. On the front it means gains, on the back it means burdens.'],['Shoulder','Highly responsible. You carry others, but rise high.'],['Chest','Generous, truly loving, with a loyal partner'],['Back','People back you up, and just as many talk behind your back'],['Arm','Hardworking. You earn with your own two hands.'],['Palm of the hand','A hand that keeps money. What you touch turns to gold.'],['Belly','Never short of food, fond of comfort'],['Hip','Charming, with good children'],['Thigh','You travel for love, or find a partner from elsewhere'],['Knee','You need patience, but you progress'],['Sole of foot','Your feet lead you. You do well far from home.']];

/* 12 zodiac animals */
DD.ANIMALS = [
 { n:'Rat', a:'Rat', el:'Water', self:'Quick-witted and good at finding openings. Thrifty with yourself, generous with loved ones. You remember details and adapt anywhere, but sometimes worry too far ahead.', love:'Loves family, attentive, but suspicious when left in the dark', work:'Trade, accounting, analysis, writing', money:'Good at earning and saving. Beware of greed when profit comes fast.' },
 { n:'Ox', a:'Ox', el:'Earth', self:'Patient, honest, few words and much work. You plan long and dislike shortcuts. Once you believe something, you rarely change. Every team wants you.', love:'Slow and lasting in love. Not sweet, but always there.', work:'Farming, engineering, finance, public service', money:'Wealth through accumulation. Suited to land.' },
 { n:'Tiger', a:'Tiger', el:'Wood', self:'Brave, charismatic, fair. You like to lead and hate being forced. Life has thrilling ups and downs.', love:'Loves hard and sincerely. Needs a strong partner.', work:'Executive, military, entrepreneur, actor', money:'Bold with money. Have someone apply the brakes.' },
 { n:'Rabbit', a:'Rabbit', el:'Wood', self:'Polite, careful, tasteful, avoids conflict. Quietly clever, with good timing.', love:'Gentle. Needs emotional safety.', work:'Art, diplomacy, beauty, law', money:'Careful. Money comes through networks.' },
 { n:'Dragon', a:'Dragon', el:'Earth', self:'Commanding, ambitious, big-thinking, confident and magnetic. High standards for yourself and others.', love:'Needs admiration. Protects loved ones completely.', work:'Corporate leadership, big business, politics, media', money:'Large luck, equally large spending' },
 { n:'Snake', a:'Snake', el:'Fire', self:'Deep, composed, mysteriously charming. You read people and plan well, and rarely share your thoughts.', love:'Loves deeply, guards silently. Needs faithfulness.', work:'Research, finance, psychology, art', money:'Good instincts for investment' },
 { n:'Horse', a:'Horse', el:'Fire', self:'Cheerful, free, overflowing with energy. Good talker, quick at everything, bored when tied down.', love:'Falls in love easily. Needs a partner who runs alongside.', work:'Sales, travel, sport, entertainment', money:'Money in fast, out fast. Automatic saving helps.' },
 { n:'Goat', a:'Goat', el:'Earth', self:'Gentle, artistic, compassionate, fond of peace and beauty. Sometimes too dependent or hesitant.', love:'Romantic. Needs to be cared for.', work:'Design, crafts, education, care', money:'Someone always helps. Plan for yourself too.' },
 { n:'Monkey', a:'Monkey', el:'Metal', self:'Clever, playful, good at problems, quick to learn, fond of challenge. Beware of cleverness turning into tricks.', love:'Fun, but must prove they are serious', work:'Technology, business, media, marketing', money:'Finds many ways to get rich. Spread the risk.' },
 { n:'Rooster', a:'Rooster', el:'Metal', self:'Punctual, precise, blunt, well dressed, confident and hardworking. Your criticism is right but sometimes harsh.', love:'Faithful. Shows love by organising everything.', work:'Management, beauty, editing, military', money:'A good planner who spends on image' },
 { n:'Dog', a:'Dog', el:'Earth', self:'Loyal, fair, protects the weak. The most trustworthy friend, but prone to worry and pessimism.', love:'Devoted. Needs sincerity in return.', work:'Law, medicine, social work, security', money:'Content and steady. Dislikes risk.' },
 { n:'Pig', a:'Pig', el:'Water', self:'Kind, sincere, fun-loving, generous, optimistic, never petty. Beware of being taken advantage of.', love:'Gives fully. Loves home and eating together.', work:'Food, service, charity, entertainment', money:'Lucky with food and money, but lends too often' }
];
DD.YEAR_LINKS = {
 chong:['Direct clash (Chong)','A year of head-on collision, with major change in work, home or relationships. Plan ahead, take insurance, get a check-up, and avoid rash decisions.',-3],
 kak:['Own year (Ke)','Your own animal\'s year, with pressure and self-review. Good for adjusting, not for confrontation.',-1],
 heng:['Punishment (Heng)','Beware of contracts, lawsuits, and words that cause misunderstanding',-1],
 po:['Break (Po)','Plans may stumble or relationships crack. Always have an alternative.',-1],
 hai:['Harm (Hai)','Watch those close to you and your health. Trust with care.',-1],
 samhap:['Three Harmony','A highly supportive year with helpers. Work and love flow.',3],
 lakhap:['Six Harmony','A friendly year with patrons and happy news',2]
};

/* activities for choosing a day: good/bad = auspice groups 0-8, avoid = weekdays */
DD.ACTS = [
 { id:'wedding', n:'Marriage, engagement', good:[1,3,5,7], bad:[2,6], avoid:[3], why:'Tradition avoids marrying on a Wednesday', moon:1 },
 { id:'house', n:'Housewarming, moving', good:[1,3,7], bad:[2,6], avoid:[6], why:'The texts forbid moving into a new home on a Saturday', moon:1 },
 { id:'shop', n:'Opening a shop or business', good:[1,3,4,7], bad:[2,6], avoid:[], moon:1 },
 { id:'car', n:'Collecting a new car', good:[1,3,7], bad:[2,6], avoid:[], moon:1 },
 { id:'sign', n:'Signing contracts, buying land', good:[1,3,7], bad:[2,6], avoid:[], moon:1 },
 { id:'job', n:'Job applications, meeting superiors', good:[0,3,7], bad:[2,6], avoid:[], moon:0 },
 { id:'travel', n:'Long journey', good:[3,4,7], bad:[2,6], avoid:[], moon:0 },
 { id:'hair', n:'Haircut, new look', good:[4,5,7], bad:[6], avoid:[3], why:'Thais traditionally do not cut hair on Wednesdays', moon:0 },
 { id:'merit', n:'Ordination, merit, honouring teachers', good:[1,7,8], bad:[2,6], avoid:[], moon:0 },
 { id:'cut', n:'Quitting habits, cutting ties, lawsuits', good:[2,6], bad:[1,5], avoid:[], moon:-1 }
];
if (typeof module !== 'undefined') module.exports = DD;
})(typeof window !== 'undefined' ? window : globalThis);
