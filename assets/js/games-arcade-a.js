(function (root) {
  'use strict';

  const { shuffle, createArcadeSummary } = root.GamesRegistry || {};

  function createGamesA(ctx) {
    const { Sound, addScore, switchTurn, launchConfetti, getTeamName, goHomeGrid } = ctx;

    function complete(container, gameId, { emoji, title, subtitle, points }) {
      const teamName = getTeamName();
      if (points > 0) addScore(points);
      Sound.victory();
      launchConfetti(60);
      createArcadeSummary(container, {
        emoji,
        title,
        subtitle,
        pointsEarned: points,
        teamName,
        onReplay: () => {
          Sound.click();
          GAMES_A[gameId](container);
        },
        onBack: () => {
          Sound.click();
          goHomeGrid();
        }
      });
      switchTurn();
    }

    // 5-O'YIN: HA / YO'Q BLITS MARAFONI
    function runBlitzTF(container) {
      const items = shuffle([
        { text: 'Quyosh — Yerdagi barcha tabiiy jarayonlarning bosh energiya manbayidir.', ans: true, note: 'Ha, hatto shamol va suv aylanishi ham Quyoshdan boshlanadi.' },
        { text: 'Toshko\'mir qayta tiklanadigan yashil energiya manbayiga kiradi.', ans: false, note: 'Yo\'q! Ko\'mir millionlab yilda shakllangan tugaydigan yoqilg\'i.' },
        { text: 'LED lampalar oddiy cho\'g\'lanma lampadan 8–10 barobar kam elektr sarflaydi.', ans: true, note: 'Ha! LED eng tejamkor yoritish texnologiyasidir.' },
        { text: 'GESlarda elektr toki olish uchun shamol parraklari ishlatiladi.', ans: false, note: 'Yo\'q, GESlarda oqayotgan suv kuchi gidroturbinani aylantiradi.' },
        { text: 'Neft — "qora oltin" deb ataladigan suyuq qazilma boylikdir.', ans: true, note: 'To\'g\'ri! Undan benzin, dizel va plastmassalar olinadi.' },
        { text: 'Shamol generatori ishlaganda havoga ko\'p miqdorda tutun chiqaradi.', ans: false, note: 'Yo\'q! Shamol turbinasi hech qanday tutun chiqarmaydi.' },
        { text: 'Geotermal energiya Yer qa\'ridagi issiqlikdan olinadi.', ans: true, note: 'Ha, "geo" — Yer, "termo" — issiqlik demakdir.' },
        { text: 'Tabiiy gazning asosiy tarkibi metan gazidan iborat.', ans: true, note: 'To\'g\'ri! Metan uylarni isitish va pishirishda ishlatiladi.' },
        { text: 'Quyosh panellari kechasi ham xuddi kunduzgidek maksimal elektr beradi.', ans: false, note: 'Yo\'q, tunda quyosh nuri bo\'lmagani uchun elektr ishlab chiqarilmaydi.' },
        { text: 'Energiya yo\'qdan bor bo\'lmaydi va yo\'qolib ketmaydi, faqat bir turdan boshqasiga aylanadi.', ans: true, note: 'Bu energiyaning saqlanish qonunidir!' },
        { text: 'Atom elektr stansiyalarida (AES) asosiy yoqilg\'i sifatida uran ishlatiladi.', ans: true, note: 'To\'g\'ri! Uran yadrosi bo\'linishidan ulkan issiqlik olinadi.' },
        { text: 'Zaryadlagichni bo\'sh holda rozetkada qoldirish energiyani tejaydi.', ans: false, note: 'Yo\'q! Bo\'sh zaryadlagich ham elektr sarflayveradi.' }
      ]);

      let idx = 0;
      let score = 0;
      let streak = 0;
      let timeLeft = 60;
      let timerId = null;

      function cleanup() {
        clearInterval(timerId);
        timerId = null;
      }

      function render() {
        if (idx >= items.length || timeLeft <= 0) {
          cleanup();
          complete(container, 'blitz-tf', {
            emoji: '⚡',
            title: 'Blits Marafoni Yakunlandi!',
            subtitle: `${items.length} ta savoldan blits bosqichi tugadi. Yig'ilgan jami ball jamoangizga qo'shildi!`,
            points: score
          });
          return;
        }

        const q = items[idx];
        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill pill-points">⚡ ${idx + 1} / ${items.length}</span>
              <span class="pill pill-type">⏱ ${timeLeft}s</span>
              <span class="pill pill-tag">🔥 Seriya: ${streak} | Ball: ${score}</span>
            </div>
            <h3 class="challenge-prompt" style="text-align:center;margin:22px 0;">${q.text}</h3>
            <div class="tf-grid">
              <button type="button" class="tf-btn" data-val="true">✅ HA (TO'G'RI)</button>
              <button type="button" class="tf-btn" data-val="false">❌ YO'Q (NOTO'G'RI)</button>
            </div>
            <div class="sort-feedback-line" id="blitzFb" style="text-align:center;"></div>
          </div>
        `;

        container.querySelectorAll('.tf-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const pick = btn.dataset.val === 'true';
            const ok = pick === q.ans;
            container.querySelectorAll('.tf-btn').forEach((b) => { b.disabled = true; });
            const fb = container.querySelector('#blitzFb');
            if (ok) {
              streak += 1;
              const pts = 40 + (streak - 1) * 10;
              score += pts;
              Sound.correct();
              fb.style.color = '#34d399';
              fb.textContent = `✅ +${pts} ball! ${q.note}`;
            } else {
              streak = 0;
              Sound.wrong();
              fb.style.color = '#fb7185';
              fb.textContent = `❌ Xato! ${q.note}`;
            }
            idx += 1;
            setTimeout(() => {
              if (container.isConnected) render();
              else cleanup();
            }, 950);
          });
        });
      }

      timerId = setInterval(() => {
        if (!container.isConnected) {
          cleanup();
          return;
        }
        timeLeft -= 1;
        const badge = container.querySelector('.pill-type');
        if (badge) badge.textContent = `⏱ ${timeLeft}s`;
        if (timeLeft <= 0) render();
      }, 1000);

      render();
    }

    // 6-O'YIN: QUYOSH PANELI BURCHAK SIMULYATORI
    function runSolarAngle(container) {
      const stages = [
        { label: 'Ertalab (08:30) — Quyosh pastda', sunAngle: 25, idealPanel: 65 },
        { label: 'Tushdan oldin (10:45) — Quyosh ko\'tarilmoqda', sunAngle: 55, idealPanel: 35 },
        { label: 'Qiyom (13:00) — Quyosh tik tepada', sunAngle: 82, idealPanel: 8 },
        { label: 'Kechga yaqin (16:45) — Quyosh botmoqda', sunAngle: 30, idealPanel: 60 }
      ];
      let idx = 0;
      let totalScore = 0;

      function calcEfficiency(panelDeg, idealDeg) {
        const diff = Math.abs(panelDeg - idealDeg);
        return Math.max(10, Math.round(100 - diff * 1.4));
      }

      function renderStage() {
        if (idx >= stages.length) {
          complete(container, 'solar-angle', {
            emoji: '☀️',
            title: 'Quyosh Muhandisligi Yakunlandi!',
            subtitle: 'Quyosh panelini nurga tik qilib burish orqali maksimal elektr energiyasi oldingiz!',
            points: totalScore
          });
          return;
        }

        const st = stages[idx];
        let panelDeg = 45;

        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill pill-points">☀️ Bosqich ${idx + 1} / ${stages.length}</span>
              <span class="pill pill-type">${st.label}</span>
              <span class="pill pill-tag">Ball: ${totalScore}</span>
            </div>
            <p class="sub-instr">Slayder orqali quyosh panelining qiyalik burchagini (<strong>0°–90°</strong>) quyosh nuriga eng tik (optimal ~${st.idealPanel}° atrofida sir!) tushadigan qilib sozlang — lekin o'zingiz quvvat ko'rsatkichini kuzatib toping!</p>
            <div class="sim-stage-grid">
              <div class="sim-svg-box">
                <svg id="solarSimSvg" viewBox="0 0 320 200" style="width:100%;max-width:340px;">
                  <rect width="320" height="200" rx="16" fill="#091d36"/>
                  <line x1="16" y1="172" x2="304" y2="172" stroke="#334155" stroke-width="4"/>
                  <g id="simSunGroup"></g>
                  <g id="simPanelGroup" transform="translate(160, 160)"></g>
                </svg>
              </div>
              <div class="sim-controls-box">
                <div class="sim-metric">
                  <span>Panel burchagi:</span>
                  <strong id="panelAngleReadout">45°</strong>
                </div>
                <input type="range" id="solarSlider" min="0" max="90" value="45" class="sim-slider" />
                <div class="sim-metric" style="margin-top:14px;">
                  <span>Olinayotgan quvvat:</span>
                  <strong id="solarWattReadout" style="color:#fbbf24;">-- %</strong>
                </div>
                <div class="quiz30-progress-bar" style="margin-top:6px;">
                  <div class="quiz30-progress-fill" id="solarEffBar" style="width:50%"></div>
                </div>
                <button type="button" id="lockSolarBtn" class="btn btn-gold btn-lg" style="width:100%;margin-top:12px;">⚡ Shu burchakda qayd etish</button>
              </div>
            </div>
            <div class="sort-feedback-line" id="solarFb"></div>
          </div>
        `;

        // Remove hint from sub-instr so student discovers via Watt meter!
        container.querySelector('.sub-instr').innerHTML =
          'Slayderni surib quyosh nuriga eng qulay burchakni toping — <strong>Olinayotgan quvvat</strong> eng yuqoriga (90–100%) chiqqanda tugmani bosing!';

        const slider = container.querySelector('#solarSlider');
        const sunG = container.querySelector('#simSunGroup');
        const panelG = container.querySelector('#simPanelGroup');

        function drawSim() {
          panelDeg = Number(slider.value);
          const eff = calcEfficiency(panelDeg, st.idealPanel);
          container.querySelector('#panelAngleReadout').textContent = `${panelDeg}°`;
          container.querySelector('#solarWattReadout').textContent = `${eff * 10} Vt (${eff}%)`;
          container.querySelector('#solarEffBar').style.width = `${eff}%`;

          const sunRad = (st.sunAngle * Math.PI) / 180;
          const sx = 160 - 115 * Math.cos(sunRad);
          const sy = 155 - 115 * Math.sin(sunRad);
          sunG.innerHTML = `
            <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="18" fill="#fbbf24"/>
            <line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="160" y2="152" stroke="#fde047" stroke-width="2.5" stroke-dasharray="5 4"/>
          `;
          panelG.innerHTML = `
            <rect x="-5" y="-12" width="10" height="24" fill="#64748b"/>
            <g transform="rotate(${-panelDeg})">
              <rect x="-52" y="-16" width="104" height="12" rx="4" fill="#2563eb" stroke="#93c5fd" stroke-width="2"/>
            </g>
          `;
        }

        slider.addEventListener('input', drawSim);
        drawSim();

        container.querySelector('#lockSolarBtn').addEventListener('click', () => {
          const eff = calcEfficiency(panelDeg, st.idealPanel);
          let gained = 40;
          if (eff >= 92) gained = 125;
          else if (eff >= 80) gained = 90;
          totalScore += gained;
          Sound[eff >= 80 ? 'correct' : 'click']();
          const fb = container.querySelector('#solarFb');
          fb.style.color = eff >= 80 ? '#34d399' : '#fbbf24';
          fb.textContent = `⚡ Samaradorlik: ${eff}%! +${gained} ball (Optimal burchak: ${st.idealPanel}°)`;
          container.querySelector('#lockSolarBtn').disabled = true;
          slider.disabled = true;
          idx += 1;
          setTimeout(() => { if (container.isConnected) renderStage(); }, 1100);
        });
      }

      renderStage();
    }

    // 7-O'YIN: SHAMOL TURBINASI MUVOZANATI
    function runWindTurbine(container) {
      const rounds = [
        { zone: 'Tinch tong (2 m/s — Shamol juda sust)', speed: 2, best: 'idle', opts: [
          { id: 'idle', label: '⏸ Kutish rejimi (energiya sarflamay turish)' },
          { id: 'full', label: '🌀 Maksimal tezlikka majburlash' },
          { id: 'brake', label: '🛑 Favqulodda tormoz' }
        ], explain: 'Shamol 3 m/s dan past bo\'lganda parraklar aylanmaydi; kutish rejimi eng to\'g\'ri.' },
        { zone: 'Tomdi dashti (9 m/s — Ajoyib shamol!)', speed: 9, best: 'full', opts: [
          { id: 'idle', label: '⏸ Turbinani o\'chirib qo\'yish' },
          { id: 'full', label: '🌀 Optimal burchakda to\'liq elektr olish' },
          { id: 'brake', label: '🛑 Tormozni bosish' }
        ], explain: '8–12 m/s — shamol generatori uchun eng ideal va xavfsiz tezlik!' },
        { zone: 'Kuchli dovul! (29 m/s — Xavfli bo\'ron!)', speed: 29, best: 'brake', opts: [
          { id: 'full', label: '🌀 To\'liq ochib ko\'proq tok olishga urinish' },
          { id: 'brake', label: '🛑 Parraklarni yon burib himoya tormozini yoqish' },
          { id: 'idle', label: '⚡ Qo\'shimcha shamol qo\'shish' }
        ], explain: '25 m/s dan yuqori bo\'ronda turbina sinib ketmasligi uchun avtomatik to\'xtatiladi!' },
        { zone: 'Tog\' dovoni (14 m/s — Kuchli barqaror shamol)', speed: 14, best: 'pitch', opts: [
          { id: 'pitch', label: '🎛️ Parrak qiyaligini muvozanatlab barqaror elektr olish' },
          { id: 'brake', label: '🛑 Butunlay to\'xtatib qo\'yish' },
          { id: 'idle', label: '⏸ Kutish rejimiga olish' }
        ], explain: 'Kuchli shamolda parrak burchagini biroz rostlash generatorni qizishdan asraydi.' },
        { zone: 'Dengiz sohili (10 m/s — Doimiy shabada)', speed: 10, best: 'full', opts: [
          { id: 'brake', label: '🛑 To\'xtatish' },
          { id: 'full', label: '🌀 To\'liq quvvatda elektr ishlab chiqarish' },
          { id: 'idle', label: '⏸ O\'chirish' }
        ], explain: 'Dengiz bo\'yida shamol doimiy va tekis esgani uchun dengiz turbinalari juda samarali!' }
      ];

      let idx = 0;
      let score = 0;

      function render() {
        if (idx >= rounds.length) {
          complete(container, 'wind-turbine', {
            emoji: '💨',
            title: 'Shamol Stansiyasi Muvaffaqiyatli Boshqarildi!',
            subtitle: 'Barcha shamol zonalarida turbinani xavfsiz va unumli boshqardingiz.',
            points: score
          });
          return;
        }
        const r = rounds[idx];
        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill pill-points">💨 Hudud ${idx + 1} / ${rounds.length}</span>
              <span class="pill pill-type">Shamol tezligi: ${r.speed} m/s</span>
              <span class="pill pill-tag">Ball: ${score}</span>
            </div>
            <h3 class="challenge-prompt">${r.zone}</h3>
            <div class="order-list">
              ${r.opts.map((o) => `<button type="button" class="option-btn wind-opt" data-id="${o.id}">${o.label}</button>`).join('')}
            </div>
            <div class="sort-feedback-line" id="windFb"></div>
          </div>
        `;

        container.querySelectorAll('.wind-opt').forEach((btn) => {
          btn.addEventListener('click', () => {
            const ok = btn.dataset.id === r.best;
            container.querySelectorAll('.wind-opt').forEach((b) => {
              b.disabled = true;
              if (b.dataset.id === r.best) b.classList.add('opt-correct');
              else if (b === btn && !ok) b.classList.add('opt-wrong');
            });
            const fb = container.querySelector('#windFb');
            if (ok) {
              score += 100;
              Sound.correct();
              fb.style.color = '#34d399';
              fb.textContent = `✅ +100 ball! ${r.explain}`;
            } else {
              Sound.wrong();
              fb.style.color = '#fb7185';
              fb.textContent = `❌ ${r.explain}`;
            }
            idx += 1;
            setTimeout(() => { if (container.isConnected) render(); }, 1350);
          });
        });
      }

      render();
    }

    // 8-O'YIN: GES TO'G'ON BOSHQARUVI
    function runHydroDam(container) {
      const missions = [
        { label: 'Ertalabki uyg\'onish — Shahar talabi: 400 MVt', targetMW: 400 },
        { label: 'Kunduzgi zavodlar — Shahar talabi: 750 MVt', targetMW: 750 },
        { label: 'Tungi sokinlik — Shahar talabi: 220 MVt', targetMW: 220 },
        { label: 'Kechki chiroqlar — Shahar talabi: 600 MVt', targetMW: 600 }
      ];
      let idx = 0;
      let score = 0;

      function render() {
        if (idx >= missions.length) {
          complete(container, 'hydro-dam', {
            emoji: '💧',
            title: 'GES Dispetcheri Vazifasini A\'lo Bajardi!',
            subtitle: 'Suv oqimini aniq boshqarib, shaharni uzluksiz elektr bilan ta\'minladingiz.',
            points: score
          });
          return;
        }
        const m = missions[idx];
        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill pill-points">💧 Smena ${idx + 1} / ${missions.length}</span>
              <span class="pill pill-type">Maqsad: ${m.targetMW} MVt (±60 MVt)</span>
              <span class="pill pill-tag">Ball: ${score}</span>
            </div>
            <h3 class="challenge-prompt">${m.label}</h3>
            <p class="sub-instr">To'g'on darvozasi ochilish foizini (<strong>10%–100%</strong>) sozlang (100% = 1000 MVt):</p>
            <div class="sim-metric">
              <span>Darvoza ochilishi: <strong id="damPct">50%</strong></span>
              <span>GES quvvati: <strong id="damMW" style="color:#38bdf8;">500 MVt</strong></span>
            </div>
            <input type="range" id="damSlider" min="10" max="100" step="2" value="50" class="sim-slider" />
            <button type="button" id="damApplyBtn" class="btn btn-cyan btn-lg" style="margin-top:16px;width:100%;">🌊 Suv oqimini tasdiqlash</button>
            <div class="sort-feedback-line" id="damFb"></div>
          </div>
        `;

        const slider = container.querySelector('#damSlider');
        slider.addEventListener('input', () => {
          const pct = Number(slider.value);
          container.querySelector('#damPct').textContent = `${pct}%`;
          container.querySelector('#damMW').textContent = `${pct * 10} MVt`;
        });

        container.querySelector('#damApplyBtn').addEventListener('click', () => {
          const mw = Number(slider.value) * 10;
          const diff = Math.abs(mw - m.targetMW);
          let gained = 30;
          if (diff <= 30) gained = 125;
          else if (diff <= 60) gained = 90;
          score += gained;
          Sound[diff <= 60 ? 'correct' : 'wrong']();
          const fb = container.querySelector('#damFb');
          fb.style.color = diff <= 60 ? '#34d399' : '#fbbf24';
          fb.textContent = diff <= 60
            ? `✅ Ajoyib muvozanat! ${mw} MVt berildi (+${gained} ball)`
            : `⚠️ ${mw} MVt talabdan uzoqroq bo'ldi (+${gained} ball)`;
          slider.disabled = true;
          container.querySelector('#damApplyBtn').disabled = true;
          idx += 1;
          setTimeout(() => { if (container.isConnected) render(); }, 1050);
        });
      }

      render();
    }

    // 9-O'YIN: ENERGIYA TEJASH DETEKTIVI
    function runEnergyDetective(container) {
      const items = shuffle([
        { id: 'd1', icon: '☀️💡', label: 'Kunduzi quyoshli xonada yoniq turgan qandil', wastes: true },
        { id: 'd2', icon: '🔌📱', label: 'Telefonsiz rozetkada qolib ketgan zaryadlagich', wastes: true },
        { id: 'd3', icon: '💡🌿', label: 'Kechqurun o\'qish stolida yoqilgan 9 Vt LED lampa', wastes: false },
        { id: 'd4', icon: '🪟🔥', label: 'Qishda derazasi ochiq holda ishlayotgan elektr isitkich', wastes: true },
        { id: 'd5', icon: '📺👻', label: 'Hech kim ko\'rmayotgan xonada ishlayotgan televizor', wastes: true },
        { id: 'd6', icon: '☀️🚿', label: 'Tomdagi quyosh suv isitkichi (kollektor)', wastes: false },
        { id: 'd7', icon: '🔥💡', label: 'Eski qizib ketadigan 100 Vt cho\'g\'lanma lampa', wastes: true },
        { id: 'd8', icon: '🚲🌿', label: 'Yaqin do\'konga velosipedda borish', wastes: false }
      ]);

      let score = 0;
      let foundWasters = 0;
      const totalWasters = items.filter((i) => i.wastes).length;
      const clicked = new Set();

      function render() {
        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill pill-points">💡 Topilgan isrofgarchilik: ${foundWasters} / ${totalWasters}</span>
              <span class="pill pill-tag">Ball: ${score}</span>
            </div>
            <h3 class="challenge-prompt">Aqlli uyni tekshiring! Energiyani ISROF qilayotgan ${totalWasters} ta holatni bosing (tejamkorlariga tegmang):</h3>
            <div class="detective-grid">
              ${items.map((it) => `
                <button type="button" class="detective-card ${clicked.has(it.id) ? (it.wastes ? 'opt-correct' : 'opt-wrong') : ''}"
                        data-id="${it.id}" ${clicked.has(it.id) ? 'disabled' : ''}>
                  <span style="font-size:30px;">${it.icon}</span>
                  <span>${it.label}</span>
                </button>
              `).join('')}
            </div>
            <div class="sort-feedback-line" id="detFb"></div>
          </div>
        `;

        container.querySelectorAll('.detective-card').forEach((btn) => {
          btn.addEventListener('click', () => {
            const item = items.find((i) => i.id === btn.dataset.id);
            if (!item || clicked.has(item.id)) return;
            clicked.add(item.id);
            const fb = container.querySelector('#detFb');

            if (item.wastes) {
              foundWasters += 1;
              score += 120;
              Sound.correct();
              btn.classList.add('opt-correct');
              fb.style.color = '#34d399';
              fb.textContent = `✅ To'g'ri topildi! "${item.label}" bartaraf etildi (+120 ball).`;
            } else {
              score = Math.max(0, score - 40);
              Sound.wrong();
              btn.classList.add('opt-wrong');
              fb.style.color = '#fb7185';
              fb.textContent = `❌ Bu holat aksincha energiyani tejaydi! (-40 ball)`;
            }
            btn.disabled = true;
            container.querySelector('.pill-points').textContent = `💡 Topilgan isrofgarchilik: ${foundWasters} / ${totalWasters}`;
            container.querySelector('.pill-tag').textContent = `Ball: ${score}`;

            if (foundWasters === totalWasters) {
              setTimeout(() => {
                if (container.isConnected) {
                  complete(container, 'energy-detective', {
                    emoji: '🕵️',
                    title: 'Uy Energiya Auditi Yakunlandi!',
                    subtitle: 'Barcha 5 ta energiya isrofgarchiligini aniqlab bartaraf etdingiz!',
                    points: score
                  });
                }
              }, 850);
            }
          });
        });
      }

      render();
    }

    // 10-O'YIN: ENERGIYA ZANJIRI KONSTRUKTORI
    function runChainBuilder(container) {
      const chains = [
        { title: 'Quyoshdan Xonadagi Ventilyatorgacha', steps: ['☀️ Quyosh nuri', '🔋 Quyosh paneli', '⚡ Elektr toki', '🌬️ Ventilyator aylanishi'] },
        { title: 'Ko\'mirdan Dazmol Qizishigacha', steps: ['🪨 Ko\'mir yonishi', '💨 Bug\' turbinasi', '⚡ IES elektri', '👕 Dazmol issiqligi'] },
        { title: 'Ovqatdan Velosiped Harakatigacha', steps: ['🍎 Oziq (kimyoviy)', '💪 Mushaklar kuchi', '⚙️ Pedal aylanishi', '🚲 Velosiped yurishi'] },
        { title: 'Daryodan Shahar Chiroqlarigacha', steps: ['💧 Daryo bosimi', '🌀 Gidroturbina', '⚡ GES generatori', '💡 Ko\'cha yoritilishi'] }
      ];

      let idx = 0;
      let score = 0;

      function renderChain() {
        if (idx >= chains.length) {
          complete(container, 'chain-builder', {
            emoji: '🔌',
            title: 'Barcha Energiya Zanjirlari Yig\'ildi!',
            subtitle: 'Energiyaning bir turdan boshqa turga aylanishini a\'lo darajada ko\'rsatdingiz.',
            points: score
          });
          return;
        }
        const ch = chains[idx];
        const pool = shuffle(ch.steps.map((text, pos) => ({ text, pos })));
        let picked = [];

        function draw() {
          container.innerHTML = `
            <div class="arcade-box">
              <div class="arcade-top-bar">
                <span class="pill pill-points">🔌 Zanjir ${idx + 1} / ${chains.length}</span>
                <span class="pill pill-tag">Ball: ${score}</span>
              </div>
              <h3 class="challenge-prompt">${ch.title} — 4 ta bosqichni ketma-ket tanlang:</h3>
              <div class="chain-slots">
                ${[0, 1, 2, 3].map((slotIdx) => `
                  <div class="chain-slot ${picked[slotIdx] ? 'is-filled' : ''}">
                    <span>${slotIdx + 1}-bosqich</span>
                    <strong>${picked[slotIdx] ? picked[slotIdx].text : '...'}</strong>
                  </div>
                `).join('')}
              </div>
              <div class="options-grid" style="margin-top:16px;">
                ${pool.map((item) => {
                  const used = picked.some((p) => p.pos === item.pos);
                  return `<button type="button" class="option-btn chain-chip" data-pos="${item.pos}" ${used ? 'disabled' : ''}>${item.text}</button>`;
                }).join('')}
              </div>
              <div style="margin-top:12px;display:flex;gap:10px;">
                <button type="button" id="chainClearBtn" class="btn btn-ghost btn-sm" ${picked.length === 0 ? 'disabled' : ''}>↺ Tozalash</button>
              </div>
              <div class="sort-feedback-line" id="chainFb"></div>
            </div>
          `;

          container.querySelector('#chainClearBtn').addEventListener('click', () => {
            picked = [];
            draw();
          });

          container.querySelectorAll('.chain-chip').forEach((btn) => {
            btn.addEventListener('click', () => {
              const pos = Number(btn.dataset.pos);
              const item = pool.find((p) => p.pos === pos);
              if (!item) return;
              Sound.click();
              picked.push(item);

              if (picked.length === 4) {
                const ok = picked.every((p, i) => p.pos === i);
                if (ok) {
                  score += 150;
                  Sound.correct();
                } else {
                  Sound.wrong();
                }
                draw();
                const fb = container.querySelector('#chainFb');
                fb.style.color = ok ? '#34d399' : '#fb7185';
                fb.textContent = ok
                  ? '✅ Zo\'r! Zanjir 100% to\'g\'ri tuzildi (+150 ball)!'
                  : `❌ To'g'ri zanjir: ${ch.steps.join(' → ')}`;
                idx += 1;
                setTimeout(() => { if (container.isConnected) renderChain(); }, 1350);
              } else {
                draw();
              }
            });
          });
        }

        draw();
      }

      renderChain();
    }

    // 11-O'YIN: YASHIL SHAHAR QURUVCHISI
    function runCityPlanner(container) {
      const plants = [
        { id: 'qes', icon: '☀️', name: 'Quyosh QES', mw: 35, cost: 260, co2: 0 },
        { id: 'wind', icon: '💨', name: 'Shamol Parki', mw: 30, cost: 220, co2: 0 },
        { id: 'ges', icon: '💧', name: 'Daryo GES', mw: 40, cost: 310, co2: 2 },
        { id: 'geo', icon: '🌋', name: 'Geotermal', mw: 25, cost: 200, co2: 1 },
        { id: 'ies', icon: '🪨', name: 'Ko\'mir IES', mw: 50, cost: 150, co2: 30 }
      ];
      const counts = { qes: 0, wind: 0, ges: 0, geo: 0, ies: 0 };

      function totals() {
        return plants.reduce((acc, p) => {
          const c = counts[p.id];
          acc.mw += c * p.mw;
          acc.cost += c * p.cost;
          acc.co2 += c * p.co2;
          return acc;
        }, { mw: 0, cost: 0, co2: 0 });
      }

      function render() {
        const t = totals();
        const okMW = t.mw >= 100;
        const okCost = t.cost <= 950;
        const okCo2 = t.co2 <= 10;

        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill ${okMW ? 'pill-tag' : 'pill-points'}">⚡ Quvvat: ${t.mw} / 100 MVt</span>
              <span class="pill ${okCost ? 'pill-type' : 'pill-wrong'}">💰 Byudjet: ${t.cost} / 950</span>
              <span class="pill ${okCo2 ? 'pill-tag' : 'pill-wrong'}">🌫️ CO₂: ${t.co2} / max 10</span>
            </div>
            <h3 class="challenge-prompt">Shaharga kamida 100 MVt tok bering, byudjet (950) va CO₂ (10) dan oshmang!</h3>
            <div class="planner-grid">
              ${plants.map((p) => `
                <div class="planner-card">
                  <div style="font-size:28px;">${p.icon}</div>
                  <strong>${p.name}</strong>
                  <span style="font-size:12.5px;color:#cbd5e1;">+${p.mw} MVt • 💰 ${p.cost} • 🌫️ ${p.co2} CO₂</span>
                  <div class="planner-btns">
                    <button type="button" class="order-move p-dec" data-id="${p.id}" ${counts[p.id] === 0 ? 'disabled' : ''}>−</button>
                    <span><strong>${counts[p.id]}</strong> ta</span>
                    <button type="button" class="order-move p-inc" data-id="${p.id}">+</button>
                  </div>
                </div>
              `).join('')}
            </div>
            <button type="button" id="citySubmitBtn" class="btn btn-emerald btn-lg" style="margin-top:16px;width:100%;" ${!(okMW && okCost && okCo2) ? 'disabled' : ''}>
              ${okMW && okCost && okCo2 ? '🏙️ Shaharni Tasdiqlash (+600 ball!)' : '⏳ Shartlarni bajaring (100 MVt, ≤950 byudjet, ≤10 CO₂)'}
            </button>
          </div>
        `;

        container.querySelectorAll('.p-inc').forEach((b) => {
          b.addEventListener('click', () => {
            Sound.click();
            counts[b.dataset.id] += 1;
            render();
          });
        });
        container.querySelectorAll('.p-dec').forEach((b) => {
          b.addEventListener('click', () => {
            if (counts[b.dataset.id] > 0) {
              Sound.click();
              counts[b.dataset.id] -= 1;
              render();
            }
          });
        });
        container.querySelector('#citySubmitBtn').addEventListener('click', () => {
          complete(container, 'city-planner', {
            emoji: '🏙️',
            title: 'Yashil Shahar Qurildi!',
            subtitle: `Siz ${t.mw} MVt toza energiya, ${t.cost} xarajat va atigi ${t.co2} CO₂ bilan shaharni ta'minladingiz!`,
            points: 600
          });
        });
      }

      render();
    }

    // 12-O'YIN: TABIIY FAN SO'Z O'YINI (ANAGRAMMA)
    function runWordScramble(container) {
      const words = [
        { word: 'QUYOSH', hint: 'Yer yuzidagi barcha jarayonlarning bosh energiya manbayi' },
        { word: 'GEOTERMAL', hint: 'Yer qa\'ridagi issiqlikdan olinadigan energiya turi' },
        { word: 'FOTOSINTEZ', hint: 'Yashil o\'simliklar quyosh nuridan oziq yaratish jarayoni' },
        { word: 'KREMNIY', hint: 'Quyosh panellari fotoelementlari tayyorlanadigan modda' },
        { word: 'BIOMASSA', hint: 'O\'simlik qoldiqlari va organik chiqindilardan olinadigan manba' }
      ];
      let idx = 0;
      let score = 0;

      function renderWord() {
        if (idx >= words.length) {
          complete(container, 'word-scramble', {
            emoji: '🔤',
            title: 'Barcha Ilmiy Atamalar Topildi!',
            subtitle: 'Tabiiy fan lug\'atini a\'lo darajada o\'zlashtirdingiz!',
            points: score
          });
          return;
        }
        const entry = words[idx];
        const tiles = shuffle(entry.word.split('').map((ch, i) => ({ ch, i })));
        let chosen = [];

        function draw() {
          const built = chosen.map((c) => c.ch).join('');
          container.innerHTML = `
            <div class="arcade-box">
              <div class="arcade-top-bar">
                <span class="pill pill-points">🔤 So'z ${idx + 1} / ${words.length}</span>
                <span class="pill pill-tag">Ball: ${score}</span>
              </div>
              <p class="sub-instr">Maslahat: <strong>${entry.hint}</strong></p>
              <div class="word-answer-box">${built || 'HARFLARNI BOSING...'}</div>
              <div class="letter-tiles">
                ${tiles.map((t) => {
                  const used = chosen.some((c) => c.i === t.i);
                  return `<button type="button" class="letter-tile" data-i="${t.i}" ${used ? 'disabled' : ''}>${t.ch}</button>`;
                }).join('')}
              </div>
              <div style="display:flex;gap:10px;justify-content:center;margin-top:14px;">
                <button type="button" id="wordUndoBtn" class="btn btn-ghost btn-sm" ${chosen.length === 0 ? 'disabled' : ''}>⌫ Orqaga</button>
                <button type="button" id="wordSkipBtn" class="btn btn-outline btn-sm">⏭ Keyingisi</button>
              </div>
              <div class="sort-feedback-line" id="wordFb" style="text-align:center;"></div>
            </div>
          `;

          container.querySelector('#wordUndoBtn').addEventListener('click', () => {
            chosen.pop();
            draw();
          });
          container.querySelector('#wordSkipBtn').addEventListener('click', () => {
            idx += 1;
            renderWord();
          });

          container.querySelectorAll('.letter-tile').forEach((btn) => {
            btn.addEventListener('click', () => {
              const tile = tiles.find((t) => t.i === Number(btn.dataset.i));
              if (!tile) return;
              Sound.click();
              chosen.push(tile);
              const wordNow = chosen.map((c) => c.ch).join('');
              if (wordNow.length === entry.word.length) {
                const ok = wordNow === entry.word;
                if (ok) {
                  score += 100;
                  Sound.correct();
                } else {
                  Sound.wrong();
                }
                draw();
                const fb = container.querySelector('#wordFb');
                fb.style.color = ok ? '#34d399' : '#fb7185';
                fb.textContent = ok ? `✅ Barakalla! "${entry.word}" (+100 ball)` : `❌ To'g'ri so'z: ${entry.word}`;
                idx += 1;
                setTimeout(() => { if (container.isConnected) renderWord(); }, 1100);
              } else {
                draw();
              }
            });
          });
        }

        draw();
      }

      renderWord();
    }

    const GAMES_A = {
      'blitz-tf': runBlitzTF,
      'solar-angle': runSolarAngle,
      'wind-turbine': runWindTurbine,
      'hydro-dam': runHydroDam,
      'energy-detective': runEnergyDetective,
      'chain-builder': runChainBuilder,
      'city-planner': runCityPlanner,
      'word-scramble': runWordScramble
    };

    return GAMES_A;
  }

  root.createGamesArcadeA = createGamesA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
