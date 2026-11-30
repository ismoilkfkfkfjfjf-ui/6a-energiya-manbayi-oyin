(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SLIDES_DATA = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    {
      id: 1,
      badge: '1-Bo\'lim • Kirish',
      title: 'Energiya nima va u qayerdan keladi?',
      subtitle: 'Tabiatdagi har bir harakat va o\'zgarish ortida energiya turadi',
      lead: 'Energiya — jismlarning ish bajarish, harakatlanish, isish yoki yorug\'lik taratish qobiliyatidir. Energiya yo\'qdan bor bo\'lmaydi va yo\'qolib ketmaydi, u faqat bir turdan boshqa turga aylanadi.',
      points: [
        'Inson tanasi ovqatdan olgan kimyoviy energiyani harakat va issiqlik energiyasiga aylantiradi.',
        'Avtomobil dvigateli yoqilg\'i energiyasini mexanik harakatga aylantiradi.',
        'Elektr chirog\'i elektr energiyasini yorug\'lik va issiqlikka o\'tkazadi.',
        'Energiya olishimiz mumkin bo\'lgan tabiat zaxiralari energiya manbalari deyiladi.'
      ],
      tip: 'O\'ylab ko\'ring: Sinf xonasidagi chiroq yonishi uchun energiya qayerdan kelgan?',
      svg: `
        <svg viewBox="0 0 360 240" class="slide-svg" aria-label="Energiya turlari">
          <defs>
            <radialGradient id="s1g" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fde047"/>
              <stop offset="100%" stop-color="#f59e0b"/>
            </radialGradient>
          </defs>
          <rect x="12" y="12" width="336" height="216" rx="22" fill="#0f2544" stroke="#38bdf8" stroke-opacity="0.3"/>
          <circle cx="180" cy="118" r="38" fill="url(#s1g)"/>
          <text x="180" y="124" text-anchor="middle" fill="#0f172a" font-weight="800" font-size="14">ENERGIYA</text>
          <g stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="5 4">
            <line x1="142" y1="95" x2="86" y2="58"/>
            <line x1="218" y1="95" x2="274" y2="58"/>
            <line x1="142" y1="142" x2="86" y2="180"/>
            <line x1="218" y1="142" x2="274" y2="180"/>
          </g>
          <rect x="26" y="34" width="110" height="40" rx="12" fill="#1e3a5f" stroke="#38bdf8"/>
          <text x="81" y="59" text-anchor="middle" fill="#e0f2fe" font-size="12" font-weight="700">⚡ Elektr</text>
          <rect x="224" y="34" width="110" height="40" rx="12" fill="#1e3a5f" stroke="#fb923c"/>
          <text x="279" y="59" text-anchor="middle" fill="#ffedd5" font-size="12" font-weight="700">🔥 Issiqlik</text>
          <rect x="26" y="164" width="110" height="40" rx="12" fill="#1e3a5f" stroke="#4ade80"/>
          <text x="81" y="189" text-anchor="middle" fill="#dcfce7" font-size="12" font-weight="700">🏃 Harakat</text>
          <rect x="224" y="164" width="110" height="40" rx="12" fill="#1e3a5f" stroke="#fde047"/>
          <text x="279" y="189" text-anchor="middle" fill="#fef9c3" font-size="12" font-weight="700">💡 Yorug'lik</text>
        </svg>`
    },
    {
      id: 2,
      badge: '2-Bo\'lim • Bosh manba',
      title: 'Quyosh — Yerning bosh energiya manbayi',
      subtitle: 'Tabiatdagi deyarli barcha jarayonlar Quyoshdan boshlanadi',
      lead: 'Yer yuzidagi tirik organizmlar, shamollar, suv aylanishi va hatto qazilma yoqilg\'ilar ham aslida Quyosh energiyasi tufayli paydo bo\'lgan.',
      points: [
        'Yashil o\'simliklar Quyosh nuri yordamida fotosintez qilib organik modda (oziq) yaratadi.',
        'Quyosh Yer yuzini turlicha qizdirishi natijasida havo harakatlanadi va shamol hosil bo\'ladi.',
        'Quyosh issiqligi dengiz va daryo suvlarini bug\'lantiradi — natijada bulut, yomg\'ir va daryo oqimi yuzaga keladi.',
        'Millionlab yillar oldin Quyosh energiyasini yutgan o\'simliklar esa ko\'mir, neft va gazga aylangan.'
      ],
      tip: 'Muhim fakt: Quyoshdan Yerga bir soatda keladigan energiya butun insoniyatning bir yillik ehtiyojidan ko\'p!',
      svg: `
        <svg viewBox="0 0 360 240" class="slide-svg" aria-label="Quyosh energiyasi va tabiat">
          <rect x="12" y="12" width="336" height="216" rx="22" fill="#0b2239"/>
          <circle cx="80" cy="68" r="32" fill="#fbbf24"/>
          <circle cx="80" cy="68" r="44" fill="#fbbf24" fill-opacity="0.18"/>
          <path d="M115 74 L175 104" stroke="#fde047" stroke-width="3" stroke-dasharray="6 4"/>
          <path d="M108 92 L145 162" stroke="#fde047" stroke-width="3" stroke-dasharray="6 4"/>
          <path d="M120 58 L250 58" stroke="#fde047" stroke-width="3" stroke-dasharray="6 4"/>
          <rect x="242" y="38" width="90" height="40" rx="10" fill="#164e63" stroke="#22d3ee"/>
          <text x="287" y="62" text-anchor="middle" fill="#cffafe" font-size="12" font-weight="700">💨 Shamol</text>
          <rect x="172" y="96" width="155" height="42" rx="10" fill="#14532d" stroke="#4ade80"/>
          <text x="249" y="121" text-anchor="middle" fill="#dcfce7" font-size="12" font-weight="700">🌱 Fotosintez & Oziq</text>
          <rect x="115" y="160" width="212" height="44" rx="10" fill="#1e3a8a" stroke="#60a5fa"/>
          <text x="221" y="186" text-anchor="middle" fill="#dbeafe" font-size="12" font-weight="700">🌧️ Bug'lanish va Suv aylanishi</text>
        </svg>`
    },
    {
      id: 3,
      badge: '3-Bo\'lim • Tasnif',
      title: 'Energiya manbalarining 2 katta guruhi',
      subtitle: 'Qayta tiklanadigan va Qayta tiklanmaydigan manbalar',
      lead: 'Insoniyat foydalanadigan barcha energiya manbalari tugab qolishi yoki doimiy tiklanishiga ko\'ra ikki asosiy guruhga bo\'linadi.',
      points: [
        'Qayta tiklanadigan (Yashil): Tabiatda doimiy tiklanib turadi, tugamaydi va atrof-muhitni kam ifloslantiradi (Quyosh, Shamol, Suv, Geotermal, Biomassa).',
        'Qayta tiklanmaydigan (Qazilma): Yer ostida millionlab yillarda shakllangan, zaxirasi cheklangan (Ko\'mir, Neft, Tabiiy gaz, Uran).',
        'Qayta tiklanmaydigan manbalar bir marta yoqilgandan keyin qayta tiklanmaydi.',
        'Bugungi kunda butun dunyo "yashil energiya" ulushini oshirishga harakat qilmoqda.'
      ],
      tip: 'Eslab qoling: Suv, shamol va quyosh — tugamaydigan; ko\'mir, neft va gaz — tugaydigan manbalar!',
      svg: `
        <svg viewBox="0 0 360 240" class="slide-svg" aria-label="Ikki guruh taqqoslash">
          <rect x="12" y="12" width="160" height="216" rx="18" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
          <text x="92" y="42" text-anchor="middle" fill="#6ee7b7" font-size="13" font-weight="800">♻️ TIKLANADIGAN</text>
          <text x="92" y="76" text-anchor="middle" fill="#ecfdf5" font-size="13">☀️ Quyosh nuri</text>
          <text x="92" y="106" text-anchor="middle" fill="#ecfdf5" font-size="13">💨 Shamol kuchi</text>
          <text x="92" y="136" text-anchor="middle" fill="#ecfdf5" font-size="13">💧 Daryo suvi</text>
          <text x="92" y="166" text-anchor="middle" fill="#ecfdf5" font-size="13">🌋 Geotermal</text>
          <text x="92" y="196" text-anchor="middle" fill="#ecfdf5" font-size="13">🌿 Biomassa</text>

          <rect x="188" y="12" width="160" height="216" rx="18" fill="#451a03" stroke="#fb923c" stroke-width="2"/>
          <text x="268" y="42" text-anchor="middle" fill="#fdba74" font-size="13" font-weight="800">⛏️ TIKLANMAYDIGAN</text>
          <text x="268" y="80" text-anchor="middle" fill="#fff7ed" font-size="13">🪨 Toshko'mir</text>
          <text x="268" y="116" text-anchor="middle" fill="#fff7ed" font-size="13">🛢️ Neft</text>
          <text x="268" y="152" text-anchor="middle" fill="#fff7ed" font-size="13">🔥 Tabiiy gaz</text>
          <text x="268" y="188" text-anchor="middle" fill="#fff7ed" font-size="13">⚛️ Uran (Atom)</text>
        </svg>`
    },
    {
      id: 4,
      badge: '4-Bo\'lim • Quyosh',
      title: 'Quyosh energiyasi va Quyosh panellari',
      subtitle: 'Yorug\'lik nuridan toza elektr va issiqlik olish',
      lead: 'Quyosh batareyalari (fotoelektr panellar) Quyosh nurini shovqinsiz va tutunsiz tarzda to\'g\'ridan-to\'g\'ri elektr energiyasiga aylantiradi.',
      points: [
        'Quyosh panellari kremniydan tayyorlangan fotoelementlardan iborat.',
        'Quyosh kollektorlari esa suvni isitish uchun xizmat qiladi (issiq suv ta\'minoti).',
        'O\'zbekiston yilning ~300 kuni quyoshli bo\'lgani uchun QES (Quyosh elektr stansiyalari) qurish uchun juda qulay!',
        'Navoiy, Samarqand, Jizzax va Surxondaryoda yirik quyosh stansiyalari ishlamoqda.'
      ],
      tip: 'Afzalligi: Havo ifloslanmaydi. Kamchiligi: Tunda va qalin bulutli kunlarda elektr ishlab chiqarish kamayadi.',
      svg: `
        <svg viewBox="0 0 360 240" class="slide-svg" aria-label="Quyosh paneli ishlashi">
          <rect x="12" y="12" width="336" height="216" rx="22" fill="#0f2342"/>
          <circle cx="64" cy="58" r="26" fill="#fbbf24"/>
          <line x1="94" y1="74" x2="155" y2="118" stroke="#fde047" stroke-width="3" stroke-dasharray="5 4"/>
          <line x1="86" y1="88" x2="138" y2="132" stroke="#fde047" stroke-width="3" stroke-dasharray="5 4"/>
          <polygon points="115,148 225,112 248,162 138,198" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2.5"/>
          <line x1="152" y1="136" x2="175" y2="186" stroke="#93c5fd" stroke-opacity="0.6"/>
          <line x1="188" y1="124" x2="211" y2="174" stroke="#93c5fd" stroke-opacity="0.6"/>
          <line x1="126" y1="173" x2="236" y2="137" stroke="#93c5fd" stroke-opacity="0.6"/>
          <path d="M238 152 L284 152" stroke="#34d399" stroke-width="4"/>
          <rect x="282" y="126" width="52" height="52" rx="12" fill="#065f46" stroke="#34d399" stroke-width="2"/>
          <text x="308" y="159" text-anchor="middle" fill="#fde047" font-size="22">⚡</text>
          <text x="308" y="196" text-anchor="middle" fill="#a7f3d0" font-size="11" font-weight="700">Elektr</text>
        </svg>`
    },
    {
      id: 5,
      badge: '5-Bo\'lim • Shamol',
      title: 'Shamol energiyasi — havo oqimidan elektr',
      subtitle: 'Shamol parraklari harakat energiyasini elektrga aylantiradi',
      lead: 'Shamol generatori (shamol turbinasi) baland minoraga o\'rnatilgan ulkan parraklar yordamida shamol kuchini ushlab, elektr toki ishlab chiqaradi.',
      points: [
        'Harakatlanayotgan havo (shamol) parraklarni aylantiradi.',
        'Parraklarning aylanishi (mexanik energiya) minora ichidagi generatorni harakatga keltiradi.',
        'Generator mexanik energiyani elektr energiyasiga aylantiradi.',
        'O\'zbekistonning Navoiy (Tomdi) va Qoraqalpog\'iston hududlarida yirik shamol stansiyalari barpo etilmoqda.'
      ],
      tip: 'Shamol generatori ishlaganda hech qanday zararli gaz chiqmaydi va yonilg\'i sarflanmaydi!',
      svg: `
        <svg viewBox="0 0 360 240" class="slide-svg" aria-label="Shamol turbinasi">
          <rect x="12" y="12" width="336" height="216" rx="22" fill="#0c243c"/>
          <path d="M35 80 Q75 68 108 82" stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M28 106 Q70 94 102 108" stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round"/>
          <rect x="174" y="102" width="12" height="106" rx="4" fill="#cbd5e1"/>
          <path d="M180 100 L166 40 L185 40 Z" fill="#f8fafc"/>
          <path d="M180 100 L232 128 L222 143 Z" fill="#e2e8f0"/>
          <path d="M180 100 L126 132 L136 146 Z" fill="#cbd5e1"/>
          <circle cx="180" cy="100" r="9" fill="#38bdf8"/>
          <rect x="242" y="156" width="90" height="44" rx="10" fill="#1e3a5f" stroke="#38bdf8"/>
          <text x="287" y="182" text-anchor="middle" fill="#e0f2fe" font-size="12" font-weight="700">⚡ Generator</text>
        </svg>`
    },
    {
      id: 6,
      badge: '6-Bo\'lim • Suv',
      title: 'Suv energiyasi va Gidroelektr stansiyalar (GES)',
      subtitle: 'Oqayotgan suv kuchi asrlar davomida insonlarga xizmat qilgan',
      lead: 'Baland to\'g\'ondan kuch bilan tushayotgan daryo suvi gidroturbinani aylantiradi va Gidroelektr stansiyalarda (GES) arzon hamda toza elektr toki olinadi.',
      points: [
        'Suv to\'g\'oni daryo suvini to\'plab, katta bosim (potensial energiya) hosil qiladi.',
        'Pastga tushayotgan suv oqimi turbinaning parraklarini tez aylantiradi.',
        'Turbina generatorni aylantirib, elektr energiyasi ishlab chiqaradi.',
        'O\'zbekistondagi mashhur GESlar: Chorvoq GES, Farhod GES, To\'palang GES.'
      ],
      tip: 'Qiziq fakt: Qadimda suv charxpalaklari ham suv oqimi kuchi bilan don tortish va yer sug\'orishda ishlatilgan!',
      svg: `
        <svg viewBox="0 0 360 240" class="slide-svg" aria-label="GES ishlashi">
          <rect x="12" y="12" width="336" height="216" rx="22" fill="#0b223d"/>
          <rect x="24" y="68" width="110" height="90" fill="#0284c7" fill-opacity="0.75"/>
          <polygon points="124,52 178,52 204,200 124,200" fill="#64748b"/>
          <path d="M168 122 Q205 135 215 178" stroke="#38bdf8" stroke-width="10" fill="none" stroke-linecap="round"/>
          <circle cx="218" cy="182" r="18" fill="#fbbf24" stroke="#f8fafc" stroke-width="3"/>
          <rect x="200" y="198" width="132" height="24" rx="8" fill="#0ea5e9" fill-opacity="0.5"/>
          <rect x="248" y="88" width="84" height="46" rx="10" fill="#065f46" stroke="#34d399"/>
          <text x="290" y="116" text-anchor="middle" fill="#ecfdf5" font-size="13" font-weight="700">⚡ GES Toki</text>
          <text x="78" y="115" text-anchor="middle" fill="#e0f2fe" font-size="12" font-weight="700">Suv ombori</text>
        </svg>`
    },
    {
      id: 7,
      badge: '7-Bo\'lim • Yer va Biomassa',
      title: 'Geotermal va Biomassa energiyasi',
      subtitle: 'Yer qa\'ri issiqligi va tirik tabiat qoldiqlaridan energiya',
      lead: 'Quyosh, shamol va suvdan tashqari Yerning ichki issiqligi (geotermal) hamda o\'simlik va organik chiqindilar (biomassa) ham muhim qayta tiklanadigan manbalardir.',
      points: [
        'Geotermal energiya ("geo" — Yer, "termo" — issiqlik): Yer ostidagi qaynoq suv va bug\' yordamida uylar isitiladi va elektr olinadi.',
        'Islandiya kabi mamlakatlarda uylarning katta qismi geotermal issiqlik bilan isitiladi.',
        'Biomassa — o\'tin, somon, daraxt qipig\'i va hayvonot chiqindilari kabi organik materiallardir.',
        'Biomassa maxsus qurilmalarda qayta ishlanib, biogaz va issiqlik olinadi.'
      ],
      tip: 'Diqqat: O\'rmonlarni kesib o\'rniga yangi daraxt ekilmasa, o\'tin zaxirasi ham kamayib ketishi mumkin!',
      svg: `
        <svg viewBox="0 0 360 240" class="slide-svg" aria-label="Geotermal va biomassa">
          <rect x="12" y="12" width="160" height="216" rx="18" fill="#3b1616" stroke="#f87171"/>
          <text x="92" y="42" text-anchor="middle" fill="#fecaca" font-size="13" font-weight="800">🌋 GEOTERMAL</text>
          <path d="M40 165 L92 100 L144 165 Z" fill="#7f1d1d"/>
          <path d="M84 100 Q78 72 95 62 Q105 78 96 100" fill="#fb923c"/>
          <text x="92" y="194" text-anchor="middle" fill="#fee2e2" font-size="11.5">Yer qa'ri issiqligi</text>

          <rect x="188" y="12" width="160" height="216" rx="18" fill="#133a24" stroke="#4ade80"/>
          <text x="268" y="42" text-anchor="middle" fill="#bbf7d0" font-size="13" font-weight="800">🌿 BIOMASSA</text>
          <circle cx="268" cy="118" r="34" fill="#166534"/>
          <text x="268" y="128" text-anchor="middle" font-size="30">🌱</text>
          <text x="268" y="194" text-anchor="middle" fill="#dcfce7" font-size="11.5">Biogaz va organik yoqilg'i</text>
        </svg>`
    },
    {
      id: 8,
      badge: '8-Bo\'lim • Qazilma yoqilg\'ilar',
      title: 'Ko\'mir, Neft va Tabiiy gaz',
      subtitle: 'Yer ostida millionlab yillarda hosil bo\'lgan tugaydigan boyliklar',
      lead: 'Qazilma yoqilg\'ilar qadimgi o\'simlik va dengiz jonzotlari qoldiqlaridan yer ostida yuqori bosim va issiqlik ta\'sirida millionlab yillar davomida hosil bo\'lgan.',
      points: [
        'Toshko\'mir — qattiq qazilma yoqilg\'i, asosan Issiqlik elektr stansiyalarida (IES) va sanoatda yoqiladi.',
        'Neft — suyuq "qora oltin", undan benzin, dizel yoqilg\'isi, kerosin va plastmassalar olinadi.',
        'Tabiiy gaz — asosan metan gazidan iborat bo\'lib, uylarni isitish, ovqat pishirish va IESlarda ishlatiladi.',
        'Ularning zaxirasi cheklangan: bir marta sarflansa, inson umri davomida qayta hosil bo\'lmaydi!'
      ],
      tip: 'O\'zbekistonda tabiiy gaz, neft va ko\'mir (Angren) konlari mavjud, shu bois ularni tejamkor ishlatish shart.',
      svg: `
        <svg viewBox="0 0 360 240" class="slide-svg" aria-label="Qazilma yoqilg'ilar qatlamlari">
          <rect x="12" y="12" width="336" height="216" rx="22" fill="#1e293b"/>
          <rect x="24" y="28" width="312" height="32" rx="8" fill="#15803d"/>
          <text x="180" y="49" text-anchor="middle" fill="#dcfce7" font-size="12" font-weight="700">Yer yuzasi (Tuproq va o'simliklar)</text>
          <rect x="24" y="70" width="312" height="44" rx="8" fill="#334155"/>
          <text x="180" y="97" text-anchor="middle" fill="#f1f5f9" font-size="13" font-weight="700">🪨 Toshko'mir qatlami (Qadimgi o'simliklardan)</text>
          <rect x="24" y="122" width="312" height="44" rx="8" fill="#0f172a" stroke="#fbbf24" stroke-opacity="0.4"/>
          <text x="180" y="149" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="700">🛢️ Neft (Suyuq qora oltin)</text>
          <rect x="24" y="174" width="312" height="40" rx="8" fill="#7c2d12"/>
          <text x="180" y="199" text-anchor="middle" fill="#fed7aa" font-size="13" font-weight="700">🔥 Tabiiy gaz (Metan)</text>
        </svg>`
    },
    {
      id: 9,
      badge: '9-Bo\'lim • IES va AES',
      title: 'Issiqlik (IES) va Atom (AES) elektr stansiyalari',
      subtitle: 'Issiqlik bug\' hosil qiladi, bug\' esa turbinani aylantiradi',
      lead: 'Dunyoda elektr energiyasining katta qismi bug\' turbinalari orqali olinadi: faqat suvni qizdirish uchun ishlatiladigan manba turlicha bo\'ladi.',
      points: [
        'IES (Issiqlik elektr stansiyasi): Ko\'mir, gaz yoki mazut yoqilib suv qaynatiladi → bug\' turbinani aylantiradi → elektr olinadi.',
        'AES (Atom elektr stansiyasi): Uran atomlarining yadrosi bo\'linganda ulkan issiqlik ajraladi va bug\' hosil qiladi.',
        'AES atmosferaga tutun va karbonat angidrid chiqarmaydi, ammo radioaktiv chiqindilarni juda xavfsiz saqlashni talab qiladi.',
        'Uran ham yer ostidan qazib olinadigan qayta tiklanmaydigan manbadir.'
      ],
      tip: 'Eslab qoling: IESda yoqilg\'i yonadi, AESda esa uran atomi yadrosi bo\'linadi!',
      svg: `
        <svg viewBox="0 0 360 240" class="slide-svg" aria-label="IES va AES zanjiri">
          <rect x="12" y="12" width="336" height="216" rx="22" fill="#172554"/>
          <rect x="26" y="82" width="84" height="76" rx="12" fill="#9a3412" stroke="#fdba74"/>
          <text x="68" y="114" text-anchor="middle" fill="#fff7ed" font-size="12" font-weight="700">🔥 Yoqilg'i</text>
          <text x="68" y="134" text-anchor="middle" fill="#fed7aa" font-size="11">yoki ⚛️ Uran</text>
          <path d="M114 120 L138 120" stroke="#fde047" stroke-width="3"/>
          <rect x="140" y="82" width="84" height="76" rx="12" fill="#0369a1" stroke="#7dd3fc"/>
          <text x="182" y="114" text-anchor="middle" fill="#f0f9ff" font-size="12" font-weight="700">💨 Bug'</text>
          <text x="182" y="134" text-anchor="middle" fill="#bae6fd" font-size="11">va Turbina</text>
          <path d="M228 120 L252 120" stroke="#fde047" stroke-width="3"/>
          <rect x="254" y="82" width="80" height="76" rx="12" fill="#065f46" stroke="#34d399"/>
          <text x="294" y="118" text-anchor="middle" fill="#ecfdf5" font-size="15" font-weight="800">⚡ Elektr</text>
          <text x="180" y="46" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">Issiqlik → Mexanik → Elektr energiyasi</text>
        </svg>`
    },
    {
      id: 10,
      badge: '10-Bo\'lim • Ekologiya',
      title: 'Energiya manbalari va Atrof-muhit',
      subtitle: 'Nega dunyo "yashil energiya"ga o\'tmoqda?',
      lead: 'Ko\'mir, neft va gaz kabi qazilma yoqilg\'ilar yoqilganda atmosferaga ko\'p miqdorda karbonat angidrid (CO₂) va zararli tutunlar ajralib chiqadi.',
      points: [
        'Atmosferada CO₂ ning ortishi Issiqxona effektini kuchaytirib, Yer iqlimining isishiga olib keladi.',
        'Global isish muzliklarning erishi, qurg\'oqchilik va ob-havo o\'zgarishlariga sabab bo\'ladi.',
        'Zavod va avtomobillar tutuni shaharlar havosini ifloslantirib, inson salomatligiga zarar yetkazadi.',
        'Quyosh, shamol va suv energiyasi esa tabiatni asrash va toza havo uchun eng yaxshi yechimdir.'
      ],
      tip: 'Savol: Qaysi yoqilg\'i yoqilganda eng ko\'p tutun va kul chiqadi? (Albatta, toshko\'mir!)',
      svg: `
        <svg viewBox="0 0 360 240" class="slide-svg" aria-label="Ekologiya taqqoslash">
          <rect x="12" y="12" width="160" height="216" rx="18" fill="#3f1d1d" stroke="#ef4444"/>
          <text x="92" y="46" text-anchor="middle" fill="#fca5a5" font-size="13" font-weight="800">🏭 TUTUN VA CO₂</text>
          <text x="92" y="106" text-anchor="middle" font-size="42">🌫️</text>
          <text x="92" y="156" text-anchor="middle" fill="#fee2e2" font-size="12">Issiqxona effekti</text>
          <text x="92" y="176" text-anchor="middle" fill="#fecaca" font-size="12">va iqlim isishi</text>

          <rect x="188" y="12" width="160" height="216" rx="18" fill="#064e3b" stroke="#10b981"/>
          <text x="268" y="46" text-anchor="middle" fill="#6ee7b7" font-size="13" font-weight="800">🌍 YASHIL ENERGIYA</text>
          <text x="268" y="106" text-anchor="middle" font-size="42">🌿</text>
          <text x="268" y="156" text-anchor="middle" fill="#d1fae5" font-size="12">Toza havo va</text>
          <text x="268" y="176" text-anchor="middle" fill="#a7f3d0" font-size="12">sog'lom sayyora</text>
        </svg>`
    },
    {
      id: 11,
      badge: '11-Bo\'lim • Tejamkorlik',
      title: 'Energiyani tejash — har birimizning qo\'limizda!',
      subtitle: 'Kundalik odatlarimiz orqali tabiat va elektrni asraymiz',
      lead: 'Eng arzon va eng toza energiya — bu tejab qolingan energiyadir. Kichik odatlar katta natija beradi!',
      points: [
        'Xonadan chiqayotganda chiroqni o\'chirish va kunduzi tabiiy quyosh yorug\'ligidan foydalanish.',
        'Oddiy cho\'g\'lanma lampalar o\'rniga energiyani 8–10 barobar kam sarflaydigan LED lampalar ishlatish.',
        'Telefon zaryadlangandan so\'ng zaryadlagichni rozetkadan sug\'urib qo\'yish.',
        'Qishda issiqlik chiqib ketmasligi uchun eshik va derazalarni zich yopish, yaqin joylarga piyoda yoki velosipedda borish.'
      ],
      tip: '6-"A" qoidasi: "Chiroqni o\'chir — tabiatni asra!"',
      svg: `
        <svg viewBox="0 0 360 240" class="slide-svg" aria-label="Energiyani tejash">
          <rect x="12" y="12" width="336" height="216" rx="22" fill="#0f293a"/>
          <rect x="30" y="34" width="142" height="78" rx="14" fill="#1e3a5f" stroke="#fbbf24"/>
          <text x="101" y="68" text-anchor="middle" fill="#fde047" font-size="13" font-weight="700">💡 LED Lampa</text>
          <text x="101" y="90" text-anchor="middle" fill="#cbd5e1" font-size="11.5">8-10x tejamkor</text>

          <rect x="188" y="34" width="142" height="78" rx="14" fill="#1e3a5f" stroke="#34d399"/>
          <text x="259" y="68" text-anchor="middle" fill="#6ee7b7" font-size="13" font-weight="700">🔌 Rozetkadan uz</text>
          <text x="259" y="90" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Ortiqcha sarf yo'q</text>

          <rect x="30" y="128" width="142" height="78" rx="14" fill="#1e3a5f" stroke="#38bdf8"/>
          <text x="101" y="162" text-anchor="middle" fill="#7dd3fc" font-size="13" font-weight="700">🚲 Velosiped</text>
          <text x="101" y="184" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Benzinsiz harakat</text>

          <rect x="188" y="128" width="142" height="78" rx="14" fill="#1e3a5f" stroke="#fb923c"/>
          <text x="259" y="162" text-anchor="middle" fill="#fdba74" font-size="13" font-weight="700">🏠 Issiqlikni saqla</text>
          <text x="259" y="184" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Derazani zich yop</text>
        </svg>`
    },
    {
      id: 12,
      badge: '12-Bo\'lim • Xulosa',
      title: 'Dars yakuni va Bellashuvga tayyorgarlik!',
      subtitle: 'Endi bilimlarimizni qiziqarli o\'yinlarda sinab ko\'ramiz!',
      lead: 'Bugun biz energiya manbalari, ularning qayta tiklanadigan va tiklanmaydigan turlari, elektr stansiyalari hamda energiyani tejash usullarini o\'rgandik.',
      points: [
        'Bosh manba — Quyosh. U fotosintez, shamol va suv aylanishini harakatga keltiradi.',
        'Tiklanadigan: Quyosh, Shamol, Suv, Geotermal, Biomassa.',
        'Tiklanmaydigan: Ko\'mir, Neft, Tabiiy gaz, Uran.',
        'O\'yinlar boshlanmoqda: 1-O\'yinda 100 dan 700 ballgacha Baraban aylantiramiz, 2-O\'yinda esa 30 ta savol-javob bellashuvini o\'tkazamiz!'
      ],
      tip: 'Tayyor bo\'lsangiz, pastdagi "1-O\'yin: Barabanga O\'tish" tugmasini bosing!',
      isFinal: true,
      svg: `
        <svg viewBox="0 0 360 240" class="slide-svg" aria-label="Bellashuvga tayyorgarlik">
          <rect x="12" y="12" width="336" height="216" rx="22" fill="#172554" stroke="#fbbf24" stroke-width="2"/>
          <text x="180" y="70" text-anchor="middle" font-size="44">🏆</text>
          <text x="180" y="114" text-anchor="middle" fill="#fde047" font-size="18" font-weight="800">6-"A" BELLASHUVGA TAYYOR!</text>
          <text x="180" y="146" text-anchor="middle" fill="#e2e8f0" font-size="13">🎡 1-O'yin: Baraban Random (100–700 ball)</text>
          <text x="180" y="172" text-anchor="middle" fill="#e2e8f0" font-size="13">🎯 2-O'yin: 30 ta Savol-Javob</text>
          <text x="180" y="198" text-anchor="middle" fill="#93c5fd" font-size="13">♻️ Saralash va 🔗 Energiya Juftliklari</text>
        </svg>`
    }
  ];
});
