(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.QUIZ30_QUESTIONS = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    {
      id: 'q-1',
      number: 1,
      points: 100,
      type: 'choice',
      tag: 'Asosiy tushuncha',
      prompt: 'Tabiiy fanda "energiya" atamasi nimani anglatadi?',
      options: [
        'Faqat elektr simlaridagi tokni',
        'Jismlarning ish bajarish va o\'zgarishlarni amalga oshirish qobiliyatini',
        'Faqat olovdan chiqadigan tutunni',
        'Faqat shamol tezligini'
      ],
      answerIndex: 1,
      explain: 'Energiya — bu jismlarning harakatlanishi, isishi, yorug\'lik berishi yoki biror ish bajarish qobiliyatidir.'
    },
    {
      id: 'q-2',
      number: 2,
      points: 100,
      type: 'truefalse',
      tag: 'Tirik organizm',
      prompt: 'Inson tanasi ovqat tarkibidagi kimyoviy energiyadan harakatlanish va tana haroratini saqlash uchun foydalanadi.',
      answer: true,
      explain: 'To\'g\'ri! Ovqat hazm bo\'lganda undagi kimyoviy energiya mushaklar harakati va issiqlik energiyasiga aylanadi.'
    },
    {
      id: 'q-3',
      number: 3,
      points: 100,
      type: 'choice',
      tag: 'Manba turi',
      prompt: 'Quyidagi energiya manbalaridan qaysi biri qayta tiklanmaydigan manba hisoblanadi?',
      options: ['Quyosh nuri', 'Shamol', 'Neft', 'Daryo oqimi'],
      answerIndex: 2,
      explain: 'Neft yer ostida millionlab yillarda hosil bo\'lgan cheklangan qazilma boylikdir.'
    },
    {
      id: 'q-4',
      number: 4,
      points: 100,
      type: 'truefalse',
      tag: 'Qayta tiklanish',
      prompt: 'Qayta tiklanadigan energiya manbalari bir marta ishlatilgandan keyin tabiatda butunlay tugab ketadi.',
      answer: false,
      explain: 'Noto\'g\'ri! Quyosh, shamol va suv kabi qayta tiklanadigan manbalar tabiatda doimiy tiklanib turadi.'
    },
    {
      id: 'q-5',
      number: 5,
      points: 200,
      type: 'choice',
      tag: 'Quyosh texnologiyasi',
      prompt: 'Quyosh suv isitkichi (kollektor) fotoelektr quyosh panelidan nimasi bilan farq qiladi?',
      options: [
        'Kollektor suvni isitish (issiqlik) uchun, panel esa elektr toki olish uchun ishlatiladi',
        'Kollektor faqat tunda ishlaydi',
        'Panel faqat ko\'mir bilan ishlaydi',
        'Ikkalasi ham hech qanday farqqa ega emas'
      ],
      answerIndex: 0,
      explain: 'Quyosh kollektorlari quyosh issiqligini suvga uzatadi; quyosh panellari esa nurni elektr energiyasiga aylantiradi.'
    },
    {
      id: 'q-6',
      number: 6,
      points: 200,
      type: 'sort',
      tag: 'Ajratib ber',
      prompt: 'Quyidagilarni "Tabiiy energiya manbayi" va "Elektr sarflovchi maishiy jihoz" guruhlariga ajrating:',
      buckets: ['🌍 Tabiiy manba', '🏠 Elektr jihozi'],
      items: [
        { label: '☀️ Quyosh nuri', bucket: 0 },
        { label: '💨 Soch quritgich (fen)', bucket: 1 },
        { label: '🌬️ Shamol oqimi', bucket: 0 },
        { label: '❄️ Konditsioner', bucket: 1 }
      ],
      explain: 'Quyosh va shamol — tabiiy manba; fen va konditsioner esa elektr energiyasini ishlatadigan uy jihozlaridir.'
    },
    {
      id: 'q-7',
      number: 7,
      points: 200,
      type: 'choice',
      tag: 'Qadimgi ixtiro',
      prompt: 'Ota-bobolarimiz qadimda daryo bo\'ylarida suv charxpalagi (tegirmoni) yordamida nimani amalga oshirgan?',
      options: [
        'Elektr lampochka yoqqan',
        'Suv oqimi kuchi bilan don yanchgan va yer sug\'orish uchun suv chiqargan',
        'Neft qazib olgan',
        'Uran parchalagan'
      ],
      answerIndex: 1,
      explain: 'Suv tegirmonlari va charxpalaklar suvning mexanik energiyasidan foydalanishning eng qadimgi va aqlli usullaridir.'
    },
    {
      id: 'q-8',
      number: 8,
      points: 200,
      type: 'truefalse',
      tag: 'Gidroenergetika',
      prompt: 'Daryolarga qurilgan GESlarda suvning harakat energiyasi elektr energiyasiga aylantiriladi.',
      answer: true,
      explain: 'To\'g\'ri! Gidroelektr stansiyalarda oqayotgan suv kuchi turbinani va generatorni aylantirib elektr beradi.'
    },
    {
      id: 'q-9',
      number: 9,
      points: 300,
      type: 'choice',
      tag: 'Material siri',
      prompt: 'Zamonaviy quyosh panellarining fotoelementlari asosan qaysi moddadan tayyorlanadi?',
      options: ['Toshko\'mir', 'Kremniy', 'Temir ruda', 'Gips'],
      answerIndex: 1,
      explain: 'Quyosh batareyalaridagi fotoelementlar qumdan olinadigan yarimo\'tkazgich — kremniydan tayyorlanadi.'
    },
    {
      id: 'q-10',
      number: 10,
      points: 300,
      type: 'match',
      tag: 'Kelib chiqishi',
      prompt: 'Energiya manbalarini ularning asl kelib chiqish sababi bilan juftlang:',
      pairs: [
        { left: '💨 Shamol', right: 'Quyoshning Yerni turlicha qizdirishi' },
        { left: '🌋 Geotermal issiqlik', right: 'Yer qa\'ridagi ichki issiqlik' },
        { left: '🪨 Toshko\'mir', right: 'Qadimgi o\'simliklar qoldig\'i' }
      ],
      explain: 'Shamol — Quyosh ta\'sirida, geotermal — Yer ichki haroratidan, ko\'mir esa qadimgi o\'simliklardan paydo bo\'lgan.'
    },
    {
      id: 'q-11',
      number: 11,
      points: 300,
      type: 'choice',
      tag: 'Dunyo tajribasi',
      prompt: 'Qaysi orol davlat o\'z uylarining deyarli barchasini Yer qa\'ridagi geotermal issiqlik bilan isitishi bilan mashhur?',
      options: ['Islandiya', 'Misr', 'Braziliya', 'Qozog\'iston'],
      answerIndex: 0,
      explain: 'Islandiyada vulqon faolligi yuqori bo\'lgani uchun yer osti qaynoq suvlari uylarni isitish va elektr olishda keng qo\'llaniladi.'
    },
    {
      id: 'q-12',
      number: 12,
      points: 300,
      type: 'truefalse',
      tag: 'Qazilma yoqilg\'i',
      prompt: 'Ko\'mir, neft va tabiiy gazni "qazilma yoqilg\'ilar" deyilishiga sabab — ular yer ostidan qazib olinishidir.',
      answer: true,
      explain: 'To\'g\'ri! Ular yer qatlamlaridan qazib olinadigan organik yoqilg\'ilar guruhiga kiradi.'
    },
    {
      id: 'q-13',
      number: 13,
      points: 300,
      type: 'order',
      tag: 'Tirik zanjir',
      prompt: 'Quyosh energiyasining ovqat orqali insonga o\'tish zanjirini tartiblang:',
      steps: [
        'Quyosh nurlari yashil barglarga tushadi',
        'O\'simlik fotosintez qilib meva va donda energiya to\'playdi',
        'Inson o\'simlik mahsulotini iste\'mol qiladi',
        'Inson mushaklari yugurish uchun harakat energiyasi sarflaydi'
      ],
      explain: 'Biz iste\'mol qiladigan har bir ovqatdagi energiya ham dastlab Quyoshdan olingan!'
    },
    {
      id: 'q-14',
      number: 14,
      points: 400,
      type: 'choice',
      tag: 'Neft mahsulotlari',
      prompt: 'Zavodlarda neftni qayta ishlash orqali qaysi mahsulotlar olinadi?',
      options: [
        'Faqat ichimlik suvi',
        'Benzin, dizel, kerosin va plastmassa xomashyosi',
        'Kremniy va oltin',
        'Kislorod va azot'
      ],
      answerIndex: 1,
      explain: 'Neft — transport yoqilg\'ilari (benzin, dizel, aviakerosin) hamda plastmassalarning asosiy manbayidir.'
    },
    {
      id: 'q-15',
      number: 15,
      points: 400,
      type: 'sort',
      tag: 'Ekologik tanlov',
      prompt: 'Manbalarni "Toza (yashil) energiya" va "Havoni ifloslantiruvchi yoqilg\'i" guruhlariga ajrating:',
      buckets: ['🌱 Yashil energiya', '💨 Tutunli yoqilg\'i'],
      items: [
        { label: '💧 Daryo suvi', bucket: 0 },
        { label: '🪨 Qo\'ng\'ir ko\'mir', bucket: 1 },
        { label: '🌋 Geotermal bug\'', bucket: 0 },
        { label: '⛽ Dizel yoqilg\'isi', bucket: 1 }
      ],
      explain: 'Suv va geotermal manbalar yonishsiz ishlaydi; ko\'mir va dizel yoqilganda esa zararli gazlar ajraladi.'
    },
    {
      id: 'q-16',
      number: 16,
      points: 400,
      type: 'truefalse',
      tag: 'Diqqatli bo\'l!',
      prompt: 'Elektr dazmol yoqilganda issiqlik energiyasi elektr energiyasiga aylanadi.',
      answer: false,
      explain: 'Noto\'g\'ri! Dazmol elektr rozetkadan elektr energiyasini oladi va uni kiyim dazmollash uchun issiqlik energiyasiga aylantiradi.'
    },
    {
      id: 'q-17',
      number: 17,
      points: 400,
      type: 'choice',
      tag: 'Tejamkorlik foydasi',
      prompt: 'Nima uchun uylarda oddiy lampani tejamkor LED lampaga almashtirish tabiatni ham asraydi?',
      options: [
        'Chunki LED lampalar suv ishlab chiqaradi',
        'Chunki kamroq elektr sarflansa, stansiyalarda ham kamroq gaz va ko\'mir yoqiladi',
        'Chunki LED lampalar shamol hosil qiladi',
        'Chunki ular elektrsiz ham yonaveradi'
      ],
      answerIndex: 1,
      explain: 'Elektr energiyasini tejash bevosita elektr stansiyalarida yoqiladigan qazilma yoqilg\'i va CO₂ chiqindisini kamaytiradi.'
    },
    {
      id: 'q-18',
      number: 18,
      points: 400,
      type: 'match',
      tag: 'Qisqartmalar',
      prompt: 'Elektr stansiyalarining qisqartma nomlarini to\'liq nomiga moslashtiring:',
      pairs: [
        { left: 'GES', right: 'Gidroelektr stansiya' },
        { left: 'IES', right: 'Issiqlik elektr stansiyasi' },
        { left: 'AES', right: 'Atom elektr stansiyasi' },
        { left: 'QES', right: 'Quyosh elektr stansiyasi' }
      ],
      explain: 'Har bir stansiya nomidagi birinchi harf uning asosiy energiya manbayini bildiradi.'
    },
    {
      id: 'q-19',
      number: 19,
      points: 500,
      type: 'choice',
      tag: '500 • Muhandis nigohi',
      prompt: 'Quyosh elektr stansiyalarining asosiy tabiiy cheklovi nimadan iborat?',
      options: [
        'Ular juda ko\'p tutun chiqaradi',
        'Tunda va qalin bulutli kunlarda elektr ishlab chiqarishi kamayadi',
        'Ular juda baland shovqin chiqaradi',
        'Quyosh nuri 2 yilda tugab qoladi'
      ],
      answerIndex: 1,
      explain: 'Quyosh panellari faqat yorug\'lik tushganda maksimal ishlaydi; tunda batareya-akkumulyatorlar yoki boshqa manbalar kerak bo\'ladi.'
    },
    {
      id: 'q-20',
      number: 20,
      points: 500,
      type: 'order',
      tag: '500 • Elektr yo\'li',
      prompt: 'GESda hosil bo\'lgan elektr uyingizdagi lampani yoqqunicha bosib o\'tadigan bosqichlarni tartiblang:',
      steps: [
        'Baland to\'g\'ondan tushgan suv gidroturbinani aylantiradi',
        'Generator aylanishdan elektr toki hosil qiladi',
        'Elektr uzatish tarmoqlari orqali tok uyga keladi',
        'Xonadagi LED chiroq elektrni yorug\'likka aylantiradi'
      ],
      explain: 'Suvning potensial va harakat energiyasi generator hamda simlar orqali uyimizdagi yorug\'likka aylanadi.'
    },
    {
      id: 'q-21',
      number: 21,
      points: 500,
      type: 'truefalse',
      tag: '500 • Biogaz',
      prompt: 'Fermer xo\'jaligida chorva va o\'simlik chiqindilaridan maxsus idishda biogaz olish biomassa energiyasiga misol bo\'ladi.',
      answer: true,
      explain: 'To\'g\'ri! Organik chiqindilardan biogaz va o\'g\'it olish biomassa energiyasining eng foydali usullaridan biridir.'
    },
    {
      id: 'q-22',
      number: 22,
      points: 500,
      type: 'choice',
      tag: '500 • Global muammo',
      prompt: 'Issiqxona effektining haddan tashqari kuchayishi sayyoramizda qanday xavfli oqibatlarga olib keladi?',
      options: [
        'Yer harorati ko\'tarilib, muzliklar eriydi va qurg\'oqchilik kuchayadi',
        'Quyosh nurlari butunlay yo\'qoladi',
        'Okean suvlari muzlab qoladi',
        'Shamol umuman esmay qoladi'
      ],
      answerIndex: 0,
      explain: 'Global isish tufayli qutb muzliklari eriydi, dengiz sathi ko\'tariladi va ekstremal ob-havo hodisalari ko\'payadi.'
    },
    {
      id: 'q-23',
      number: 23,
      points: 500,
      type: 'sort',
      tag: '500 • Odatlar tekshiruvi',
      prompt: 'Kundalik odatlarni "Energiyani tejaydi" va "Energiyani isrof qiladi" guruhlariga ajrating:',
      buckets: ['✅ Energiyani tejaydi', '❌ Energiyani isrof qiladi'],
      items: [
        { label: '💡 Xonadan chiqib chiroqni o\'chirish', bucket: 0 },
        { label: '☀️ Kunduzi hamma chiroqni yoqib qo\'yish', bucket: 1 },
        { label: '🪟 Qishda deraza tirqishlarini zichlash', bucket: 0 },
        { label: '🔌 Bo\'sh zaryadlagichni rozetkada qoldirish', bucket: 1 }
      ],
      explain: 'Oddiy intizom va tejamkor odatlar oila byudjetini ham, tabiatni ham himoya qiladi.'
    },
    {
      id: 'q-24',
      number: 24,
      points: 600,
      type: 'choice',
      tag: '600 • Hududiy tanlov',
      prompt: 'Cho\'l hududida yirik daryolar ham, kuchli shamollar ham kam, ammo yiliga 310 kun quyosh charaqlab turadi. U yerda qaysi stansiyani qurish eng oqilona?',
      options: [
        'Gidroelektr stansiya (GES)',
        'Quyosh elektr stansiyasi (QES)',
        'Shamol stansiyasi',
        'Toshqin elektr stansiyasi'
      ],
      answerIndex: 1,
      explain: 'Energiya stansiyasi hududning tabiiy sharoitiga qarab tanlanadi: quyoshli cho\'lda QES eng samaralidir!'
    },
    {
      id: 'q-25',
      number: 25,
      points: 600,
      type: 'match',
      tag: '600 • Aylanish sirlari',
      prompt: 'Kundalik jarayonlarda energiyaning qanday aylanishini to\'g\'ri moslang:',
      pairs: [
        { left: '🚲 Velosiped haydash', right: 'Kimyoviy (ovqat) → Harakat' },
        { left: '🔥 Gugurt yoqish', right: 'Kimyoviy → Issiqlik va yorug\'lik' },
        { left: '📱 Telefon zaryadlash', right: 'Elektr → Akkumulyatorda kimyoviy' },
        { left: '🍞 Elektr pechka', right: 'Elektr → Issiqlik energiyasi' }
      ],
      explain: 'Atrofimizdagi har bir harakat energiyaning bir turdan ikkinchisiga o\'tishidir.'
    },
    {
      id: 'q-26',
      number: 26,
      points: 600,
      type: 'truefalse',
      tag: '600 • Mantiqiy sinov',
      prompt: 'Agar Quyosh dengiz va okean suvlarini bug\'lantirmasa ham, daryolardagi suv hech qachon kamaymasdan GESlar abadiy ishlaverardi.',
      answer: false,
      explain: 'Noto\'g\'ri! Quyosh bug\'lantirmasa bulut va yomg\'ir hosil bo\'lmaydi, oqibatda daryolar qurib, GESlar to\'xtab qoladi.'
    },
    {
      id: 'q-27',
      number: 27,
      points: 600,
      type: 'order',
      tag: '600 • Shamol turbinasi',
      prompt: 'Shamol generatori ichida elektr toki hosil bo\'lish bosqichlarini tartiblang:',
      steps: [
        'Shamol oqimi baland minoradagi parraklarga uriladi',
        'Parraklar va ichki o\'q tez aylanish harakatiga keladi',
        'Generator aylanish energiyasini elektr tokiga aylantiradi',
        'Elektr toki kabellar orqali tarmoqqa uzatiladi'
      ],
      explain: 'Shamolning mexanik kuchi generator ichidagi magnit va g\'altaklar yordamida elektr tokiga aylanadi.'
    },
    {
      id: 'q-28',
      number: 28,
      points: 700,
      type: 'choice',
      tag: '700 • Ilmiy falsafa',
      prompt: 'Nima uchun olimlar ko\'mir, neft va tabiiy gazni "qadimgi Quyosh energiyasi ombori" deb ataydilar?',
      options: [
        'Chunki ular Quyoshning ichidan Yerga tushgan',
        'Chunki ularni hosil qilgan qadimgi o\'simlik va organizmlar Quyosh nuri yordamida o\'sib energiya to\'plagan',
        'Chunki ular faqat quyoshli kunda yonadi',
        'Chunki ularning rangi Quyoshga o\'xshaydi'
      ],
      answerIndex: 1,
      explain: 'Millionlab yillar avval o\'simliklar fotosintez orqali Quyosh energiyasini to\'plagan va yer ostida ko\'mir hamda neftga aylangan.'
    },
    {
      id: 'q-29',
      number: 29,
      points: 700,
      type: 'choice',
      tag: '700 • Stansiyalar siri',
      prompt: 'Atom elektr stansiyasi (AES) va Issiqlik elektr stansiyasi (IES) ning ishlash prinsipidagi eng katta umumiy o\'xshashlik nimada?',
      options: [
        'Ikkalasida ham ko\'mir yoqiladi',
        'Ikkalasida ham katta issiqlik suvni bug\'lantirib, bug\' turbinasini aylantiradi',
        'Ikkalasida ham shamol parraklari ishlatiladi',
        'Ikkalasida ham quyosh panellari o\'rnatiladi'
      ],
      answerIndex: 1,
      explain: 'IESda ko\'mir/gaz yonishi, AESda esa uran bo\'linishi issiqlik beradi — ammo ikkalasida ham bu issiqlik suvni bug\'ga aylantirib turbinani aylantiradi.'
    },
    {
      id: 'q-30',
      number: 30,
      points: 700,
      type: 'match',
      tag: '700 • Yakuniy Super Sinov',
      prompt: 'Har bir ekologik yoki energetik muammo uchun eng to\'g\'ri ilmiy yechimni moslang:',
      pairs: [
        { left: '🌫️ Shaharda tutun ko\'paymoqda', right: 'Yashil transport va quyosh/shamolga o\'tish' },
        { left: '💸 Uyda elektr sarfi juda baland', right: 'LED lampalar va tejamkor jihozlarga o\'tish' },
        { left: '❄️ Qishda uydan issiqlik chiqib ketyapti', right: 'Eshik va derazalarni zichlab issiqlikni saqlash' },
        { left: '🌾 Qishloqda ko\'p organik chiqindi bor', right: 'Biogaz qurilmasida energiya olish' }
      ],
      explain: 'Tabriklar! Siz 30 ta savol-javob sinovining barcha bosqichlarini muvaffaqiyatli yakunladingiz!'
    }
  ];
});
