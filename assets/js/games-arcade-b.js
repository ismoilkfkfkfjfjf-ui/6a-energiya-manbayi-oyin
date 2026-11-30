(function (root) {
  'use strict';

  const { shuffle, createArcadeSummary } = root.GamesRegistry || {};

  function createGamesB(ctx) {
    const { Sound, addScore, switchTurn, launchConfetti, getTeamName, goHomeGrid } = ctx;

    function complete(container, gameId, { emoji, title, subtitle, points, skipAutoAward = false }) {
      const teamName = getTeamName();
      if (!skipAutoAward && points > 0) addScore(points);
      Sound.victory();
      launchConfetti(70);
      createArcadeSummary(container, {
        emoji,
        title,
        subtitle,
        pointsEarned: points,
        teamName,
        onReplay: () => {
          Sound.click();
          GAMES_B[gameId](container);
        },
        onBack: () => {
          Sound.click();
          goHomeGrid();
        }
      });
      if (!skipAutoAward) switchTurn();
    }

    // 13-O'YIN: TAQQOSLASH TAROZISI
    function runDuelScale(container) {
      const duels = [
        { criterion: 'Qaysi biri havoni IFLOSLANTIRMAYDI?', left: '☀️ Quyosh elektr stansiyasi', right: '🪨 Ko\'mir IES', winner: 'left', explain: 'Quyosh paneli tutun va CO₂ chiqarmaydi.' },
        { criterion: 'Qaysi biri elektrni 8–10 barobar KAM sarflaydi?', left: '🔥 Oddiy cho\'g\'lanma lampa', right: '💡 LED lampa', winner: 'right', explain: 'LED lampa deyarli qizimasdan yorug\'lik beradi.' },
        { criterion: 'Qaysi biri TUGAMAYDIGAN (qayta tiklanadigan) manba?', left: '💨 Shamol oqimi', right: '🛢️ Neft', winner: 'left', explain: 'Shamol doimiy tiklanadi, neft zaxirasi esa cheklangan.' },
        { criterion: 'Qaysi biri TUNDA ham suv oqimi bilan to\'xtovsiz ishlaydi?', left: '☀️ Quyosh paneli', right: '💧 Daryodagi GES', winner: 'right', explain: 'Daryo suvi tunda ham oqib turadi!' },
        { criterion: 'Qaysi biri yer ostidagi YER ISSIQLIGIDAN foydalanadi?', left: '🌋 Geotermal stansiya', right: '☢️ Atom stansiyasi (AES)', winner: 'left', explain: 'Geotermal stansiya Yer qa\'ridagi bug\' va qaynoq suvdan ishlaydi.' },
        { criterion: 'Qaysi biri zaxirasi MILLIONLAB yillarda hosil bo\'lgan?', left: '🌿 Biogaz', right: '🔥 Tabiiy gaz (Metan)', winner: 'right', explain: 'Tabiiy gaz yer ostida millionlab yillar davomida shakllangan.' }
      ];
      let idx = 0;
      let score = 0;

      function render() {
        if (idx >= duels.length) {
          complete(container, 'duel-scale', {
            emoji: '⚖️',
            title: 'Taqqoslash Tarozisi Yakunlandi!',
            subtitle: 'Har bir mezon bo\'yicha g\'olib energiya manbayini aniq topdingiz.',
            points: score
          });
          return;
        }
        const d = duels[idx];
        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill pill-points">⚖️ Duel ${idx + 1} / ${duels.length}</span>
              <span class="pill pill-tag">Ball: ${score}</span>
            </div>
            <h3 class="challenge-prompt" style="text-align:center;">${d.criterion}</h3>
            <div class="duel-cards">
              <button type="button" class="duel-btn" data-side="left">${d.left}</button>
              <div class="duel-vs">VS</div>
              <button type="button" class="duel-btn" data-side="right">${d.right}</button>
            </div>
            <div class="sort-feedback-line" id="duelFb" style="text-align:center;"></div>
          </div>
        `;
        container.querySelectorAll('.duel-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const ok = btn.dataset.side === d.winner;
            container.querySelectorAll('.duel-btn').forEach((b) => {
              b.disabled = true;
              if (b.dataset.side === d.winner) b.classList.add('opt-correct');
              else if (b === btn && !ok) b.classList.add('opt-wrong');
            });
            const fb = container.querySelector('#duelFb');
            if (ok) {
              score += 90;
              Sound.correct();
              fb.style.color = '#34d399';
              fb.textContent = `✅ +90 ball! ${d.explain}`;
            } else {
              Sound.wrong();
              fb.style.color = '#fb7185';
              fb.textContent = `❌ ${d.explain}`;
            }
            idx += 1;
            setTimeout(() => { if (container.isConnected) render(); }, 1150);
          });
        });
      }
      render();
    }

    // 14-O'YIN: ILMIY QOPQON (XATO FIKRNI TOP!)
    function runMythBuster(container) {
      const rounds = [
        {
          claims: [
            'Quyosh panellari kremniydan tayyorlangan fotoelementlardan iborat.',
            'Shamol generatori ishlaganda havoga ko\'p miqdorda qora ko\'mir tutuni chiqaradi.',
            'GESlarda daryo suvining kuchi turbinani aylantiradi.'
          ],
          mythIndex: 1,
          explain: 'Shamol generatori yoqilg\'i yoqmaydi, shuning uchun tutun chiqarmaydi!'
        },
        {
          claims: [
            'Neft yer ostidan qazib olinadigan qayta tiklanmaydigan boylikdir.',
            'Tabiiy gazning asosiy tarkibiy qismi metan gazidir.',
            'Ko\'mir va neft tugab qolsa, ular bir haftada o\'z-o\'zidan qayta hosil bo\'ladi.'
          ],
          mythIndex: 2,
          explain: 'Qazilma yoqilg\'ilar bir haftada emas, millionlab yillar davomida hosil bo\'ladi.'
        },
        {
          claims: [
            'AESlarda (Atom stansiyalarida) uran atomi yadrosi bo\'linishidan issiqlik olinadi.',
            'AESlar ko\'mir stansiyasiga qaraganda atmosferaga ko\'proq CO₂ tutuni chiqaradi.',
            'AESlarning asosiy ekologik xavfi radioaktiv chiqindilardir.'
          ],
          mythIndex: 1,
          explain: 'AES yoqilg\'i yoqmagani uchun CO₂ va tutun chiqarmaydi — sovutish minoralaridagi oq bulut oddiy suv bug\'idir.'
        },
        {
          claims: [
            'Yashil o\'simliklar Quyosh nuri yordamida fotosintez qilib energiya to\'playdi.',
            'Quyosh issiqligi dengiz suvlarini bug\'lantirib, yomg\'ir va daryolarni hosil qiladi.',
            'Daryodagi GESning ishlashi Quyosh energiyasi bilan umuman bog\'liq emas.'
          ],
          mythIndex: 2,
          explain: 'Bog\'liq! Quyosh suvni bug\'lantirmasa, yomg\'ir yog\'maydi va daryolar qurib qoladi.'
        },
        {
          claims: [
            'LED lampa cho\'g\'lanma lampadan ancha kam elektr energiyasi sarflaydi.',
            'Qishda deraza va eshiklarni zich yopish uydagi issiqlikni tejaydi.',
            'Zaryadlagichni telefonsiz rozetkada qoldirsak, u aksincha uyga elektr ishlab chiqarib beradi.'
          ],
          mythIndex: 2,
          explain: 'Bo\'sh zaryadlagich elektr bermaydi, aksincha bekorga elektr sarflaydi!'
        }
      ];
      let idx = 0;
      let score = 0;

      function render() {
        if (idx >= rounds.length) {
          complete(container, 'myth-buster', {
            emoji: '🕵️',
            title: 'Barcha Ilmiy Xatolar Fosh Qilindi!',
            subtitle: 'Siz haqiqiy fan eksperti sifatida barcha noto\'g\'ri fikrlarni topdingiz.',
            points: score
          });
          return;
        }
        const r = rounds[idx];
        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill pill-points">🕵️ Raund ${idx + 1} / ${rounds.length}</span>
              <span class="pill pill-tag">Ball: ${score}</span>
            </div>
            <h3 class="challenge-prompt">Quyidagi 3 ta fikrdan QAYSI BIRI XATO (ilmiy jihatdan noto'g'ri)?</h3>
            <div class="order-list">
              ${r.claims.map((c, i) => `<button type="button" class="option-btn myth-btn" data-idx="${i}"><strong>${i + 1})</strong> ${c}</button>`).join('')}
            </div>
            <div class="sort-feedback-line" id="mythFb"></div>
          </div>
        `;
        container.querySelectorAll('.myth-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const pick = Number(btn.dataset.idx);
            const ok = pick === r.mythIndex;
            container.querySelectorAll('.myth-btn').forEach((b, i) => {
              b.disabled = true;
              if (i === r.mythIndex) b.classList.add('opt-correct');
              else if (i === pick && !ok) b.classList.add('opt-wrong');
            });
            const fb = container.querySelector('#mythFb');
            if (ok) {
              score += 120;
              Sound.correct();
              fb.style.color = '#34d399';
              fb.textContent = `✅ Topdingiz! +120 ball — ${r.explain}`;
            } else {
              Sound.wrong();
              fb.style.color = '#fb7185';
              fb.textContent = `❌ Asl xato fikr #${r.mythIndex + 1} edi: ${r.explain}`;
            }
            idx += 1;
            setTimeout(() => { if (container.isConnected) render(); }, 1400);
          });
        });
      }
      render();
    }

    // 15-O'YIN: CO2 VA SAYYORA QUTQARUVCHISI
    function runCo2Saver(container) {
      const steps = [
        { q: 'Shahar avtobuslarini qaysi turga o\'tkazamiz?', a: { label: '⚡ Elektr va gazli jamoat transportiga', good: true }, b: { label: '💨 Eski ko\'p tutunli dizel mashinalariga', good: false } },
        { q: 'Maktab tomini qanday jihozlaymiz?', a: { label: '🪨 Qora gudron to\'shaymiz', good: false }, b: { label: '☀️ Quyosh panellari o\'rnatamiz', good: true } },
        { q: 'Ko\'cha chiroqlari qanday bo\'lsin?', a: { label: '💡 Quyoshli va LED ko\'cha chiroqlari', good: true }, b: { label: '🔥 Kunduzi ham yonadigan eski lampalar', good: false } },
        { q: 'Qishloqdagi organik chiqindilarni nima qilamiz?', a: { label: '🌿 Biogaz qurilmasida energiya va o\'g\'it olamiz', good: true }, b: { label: '🔥 Dala chetida yoqib tutun chiqaramiz', good: false } },
        { q: 'Shahar atrofidagi bo\'sh yerlarga nima qilamiz?', a: { label: '🌳 Yashil bog\' va daraxtzor barpo etamiz', good: true }, b: { label: '🏭 Hamma joyga filtrsiz ko\'mir qozonxona quramiz', good: false } },
        { q: 'Uylarni qishda isitish uchun qaysi chora yaxshi?', a: { label: '🪟 Derazalarni ochib ko\'p gaz yoqish', good: false }, b: { label: '🏠 Deraza va devorlarni issiqlik saqlovchi qilib zichlash', good: true } }
      ];
      let idx = 0;
      let co2Level = 72; // % danger; target drop
      let score = 0;

      function render() {
        if (idx >= steps.length) {
          complete(container, 'co2-saver', {
            emoji: '🌍',
            title: co2Level <= 40 ? 'Sayyora Havosi Tozalandi!' : 'Ekologik Missiya Yakunlandi!',
            subtitle: `Yakuniy CO₂ darajasi: ${co2Level}%. Qabul qilgan qarorlaringiz uchun ball jamoangizga qo'shildi.`,
            points: score
          });
          return;
        }
        const s = steps[idx];
        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill pill-points">🌡️ Qaror ${idx + 1} / ${steps.length}</span>
              <span class="pill ${co2Level <= 45 ? 'pill-tag' : 'pill-wrong'}">🌫️ Shahar CO₂ darajasi: ${co2Level}%</span>
              <span class="pill pill-type">Ball: ${score}</span>
            </div>
            <div class="quiz30-progress-bar">
              <div class="quiz30-progress-fill" style="width:${co2Level}%;background:${co2Level <= 45 ? '#10b981' : '#ef4444'}"></div>
            </div>
            <h3 class="challenge-prompt">${s.q}</h3>
            <div class="options-grid">
              <button type="button" class="option-btn co2-opt" data-good="${s.a.good}">${s.a.label}</button>
              <button type="button" class="option-btn co2-opt" data-good="${s.b.good}">${s.b.label}</button>
            </div>
            <div class="sort-feedback-line" id="co2Fb"></div>
          </div>
        `;
        container.querySelectorAll('.co2-opt').forEach((btn) => {
          btn.addEventListener('click', () => {
            const isGood = btn.dataset.good === 'true';
            container.querySelectorAll('.co2-opt').forEach((b) => {
              b.disabled = true;
              if (b.dataset.good === 'true') b.classList.add('opt-correct');
              else if (b === btn && !isGood) b.classList.add('opt-wrong');
            });
            const fb = container.querySelector('#co2Fb');
            if (isGood) {
              co2Level = Math.max(10, co2Level - 10);
              score += 100;
              Sound.correct();
              fb.style.color = '#34d399';
              fb.textContent = '✅ Ajoyib! CO₂ kamaydi (−10%), +100 ball!';
            } else {
              co2Level = Math.min(100, co2Level + 8);
              Sound.wrong();
              fb.style.color = '#fb7185';
              fb.textContent = '❌ Bu qaror havoni ko\'proq ifloslantirdi (+8% CO₂)!';
            }
            idx += 1;
            setTimeout(() => { if (container.isConnected) render(); }, 950);
          });
        });
      }
      render();
    }

    // 16-O'YIN: ELEKTR TEJASH MATEMATIKASI
    function runEnergyMath(container) {
      const problems = [
        { q: 'Xonada 5 ta oddiy 100 Vt lampa o\'rniga 5 ta 10 Vt LED lampa qo\'yilsa, jami quvvat necha Vt bo\'ladi?', opts: ['50 Vt', '500 Vt', '100 Vt', '250 Vt'], ans: 0, exp: '5 × 10 Vt = 50 Vt (avvalgi 500 Vt dan 10 marta kam!).' },
        { q: 'Agar bitta quyosh paneli soatiga 300 Vt elektr bersa, 4 ta shunday panel quyoshli soatda necha Vt beradi?', opts: ['600 Vt', '1200 Vt', '900 Vt', '1500 Vt'], ans: 1, exp: '4 × 300 Vt = 1200 Vt (1.2 kVt).' },
        { q: 'Sinfxonada 1 ta chiroq behuda yoniq qolib, soatiga 100 Vt sarflasa, 8 soat darsda necha Vt·soat isrof bo\'ladi?', opts: ['400 Vt·soat', '800 Vt·soat', '1000 Vt·soat', '200 Vt·soat'], ans: 1, exp: '100 Vt × 8 soat = 800 Vt·soat elektr behuda sarflanadi.' },
        { q: 'Shamol turbinasi 1 daqiqada 20 marta aylansa, 5 daqiqada necha marta aylanadi?', opts: ['50 marta', '80 marta', '100 marta', '120 marta'], ans: 2, exp: '20 × 5 = 100 marta!' },
        { q: 'Bir uyda oyiga 300 kVt elektr sarflanar edi. Tejamkor odatlar bilan sarf 20% kamaysa, endi necha kVt sarflanadi?', opts: ['280 kVt', '240 kVt', '200 kVt', '150 kVt'], ans: 1, exp: '300 ning 20% i = 60 kVt. 300 − 60 = 240 kVt!' }
      ];
      let idx = 0;
      let score = 0;

      function render() {
        if (idx >= problems.length) {
          complete(container, 'energy-math', {
            emoji: '🔢',
            title: 'Hisob-Kitob Musobaqasi Tugadi!',
            subtitle: 'Energiya va tejamkorlik bo\'yicha barcha amaliy masalalarni yechdingiz.',
            points: score
          });
          return;
        }
        const p = problems[idx];
        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill pill-points">🔢 Masala ${idx + 1} / ${problems.length}</span>
              <span class="pill pill-tag">Ball: ${score}</span>
            </div>
            <h3 class="challenge-prompt">${p.q}</h3>
            <div class="options-grid">
              ${p.opts.map((o, i) => `<button type="button" class="option-btn math-opt" data-i="${i}">${o}</button>`).join('')}
            </div>
            <div class="sort-feedback-line" id="mathFb"></div>
          </div>
        `;
        container.querySelectorAll('.math-opt').forEach((btn) => {
          btn.addEventListener('click', () => {
            const pick = Number(btn.dataset.i);
            const ok = pick === p.ans;
            container.querySelectorAll('.math-opt').forEach((b, i) => {
              b.disabled = true;
              if (i === p.ans) b.classList.add('opt-correct');
              else if (i === pick && !ok) b.classList.add('opt-wrong');
            });
            const fb = container.querySelector('#mathFb');
            if (ok) {
              score += 120;
              Sound.correct();
              fb.style.color = '#34d399';
              fb.textContent = `✅ To'g'ri! +120 ball — ${p.exp}`;
            } else {
              Sound.wrong();
              fb.style.color = '#fb7185';
              fb.textContent = `❌ ${p.exp}`;
            }
            idx += 1;
            setTimeout(() => { if (container.isConnected) render(); }, 1200);
          });
        });
      }
      render();
    }

    // 17-O'YIN: O'ZBEKISTON ENERGIYA XARITASI
    function runUzbMap(container) {
      const regions = [
        { region: '☀️ Navoiy va Samarqand dashtlari', clue: 'Yiliga 300 kundan ortiq quyoshli, keng ochiq maydonlar mavjud.', ans: 'qes' },
        { region: '💧 Toshkent viloyati (Chorvoq)', clue: 'Tez oqar tog\' daryosi va baland suv ombori joylashgan.', ans: 'ges' },
        { region: '💨 Tomdi tumani (Navoiy)', clue: 'Yil davomida kuchli va barqaror shamollar esib turadi.', ans: 'wind' },
        { region: '🪨 Angren havzasi', clue: 'Yirik toshko\'mir va qo\'ng\'ir ko\'mir konlari joylashgan.', ans: 'ies' },
        { region: '🌿 Farg\'ona vodiysi chorva fermasi', clue: 'Ko\'p miqdorda organik va o\'simlik chiqindilari to\'planadi.', ans: 'bio' }
      ];
      const stations = [
        { id: 'qes', label: '☀️ Quyosh elektr stansiyasi (QES)' },
        { id: 'ges', label: '💧 Gidroelektr stansiya (GES)' },
        { id: 'wind', label: '💨 Shamol elektr stansiyasi' },
        { id: 'ies', label: '🏭 Ko\'mir Issiqlik stansiyasi (IES)' },
        { id: 'bio', label: '🌿 Biogaz (Biomassa) qurilmasi' }
      ];
      let idx = 0;
      let score = 0;

      function render() {
        if (idx >= regions.length) {
          complete(container, 'uzb-map', {
            emoji: '🗺️',
            title: 'O\'zbekiston Energiya Xaritasi Tuzildi!',
            subtitle: 'Har bir hududning tabiiy imkoniyatiga mos stansiyani to\'g\'ri joylashtirdingiz.',
            points: score
          });
          return;
        }
        const r = regions[idx];
        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill pill-points">🗺️ Hudud ${idx + 1} / ${regions.length}</span>
              <span class="pill pill-tag">Ball: ${score}</span>
            </div>
            <h3 class="challenge-prompt">${r.region}</h3>
            <p class="sub-instr">Hudud xususiyati: <strong>${r.clue}</strong></p>
            <div class="options-grid">
              ${stations.map((s) => `<button type="button" class="option-btn map-opt" data-id="${s.id}">${s.label}</button>`).join('')}
            </div>
            <div class="sort-feedback-line" id="mapFb"></div>
          </div>
        `;
        container.querySelectorAll('.map-opt').forEach((btn) => {
          btn.addEventListener('click', () => {
            const ok = btn.dataset.id === r.ans;
            container.querySelectorAll('.map-opt').forEach((b) => {
              b.disabled = true;
              if (b.dataset.id === r.ans) b.classList.add('opt-correct');
              else if (b === btn && !ok) b.classList.add('opt-wrong');
            });
            const fb = container.querySelector('#mapFb');
            if (ok) {
              score += 120;
              Sound.correct();
              fb.style.color = '#34d399';
              fb.textContent = '✅ Hududga eng mos stansiya tanlandi! +120 ball';
            } else {
              Sound.wrong();
              fb.style.color = '#fb7185';
              fb.textContent = '❌ Bu hududning asosiy boyligi boshqa stansiya uchun qulayroq.';
            }
            idx += 1;
            setTimeout(() => { if (container.isConnected) render(); }, 1050);
          });
        });
      }
      render();
    }

    // 18-O'YIN: KATEGORIYALAR OVCHISI
    function runBubbleHunt(container) {
      const waves = [
        {
          title: '1-To\'lqin: Faqat QAYTA TIKLANADIGAN manbalarni bosing (4 ta)!',
          targetCount: 4,
          items: shuffle([
            { label: '☀️ Quyosh', match: true },
            { label: '💨 Shamol', match: true },
            { label: '💧 Daryo suvi', match: true },
            { label: '🌋 Geotermal', match: true },
            { label: '🪨 Ko\'mir', match: false },
            { label: '🛢️ Neft', match: false },
            { label: '🔥 Tabiiy gaz', match: false },
            { label: '⚛️ Uran', match: false }
          ])
        },
        {
          title: '2-To\'lqin: Faqat QAZILMA (tiklanmaydigan) yoqilg\'ilarni bosing (4 ta)!',
          targetCount: 4,
          items: shuffle([
            { label: '🪨 Toshko\'mir', match: true },
            { label: '🛢️ Neft', match: true },
            { label: '🔥 Metan gazi', match: true },
            { label: '⛽ Mazut', match: true },
            { label: '☀️ Quyosh nuri', match: false },
            { label: '💨 Shamol kuchi', match: false },
            { label: '🌿 Biogaz', match: false },
            { label: '💧 GES suvi', match: false }
          ])
        },
        {
          title: '3-To\'lqin: Faqat ELEKTR TEJASHGA YORDAM BERADIGAN harakatlarni bosing (4 ta)!',
          targetCount: 4,
          items: shuffle([
            { label: '💡 LED lampa qo\'yish', match: true },
            { label: '🔌 Zaryadlagichni uzish', match: true },
            { label: '🪟 Derazani zichlash', match: true },
            { label: '🚲 Velosiped minish', match: true },
            { label: '💡 Kunduzi chiroq yoqish', match: false },
            { label: '🔥 Ochiq derazada isitish', match: false },
            { label: '📺 Bo\'sh xonada TV yoqish', match: false },
            { label: '🚗 Yaqin joyga mashinada borish', match: false }
          ])
        }
      ];

      let waveIdx = 0;
      let score = 0;

      function renderWave() {
        if (waveIdx >= waves.length) {
          complete(container, 'bubble-hunt', {
            emoji: '🫧',
            title: 'Barcha 3 To\'lqin Ovlandi!',
            subtitle: 'To\'g\'ri kategoriyalarni chaqqonlik bilan ajratib oldingiz!',
            points: score
          });
          return;
        }
        const w = waves[waveIdx];
        let found = 0;
        const picked = new Set();

        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill pill-points">🫧 To'lqin ${waveIdx + 1} / ${waves.length}</span>
              <span class="pill pill-type" id="huntFound">Topildi: 0 / ${w.targetCount}</span>
              <span class="pill pill-tag" id="huntScore">Ball: ${score}</span>
            </div>
            <h3 class="challenge-prompt">${w.title}</h3>
            <div class="detective-grid">
              ${w.items.map((it, i) => `<button type="button" class="detective-card hunt-btn" data-i="${i}">${it.label}</button>`).join('')}
            </div>
          </div>
        `;

        container.querySelectorAll('.hunt-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const i = Number(btn.dataset.i);
            if (picked.has(i)) return;
            picked.add(i);
            const it = w.items[i];
            btn.disabled = true;
            if (it.match) {
              found += 1;
              score += 50;
              Sound.correct();
              btn.classList.add('opt-correct');
            } else {
              score = Math.max(0, score - 25);
              Sound.wrong();
              btn.classList.add('opt-wrong');
            }
            container.querySelector('#huntFound').textContent = `Topildi: ${found} / ${w.targetCount}`;
            container.querySelector('#huntScore').textContent = `Ball: ${score}`;
            if (found === w.targetCount) {
              waveIdx += 1;
              setTimeout(() => { if (container.isConnected) renderWave(); }, 700);
            }
          });
        });
      }
      renderWave();
    }

    // 19-O'YIN: "KIMMAN MEN?" TOPISHMOQ
    function runWhoAmI(container) {
      const riddles = [
        {
          clues: [
            '1-maslahat: Men yer ostida millionlab yillarda hosil bo\'lgan suyuq qazilma boylikman.',
            '2-maslahat: Meni ko\'pincha "qora oltin" deb atashadi.',
            '3-maslahat: Mendan benzin, dizel va plastmassa olinadi.'
          ],
          opts: ['Neft', 'Toshko\'mir', 'Geotermal bug\'', 'Uran'],
          ans: 0
        },
        {
          clues: [
            '1-maslahat: Men ko\'zga ko\'rinmayman, lekin harakatingizni sezishingiz mumkin.',
            '2-maslahat: Quyosh Yer yuzini turlicha qizdirganda men paydo bo\'laman.',
            '3-maslahat: Baland minoradagi parraklarni aylantirib elektr beraman.'
          ],
          opts: ['Daryo suvi', 'Shamol', 'Tabiiy gaz', 'Biomassa'],
          ans: 1
        },
        {
          clues: [
            '1-maslahat: Men Yer yuzasida emas, uning chuqur qa\'rida yashayman.',
            '2-maslahat: Islandiyadagi ko\'pchilik uylarni men isitaman.',
            '3-maslahat: Nomim yunoncha "Yer" va "issiqlik" so\'zlaridan tuzilgan.'
          ],
          opts: ['AES', 'Geotermal energiya', 'Quyosh paneli', 'Mazut'],
          ans: 1
        },
        {
          clues: [
            '1-maslahat: Men og\'ir metall rudasidan olinadigan juda qudratli yoqilg\'iman.',
            '2-maslahat: Yonmayman va CO₂ tutun chiqarmayman, lekin chiqindim radioaktiv.',
            '3-maslahat: Atom elektr stansiyalarida (AES) yadrom bo\'linadi.'
          ],
          opts: ['Kremniy', 'Metan', 'Uran', 'Lignit'],
          ans: 2
        }
      ];

      let idx = 0;
      let score = 0;

      function renderRiddle() {
        if (idx >= riddles.length) {
          complete(container, 'who-am-i', {
            emoji: '🎭',
            title: '"Kimman Men?" Topishmoqlari Tugadi!',
            subtitle: 'Kam maslahat bilan to\'g\'ri topish orqali yuqori ball yig\'dingiz!',
            points: score
          });
          return;
        }
        const r = riddles[idx];
        let clueLevel = 1;

        function draw() {
          const ptsForNow = clueLevel === 1 ? 150 : clueLevel === 2 ? 100 : 60;
          container.innerHTML = `
            <div class="arcade-box">
              <div class="arcade-top-bar">
                <span class="pill pill-points">🎭 Topishmoq ${idx + 1} / ${riddles.length}</span>
                <span class="pill pill-type">Hozir topsangiz: +${ptsForNow} ball</span>
                <span class="pill pill-tag">Ball: ${score}</span>
              </div>
              <div class="order-list" style="margin-bottom:14px;">
                ${r.clues.slice(0, clueLevel).map((c) => `<div class="order-row">${c}</div>`).join('')}
              </div>
              ${clueLevel < 3 ? `<button type="button" id="nextClueBtn" class="btn btn-outline btn-sm" style="margin-bottom:14px;">🔍 Yana bir maslahat ochish</button>` : ''}
              <div class="options-grid">
                ${r.opts.map((o, i) => `<button type="button" class="option-btn riddle-opt" data-i="${i}">${o}</button>`).join('')}
              </div>
              <div class="sort-feedback-line" id="ridFb"></div>
            </div>
          `;
          const clueBtn = container.querySelector('#nextClueBtn');
          if (clueBtn) {
            clueBtn.addEventListener('click', () => {
              Sound.click();
              clueLevel += 1;
              draw();
            });
          }
          container.querySelectorAll('.riddle-opt').forEach((btn) => {
            btn.addEventListener('click', () => {
              const pick = Number(btn.dataset.i);
              const ok = pick === r.ans;
              container.querySelectorAll('.riddle-opt').forEach((b, i) => {
                b.disabled = true;
                if (i === r.ans) b.classList.add('opt-correct');
                else if (i === pick && !ok) b.classList.add('opt-wrong');
              });
              const fb = container.querySelector('#ridFb');
              if (ok) {
                score += ptsForNow;
                Sound.correct();
                fb.style.color = '#34d399';
                fb.textContent = `✅ Topdingiz: ${r.opts[r.ans]}! +${ptsForNow} ball`;
              } else {
                Sound.wrong();
                fb.style.color = '#fb7185';
                fb.textContent = `❌ To'g'ri javob: ${r.opts[r.ans]}`;
              }
              idx += 1;
              setTimeout(() => { if (container.isConnected) renderRiddle(); }, 1100);
            });
          });
        }
        draw();
      }
      renderRiddle();
    }

    // 20-O'YIN: KATTA FINAL — ENERGIYA CHEMPIONI (IKKALA JAMOA BELLASHUVI)
    function runBossFinale(container) {
      const finals = [
        { q: 'Quyosh nuri → Bug\'lanish → Yomg\'ir → Daryo → Elektr. Bu zanjirdagi boshlang\'ich manba nima?', opts: ['Shamol', 'Quyosh', 'Ko\'mir', 'Uran'], ans: 1 },
        { q: 'Qaysi stansiyada yoqilg\'i yonmaydi, lekin radioaktiv chiqindilarni maxsus saqlash talab etiladi?', opts: ['IES', 'GES', 'AES', 'QES'], ans: 2 },
        { q: '10 ta 100 Vt lampani 10 ta 10 Vt LED ga almashtirsak, elektr sarfi necha marta kamayadi?', opts: ['2 marta', '5 marta', '10 marta', '20 marta'], ans: 2 },
        { q: 'Qaysi gaz ko\'mir, neft va gaz yoqilganda ko\'payib Issiqxona effektini kuchaytiradi?', opts: ['Kislorod', 'Azot', 'Karbonat angidrid (CO₂)', 'Geliy'], ans: 2 },
        { q: 'O\'zbekistondagi Chorvoq stansiyasi qaysi energiya turida ishlaydi?', opts: ['Shamol', 'Suv (GES)', 'Geotermal', 'Atom'], ans: 1 },
        { q: 'Qaysi modda quyosh panellari fotoelementlarining asosini tashkil qiladi?', opts: ['Kremniy', 'Toshko\'mir', 'Neft', 'Metan'], ans: 0 },
        { q: '"Energiya yo\'qdan bor bo\'lmaydi, faqat bir turdan boshqasiga aylanadi" — bu qaysi qonun?', opts: ['Bug\'lanish qonuni', 'Energiyaning saqlanish qonuni', 'Tortishish qonuni', 'Arximed qonuni'], ans: 1 },
        { q: 'Shahar ham toza havo, ham tun-u kun uzluksiz elektr olishi uchun eng yaxshi yechim qaysi?', opts: ['Faqat ko\'mir yoqish', 'Quyosh, shamol va GESni birgalikda qo\'llash', 'Faqat tunda chiroq yoqish', 'Faqat benzin generator ishlatish'], ans: 1 }
      ];

      let idx = 0;
      let earnedTotal = 0;

      function render() {
        if (idx >= finals.length) {
          complete(container, 'boss-finale', {
            emoji: '🏆',
            title: 'Katta Final Yakunlandi!',
            subtitle: 'Ikkala jamoa ham 8 ta final sinovida navbatma-navbat bellashdi! Yuqoridagi "🏆 G\'olib" tugmasi bilan taqdirlashni o\'tkazing!',
            points: earnedTotal,
            skipAutoAward: true
          });
          return;
        }
        const f = finals[idx];
        const teamNow = getTeamName();
        container.innerHTML = `
          <div class="arcade-box">
            <div class="arcade-top-bar">
              <span class="pill pill-points">🏆 Final ${idx + 1} / ${finals.length}</span>
              <span class="pill pill-type">Navbat: <strong>${teamNow}</strong></span>
              <span class="pill pill-tag">+125 ballik savol</span>
            </div>
            <h3 class="challenge-prompt">${f.q}</h3>
            <div class="options-grid">
              ${f.opts.map((o, i) => `<button type="button" class="option-btn boss-opt" data-i="${i}">${o}</button>`).join('')}
            </div>
            <div class="sort-feedback-line" id="bossFb"></div>
          </div>
        `;
        container.querySelectorAll('.boss-opt').forEach((btn) => {
          btn.addEventListener('click', () => {
            const pick = Number(btn.dataset.i);
            const ok = pick === f.ans;
            container.querySelectorAll('.boss-opt').forEach((b, i) => {
              b.disabled = true;
              if (i === f.ans) b.classList.add('opt-correct');
              else if (i === pick && !ok) b.classList.add('opt-wrong');
            });
            const fb = container.querySelector('#bossFb');
            if (ok) {
              earnedTotal += 125;
              addScore(125);
              Sound.correct();
              fb.style.color = '#34d399';
              fb.textContent = `✅ Barakalla, ${teamNow}! +125 ball hisobga yozildi!`;
            } else {
              Sound.wrong();
              fb.style.color = '#fb7185';
              fb.textContent = `❌ To'g'ri javob: ${f.opts[f.ans]}`;
            }
            switchTurn();
            idx += 1;
            setTimeout(() => { if (container.isConnected) render(); }, 1100);
          });
        });
      }
      render();
    }

    const GAMES_B = {
      'duel-scale': runDuelScale,
      'myth-buster': runMythBuster,
      'co2-saver': runCo2Saver,
      'energy-math': runEnergyMath,
      'uzb-map': runUzbMap,
      'bubble-hunt': runBubbleHunt,
      'who-am-i': runWhoAmI,
      'boss-finale': runBossFinale
    };

    return GAMES_B;
  }

  root.createGamesArcadeB = createGamesB;
})(typeof globalThis !== 'undefined' ? globalThis : this);
