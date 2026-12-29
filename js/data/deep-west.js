/* Depth for the Western chart, signs, numbers and animals. Keywords after Sepharial, "Astrology: How to Make and Read Your Own Horoscope". */
(function (root) {
const DD = (root.DD = root.DD || {});
/* planets 0..10: [old keywords, when it flows, when it strains, how to use it, a question] */
DD.WP_DEEP = [
['dignities, honours, vitality','Dignity, independence, warm authority.','Vanity, a need to be the centre.','Do one thing a week that carries your own name.','What would I do if nobody clapped?'],
['changes, publicity, the everyday','Grace, imagination, a feeling for people.','Changeable moods, awkward silences.','Guard your sleep and your kitchen. Both steady the Moon.','What did I need today and not say?'],
['commerce, versatility, adaptability','Alertness, inventive ideas, quick study.','Curiosity that turns into meddling, half-read facts.','Write it down before you decide.','What am I talking about so I need not feel it?'],
['peace, happiness, agreement','Kindness, art, ease with others.','Self-indulgence, untidiness, saying yes to be liked.','Give time to beauty, not only money.','Do I like it, or do I want to be liked?'],
['drive, impulse, quarrels','Energy, courage, getting things done.','Haste and damage done in one sentence.','Move your body before a difficult talk.','What am I ready to fight for, calmly?'],
['increase, abundance, fruitfulness','Goodwill, humour, trust in life.','Showing off, waste, too many promises.','Teach or share something each month. It grows by giving.','Where is enough, enough?'],
['limits, delay, endurance','Steadiness, loyalty, thrift.','Suspicion, coldness, fear of loss.','Choose one long task and give it a fixed hour.','Which limit protects me and which only frightens me?'],
['originality, estrangement, sudden turns','Invention, a will of one\'s own.','Stubbornness, breaking off for the sake of it.','Experiment on a small scale before you overturn everything.','What do I want to be free for, not only free from?'],
['confusion, fantasy, inspiration','Genius in music, images, faith, compassion.','Obsession, illusion, being deceived.','Make art, and check contracts with a sober friend.','What do I wish were true?'],
['depth, power, renewal (modern authors)','Courage to look at what others avoid.','Control, compulsion, secrets.','Name the power game out loud, then step out of it.','What must end so that something can live?'],
['growth, the unfamiliar road (modern authors)','New habits that feel odd and right.','Running back to old talents.','Say yes to the slightly uncomfortable option.','What am I becoming a beginner at?']];
/* Western houses: [what it asks, planets here mean, empty means] */
DD.WHOUSE_DEEP = [
['How do I begin things, and what do people meet first?','Planets here colour your face, your manner and your body.','Your sign on this house does the talking.'],
['What is mine, and what am I worth?','Planets here show how you earn and where money leaks. Sepharial says of Mars here that one earns well and cannot save.','Money follows the ruler of the sign.'],
['How do I learn, speak and get around?','Planets here show siblings, neighbours, messages and short trips.','You learn when you need to, without drama.'],
['Where do I belong?','Planets here show home, one parent and the end of a story.','Home life follows the sign quietly.'],
['What do I love doing?','Planets here show romance, children, play and risk.','Joy is there. It is simply not the main theme.'],
['What keeps me in working order?','Planets here show routine, colleagues, health habits, pets.','Habits form easily, so choose them on purpose.'],
['Who stands opposite me?','Planets here show partners, clients and open rivals.','It does not mean no marriage. Look at the ruler and Venus.'],
['What do I share, and what must change?','Planets here show joint money, trust, inheritance, crises.','Crises come seldom and pass.'],
['What do I believe?','Planets here show long travel, study, law and faith.','Meaning is found close to home.'],
['What am I known for?','Planets here show career, status and one parent.','Career follows the ruler and grows step by step.'],
['Who walks with me?','Planets here show friends, groups, hopes and income from work.','Few friends, well chosen.'],
['What do I hide or heal?','Planets here show solitude, sleep, secrets, quiet help.','You rest easily if you let yourself.']];
DD.ASP_DEEP = ['Two forces speak with one voice. You do not notice it because it has always been there, and others do.','A friendly door that opens when you knock. Talent that needs a small push.','Two engines pull at right angles. It is uncomfortable and it is where most achievement comes from.','A talent you were given. The risk is leaving it unused because it feels too easy.','A seesaw. You live one side and meet the other through people. Balance means doing both.'];
/* twelve signs, 0 Aries..11: [mode and element, what you need, under stress, how to win you back, growth, question] */
DD.SIGN_DEEP = [
['Cardinal fire: starts with a spark','A clear start and nobody holding your sleeve.','You snap, rush, and are sorry an hour later.','Speak plainly and give you something to do.','Finish one thing before the next, and let others go first once a day.','What am I in a hurry to escape?'],
['Fixed earth: keeps what is good','Security, touch, good food, your own pace.','You dig in your heels and stop answering.','Patience, presence, no surprises.','Change one small habit each month so change stops being an enemy.','What do I keep only because it is mine?'],
['Mutable air: connects','Conversation, variety, room to change your mind.','You talk faster, joke, and avoid the point.','Make you curious, then ask one real question.','Stay with one subject or one person past the boring part.','What would I say without the joke?'],
['Cardinal water: protects','A safe home and people who remember.','You retreat, sulk, and hope they guess.','Come closer without demands and bring food.','Say the need in one sentence instead of ten signs.','Whom am I mothering, and who looks after me?'],
['Fixed fire: shines','Warm attention, loyalty, a stage.','You act proud and say nothing is wrong.','Praise something true, in front of others.','Give the applause away and see that it comes back.','Who am I when I am not impressive?'],
['Mutable earth: improves','Order, useful work, a quiet thank you.','You criticise, tidy and lose sleep.','Do your part without being told.','Leave something imperfect on purpose.','Whose standard am I trying to meet?'],
['Cardinal air: balances','Fairness, beauty, someone to share with.','You say "whatever you like", then resent it.','Ask what you want, and wait for the answer.','Choose first in small matters, every day.','What do I want when nobody else is in the room?'],
['Fixed water: goes deep','Truth, privacy, total commitment.','You go silent, test people, remember everything.','Honesty, even when it is ugly.','Forgive one old debt without telling anyone.','What do I gain by keeping this secret?'],
['Mutable fire: explores','Distance, meaning, an open window.','You exaggerate, promise, and book a ticket.','Laugh and leave the door open.','Keep one small promise daily. It carries farther than a big one.','What am I looking for that I keep leaving?'],
['Cardinal earth: climbs','A goal, respect, time to do it well.','You work more and feel less.','Respect your time and help with the load.','Rest before you have earned it.','Whom am I still trying to prove wrong?'],
['Fixed air: thinks ahead','Freedom, friends, a cause.','You float above it and explain feelings away.','Be a friend first and do not crowd you.','Tell one person what you feel, not what you think of it.','Where does my distance hurt someone?'],
['Mutable water: dissolves','Quiet, music, kindness, a way to help.','You disappear into sleep, screens or someone else\'s life.','A soft voice and clear times to meet.','Draw one boundary and keep it kindly.','Which feelings today were mine?']];
/* life path numbers: [root image, shadow, in money, in family, lesson, question] */
DD.NUM_DEEP = {
1:['One point from which every line begins','Loneliness and "I will do it myself"','Earns by leading or owning. Bad at waiting for a salary review.','The one who decided early to be strong.','Ask for help before it is urgent.','Where do I confuse alone with free?'],
2:['Two points and the line between them','Living through others, keeping score in silence','Grows with partners. Get your share in writing.','The peacemaker who hears the footsteps on the stairs.','Say no while you are still friendly.','What peace am I paying too much for?'],
3:['The triangle, the first closed shape','Charm that hides sadness, many beginnings','Earns with voice and ideas. Loses it to moods and treats.','The one who made everybody laugh.','Finish and show it, even if it is not brilliant.','What would I create if it did not need to be liked?'],
4:['The square, four walls and a floor','Rigid rules, no holiday','Slow, safe, solid. Watch out for fear of any risk.','The one who kept things running.','Plan the rest as strictly as the work.','Which wall could be a window?'],
5:['The five senses and the open road','Restlessness, excess, leaving too early','Income in waves. Fix the costs, let the income move.','The one who climbed over the fence.','Choose one thing to be loyal to.','What am I free to stay for?'],
6:['The hexagon of the honeycomb','Caring that turns into control','Spends on home and others. Pay yourself too.','The second parent, even as a child.','Help when asked, not when you are worried.','Who needs me less than I think?'],
7:['The seven days, the seventh for rest','Distance, doubt, testing people','Not driven by money and hurt by ignoring it. Automate it.','The quiet one who saw everything.','Tell someone before you are certain.','What do I already know and keep studying?'],
8:['Two circles, one above the other: give and receive','Measuring worth in results','Large sums and large lessons. Ethics keep it.','Learned early what power is.','Use strength for someone who cannot repay you.','Who am I on a day without results?'],
9:['The last digit, which holds all the others','Rescuing, nostalgia, trouble with endings','Comes when you serve, goes when you cling.','Old soul at the family table.','Let the finished be finished.','What have I forgiven only in words?'],
11:['Two columns with a door between them','Nervous tension, doubt after every vision','Pays when ideas become a product.','The sensitive one who knew.','Ground the vision with sleep, food and dates.','Which message am I afraid to deliver?'],
22:['The builder\'s plan: 2 × 11','Paralysis before a goal that is too big','Large and collective. Take the first small contract.','The one who organised everybody.','Divide the cathedral into bricks.','What can be laid this week?'],
33:['The teacher: 3 × 11','Carrying the pain of others as if it were duty','Money through healing, teaching and art.','The one people cried with.','Give from what is full, never from what is empty.','Who taught me that love means exhaustion?']};
/* twelve animals 0 Rat..11 Pig: [fixed branch, element, hour; nature in the family; stress; money; love; elder advice] */
DD.ANIMAL_DEEP = [
['Branch Zi 子, Yang Water, 23:00–01:00, midwinter','You store, listen and find the gap in the wall.','You gather more than you need because you expect hunger.','A born collector. Set a goal for the savings, or they only calm fear.','You love with small attentions and want to be told the plan.','Enjoy the grain while it is fresh.'],
['Branch Chou 丑, Yin Earth, 01:00–03:00, late winter','You pull until the field is done.','You carry on in silence and then refuse everything.','Slow and safe, and land likes you.','Loyal for decades. Say sweet things now and then.','Put the plough down before your knees do.'],
['Branch Yin 寅, Yang Wood, 03:00–05:00, early spring','You go first and others feel braver.','You roar at the wrong person.','Big leaps and big gaps. Keep a reserve that you may not touch.','Passionate and protective. Needs respect more than obedience.','A tiger also sleeps sixteen hours.'],
['Branch Mao 卯, Yin Wood, 05:00–07:00, mid-spring','You create calm, taste and good manners.','You vanish when voices rise.','Good with beautiful things and careful deals.','Tender, and quick to feel hurt. Needs a safe tone.','Do not dig so many exits that you never go home.'],
['Branch Chen 辰, Yang Earth, 07:00–09:00, late spring','You think large and people follow the size of it.','You cannot bear to be small, even for a day.','Fortune comes with projects. Details need a second pair of eyes.','Generous, proud, dislikes being corrected in public.','Clouds need earth below them to become rain.'],
['Branch Si 巳, Yin Fire, 09:00–11:00, early summer','You watch, wait and strike once.','You suspect, calculate and withdraw.','A quiet instinct for value.','Magnetic and private. Needs trust before warmth.','Shed the skin and do not carry it along.'],
['Branch Wu 午, Yang Fire, 11:00–13:00, midsummer','You bring speed, laughter and open country.','You run before the talk is over.','Earned fast, spent on freedom. Automate saving.','Falls in love at a gallop. Stays where there is space.','Drink before you are thirsty.'],
['Branch Wei 未, Yin Earth, 13:00–15:00, late summer','You soften a room and make things beautiful.','You worry, sigh and wait to be asked.','Helped by patrons and family. Learn the numbers yourself.','Gentle and dependent on mood. Needs reassurance.','One step beyond the flock and the grass is taller.'],
['Branch Shen 申, Yang Metal, 15:00–17:00, early autumn','You solve it, usually with a joke.','You get clever where honesty was needed.','Several streams, some of them brilliant.','Playful. Bored by silence, tamed by wit.','Do not drop the peach to grab the next one.'],
['Branch You 酉, Yin Metal, 17:00–19:00, mid-autumn','You are exact, well turned out and on time.','You correct others until they stop talking to you.','A fine book-keeper and a proud buyer.','Loyal and critical. Say the praise as well.','The sun rises even if you crow a little late.'],
['Branch Xu 戌, Yang Earth, 19:00–21:00, late autumn','You guard people and principles.','You see thieves everywhere and bark at friends.','Steady, not greedy, sometimes too trusting with friends.','Faithful for life. Betrayal is hard to heal.','The house is safe. Lie down.'],
['Branch Hai 亥, Yin Water, 21:00–23:00, early winter','You enjoy, forgive and share the table.','You give in, overindulge, then feel used.','Money finds you and so do borrowers.','Warm and sensual. Believes the best of people.','Being kind does not require being available.']];
if (typeof module !== 'undefined') module.exports = DD;
})(typeof window !== 'undefined' ? window : globalThis);
