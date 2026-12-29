/* Books and pages the readings lean on. id: [title, who and when, how it is used here, link] */
(function (root) {
const DD = (root.DD = root.DD || {});
DD.SRC = {
 waite: ['The Pictorial Key to the Tarot', 'A. E. Waite ค.ศ. 1910 หมดลิขสิทธิ์แล้ว', 'คำอ้างสั้น ๆ ของไพ่ทั้ง 78 ใบ คำอธิบายยาวเราเขียนเอง', 'https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot'],
 zhouyi: ['โจวอี้ คัมภีร์แห่งการเปลี่ยนแปลง (周易)', 'คัมภีร์จีนโบราณ หมดลิขสิทธิ์แล้ว', 'คำตัดสิน 64 บทและคำประจำเส้น 384 เส้น เราถอดความเองจากภาษาจีน', 'https://zh.wikisource.org/wiki/周易'],
 ditian: ['ตีเทียนสุ่ย (滴天髓)', 'กลอนคัมภีร์สี่เสาพร้อมอรรถกถาเก่า หมดลิขสิทธิ์แล้ว', 'กลอนของก้านทั้งสิบที่เราแปลเอง และหลักที่ว่าความสมดุลมาก่อน', 'https://zh.wikisource.org/wiki/滴天髓'],
 ziping: ['เยวียนไห่จื่อผิง (淵海子平)', 'สวีต้าเซิง สมัยราชวงศ์ซ่ง หมดลิขสิทธิ์แล้ว', 'คำกล่าวเรื่องสิบเทพที่เราแปลเอง', 'https://zh.wikisource.org/wiki/淵海子平'],
 ziwei: ['จื่อเวยโต่วซู่เฉวียนซู (紫微斗數全書)', 'กล่าวกันว่าเป็นของเฉินซีอี๋ ฉบับพิมพ์สมัยหมิง หมดลิขสิทธิ์แล้ว', 'บทถามตอบของดาวแต่ละดวง เราแปลและย่อ', 'https://zh.wikisource.org/wiki/紫微斗數全書'],
 seph: ['Astrology: How to Make and Read Your Own Horoscope', 'Sepharial ต้นศตวรรษที่ 20 หมดลิขสิทธิ์แล้ว', 'คำสำคัญของดาวแต่ละดวง มุมดีและมุมยาก และเรือนชะตา', 'https://www.gutenberg.org/ebooks/46963'],
 cheiro: ['Palmistry for All', 'Cheiro ค.ศ. 1916 หมดลิขสิทธิ์แล้ว', 'จุดเริ่ม จุดจบ และรอยรองของเส้น คำเตือนเรื่องป่วยและตายของเขาเราตั้งใจไม่ใส่', 'https://www.gutenberg.org/ebooks/20480'],
 miller: ['Ten Thousand Dreams Interpreted', 'G. H. Miller ค.ศ. 1901 หมดลิขสิทธิ์แล้ว', 'คำอ้างสั้น ๆ วางคู่กับความหมายแบบไทย', 'https://www.gutenberg.org/ebooks/926'],
 seven: ['พระตำราเลขเจ็ดตัว ฉบับสมุดไทย', 'สมุดไทยวัดท่าพูด นครปฐม ปริวรรตโดยดอกรัก พยัคศรี ศูนย์มานุษยวิทยาสิรินธร ค.ศ. 2008', 'ความหมายของเลขแต่ละตัวในแต่ละช่อง เล่าใหม่ด้วยคำของเรา', 'https://manuscripts.sac.or.th/'],
 thaksa: ['ทักษาในบริบทของชีวิต ตอน 1', 'ธีรพร เพชรกำแพง บล็อกวิวิธโหราศาสตร์ ค.ศ. 2012', 'แนวคิดว่าดาวแต่ละดวงทำอะไรในแต่ละตำแหน่งทักษา เล่าใหม่ด้วยคำของเรา', 'https://hippohoro.blogspot.com/'],
 maha: ['มหาทักษา ดาวแปดดวง', 'horasatthai.com', 'ความยาวของช่วงดาวเสวยอายุและหลักดาวแทรก', 'https://horasatthai.com/horasat/maha-taksa'],
 phrom: ['ตำราพรหมชาติ วงล้ออายุ', 'ตำราที่พิมพ์ครั้งแรก ค.ศ. 1912 ตามที่ไทยรัฐออนไลน์สรุปไว้ ค.ศ. 2026', 'ลำดับสิบสองตำแหน่งและน้ำเสียงโดยรวม', 'https://www.thairath.co.th/horoscope/belief'],
 sanook: ['ทำนายฝันแบบไทยตามวันในสัปดาห์', 'Sanook ดูดวง ค.ศ. 2024', 'แต่ละคืนฝันเกี่ยวกับใคร และความหมายแบบไทยหลายข้อ', 'https://www.sanook.com/horoscope/280343/'],
 bphs: ['พฤหัตปาราศรโหราศาสตร์ (Brihat Parashara Hora Shastra)', 'คัมภีร์สันสกฤตของโหราศาสตร์อินเดีย', 'หลักการอ่านว่าดาวเจ้าเรือนแต่ละภพไปอยู่ที่ไหน ไม่ได้คัดลอกข้อความ', 'https://en.wikipedia.org/wiki/Brihat_Parashara_Hora_Shastra']
};
if (typeof module !== 'undefined') module.exports = DD;
})(typeof window !== 'undefined' ? window : globalThis);
