(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GamesRegistry = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const GAMES_CATALOG = [
    {
      number: 1,
      id: 'baraban',
      mode: 'view',
      targetView: 'baraban',
      icon: '🎡',
      colorClass: 'mode-icon-gold',
      category: 'quiz',
      categoryLabel: 'Omad & Viktorina',
      pointsLabel: '100–700 ball',
      title: 'Baraban Random',
      desc: 'Barabanni aylantiring! 100 dan 700 gacha ball tushadi (masalan 500) va aynan o\'sha darajadagi savol ochiladi.'
    },
    {
      number: 2,
      id: 'quiz30',
      mode: 'view',
      targetView: 'quiz30',
      icon: '🎯',
      colorClass: 'mode-icon-cyan',
      category: 'quiz',
      categoryLabel: 'Omad & Viktorina',
      pointsLabel: '30 ta o\'yin',
      title: 'Savol-Javob (30 ta)',
      desc: '1 dan 30 gacha raqamlangan 30 ta interaktiv topshiriq: test, to\'g\'ri/noto\'g\'ri, juftlash, zanjir va saralash.'
    },
    {
      number: 3,
      id: 'sort',
      mode: 'view',
      targetView: 'sort',
      icon: '♻️',
      colorClass: 'mode-icon-emerald',
      category: 'speed',
      categoryLabel: 'Tezkor & Ekologiya',
      pointsLabel: '45 soniya',
      title: 'Tezkor Saralash',
      desc: '45 soniyada energiya manbalarini Qayta tiklanadigan va Qayta tiklanmaydigan savatchalarga tezkor ajrating!'
    },
    {
      number: 4,
      id: 'memory',
      mode: 'view',
      targetView: 'memory',
      icon: '🔗',
      colorClass: 'mode-icon-pink',
      category: 'logic',
      categoryLabel: 'Mantiq & Zanjir',
      pointsLabel: '800 ballgacha',
      title: 'Energiya Juftliklari',
      desc: '16 ta yopiq kartochka ortidan energiya manbayi va unga mos stansiya juftliklarini xotira orqali toping!'
    },
    {
      number: 5,
      id: 'blitz-tf',
      mode: 'arcade',
      icon: '⚡',
      colorClass: 'mode-icon-gold',
      category: 'speed',
      categoryLabel: 'Tezkor & Ekologiya',
      pointsLabel: '600 ballgacha',
      title: 'Ha / Yo\'q Blits Marafoni',
      desc: '12 ta tezkor ilmiy fikr! Har bir to\'g\'ri javob seriyangizni oshiradi va jamoaga tezkor ball keltiradi.'
    },
    {
      number: 6,
      id: 'solar-angle',
      mode: 'arcade',
      icon: '☀️',
      colorClass: 'mode-icon-gold',
      category: 'sim',
      categoryLabel: 'Simulyator & Muhandislik',
      pointsLabel: '500 ballgacha',
      title: 'Quyosh Paneli Simulyatori',
      desc: 'Ertalab, tush va kechga yaqin quyosh nuriga qarab panel burchagini 0°–90° oralig\'ida eng foydali nuqtaga sozlang!'
    },
    {
      number: 7,
      id: 'wind-turbine',
      mode: 'arcade',
      icon: '💨',
      colorClass: 'mode-icon-cyan',
      category: 'sim',
      categoryLabel: 'Simulyator & Muhandislik',
      pointsLabel: '500 ballgacha',
      title: 'Shamol Turbinasi Muvozanati',
      desc: '5 xil hudud shamoli kuchiga mos parrak burchagini tanlab, turbinani buzmasdan maksimal elektr ishlab chiqaring!'
    },
    {
      number: 8,
      id: 'hydro-dam',
      mode: 'arcade',
      icon: '💧',
      colorClass: 'mode-icon-cyan',
      category: 'sim',
      categoryLabel: 'Simulyator & Muhandislik',
      pointsLabel: '500 ballgacha',
      title: 'GES To\'g\'on Boshqaruvi',
      desc: 'Suv oqimi darvozasi va turbina quvvatini boshqarib, shaharning 5 xil ehtiyojini to\'liq qondiring!'
    },
    {
      number: 9,
      id: 'energy-detective',
      mode: 'arcade',
      icon: '💡',
      colorClass: 'mode-icon-emerald',
      category: 'speed',
      categoryLabel: 'Tezkor & Ekologiya',
      pointsLabel: '600 ballgacha',
      title: 'Energiya Tejash Detektivi',
      desc: 'Aqlli xonadondagi 8 ta holatni tekshiring: energiyani isrof qilayotgan qurilmalarni topib tejamkor rejimga o\'tkazing!'
    },
    {
      number: 10,
      id: 'chain-builder',
      mode: 'arcade',
      icon: '🔌',
      colorClass: 'mode-icon-purple',
      category: 'logic',
      categoryLabel: 'Mantiq & Zanjir',
      pointsLabel: '600 ballgacha',
      title: 'Energiya Zanjiri Konstruktori',
      desc: 'Energiyaning bir turdan boshqa turga aylanish zanjirini 4 bosqichda boshidan oxirigacha to\'g\'ri yig\'ing!'
    },
    {
      number: 11,
      id: 'city-planner',
      mode: 'arcade',
      icon: '🏙️',
      colorClass: 'mode-icon-emerald',
      category: 'sim',
      categoryLabel: 'Simulyator & Muhandislik',
      pointsLabel: '700 ballgacha',
      title: 'Yashil Shahar Quruvchisi',
      desc: 'Byudjet va ekologiya chegarasidan chiqmasdan shaharni 100 MW toza elektr energiyasi bilan ta\'minlang!'
    },
    {
      number: 12,
      id: 'word-scramble',
      mode: 'arcade',
      icon: '🔤',
      colorClass: 'mode-icon-purple',
      category: 'logic',
      categoryLabel: 'Mantiq & Zanjir',
      pointsLabel: '500 ballgacha',
      title: 'Tabiiy Fan So\'z O\'yini',
      desc: 'Harflari aralashib ketgan ilmiy atamalarni (Fotosintez, Geotermal, Kremniy...) izohlar yordamida tiklang!'
    },
    {
      number: 13,
      id: 'duel-scale',
      mode: 'arcade',
      icon: '⚖️',
      colorClass: 'mode-icon-gold',
      category: 'logic',
      categoryLabel: 'Mantiq & Zanjir',
      pointsLabel: '500 ballgacha',
      title: 'Taqqoslash Tarozisi',
      desc: 'Ikki energiya manbayi yoki qurilma duelga chiqadi: so\'ralgan mezon bo\'yicha kuchliroq yoki tozaroq g\'olibni tanlang!'
    },
    {
      number: 14,
      id: 'myth-buster',
      mode: 'arcade',
      icon: '🕵️',
      colorClass: 'mode-icon-pink',
      category: 'quiz',
      categoryLabel: 'Omad & Viktorina',
      pointsLabel: '600 ballgacha',
      title: 'Ilmiy Qopqon (Xato Fikrni Top)',
      desc: 'Har raundda 3 ta fikr beriladi — bittasida yashirin ilmiy xato bor! O\'sha xato fikrni tezda fosh qiling!'
    },
    {
      number: 15,
      id: 'co2-saver',
      mode: 'arcade',
      icon: '🌡️',
      colorClass: 'mode-icon-emerald',
      category: 'speed',
      categoryLabel: 'Tezkor & Ekologiya',
      pointsLabel: '600 ballgacha',
      title: 'CO₂ va Sayyora Qutqaruvchisi',
      desc: 'Qizib borayotgan shahar uchun 8 ta to\'g\'ri ekologik qaror qabul qilib sayyora haroratini pasaytiring!'
    },
    {
      number: 16,
      id: 'energy-math',
      mode: 'arcade',
      icon: '🔢',
      colorClass: 'mode-icon-cyan',
      category: 'logic',
      categoryLabel: 'Mantiq & Zanjir',
      pointsLabel: '600 ballgacha',
      title: 'Elektr Tejash Matematikasi',
      desc: '6-sinf uchun hayotiy hisob-kitoblar: LED lampalar tejamkorligi, quyosh paneli quvvati va kunlik elektr sarfini hisoblang!'
    },
    {
      number: 17,
      id: 'uzb-map',
      mode: 'arcade',
      icon: '🗺️',
      colorClass: 'mode-icon-emerald',
      category: 'sim',
      categoryLabel: 'Simulyator & Muhandislik',
      pointsLabel: '600 ballgacha',
      title: 'O\'zbekiston Energiya Xaritasi',
      desc: 'Navoiy, Chorvoq, Tomdi, Angren, Farg\'ona va Buxoro sharoitiga eng mos keladigan elektr stansiyasini joylashtiring!'
    },
    {
      number: 18,
      id: 'bubble-hunt',
      mode: 'arcade',
      icon: '🫧',
      colorClass: 'mode-icon-pink',
      category: 'speed',
      categoryLabel: 'Tezkor & Ekologiya',
      pointsLabel: '600 ballgacha',
      title: 'Kategoriyalar Ovchisi',
      desc: '3 ta tezkor to\'lqinda ekrandagi 12 ta pufakchadan faqat so\'ralgan toifadagi manbalarni tezda terib oling!'
    },
    {
      number: 19,
      id: 'who-am-i',
      mode: 'arcade',
      icon: '🎭',
      colorClass: 'mode-icon-purple',
      category: 'quiz',
      categoryLabel: 'Omad & Viktorina',
      pointsLabel: '700 ballgacha',
      title: '"Kimman Men?" Topishmoq',
      desc: '3 ta bosqichli maslahat! Qanchalik kam maslahat bilan sirli energiya manbayini topsangiz, shuncha ko\'p ball olasiz!'
    },
    {
      number: 20,
      id: 'boss-finale',
      mode: 'arcade',
      icon: '🏆',
      colorClass: 'mode-icon-gold',
      category: 'quiz',
      categoryLabel: 'Omad & Viktorina',
      pointsLabel: '1000 ballgacha',
      title: 'Katta Final: Energiya Chempioni',
      desc: '8 ta hal qiluvchi bosqichli chempionlik bellashuvi! Ikkala jamoa navbatma-navbat final savollarida kuch sinashadi!'
    }
  ];

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function createArcadeSummary(container, { emoji = '🎉', title, subtitle, pointsEarned, teamName, onReplay, onBack }) {
    container.innerHTML = `
      <div class="empty-stage">
        <div class="empty-emoji">${emoji}</div>
        <h3>${title}</h3>
        <p>${subtitle}</p>
        <div class="arcade-result-pill">+${pointsEarned} ball → <strong>${teamName}</strong></div>
        <div class="lock-actions" style="margin-top:18px;">
          <button type="button" class="btn btn-gold btn-lg" id="arcadeReplayBtn">🔄 Qayta o'ynash</button>
          <button type="button" class="btn btn-outline btn-lg" id="arcadeBackBtn">🎮 Barcha 20 ta O'yinga Qaytish</button>
        </div>
      </div>
    `;
    container.querySelector('#arcadeReplayBtn').addEventListener('click', onReplay);
    container.querySelector('#arcadeBackBtn').addEventListener('click', onBack);
  }

  return {
    GAMES_CATALOG,
    shuffle,
    createArcadeSummary
  };
});
