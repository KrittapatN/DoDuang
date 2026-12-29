/* Books and pages the readings lean on. id: [title, who and when, how it is used here, link] */
(function (root) {
const DD = (root.DD = root.DD || {});
DD.SRC = {
 waite: ['The Pictorial Key to the Tarot', 'A. E. Waite, 1910, public domain', 'Short quotes for all 78 cards. The longer explanation is ours.', 'https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot'],
 zhouyi: ['Zhouyi, the Book of Changes', 'Chinese classic, public domain', 'Our own English version of the 64 judgments and 384 line texts, made from the Chinese.', 'https://zh.wikisource.org/wiki/周易'],
 ditian: ['Ditian Sui (滴天髓)', 'Classic verses on the Four Pillars, with old commentary, public domain', 'Verses on the ten stems, translated by us, and the rule that balance comes first.', 'https://zh.wikisource.org/wiki/滴天髓'],
 ziping: ['Yuanhai Ziping (淵海子平)', 'Xu Dasheng, Song dynasty, public domain', 'Sayings about the Ten Gods, translated by us.', 'https://zh.wikisource.org/wiki/淵海子平'],
 ziwei: ['Ziwei Doushu Quanshu (紫微斗數全書)', 'Attributed to Chen Xiyi, Ming dynasty printing, public domain', 'The question-and-answer chapter on each star, translated and shortened by us.', 'https://zh.wikisource.org/wiki/紫微斗數全書'],
 seph: ['Astrology: How to Make and Read Your Own Horoscope', 'Sepharial, early 20th century, public domain', 'Key words for each planet, good and hard aspects, and the houses.', 'https://www.gutenberg.org/ebooks/46963'],
 cheiro: ['Palmistry for All', 'Cheiro, 1916, public domain', 'Line starts, endings and secondary marks. His warnings about illness and death are left out on purpose.', 'https://www.gutenberg.org/ebooks/20480'],
 miller: ['Ten Thousand Dreams Interpreted', 'G. H. Miller, 1901, public domain', 'Short quotes set beside the Thai meaning.', 'https://www.gutenberg.org/ebooks/926'],
 seven: ['Phra Tamrap Lek Jet Tua, the seven-number manuscript', 'Samut thai from Wat Tha Phut, Nakhon Pathom. Transcribed by Dokrak Phayaksri, Princess Maha Chakri Sirindhorn Anthropology Centre, 2008', 'What each number means in each box, retold in our words.', 'https://manuscripts.sac.or.th/'],
 thaksa: ['Thaksa in the context of life, part 1', 'Theeraphon Phetkamphaeng, Wiwit Horasat blog, 2012', 'The idea of what each planet does in each Thaksa seat, retold in our words.', 'https://hippohoro.blogspot.com/'],
 maha: ['Maha Thaksa, eight planets', 'horasatthai.com', 'Length of each ruling period and the rule for sub-periods.', 'https://horasatthai.com/horasat/maha-taksa'],
 phrom: ['Tamra Phrommachat, the age wheel', 'Thai almanac first printed in 1912, as summarised by Thairath Online, 2026', 'The order of the twelve stations and their general tone.', 'https://www.thairath.co.th/horoscope/belief'],
 sanook: ['Thai dream meanings by weekday', 'Sanook Horoscope, 2024', 'Who a dream is about on each night, and several Thai meanings.', 'https://www.sanook.com/horoscope/280343/'],
 bphs: ['Brihat Parashara Hora Shastra', 'Sanskrit classic of Indian astrology', 'The principle of reading where the ruler of each house has gone. No text is copied.', 'https://en.wikipedia.org/wiki/Brihat_Parashara_Hora_Shastra']
};
if (typeof module !== 'undefined') module.exports = DD;
})(typeof window !== 'undefined' ? window : globalThis);
