(function (root) {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const {
      WHEEL_SECTORS,
      SECTOR_ANGLE,
      getSectorIndexAtRotation,
      getSectorAtRotation,
      computeTargetRotation
    } = root.WheelMath;

    const SLIDES = root.SLIDES_DATA || [];
    const BARABAN_Q = root.BARABAN_QUESTIONS || [];
    const QUIZ30_Q = root.QUIZ30_QUESTIONS || [];
    const { SORT_ITEMS = [], MEMORY_PAIRS = [] } = root.MINIGAMES_DATA || {};
    const { mountChallenge, shuffleArray, getTypeLabel } = root.ChallengeRenderer;
    const { GAMES_CATALOG = [] } = root.GamesRegistry || {};
    const Sound = root.SoundFX;

    const TEACHER_TOTAL_SEC = 15 * 60; // 15 minut

    const state = {
      activeView: 'home',
      activeCategory: 'all',
      activeArcadeNumber: 5,
      teams: [
        { name: 'Quyoshlar', score: 0 },
        { name: 'Shamollar', score: 0 }
      ],
      activeTeam: 0,

      // Slides & 15:00 timer
      slideIdx: 0,
      timerSec: TEACHER_TOTAL_SEC,
      timerStarted: false,
      timerRunning: false,
      timerInterval: null,
      slidesLocked: false,
      emergencyClicks: 0,
      emergencyTimer: null,

      // Game 1: Baraban
      wheelRotation: 0,
      isSpinning: false,
      barabanAwaitingAnswer: false,
      usedBarabanIds: new Set(),

      // Game 2: 30 ta savol
      quiz30Results: new Map(), // id -> 'correct' | 'wrong'
      activeQuiz30Id: null,

      // Game 3: Sort arcade
      sortRunning: false,
      sortTimeLeft: 45,
      sortInterval: null,
      sortScore: 0,
      sortStreak: 0,
      sortQueue: [],
      sortIndex: 0,

      // Game 4: Memory
      memoryCards: [],
      memoryFlipped: [],
      memoryMatchedPairs: 0,
      memoryBusy: false
    };

    // ================= DOM HELPERS =================
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => Array.from(document.querySelectorAll(sel));

    const views = {
      home: $('#view-home'),
      slides: $('#view-slides'),
      allgames: $('#view-allgames'),
      arcade: $('#view-arcade'),
      baraban: $('#view-baraban'),
      quiz30: $('#view-quiz30'),
      sort: $('#view-sort'),
      memory: $('#view-memory')
    };

    // ================= CONFETTI ENGINE =================
    const confettiCanvas = $('#confettiCanvas');
    const cCtx = confettiCanvas.getContext('2d');
    let particles = [];
    let confettiRaf = null;

    function resizeConfetti() {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeConfetti);
    resizeConfetti();

    function launchConfetti(count = 75) {
      const colors = ['#fbbf24', '#10b981', '#38bdf8', '#f472b6', '#a78bfa', '#ffffff'];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * confettiCanvas.width,
          y: -15 - Math.random() * 60,
          vx: (Math.random() - 0.5) * 6,
          vy: 2.5 + Math.random() * 4.5,
          size: 5 + Math.random() * 6,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.25,
          color: colors[i % colors.length],
          alpha: 1
        });
      }
      if (!confettiRaf) tickConfetti();
    }

    function tickConfetti() {
      cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      particles = particles.filter((p) => p.y < confettiCanvas.height + 24 && p.alpha > 0.05);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.rot += p.vRot;
        if (p.y > confettiCanvas.height * 0.8) p.alpha -= 0.025;
        cCtx.save();
        cCtx.globalAlpha = Math.max(0, p.alpha);
        cCtx.translate(p.x, p.y);
        cCtx.rotate(p.rot);
        cCtx.fillStyle = p.color;
        cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        cCtx.restore();
      });

      if (particles.length > 0) {
        confettiRaf = requestAnimationFrame(tickConfetti);
      } else {
        confettiRaf = null;
        cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      }
    }

    // ================= SCOREBOARD & NAVIGATION =================
    function renderScoreboard() {
      $('#teamScore0').textContent = state.teams[0].score;
      $('#teamScore1').textContent = state.teams[1].score;
      $('#teamCard0').classList.toggle('is-active', state.activeTeam === 0);
      $('#teamCard1').classList.toggle('is-active', state.activeTeam === 1);
      $('#turnBadge0').classList.toggle('hidden', state.activeTeam !== 0);
      $('#turnBadge1').classList.toggle('hidden', state.activeTeam !== 1);

      const currentName = state.teams[state.activeTeam].name;
      const wheelTurn = $('#wheelTurnName');
      if (wheelTurn) wheelTurn.textContent = currentName;
      const sortTurn = $('#sortTeamLabel');
      if (sortTurn) sortTurn.textContent = currentName;
    }

    function addScore(points, teamIndex = state.activeTeam) {
      state.teams[teamIndex].score += points;
      renderScoreboard();
    }

    function switchTurn() {
      state.activeTeam = state.activeTeam === 0 ? 1 : 0;
      renderScoreboard();
    }

    function switchView(viewId) {
      if (!views[viewId]) return;
      Sound.click();
      state.activeView = viewId;

      Object.entries(views).forEach(([id, el]) => {
        el.classList.toggle('is-active', id === viewId);
      });
      $$('.nav-btn').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.nav === viewId);
      });

      if (viewId !== 'arcade') {
        const stage = $('#arcadeStage');
        if (stage) stage.innerHTML = '';
      }
      if (viewId === 'slides' && !state.timerStarted && !state.slidesLocked) {
        startTeacherTimer();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    $$('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => switchView(el.dataset.nav));
    });

    $('#teamName0').addEventListener('input', (e) => {
      state.teams[0].name = e.target.value.trim() || '1-Jamoa';
      renderScoreboard();
    });
    $('#teamName1').addEventListener('input', (e) => {
      state.teams[1].name = e.target.value.trim() || '2-Jamoa';
      renderScoreboard();
    });

    $('#teamCard0').addEventListener('click', (e) => {
      if (e.target.tagName === 'INPUT') return;
      state.activeTeam = 0;
      Sound.click();
      renderScoreboard();
    });
    $('#teamCard1').addEventListener('click', (e) => {
      if (e.target.tagName === 'INPUT') return;
      state.activeTeam = 1;
      Sound.click();
      renderScoreboard();
    });

    $('#switchTurnBtn').addEventListener('click', () => {
      Sound.click();
      switchTurn();
    });

    $('#resetScoresBtn').addEventListener('click', () => {
      Sound.click();
      state.teams[0].score = 0;
      state.teams[1].score = 0;
      state.activeTeam = 0;
      renderScoreboard();
    });

    $('#soundToggleBtn').addEventListener('click', () => {
      const muted = Sound.toggleMute();
      $('#soundToggleBtn').textContent = muted ? '🔇' : '🔊';
      if (!muted) Sound.click();
    });

    // ================= MODALS (RULES & WINNER) =================
    const rulesModal = $('#rulesModal');
    const winnerModal = $('#winnerModal');

    $('#rulesBtn').addEventListener('click', () => {
      Sound.click();
      rulesModal.classList.remove('hidden');
    });
    $('#closeRulesBtn').addEventListener('click', () => rulesModal.classList.add('hidden'));
    rulesModal.addEventListener('click', (e) => {
      if (e.target === rulesModal) rulesModal.classList.add('hidden');
    });

    $('#finishGameBtn').addEventListener('click', () => {
      Sound.victory();
      launchConfetti(110);
      const [t0, t1] = state.teams;
      let headline = '🤝 Do\'stlik g\'alaba qozondi (Durrang)!';
      if (t0.score > t1.score) headline = `🎉 G'olib jamoa: ${t0.name}!`;
      else if (t1.score > t0.score) headline = `🎉 G'olib jamoa: ${t1.name}!`;

      $('#winnerBody').innerHTML = `
        <div class="winner-trophy">🏆</div>
        <h2 class="winner-title">${headline}</h2>
        <p class="section-desc">6-"A" sinf o'quvchilari "Energiya manbayi" mavzusini a'lo darajada egalladilar!</p>
        <div class="winner-scores">
          <div class="winner-score-box ${t0.score >= t1.score ? 'is-top' : ''}">
            <div style="font-size:28px;">☀️</div>
            <strong style="font-size:18px;">${t0.name}</strong>
            <div style="font-size:32px;font-weight:900;color:#fbbf24;">${t0.score} ball</div>
          </div>
          <div class="winner-score-box ${t1.score >= t0.score ? 'is-top' : ''}">
            <div style="font-size:28px;">💨</div>
            <strong style="font-size:18px;">${t1.name}</strong>
            <div style="font-size:32px;font-weight:900;color:#fbbf24;">${t1.score} ball</div>
          </div>
        </div>
        <button type="button" id="closeWinnerContinueBtn" class="btn btn-primary">Davom etish</button>
      `;
      winnerModal.classList.remove('hidden');
      $('#closeWinnerContinueBtn').addEventListener('click', () => winnerModal.classList.add('hidden'));
    });

    $('#closeWinnerBtn').addEventListener('click', () => winnerModal.classList.add('hidden'));
    winnerModal.addEventListener('click', (e) => {
      if (e.target === winnerModal) winnerModal.classList.add('hidden');
    });

    // ================= SLIDES & 15:00 TIMER =================
    function formatMMSS(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function updateTimerUI() {
      const formatted = formatMMSS(state.timerSec);
      $('#teacherTimerClock').textContent = formatted;
      $('#navTimerBadge').textContent = state.slidesLocked ? '🔒 00:00' : formatted;
      const pct = Math.max(0, (state.timerSec / TEACHER_TOTAL_SEC) * 100);
      $('#teacherTimerBar').style.width = `${pct}%`;

      const panel = $('#teacherTimerPanel');
      panel.classList.toggle('is-warn', state.timerSec <= 180 && state.timerSec > 60);
      panel.classList.toggle('is-danger', state.timerSec <= 60);
      $('#timerToggleBtn').textContent = state.timerRunning ? '⏸ Pauza' : '▶ Davom';
    }

    function startTeacherTimer() {
      if (state.slidesLocked || state.timerRunning) return;
      state.timerStarted = true;
      state.timerRunning = true;
      updateTimerUI();

      state.timerInterval = setInterval(() => {
        if (!state.timerRunning) return;
        state.timerSec = Math.max(0, state.timerSec - 1);
        if (state.timerSec === 60) Sound.timerWarn();
        updateTimerUI();

        if (state.timerSec === 0) {
          clearInterval(state.timerInterval);
          state.timerInterval = null;
          state.timerRunning = false;
          state.slidesLocked = true;
          Sound.timerDone();
          $('#slideLockOverlay').classList.remove('hidden');
          updateTimerUI();
        }
      }, 1000);
    }

    function toggleTeacherTimer() {
      if (state.slidesLocked) return;
      Sound.click();
      if (state.timerRunning) {
        state.timerRunning = false;
        clearInterval(state.timerInterval);
        state.timerInterval = null;
        updateTimerUI();
      } else {
        startTeacherTimer();
      }
    }

    $('#timerToggleBtn').addEventListener('click', toggleTeacherTimer);

    $('#emergencyUnlockBtn').addEventListener('click', () => {
      state.emergencyClicks += 1;
      clearTimeout(state.emergencyTimer);
      state.emergencyTimer = setTimeout(() => { state.emergencyClicks = 0; }, 1400);

      if (state.emergencyClicks >= 2) {
        state.emergencyClicks = 0;
        state.slidesLocked = false;
        state.timerSec = TEACHER_TOTAL_SEC;
        state.timerStarted = false;
        state.timerRunning = false;
        $('#slideLockOverlay').classList.add('hidden');
        updateTimerUI();
        startTeacherTimer();
        Sound.correct();
      }
    });

    function renderSlides() {
      const slide = SLIDES[state.slideIdx];
      if (!slide) return;

      $('#slideCounterText').textContent = `${state.slideIdx + 1} / ${SLIDES.length} Slayd`;
      $('#prevSlideBtn').disabled = state.slideIdx === 0;
      $('#nextSlideBtn').disabled = state.slideIdx === SLIDES.length - 1;

      const card = $('#slideCard');
      card.innerHTML = `
        <div class="slide-text">
          <span class="slide-badge">${slide.badge}</span>
          <h2 class="slide-title">${slide.title}</h2>
          <p class="slide-subtitle">${slide.subtitle}</p>
          <p class="slide-lead">${slide.lead}</p>
          <ul class="slide-points">
            ${slide.points.map((pt) => `<li>${pt}</li>`).join('')}
          </ul>
          <div class="slide-tip">💡 <strong>Eslatma:</strong> ${slide.tip}</div>
        </div>
        <div class="slide-visual">
          ${slide.svg}
          ${slide.isFinal ? `<button type="button" id="slideFinalStartBtn" class="btn btn-gold btn-lg">🎡 1-O'yin: Barabanga O'tish →</button>` : ''}
        </div>
      `;

      const finalBtn = $('#slideFinalStartBtn');
      if (finalBtn) {
        finalBtn.addEventListener('click', () => switchView('baraban'));
      }

      const dotsWrap = $('#slideDots');
      dotsWrap.innerHTML = '';
      SLIDES.forEach((s, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `slide-dot ${idx === state.slideIdx ? 'is-active' : ''}`;
        dot.textContent = idx + 1;
        dot.title = s.title;
        dot.addEventListener('click', () => {
          Sound.click();
          state.slideIdx = idx;
          renderSlides();
        });
        dotsWrap.appendChild(dot);
      });
    }

    $('#prevSlideBtn').addEventListener('click', () => {
      if (state.slideIdx > 0) {
        Sound.click();
        state.slideIdx -= 1;
        renderSlides();
      }
    });

    $('#nextSlideBtn').addEventListener('click', () => {
      if (state.slideIdx < SLIDES.length - 1) {
        Sound.click();
        state.slideIdx += 1;
        renderSlides();
      }
    });

    // ================= GAME 1: BARABAN WHEEL (100 - 700) =================
    function buildWheelSvg() {
      const svg = $('#wheelSvg');
      const radius = 195;
      let markup = '';

      WHEEL_SECTORS.forEach((sec, idx) => {
        const a0 = idx * SECTOR_ANGLE;
        const a1 = (idx + 1) * SECTOR_ANGLE;
        const r0 = (a0 * Math.PI) / 180;
        const r1 = (a1 * Math.PI) / 180;

        // 0 deg = top (0, -R), clockwise
        const x0 = radius * Math.sin(r0);
        const y0 = -radius * Math.cos(r0);
        const x1 = radius * Math.sin(r1);
        const y1 = -radius * Math.cos(r1);

        const midDeg = (idx + 0.5) * SECTOR_ANGLE;
        const midRad = (midDeg * Math.PI) / 180;
        const tx = 132 * Math.sin(midRad);
        const ty = -132 * Math.cos(midRad);

        markup += `
          <path d="M 0 0 L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${radius} ${radius} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z"
                fill="${sec.color}" stroke="#071324" stroke-width="3" />
          <g transform="translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) rotate(${midDeg.toFixed(2)})">
            <text x="0" y="6" text-anchor="middle" fill="${sec.textColor}" font-size="25" font-weight="900" font-family="Outfit, sans-serif">${sec.label}</text>
            <text x="0" y="23" text-anchor="middle" fill="${sec.textColor}" fill-opacity="0.85" font-size="10.5" font-weight="700" font-family="Outfit, sans-serif">BALL</text>
          </g>
        `;
      });

      // Outer decorative ring dots
      for (let i = 0; i < 28; i++) {
        const rad = ((i * 360) / 28) * (Math.PI / 180);
        const dx = 186 * Math.sin(rad);
        const dy = -186 * Math.cos(rad);
        markup += `<circle cx="${dx.toFixed(2)}" cy="${dy.toFixed(2)}" r="3.2" fill="#ffffff" fill-opacity="0.7" />`;
      }

      svg.innerHTML = markup;
    }

    function updateBarabanStatusUI() {
      const remainingTotal = BARABAN_Q.length - state.usedBarabanIds.size;
      $('#barabanRemainingBadge').textContent = `Qolgan savollar: ${remainingTotal} / ${BARABAN_Q.length}`;

      const strip = $('#tierStatusStrip');
      strip.innerHTML = WHEEL_SECTORS.map((sec) => {
        const left = BARABAN_Q.filter((q) => q.points === sec.points && !state.usedBarabanIds.has(q.id)).length;
        return `<div class="tier-chip ${left === 0 ? 'is-empty' : ''}"><strong>${sec.points}</strong><span>${left} ta</span></div>`;
      }).join('');

      const spinDisabled = state.isSpinning || state.barabanAwaitingAnswer || remainingTotal === 0;
      $('#spinWheelBtn').disabled = spinDisabled;
      $('#wheelCenterBtn').disabled = spinDisabled;
      if (remainingTotal === 0) {
        $('#spinWheelBtn').textContent = '✅ Barcha 35 savol o\'ynaldi! (Yangilang)';
      } else if (state.barabanAwaitingAnswer) {
        $('#spinWheelBtn').textContent = '⏳ Avval savolga javob bering';
      } else {
        $('#spinWheelBtn').textContent = '🎡 BARABANNI AYLANTIRISH';
      }
    }

    function spinWheel() {
      if (state.isSpinning || state.barabanAwaitingAnswer) return;

      const availableIndices = WHEEL_SECTORS
        .map((sec, idx) => ({
          idx,
          hasQuestions: BARABAN_Q.some((q) => q.points === sec.points && !state.usedBarabanIds.has(q.id))
        }))
        .filter((x) => x.hasQuestions)
        .map((x) => x.idx);

      if (availableIndices.length === 0) {
        updateBarabanStatusUI();
        return;
      }

      const targetIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
      const startRotation = state.wheelRotation;
      const finalRotation = computeTargetRotation({
        currentRotation: startRotation,
        targetIndex,
        extraTurns: 6 + Math.floor(Math.random() * 3),
        randomUnit: 0.25 + Math.random() * 0.5
      });

      state.isSpinning = true;
      updateBarabanStatusUI();

      const banner = $('#wheelResultBanner');
      banner.classList.remove('is-highlight');
      banner.innerHTML = '🎡 <strong>Baraban aylanmoqda...</strong> Omad!';

      const rotator = $('#wheelRotator');
      const duration = 4100;
      const startTime = performance.now();
      let lastSector = getSectorIndexAtRotation(startRotation);

      function step(now) {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - t, 3.6);
        const currentRot = startRotation + (finalRotation - startRotation) * eased;

        rotator.style.transform = `rotate(${currentRot}deg)`;

        const curSector = getSectorIndexAtRotation(currentRot);
        if (curSector !== lastSector) {
          lastSector = curSector;
          Sound.tick(1 - t);
        }

        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          state.wheelRotation = finalRotation;
          state.isSpinning = false;

          const landed = getSectorAtRotation(finalRotation);
          Sound.spinLand();
          if (landed.points >= 500) launchConfetti(55);

          banner.classList.add('is-highlight');
          banner.innerHTML = `🎉 <strong>${landed.points} BALL TUSHDI!</strong> ${landed.points} ballik savol ochildi — javob bering!`;

          openBarabanChallenge(landed.points);
          if (window.innerWidth <= 1040) {
            $('#barabanChallengeShell').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      }

      requestAnimationFrame(step);
    }

    function openBarabanChallenge(points) {
      const pool = BARABAN_Q.filter((q) => q.points === points && !state.usedBarabanIds.has(q.id));
      if (pool.length === 0) {
        updateBarabanStatusUI();
        return;
      }

      const chosen = pool[Math.floor(Math.random() * pool.length)];
      state.barabanAwaitingAnswer = true;
      updateBarabanStatusUI();

      const shell = $('#barabanChallengeShell');
      const currentTeamName = state.teams[state.activeTeam].name;

      mountChallenge(shell, chosen, {
        activeTeamName: currentTeamName,
        onNextLabel: '🎡 Yana baraban aylantirish',
        onNext: () => {
          state.barabanAwaitingAnswer = false;
          updateBarabanStatusUI();
          spinWheel();
        },
        onComplete: (isCorrect, pts) => {
          state.usedBarabanIds.add(chosen.id);
          state.barabanAwaitingAnswer = false;
          if (isCorrect) {
            addScore(pts);
            if (pts >= 500) launchConfetti(45);
          }
          switchTurn();
          updateBarabanStatusUI();
        }
      });
    }

    $('#spinWheelBtn').addEventListener('click', spinWheel);
    $('#wheelCenterBtn').addEventListener('click', spinWheel);

    $('#resetBarabanBtn').addEventListener('click', () => {
      Sound.click();
      state.usedBarabanIds.clear();
      state.barabanAwaitingAnswer = false;
      $('#wheelResultBanner').classList.remove('is-highlight');
      $('#wheelResultBanner').innerHTML = `🎯 <strong>Navbat: ${state.teams[state.activeTeam].name}</strong> — Boshlash uchun barabanni aylantiring!`;
      $('#barabanChallengeShell').innerHTML = `
        <div class="empty-stage">
          <div class="empty-emoji">🎡</div>
          <h3>Baraban savollari yangilandi!</h3>
          <p>Endi barcha 35 ta savol (100 dan 700 ballgacha) yana tayyor. Barabanni aylantiring!</p>
        </div>`;
      updateBarabanStatusUI();
    });

    // ================= GAME 2: 30 TA SAVOL-JAVOB =================
    function renderQuiz30Grid() {
      const doneCount = state.quiz30Results.size;
      $('#quiz30ProgressPill').textContent = `Bajarildi: ${doneCount} / ${QUIZ30_Q.length}`;
      $('#quiz30ProgressFill').style.width = `${(doneCount / QUIZ30_Q.length) * 100}%`;

      const grid = $('#quiz30Grid');
      grid.innerHTML = '';

      QUIZ30_Q.forEach((q) => {
        const res = state.quiz30Results.get(q.id);
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'q30-card';
        if (state.activeQuiz30Id === q.id) card.classList.add('is-active');
        if (res === 'correct') card.classList.add('is-done-correct');
        if (res === 'wrong') card.classList.add('is-done-wrong');

        let statusText = 'Ochilmagan ▶';
        if (res === 'correct') statusText = '✅ To\'g\'ri yechildi';
        if (res === 'wrong') statusText = '❌ Xato javob';

        card.innerHTML = `
          <div class="q30-top">
            <span class="q30-num">#${q.number}</span>
            <span class="q30-pts">${q.points} ball</span>
          </div>
          <span class="q30-type">${getTypeLabel(q.type)}</span>
          <span class="q30-status">${statusText}</span>
        `;

        card.addEventListener('click', () => {
          Sound.click();
          openQuiz30Item(q.number);
        });

        grid.appendChild(card);
      });
    }

    function openQuiz30Item(number) {
      const idx = QUIZ30_Q.findIndex((q) => q.number === number);
      if (idx === -1) return;
      const q = QUIZ30_Q[idx];
      state.activeQuiz30Id = q.id;
      renderQuiz30Grid();

      const stage = $('#quiz30ActiveStage');
      stage.classList.remove('hidden');
      stage.innerHTML = `
        <div class="quiz30-stage-head">
          <span class="pill pill-points">📌 Savol #${q.number} / ${QUIZ30_Q.length}</span>
          <button type="button" id="closeQuiz30StageBtn" class="btn btn-ghost btn-xs">✕ Yopish</button>
        </div>
        <div id="quiz30ChallengeMount"></div>
      `;

      $('#closeQuiz30StageBtn').addEventListener('click', () => {
        stage.classList.add('hidden');
        state.activeQuiz30Id = null;
        renderQuiz30Grid();
      });

      const nextQ = QUIZ30_Q[idx + 1] || null;
      mountChallenge($('#quiz30ChallengeMount'), q, {
        activeTeamName: state.teams[state.activeTeam].name,
        onNextLabel: nextQ ? `Keyingi savol (#${nextQ.number}) →` : '🏆 Barcha 30 ta yakunlandi!',
        onNext: () => {
          if (nextQ) {
            openQuiz30Item(nextQ.number);
          } else {
            stage.classList.add('hidden');
            state.activeQuiz30Id = null;
            renderQuiz30Grid();
            launchConfetti(90);
          }
        },
        onComplete: (isCorrect, pts) => {
          const alreadyAnswered = state.quiz30Results.has(q.id);
          if (!alreadyAnswered) {
            state.quiz30Results.set(q.id, isCorrect ? 'correct' : 'wrong');
            if (isCorrect) {
              addScore(pts);
            }
            switchTurn();
          }
          renderQuiz30Grid();
        }
      });

      stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    $('#startSequentialQuizBtn').addEventListener('click', () => {
      Sound.click();
      const firstOpen = QUIZ30_Q.find((q) => !state.quiz30Results.has(q.id)) || QUIZ30_Q[0];
      openQuiz30Item(firstOpen.number);
    });

    $('#resetQuiz30Btn').addEventListener('click', () => {
      Sound.click();
      state.quiz30Results.clear();
      state.activeQuiz30Id = null;
      $('#quiz30ActiveStage').classList.add('hidden');
      renderQuiz30Grid();
    });

    // ================= GAME 3: TEZKOR SARALASH =================
    function stopSortGame(awardTeam = false) {
      state.sortRunning = false;
      clearInterval(state.sortInterval);
      state.sortInterval = null;

      if (awardTeam && state.sortScore > 0) {
        addScore(state.sortScore);
        Sound.victory();
        launchConfetti(60);
      }

      const stage = $('#sortStage');
      const teamName = state.teams[state.activeTeam].name;
      stage.innerHTML = `
        <div class="empty-stage">
          <div class="empty-emoji">${awardTeam ? '🎉' : '♻️'}</div>
          <h3>${awardTeam ? `Vaqt tugadi! +${state.sortScore} ball "${teamName}" hisobiga qo'shildi!` : 'Tezkor Saralashga tayyormisiz?'}</h3>
          <p>Navbatdagi jamoa 45 soniya ichida energiya manbalarini Qayta tiklanadigan yoki Qayta tiklanmaydigan guruhlarga tezkor ajratadi.</p>
          <button type="button" id="restartSortBtn" class="btn btn-emerald btn-xl">▶ Saralash O'yinini Boshlash</button>
        </div>
      `;

      if (awardTeam) switchTurn();
      $('#restartSortBtn').addEventListener('click', startSortGame);
    }

    function renderSortCurrentItem() {
      if (!state.sortRunning) return;
      if (state.sortIndex >= state.sortQueue.length) {
        state.sortQueue = shuffleArray(SORT_ITEMS);
        state.sortIndex = 0;
      }

      const item = state.sortQueue[state.sortIndex];
      const stage = $('#sortStage');
      stage.innerHTML = `
        <div class="sort-arcade-card">
          <div class="sort-flash-item">
            <span class="sort-flash-icon">${item.icon}</span>
            <h3 class="sort-flash-title">${item.label}</h3>
            <p class="sort-flash-sub">Bu manba qaysi guruhga kiradi?</p>
          </div>
          <div class="sort-buckets">
            <button type="button" class="bucket-btn bucket-renewable" data-cat="renewable">♻️ Qayta tiklanadigan</button>
            <button type="button" class="bucket-btn bucket-nonrenewable" data-cat="nonrenewable">⛏️ Qayta tiklanmaydigan</button>
          </div>
          <div class="sort-feedback-line" id="sortFeedbackLine"></div>
        </div>
      `;

      stage.querySelectorAll('.bucket-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!state.sortRunning) return;
          const ok = btn.dataset.cat === item.category;
          const fb = $('#sortFeedbackLine');

          if (ok) {
            state.sortStreak += 1;
            const gained = 50 + (state.sortStreak - 1) * 10;
            state.sortScore += gained;
            Sound.correct();
            fb.style.color = '#34d399';
            fb.textContent = `✅ To'g'ri! +${gained} ball (${item.hint})`;
          } else {
            state.sortStreak = 0;
            Sound.wrong();
            fb.style.color = '#fb7185';
            fb.textContent = `❌ Xato! ${item.label} — ${item.category === 'renewable' ? 'Qayta tiklanadigan' : 'Qayta tiklanmaydigan'}`;
          }

          $('#sortScorePill').textContent = `Joriy ball: ${state.sortScore}`;
          $('#sortStreakPill').textContent = `🔥 Seriya: ${state.sortStreak}`;
          state.sortIndex += 1;

          setTimeout(() => {
            if (state.sortRunning) renderSortCurrentItem();
          }, 480);
        });
      });
    }

    function startSortGame() {
      Sound.click();
      clearInterval(state.sortInterval);
      state.sortRunning = true;
      state.sortTimeLeft = 45;
      state.sortScore = 0;
      state.sortStreak = 0;
      state.sortQueue = shuffleArray(SORT_ITEMS);
      state.sortIndex = 0;

      $('#sortTimerPill').textContent = '⏱ 45s';
      $('#sortScorePill').textContent = 'Joriy ball: 0';
      $('#sortStreakPill').textContent = '🔥 Seriya: 0';

      renderSortCurrentItem();

      state.sortInterval = setInterval(() => {
        state.sortTimeLeft -= 1;
        $('#sortTimerPill').textContent = `⏱ ${state.sortTimeLeft}s`;
        if (state.sortTimeLeft <= 5 && state.sortTimeLeft > 0) Sound.timerWarn();
        if (state.sortTimeLeft <= 0) {
          stopSortGame(true);
        }
      }, 1000);
    }

    $('#startSortGameBtn').addEventListener('click', startSortGame);

    // ================= GAME 4: ENERGIYA JUFTLIKLARI (MEMORY) =================
    function initMemoryGame() {
      const cards = [];
      MEMORY_PAIRS.forEach((p) => {
        cards.push({ uid: `${p.id}-a`, pairId: p.id, icon: p.sourceIcon, text: p.sourceText, flipped: false, matched: false });
        cards.push({ uid: `${p.id}-b`, pairId: p.id, icon: p.targetIcon, text: p.targetText, flipped: false, matched: false });
      });
      state.memoryCards = shuffleArray(cards);
      state.memoryFlipped = [];
      state.memoryMatchedPairs = 0;
      state.memoryBusy = false;
      renderMemoryGrid();
    }

    function renderMemoryGrid() {
      $('#memoryPairsPill').textContent = `Topildi: ${state.memoryMatchedPairs} / ${MEMORY_PAIRS.length}`;
      const grid = $('#memoryGrid');
      grid.innerHTML = '';

      state.memoryCards.forEach((card, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mem-card';
        if (card.flipped) btn.classList.add('is-flipped');
        if (card.matched) btn.classList.add('is-matched');
        btn.disabled = card.matched;

        if (card.flipped || card.matched) {
          btn.innerHTML = `<span class="mem-icon">${card.icon}</span><span class="mem-text">${card.text}</span>`;
        } else {
          btn.innerHTML = `<span class="mem-back">⚡</span><span class="mem-text" style="opacity:0.6;">Ochish</span>`;
        }

        btn.addEventListener('click', () => handleMemoryClick(idx));
        grid.appendChild(btn);
      });
    }

    function handleMemoryClick(idx) {
      if (state.memoryBusy) return;
      const card = state.memoryCards[idx];
      if (card.flipped || card.matched) return;

      Sound.click();
      card.flipped = true;
      state.memoryFlipped.push(idx);
      renderMemoryGrid();

      if (state.memoryFlipped.length === 2) {
        const [i1, i2] = state.memoryFlipped;
        const c1 = state.memoryCards[i1];
        const c2 = state.memoryCards[i2];

        if (c1.pairId === c2.pairId) {
          c1.matched = true;
          c2.matched = true;
          state.memoryFlipped = [];
          state.memoryMatchedPairs += 1;
          addScore(100);
          Sound.correct();
          renderMemoryGrid();

          if (state.memoryMatchedPairs === MEMORY_PAIRS.length) {
            Sound.victory();
            launchConfetti(90);
          }
        } else {
          state.memoryBusy = true;
          Sound.wrong();
          setTimeout(() => {
            c1.flipped = false;
            c2.flipped = false;
            state.memoryFlipped = [];
            state.memoryBusy = false;
            switchTurn();
            renderMemoryGrid();
          }, 820);
        }
      }
    }

    $('#resetMemoryBtn').addEventListener('click', () => {
      Sound.click();
      initMemoryGame();
    });

    // ================= 20 TA O'YIN KATALOGI & ARCADE =================
    const arcadeCtx = {
      Sound,
      addScore,
      switchTurn,
      launchConfetti,
      getTeamName: () => state.teams[state.activeTeam].name,
      goHomeGrid: () => switchView('allgames')
    };
    const arcadeRunners = {
      ...(root.createGamesArcadeA ? root.createGamesArcadeA(arcadeCtx) : {}),
      ...(root.createGamesArcadeB ? root.createGamesArcadeB(arcadeCtx) : {})
    };

    function launchGameEntry(game) {
      if (!game) return;
      if (game.mode === 'view' && game.targetView) {
        switchView(game.targetView);
        return;
      }
      const runner = arcadeRunners[game.id];
      if (!runner) return;

      state.activeArcadeNumber = game.number;
      $('#arcadeGameNumber').textContent = `${game.number}-O'YIN • ${game.categoryLabel.toUpperCase()}`;
      $('#arcadeGameTitle').textContent = `${game.icon} ${game.title}`;
      $('#arcadeGameDesc').textContent = game.desc;
      $('#arcadePrevBtn').disabled = game.number <= 1;
      $('#arcadeNextBtn').disabled = game.number >= GAMES_CATALOG.length;

      switchView('arcade');
      $$('.nav-btn').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.nav === 'allgames');
      });

      const stage = $('#arcadeStage');
      stage.innerHTML = '';
      const sessionEl = document.createElement('div');
      sessionEl.className = 'arcade-mount-session';
      stage.appendChild(sessionEl);
      runner(sessionEl);
    }

    function renderCatalogGrid(gridEl) {
      if (!gridEl) return;
      const filtered = state.activeCategory === 'all'
        ? GAMES_CATALOG
        : GAMES_CATALOG.filter((g) => g.category === state.activeCategory);

      gridEl.innerHTML = '';
      filtered.forEach((game) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'game20-card';
        card.innerHTML = `
          <div class="game20-top">
            <span class="game20-num">${game.number}-O'YIN</span>
            <span class="game20-pts">${game.pointsLabel}</span>
          </div>
          <div class="game20-head">
            <div class="mode-icon ${game.colorClass}">${game.icon}</div>
            <div>
              <h3>${game.title}</h3>
              <span class="game20-cat">${game.categoryLabel}</span>
            </div>
          </div>
          <p class="game20-desc">${game.desc}</p>
          <span class="game20-play">O'ynash →</span>
        `;
        card.addEventListener('click', () => {
          Sound.click();
          launchGameEntry(game);
        });
        gridEl.appendChild(card);
      });
    }

    function renderAllCatalogs() {
      $$('.filter-pill').forEach((pill) => {
        pill.classList.toggle('is-active', pill.dataset.cat === state.activeCategory);
      });
      renderCatalogGrid($('#homeGamesGrid'));
      renderCatalogGrid($('#allGamesGrid'));
    }

    $$('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        Sound.click();
        state.activeCategory = pill.dataset.cat || 'all';
        renderAllCatalogs();
      });
    });

    $('#arcadePrevBtn').addEventListener('click', () => {
      const target = GAMES_CATALOG.find((g) => g.number === state.activeArcadeNumber - 1);
      if (target) launchGameEntry(target);
    });

    $('#arcadeNextBtn').addEventListener('click', () => {
      const target = GAMES_CATALOG.find((g) => g.number === state.activeArcadeNumber + 1);
      if (target) launchGameEntry(target);
    });

    // ================= INITIALIZE =================
    renderScoreboard();
    updateTimerUI();
    renderSlides();
    buildWheelSvg();
    updateBarabanStatusUI();
    renderQuiz30Grid();
    initMemoryGame();
    renderAllCatalogs();
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
