(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BARABAN_QUESTIONS = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // ================= 100 BALL (5 ta) =================
    {
      id: 'b-100-1',
      points: 100,
      type: 'choice',
      tag: 'Bosh manba',
      prompt: 'Yer yuzidagi deyarli barcha tabiiy jarayonlar va tirik organizmlar uchun boshlang\'ich energiya manbayi nima?',
      options: ['Quyosh', 'Oy', 'Ko\'mir', 'Shamol'],
      answerIndex: 0,
      explain: 'Quyosh Yerga yorug\'lik va issiqlik berib, fotosintez, shamol hamda suv aylanishini harakatga keltiruvchi bosh energiya manbayidir.'
    },
    {
      id: 'b-100-2',
      points: 100,
      type: 'truefalse',
      tag: 'Tezkor fakt',
      prompt: 'Ko\'mir va tabiiy gaz qayta tiklanadigan energiya manbalariga kiradi.',
      answer: false,
      explain: 'Noto\'g\'ri! Ko\'mir, neft va tabiiy gaz millionlab yillar davomida shakllangan va zaxirasi cheklangan qayta tiklanmaydigan manbalardir.'
    },
    {
      id: 'b-100-3',
      points: 100,
      type: 'choice',
      tag: 'Yashil energiya',
      prompt: 'Quyidagilardan qaysi biri qayta tiklanadigan (tugamaydigan) energiya manbayi hisoblanadi?',
      options: ['Toshko\'mir', 'Shamol energiyasi', 'Neft', 'Tabiiy gaz'],
      answerIndex: 1,
      explain: 'Shamol tabiatda doimiy ravishda hosil bo\'ladigan va tugamaydigan qayta tiklanadigan energiya manbayidir.'
    },
    {
      id: 'b-100-4',
      points: 100,
      type: 'truefalse',
      tag: 'Quyosh paneli',
      prompt: 'Quyosh panellari quyosh nurini to\'g\'ridan-to\'g\'ri elektr energiyasiga aylantiradi.',
      answer: true,
      explain: 'To\'g\'ri! Quyosh batareyalari (fotoelektr panellar) yorug\'lik energiyasini shovqin va tutunsiz elektr tokiga aylantiradi.'
    },
    {
      id: 'b-100-5',
      points: 100,
      type: 'choice',
      tag: 'Tirik tabiat',
      prompt: 'Yashil o\'simliklar Quyosh energiyasidan foydalanib qaysi jarayon orqali oziq modda hosil qiladi?',
      options: ['Bug\'lanish', 'Fotosintez', 'Yonish', 'Muzlash'],
      answerIndex: 1,
      explain: 'O\'simliklar Quyosh nuri, suv va karbonat angidrid yordamida fotosintez jarayonida organik modda yaratadi.'
    },

    // ================= 200 BALL (5 ta) =================
    {
      id: 'b-200-1',
      points: 200,
      type: 'choice',
      tag: 'Qazilma boylik',
      prompt: '"Qora oltin" deb ataladigan va undan benzin hamda dizel olinadigan suyuq yoqilg\'i qaysi?',
      options: ['Tabiiy gaz', 'Toshko\'mir', 'Neft', 'Uran'],
      answerIndex: 2,
      explain: 'Neft suyuq qazilma yoqilg\'i bo\'lib, qayta ishlanib benzin, dizel, kerosin va plastmassalar olinadi.'
    },
    {
      id: 'b-200-2',
      points: 200,
      type: 'sort',
      tag: 'Saralash o\'yini',
      prompt: 'Berilgan manbalarni "Qayta tiklanadigan" va "Qayta tiklanmaydigan" guruhlarga ajrating:',
      buckets: ['♻️ Qayta tiklanadigan', '⛏️ Qayta tiklanmaydigan'],
      items: [
        { label: '☀️ Quyosh nuri', bucket: 0 },
        { label: '🪨 Toshko\'mir', bucket: 1 },
        { label: '💧 Daryo suvi', bucket: 0 },
        { label: '🔥 Tabiiy gaz', bucket: 1 }
      ],
      explain: 'Quyosh va daryo suvi doimiy tiklanadi; toshko\'mir va tabiiy gazning zaxirasi esa cheklangan.'
    },
    {
      id: 'b-200-3',
      points: 200,
      type: 'truefalse',
      tag: 'Tabiiy gaz',
      prompt: 'Uylarni isitish va ovqat pishirishda ishlatiladigan tabiiy gaz asosan metan gazidan iborat.',
      answer: true,
      explain: 'To\'g\'ri! Tabiiy gazning asosiy tarkibiy qismini metan gazi tashkil qiladi.'
    },
    {
      id: 'b-200-4',
      points: 200,
      type: 'choice',
      tag: 'Gidroenergetika',
      prompt: 'Gidroelektr stansiyalarda (GES) elektr toki ishlab chiqarish uchun nimaning kuchi ishlatiladi?',
      options: ['Shamol esishi', 'Oqayotgan suv kuchi', 'Ko\'mir yonishi', 'Yer osti bug\'i'],
      answerIndex: 1,
      explain: 'GESlarda baland to\'g\'ondan tushayotgan daryo suvi gidroturbinani aylantirib, elektr toki hosil qiladi.'
    },
    {
      id: 'b-200-5',
      points: 200,
      type: 'choice',
      tag: 'Energiyani tejash',
      prompt: 'Qaysi lampa turi oddiy cho\'g\'lanma lampaga nisbatan elektr energiyasini 8–10 barobar kam sarflaydi?',
      options: ['LED lampa', 'Sham', 'Kerosin chiroq', 'Oddiy cho\'g\'lanma lampa'],
      answerIndex: 0,
      explain: 'LED lampalar juda kam issiqlik yo\'qotib, elektrni samarali yorug\'likka aylantiradi va 8–10 marta tejamkor.'
    },

    // ================= 300 BALL (5 ta) =================
    {
      id: 'b-300-1',
      points: 300,
      type: 'match',
      tag: 'Juftlikni top',
      prompt: 'Energiya manbayini unga mos qurilma yoki stansiya bilan juftlang:',
      pairs: [
        { left: '☀️ Quyosh nuri', right: 'Fotoelektr panel' },
        { left: '💨 Shamol kuchi', right: 'Shamol turbinasi' },
        { left: '💧 Daryo suvi', right: 'GES to\'g\'oni' }
      ],
      explain: 'Har bir qayta tiklanadigan manba maxsus qurilma orqali elektr energiyasiga aylantiriladi.'
    },
    {
      id: 'b-300-2',
      points: 300,
      type: 'choice',
      tag: 'Atama siri',
      prompt: '"Geotermal energiya" tushunchasi qaysi energiya manbayini anglatadi?',
      options: [
        'Okean to\'lqinlari energiyasini',
        'Yer qa\'ridagi tabiiy issiqlik energiyasini',
        'O\'simliklardan olinadigan biogazni',
        'Shamol parraklari harakatini'
      ],
      answerIndex: 1,
      explain: '"Geo" — Yer, "termo" — issiqlik demakdir. Geotermal energiya Yer ostidagi qaynoq suv va bug\'dan olinadi.'
    },
    {
      id: 'b-300-3',
      points: 300,
      type: 'truefalse',
      tag: 'Ekologiya nazorati',
      prompt: 'Shamol generatorlari elektr ishlab chiqarayotganda atmosferaga ko\'p miqdorda tutun va karbonat angidrid chiqaradi.',
      answer: false,
      explain: 'Noto\'g\'ri! Shamol turbinasi yoqilg\'i yoqmaydi va havoga zararli tutun yoki CO₂ chiqarmaydi.'
    },
    {
      id: 'b-300-4',
      points: 300,
      type: 'choice',
      tag: 'Tarixiy jarayon',
      prompt: 'Toshko\'mir tabiatda millionlab yillar davomida nimaning qoldiqlaridan shakllangan?',
      options: [
        'Qadimgi o\'simliklar qoldiqlaridan',
        'Vulqon toshlaridan',
        'Dengiz qumi va tuzidan',
        'Muzliklarning erishidan'
      ],
      answerIndex: 0,
      explain: 'Toshko\'mir yuz millionlab yillar oldin nobud bo\'lgan qadimgi o\'simliklarning yer ostida bosim ostida o\'zgarishidan hosil bo\'lgan.'
    },
    {
      id: 'b-300-5',
      points: 300,
      type: 'sort',
      tag: 'Ekologik saralash',
      prompt: 'Manbalarni havoga ta\'siriga ko\'ra ikki guruhga ajrating:',
      buckets: ['🌿 Havoga tutun chiqarmaydi', '🏭 Yoqilganda tutun va CO₂ chiqaradi'],
      items: [
        { label: '💨 Shamol generatori', bucket: 0 },
        { label: '🪨 Ko\'mir yoqish', bucket: 1 },
        { label: '☀️ Quyosh paneli', bucket: 0 },
        { label: '🛢️ Mazut va benzin', bucket: 1 }
      ],
      explain: 'Quyosh va shamol toza energiya beradi; ko\'mir va neft mahsulotlari yoqilganda esa zararli gazlar ajraladi.'
    },

    // ================= 400 BALL (5 ta) =================
    {
      id: 'b-400-1',
      points: 400,
      type: 'order',
      tag: 'Zanjir tuzish',
      prompt: 'Quyosh nuri tufayli daryoda GES elektr toki hosil bo\'lish bosqichlarini to\'g\'ri tartibda tering:',
      steps: [
        'Quyosh okean va dengiz suvlarini bug\'lantiradi',
        'Bug\'dan bulut va yomg\'ir hosil bo\'lib daryolar to\'ladi',
        'Daryo suvi GES to\'g\'onidagi turbinani aylantiradi',
        'Generator mexanik harakatdan elektr toki ishlab chiqaradi'
      ],
      explain: 'Suv aylanishini ham Quyosh harakatga keltiradi: bug\'lanish → yog\'in → daryo oqimi → GES elektri!'
    },
    {
      id: 'b-400-2',
      points: 400,
      type: 'choice',
      tag: 'Atom energetikasi',
      prompt: 'Atom elektr stansiyalarida (AES) ulkan issiqlik energiyasi olish uchun qaysi modda ishlatiladi?',
      options: ['Toshko\'mir', 'Uran', 'Metan gazi', 'Kremniy'],
      answerIndex: 1,
      explain: 'AESlarda uran atomi yadrosi bo\'linishi natijasida juda katta issiqlik ajralib, bug\' turbinasini aylantiradi.'
    },
    {
      id: 'b-400-3',
      points: 400,
      type: 'truefalse',
      tag: 'O\'zbekiston energetikasi',
      prompt: 'O\'zbekistonda yilning taxminan 300 kuni quyoshli bo\'lgani sababli quyosh elektr stansiyalarini qurish juda qulay.',
      answer: true,
      explain: 'To\'g\'ri! Navoiy, Samarqand, Jizzax va Surxondaryo viloyatlarida yirik quyosh elektr stansiyalari faoliyat yuritmoqda.'
    },
    {
      id: 'b-400-4',
      points: 400,
      type: 'match',
      tag: 'Qazilma boyliklar',
      prompt: 'Qayta tiklanmaydigan manbalarni ularning asosiy xususiyati bilan juftlang:',
      pairs: [
        { left: '🪨 Toshko\'mir', right: 'Qattiq qazilma yoqilg\'i' },
        { left: '🛢️ Neft', right: 'Benzin va dizel olinadigan suyuqlik' },
        { left: '🔥 Tabiiy gaz', right: 'Asosan metandan iborat gaz' },
        { left: '⚛️ Uran', right: 'AESda ishlatiladigan yoqilg\'i' }
      ],
      explain: 'Ushbu to\'rtta manbaning barchasi yer ostidan olinadi va zaxirasi cheklangan.'
    },
    {
      id: 'b-400-5',
      points: 400,
      type: 'choice',
      tag: 'Energiya aylanishi',
      prompt: 'Oddiy elektr choynak suvni qizdirayotganda energiyaning qanday aylanishi yuz beradi?',
      options: [
        'Issiqlik energiyasi yorug\'likka aylanadi',
        'Elektr energiyasi issiqlik energiyasiga aylanadi',
        'Mexanik energiya elektrga aylanadi',
        'Yorug\'lik energiyasi kimyoviy energiyaga aylanadi'
      ],
      answerIndex: 1,
      explain: 'Elektr choynak rozetkadan elektr energiyasi oladi va qizdirish elementi orqali uni issiqlik energiyasiga aylantiradi.'
    },

    // ================= 500 BALL (5 ta) =================
    {
      id: 'b-500-1',
      points: 500,
      type: 'order',
      tag: '500 Ball • IES Zanjiri',
      prompt: 'Issiqlik elektr stansiyasida (IES) elektr toki olish bosqichlarini to\'g\'ri ketma-ketlikda joylashtiring:',
      steps: [
        'Ko\'mir yoki tabiiy gaz qozonxonada yoqiladi',
        'Ajralgan issiqlik suvni qaynatib yuqori bosimli bug\'ga aylantiradi',
        'Kuchli bug\' oqimi turbinaning parraklarini aylantiradi',
        'Turbina generatorni harakatlantirib elektr toki hosil qiladi'
      ],
      explain: 'IESda kimyoviy energiya → issiqlik → bug\' harakati (mexanik) → elektr energiyasi ketma-ketligida aylanadi.'
    },
    {
      id: 'b-500-2',
      points: 500,
      type: 'match',
      tag: '500 Ball • O\'zbekiston xaritasi',
      prompt: 'O\'zbekistondagi hududlarni ularga mashhur energiya yo\'nalishi bilan moslashtiring:',
      pairs: [
        { left: '🏞️ Chorvoq', right: 'Yirik gidroelektr stansiya (GES)' },
        { left: '☀️ Samarqand va Navoiy', right: 'Zamonaviy quyosh elektr stansiyalari' },
        { left: '🪨 Angren', right: 'Ko\'mir koni va issiqlik stansiyasi' },
        { left: '💨 Tomdi (Navoiy)', right: 'Katta shamol elektr stansiyasi' }
      ],
      explain: 'O\'zbekistonda an\'anaviy GES va IESlar bilan birga zamonaviy quyosh va shamol stansiyalari rivojlanmoqda.'
    },
    {
      id: 'b-500-3',
      points: 500,
      type: 'choice',
      tag: '500 Ball • Iqlim tahlili',
      prompt: 'Nima uchun ko\'mir, neft va gazni haddan tashqari ko\'p yoqish global iqlim isishiga sabab bo\'ladi?',
      options: [
        'Chunki ular Quyosh nurlarini to\'liq to\'sib qo\'yadi',
        'Chunki yonishda ajralgan CO₂ gazi issiqxona effektini kuchaytiradi',
        'Chunki ular Yerning aylanish tezligini oshirib yuboradi',
        'Chunki daryolardagi barcha suvni muzlatib qo\'yadi'
      ],
      answerIndex: 1,
      explain: 'Atmosferadagi ortiqcha karbonat angidrid (CO₂) Quyosh issiqligining koinotga qaytishini to\'sib, issiqxona effektini kuchaytiradi.'
    },
    {
      id: 'b-500-4',
      points: 500,
      type: 'sort',
      tag: '500 Ball • Tizim tahlili',
      prompt: 'Qurilmalarni elektr energiyasi ISHLAB CHIQARUVCHI va SARFLOVCHI guruhlarga ajrating:',
      buckets: ['⚡ Elektr ishlab chiqaradi', '🔌 Elektr sarflaydi'],
      items: [
        { label: '🔋 Quyosh batareyasi', bucket: 0 },
        { label: '👕 Elektr dazmol', bucket: 1 },
        { label: '🌀 Shamol generatori', bucket: 0 },
        { label: '📺 Televizor', bucket: 1 }
      ],
      explain: 'Quyosh batareyasi va shamol generatori elektr beradi; dazmol va televizor esa elektrni iste\'mol qiladi.'
    },
    {
      id: 'b-500-5',
      points: 500,
      type: 'choice',
      tag: '500 Ball • Amaliy vaziyat',
      prompt: 'Qurg\'oqchilik tufayli GES suv omboridagi suv sathi keskin pasaysa, qanday oqibat yuzaga keladi?',
      options: [
        'GES yanada ko\'proq elektr ishlab chiqaradi',
        'Suv bosimi kamayib, ishlab chiqariladigan elektr energiyasi pasayadi',
        'To\'g\'on o\'z-o\'zidan quyosh paneliga aylanadi',
        'Elektr toki ko\'mirga aylanib qoladi'
      ],
      answerIndex: 1,
      explain: 'GES quvvati tushayotgan suv hajmi va bosimiga bog\'liq; suv kamaysa, turbina sekinroq aylanadi va elektr kamayadi.'
    },

    // ================= 600 BALL (5 ta) =================
    {
      id: 'b-600-1',
      points: 600,
      type: 'choice',
      tag: '600 Ball • Biomassa',
      prompt: 'Biomassa energiyasi haqidagi qaysi fikr eng to\'g\'ri?',
      options: [
        'Faqat dengiz tubidagi neftdan olinadi',
        'O\'tin, somon va organik chiqindilardan olinadi; daraxt kesilsa yangisini ekish shart',
        'Hech qachon yonmaydigan metall jinsdir',
        'Faqat atom reaktorida hosil bo\'ladi'
      ],
      answerIndex: 1,
      explain: 'Biomassa qayta tiklanadigan manba bo\'lishi uchun o\'rmonlar qayta tiklanishi va organik chiqindilardan oqilona foydalanish zarur.'
    },
    {
      id: 'b-600-2',
      points: 600,
      type: 'order',
      tag: '600 Ball • Shamolning tug\'ilishi',
      prompt: 'Quyosh nuridan shamol elektr energiyasi olinishigacha bo\'lgan jarayonni tartiblang:',
      steps: [
        'Quyosh Yer yuzining turli hududlarini har xil darajada qizdiradi',
        'Issiq va sovuq havo bosimi farqi tufayli shamol esadi',
        'Shamol oqimi generator parraklarini aylantiradi',
        'Aylanish mexanik energiyasi elektr tokiga aylanadi'
      ],
      explain: 'Shamol ham aslida Quyosh energiyasining bilvosita ko\'rinishi hisoblanadi!'
    },
    {
      id: 'b-600-3',
      points: 600,
      type: 'match',
      tag: '600 Ball • Stansiyalar qiyosi',
      prompt: 'Har bir elektr stansiyani uning muhim xususiyati bilan juftlang:',
      pairs: [
        { left: '☀️ Quyosh stansiyasi', right: 'Shovqinsiz, ammo tunda tok kamayadi' },
        { left: '⚛️ AES', right: 'Tutunsiz, lekin radioaktiv chiqindisi xavfli' },
        { left: '🌋 Geotermal stansiya', right: 'Yer osti issiqligidan tun-u kun ishlaydi' },
        { left: '🏭 IES', right: 'Ob-havoga bog\'liq emas, lekin CO₂ chiqaradi' }
      ],
      explain: 'Har bir energiya manbayining o\'z kuchli tomoni va cheklovi mavjud.'
    },
    {
      id: 'b-600-4',
      points: 600,
      type: 'truefalse',
      tag: '600 Ball • Nozik farq',
      prompt: 'Atom elektr stansiyasi (AES) ishlash jarayonida havoga ko\'p miqdorda qora tutun va CO₂ chiqargani uchun ko\'mir stansiyasidan ko\'ra havoni ko\'proq tutunlaydi.',
      answer: false,
      explain: 'Noto\'g\'ri! AESda yoqilg\'i yonmaydi, shu bois tutun va CO₂ chiqmaydi; sovutish minoralaridan chiqadigan oq bulut — oddiy suv bug\'idir. AESning asosiy muammosi radioaktiv chiqindilardir.'
    },
    {
      id: 'b-600-5',
      points: 600,
      type: 'choice',
      tag: '600 Ball • Tejamkor hisob',
      prompt: 'Maktab koridoridagi 10 ta oddiy 100 Vt lik lampa o\'rniga 10 ta 10 Vt lik LED lampa o\'rnatilsa, elektr energiyasi sarfi necha barobar kamayadi?',
      options: ['2 barobar', '5 barobar', '10 barobar', '100 barobar'],
      answerIndex: 2,
      explain: 'Avval 10 × 100 = 1000 Vt sarflangan bo\'lsa, LED bilan 10 × 10 = 100 Vt sarflanadi. 1000 / 100 = 10 barobar tejaladi!'
    },

    // ================= 700 BALL (5 ta) =================
    {
      id: 'b-700-1',
      points: 700,
      type: 'choice',
      tag: '700 Ball • Super Qonun',
      prompt: 'Tabiiy fandagi energiyaning saqlanish qonunini eng aniq ifodalaydigan javobni toping:',
      options: [
        'Energiya chiroq o\'chganda butunlay yo\'qolib ketadi',
        'Energiya yo\'qdan bor bo\'lmaydi va bordan yo\'q bo\'lmaydi, faqat bir turdan boshqa turga aylanadi',
        'Faqat elektr energiyasi saqlanadi, issiqlik esa yo\'qoladi',
        'Energiyani istagancha bo\'shliqdan yaratish mumkin'
      ],
      answerIndex: 1,
      explain: 'Energiya hech qachon yo\'qolib ketmaydi: masalan, lampochkada elektr energiyasi yorug\'lik va issiqlik energiyasiga aylanadi.'
    },
    {
      id: 'b-700-2',
      points: 700,
      type: 'order',
      tag: '700 Ball • Million yillik sir',
      prompt: 'Qadimgi Quyosh nurining bugun avtomobilni harakatlantirishigacha bo\'lgan zanjirni to\'g\'ri tuzing:',
      steps: [
        'Qadimgi organizmlar Quyosh energiyasini o\'zida to\'plagan',
        'Millionlab yillarda yer ostida neft zaxirasiga aylangan',
        'Neft zavodida qayta ishlanib benzin olingan',
        'Avtomobil dvigateli benzin energiyasini harakatga aylantirgan'
      ],
      explain: 'Hatto avtomobil bakidagi benzinning birinchi manbayi ham millionlab yillar avvalgi Quyosh energiyasidir!'
    },
    {
      id: 'b-700-3',
      points: 700,
      type: 'sort',
      tag: '700 Ball • Zanjirlar jangi',
      prompt: 'Energiya zanjirlarini "Qayta tiklanadigan zanjir" va "Qayta tiklanmaydigan zanjir" guruhlariga ajrating:',
      buckets: ['♻️ Qayta tiklanadigan zanjir', '⛏️ Qayta tiklanmaydigan zanjir'],
      items: [
        { label: '💧 Daryo → GES → Elektr', bucket: 0 },
        { label: '🪨 Ko\'mir → IES → Elektr', bucket: 1 },
        { label: '🌋 Yer bug\'i → Geotermal → Issiqlik', bucket: 0 },
        { label: '🛢️ Benzin → Dvigatel → Harakat', bucket: 1 }
      ],
      explain: 'Daryo suvi va Yer issiqligi qayta tiklanadi; ko\'mir va neft (benzin) esa tugaydigan manbalardir.'
    },
    {
      id: 'b-700-4',
      points: 700,
      type: 'match',
      tag: '700 Ball • Energiya transformatsiyasi',
      prompt: 'Har bir qurilmada asosiy energiya aylanishi qanday kechishini aniq toping:',
      pairs: [
        { left: '🌬️ Elektr ventilyator', right: 'Elektr → Mexanik harakat' },
        { left: '☀️ Quyosh paneli', right: 'Yorug\'lik → Elektr energiyasi' },
        { left: '💡 Elektr chiroq', right: 'Elektr → Yorug\'lik va issiqlik' },
        { left: '🔊 Karnay (dinamik)', right: 'Elektr → Tovush energiyasi' }
      ],
      explain: 'Har bir texnika energiyani bir shakldan bizga kerakli boshqa shaklga o\'tkazib beradi.'
    },
    {
      id: 'b-700-5',
      points: 700,
      type: 'choice',
      tag: '700 Ball • Ekologik strategiya',
      prompt: 'Bir shaharchada daryo, kuchli shamol va yiliga 300 kun quyosh bor. Ham tabiatni asraydigan, ham tun-u kun uzluksiz elektr beradigan eng oqilona yechim qaysi?',
      options: [
        'Faqat bitta ko\'mir stansiyasi qurish',
        'Faqat quyosh panellari qo\'yib, tunda chiroqlarni o\'chirib o\'tirish',
        'Quyosh, shamol va GES energiyalarini birgalikda (kombinatsiya qilib) qo\'llash',
        'Faqat batareykalardan foydalanish'
      ],
      answerIndex: 2,
      explain: 'Kunduzi quyosh, shamolli paytda turbinalar va tun-u kun suv oqimidagi GES birgalikda barqaror va ekologik toza tizim yaratadi!'
    }
  ];
});
