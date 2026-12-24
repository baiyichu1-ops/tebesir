// Çince (Basitleştirilmiş) sürümün bütün metinleri ve yerleşim ayarları.
// Adım süreleri plan.js ile ortaktır: film aynı boyda, aynı kamera, ışık ve müzikle akar.

/** Tekerleme: başı tahtadaki satırdır, tamamı odayı kaplar. 'yari': iki yarıya bölündüğü öbek. */
export const TEKERLEME_ZH = '庙里有个老和尚，给小和尚讲故事：从前有座山，山里有座庙，推开窗，望远方，走了一小步，又走了很远，翻山越岭直抵海边，走了春夏又秋冬，我们回头望去，原来才走出一指宽。';
export const TEKERLEME_YARI_ZH = 6;

/** yazilar.js: kimlik -> değişen alanlar */
export const YAZI_ZH = {
  soru: { metin: 'AI 是什么？', y: 1.79, boy: 0.170, kalin: 0.0138 },
  varmis: { metin: '从前有座山，山里有座', y: 1.33, boy: 0.120, kalin: 0.0108 },
  yokmus: { metin: '庙。', x: -0.065, y: 1.33, boy: 0.120, kalin: 0.0108 },
  tahmin: { metin: 'AI 猜出了下一个字。', y: 1.02, boy: 0.095, kalin: 0.0086 },
  evvel: { metin: '庙里有个老和尚，给小和尚讲故事：从前有座山，山里有座庙，推开窗，望远方，走了一小步，又走了很远，翻山越岭直抵海边，走了春夏又秋冬，我们回头望去，原来才走出一指宽。庙里有个老和尚，给小和尚讲故事：从前有座山，山里有座庙，推开窗，望远方', y: 0.905, boy: 0.042, kalin: 0.0044 },
  okudun: { metin: '你看清了吗？', y: 1.52, boy: 0.180, kalin: 0.0150 },
  arpa: { metin: '不过一指宽。', boy: 0.024, kalin: 0.0028 },
  arpa2: { metin: '2019年：3秒的工作量', boy: 0.0180, kalin: 0.0022 },
  arpa3: { metin: '1厘米 = 人类3秒的工作', boy: 0.0145, kalin: 0.0018 },
  az: { metin: '走了一小步。', boy: 0.062, kalin: 0.0058 },
  az2: { metin: '2023年：4分钟的工作量', boy: 0.043, kalin: 0.0044 },
  uz: { metin: '走了很远。', boy: 0.082, kalin: 0.0080 },
  uz2: { metin: '2025年：1小时的工作量', boy: 0.055, kalin: 0.0058 },
  dere: { metin: '翻山越岭，直抵海边。', boy: 0.066, kalin: 0.0102 },
  dere2: { metin: '2026年：约40小时的工作量', boy: 0.046, kalin: 0.0074 },
  dere3: { metin: '走到窗前用了6年，走到海边只用了18个月。', boy: 0.035, kalin: 0.0056 },
  karsi: { metin: '彼岸，只是猜想。', y: 0.34, boy: 0.064, kalin: 0.0102 },
  karsi2: { metin: '若趋势延续，2027年夏：1个月的工作量', y: 0.20, boy: 0.039, kalin: 0.0066 },
  kendi: { metin: '倘若这支粉笔，\n画出了更好的自己？', y: 0.32, boy: 0.066, satirAra: 2.35, kalin: 0.0102 },
  tekillik: { metin: '技术奇点。', x: 0, y: -0.04, boy: 0.125, kalin: 0.0096 },
  silgi: { metin: '黑板擦\n还在\n你手里。', x: 0.34, y: 1.665, boy: 0.062, satirAra: 2.35, kalin: 0.0068 },
};

/** Sonda silgi tahtayı sildikten sonra elle çizilen marka imzası */
export const IMZA_ZH = {
  id: 'imza',
  yer: 'tahta',
  metin: '\uE001AHA.LAB    2027  KEEP  CREATING',
  x: 0.0,
  y: 1.04,
  boy: 0.066,
  hizala: 'orta',
  kalin: 0.0084,
  son: 1e9,
  titreme: 0.55,
};

/** Uzaydaki anket sözleri */
export const MASAL_ZH = {
  baslik: '是童话，还是现实？',
  kume: [{ n: 53, soz: '很可能' }, { n: 44, soz: '五五开' }, { n: 92, soz: '不太可能' }],
  alt: '189位研究者，2024年问卷',
};

/** Yolda çizginin yanına yazılan ölçüm tarihleri */
export const TARIH_ZH = {
  'Şubat 2019': '2019年2月',
  'Mart 2023': '2023年3月',
  'Şubat 2025': '2025年2月',
  'Ağustos 2025': '2025年8月',
  'Kasım 2025': '2025年11月',
  'Şubat 2026': '2026年2月',
  'Nisan 2026': '2026年4月',
  'Haziran 2026': '2026年6月',
  'Temmuz 2026': '2026年7月',
  'Eylül 2026': '2026年9月',
};

/** Tahtadaki silik eski dersler (nesne/tahta/yuzey.js) */
export const DERS_ZH = {
  'Ödev: sayfa 42': '作业：第42页',
  'Çevre = 2 . 3 . 5 = 30': '周长 = 2 × 3 × 5 = 30',
  'Alan = a . h : 2': '面积 = a × h ÷ 2',
  '12 . 5 : 2 = 30': '12 × 5 ÷ 2 = 30',
  'Konu: üçgenler': '课题：三角形',
  'Soru 3': '第3题',
  'yağmur, bulut, deniz': '雨、云、海',
};
