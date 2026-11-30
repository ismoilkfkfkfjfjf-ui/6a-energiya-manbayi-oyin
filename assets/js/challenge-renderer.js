(function (root) {
  'use strict';

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function shuffleNonIdentity(list) {
    if (list.length <= 1) return list.slice();
    let candidate = shuffleArray(list);
    let tries = 0;
    while (candidate.every((v, idx) => v === list[idx]) && tries < 10) {
      candidate = shuffleArray(list);
      tries++;
    }
    return candidate;
  }

  function getTypeLabel(type) {
    switch (type) {
      case 'choice': return 'Test Viktorina';
      case 'truefalse': return 'To\'g\'ri / Noto\'g\'ri';
      case 'match': return 'Juftlash O\'yini';
      case 'order': return 'Zanjir Tuzish';
      case 'sort': return 'Guruhga Ajratish';
      default: return 'Savol';
    }
  }

  /**
   * 1-O'yin (Baraban) va 2-O'yin (30 ta savol) uchun yagona interaktiv o'yin renderer.
   * Har qanday savol turini bitta toza interfeysda ko'rsatadi va `onComplete(isCorrect, points)` chaqiradi.
   */
  function mountChallenge(container, challenge, options) {
    const {
      activeTeamName = '1-Jamoa',
      onComplete,
      onNextLabel = null,
      onNext = null
    } = options || {};

    let resolved = false;
    container.innerHTML = '';

    const wrap = document.createElement('div');
    wrap.className = 'challenge-box';

    const meta = document.createElement('div');
    meta.className = 'challenge-meta';
    meta.innerHTML = `
      <span class="pill pill-points">⚡ ${challenge.points} BALL</span>
      <span class="pill pill-type">${getTypeLabel(challenge.type)}</span>
      <span class="pill pill-tag">${challenge.tag}</span>
      <span class="pill pill-team">Navbat: <strong>${activeTeamName}</strong></span>
    `;
    wrap.appendChild(meta);

    const promptEl = document.createElement('h3');
    promptEl.className = 'challenge-prompt';
    promptEl.textContent = challenge.prompt;
    wrap.appendChild(promptEl);

    const bodyEl = document.createElement('div');
    bodyEl.className = 'challenge-body';
    wrap.appendChild(bodyEl);

    const feedbackEl = document.createElement('div');
    feedbackEl.className = 'challenge-feedback hidden';
    wrap.appendChild(feedbackEl);

    container.appendChild(wrap);

    function finish(isCorrect, revealText = '') {
      if (resolved) return;
      resolved = true;

      if (isCorrect) {
        root.SoundFX && root.SoundFX.correct();
      } else {
        root.SoundFX && root.SoundFX.wrong();
      }

      feedbackEl.classList.remove('hidden');
      feedbackEl.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
      feedbackEl.innerHTML = `
        <div class="feedback-head">
          <span class="feedback-badge">${isCorrect ? `✅ Barakalla! +${challenge.points} ball (${activeTeamName})` : '❌ Afsus, bu safar xato!'}</span>
        </div>
        ${revealText ? `<p class="feedback-reveal">${revealText}</p>` : ''}
        <p class="feedback-explain">💡 <strong>Ilmiy izoh:</strong> ${challenge.explain}</p>
        ${onNext ? `<div class="feedback-actions"><button type="button" class="btn btn-primary btn-next-challenge">${onNextLabel || 'Davom etish →'}</button></div>` : ''}
      `;

      if (onNext) {
        feedbackEl.querySelector('.btn-next-challenge').addEventListener('click', () => {
          root.SoundFX && root.SoundFX.click();
          onNext();
        });
      }

      if (typeof onComplete === 'function') {
        onComplete(isCorrect, challenge.points);
      }
    }

    if (challenge.type === 'choice') {
      const letters = ['A', 'B', 'C', 'D'];
      const grid = document.createElement('div');
      grid.className = 'options-grid';

      challenge.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.innerHTML = `<span class="opt-letter">${letters[idx]}</span><span class="opt-text"></span>`;
        btn.querySelector('.opt-text').textContent = optText;

        btn.addEventListener('click', () => {
          if (resolved) return;
          const isCorrect = idx === challenge.answerIndex;
          const buttons = grid.querySelectorAll('.option-btn');
          buttons.forEach((b, bIdx) => {
            b.disabled = true;
            if (bIdx === challenge.answerIndex) b.classList.add('opt-correct');
            else if (bIdx === idx && !isCorrect) b.classList.add('opt-wrong');
          });
          finish(isCorrect, isCorrect ? '' : `To'g'ri javob: ${letters[challenge.answerIndex]}) ${challenge.options[challenge.answerIndex]}`);
        });

        grid.appendChild(btn);
      });

      bodyEl.appendChild(grid);
    } else if (challenge.type === 'truefalse') {
      const grid = document.createElement('div');
      grid.className = 'tf-grid';

      [
        { val: true, label: '✅ TO\'G\'RI', cls: 'tf-true' },
        { val: false, label: '❌ NOTO\'G\'RI', cls: 'tf-false' }
      ].forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `tf-btn ${item.cls}`;
        btn.textContent = item.label;

        btn.addEventListener('click', () => {
          if (resolved) return;
          const isCorrect = item.val === challenge.answer;
          grid.querySelectorAll('.tf-btn').forEach((b) => {
            b.disabled = true;
            const bVal = b.classList.contains('tf-true');
            if (bVal === challenge.answer) b.classList.add('opt-correct');
            else if (b === btn && !isCorrect) b.classList.add('opt-wrong');
          });
          finish(isCorrect, isCorrect ? '' : `To'g'ri javob: ${challenge.answer ? 'TO\'G\'RI' : 'NOTO\'G\'RI'}`);
        });

        grid.appendChild(btn);
      });

      bodyEl.appendChild(grid);
    } else if (challenge.type === 'match') {
      const instr = document.createElement('p');
      instr.className = 'sub-instr';
      instr.textContent = 'Chap ustundan bitta elementni, so\'ng o\'ng ustundan unga mos juftini tanlang:';
      bodyEl.appendChild(instr);

      const cols = document.createElement('div');
      cols.className = 'match-columns';

      const leftCol = document.createElement('div');
      leftCol.className = 'match-col';
      const rightCol = document.createElement('div');
      rightCol.className = 'match-col';

      const rightOrder = shuffleNonIdentity(challenge.pairs.map((p, idx) => ({ text: p.right, pairIdx: idx })));

      let selectedLeft = null;
      const assignments = new Map(); // pairIdx -> chosenRightPairIdx
      const leftBtns = [];
      const rightBtns = [];

      const palette = ['#38bdf8', '#fbbf24', '#34d399', '#f472b6'];

      function refreshPairColors() {
        leftBtns.forEach((b, idx) => {
          b.style.borderColor = '';
          b.classList.remove('is-selected', 'is-paired');
          if (selectedLeft === idx) b.classList.add('is-selected');
          if (assignments.has(idx)) {
            b.classList.add('is-paired');
            b.style.borderColor = palette[idx % palette.length];
          }
        });
        rightBtns.forEach((b) => {
          b.style.borderColor = '';
          b.classList.remove('is-paired');
          const rIdx = Number(b.dataset.pairIdx);
          for (const [lIdx, assignedR] of assignments.entries()) {
            if (assignedR === rIdx) {
              b.classList.add('is-paired');
              b.style.borderColor = palette[lIdx % palette.length];
            }
          }
        });
      }

      challenge.pairs.forEach((p, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'match-btn';
        btn.textContent = p.left;
        btn.addEventListener('click', () => {
          if (resolved) return;
          root.SoundFX && root.SoundFX.click();
          selectedLeft = selectedLeft === idx ? null : idx;
          refreshPairColors();
        });
        leftBtns.push(btn);
        leftCol.appendChild(btn);
      });

      rightOrder.forEach((r) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'match-btn';
        btn.dataset.pairIdx = String(r.pairIdx);
        btn.textContent = r.text;
        btn.addEventListener('click', () => {
          if (resolved || selectedLeft === null) return;
          root.SoundFX && root.SoundFX.click();
          for (const [k, v] of assignments.entries()) {
            if (v === r.pairIdx) assignments.delete(k);
          }
          assignments.set(selectedLeft, r.pairIdx);
          selectedLeft = null;
          refreshPairColors();
          checkBtn.disabled = assignments.size < challenge.pairs.length;
        });
        rightBtns.push(btn);
        rightCol.appendChild(btn);
      });

      cols.appendChild(leftCol);
      cols.appendChild(rightCol);
      bodyEl.appendChild(cols);

      const checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = 'btn btn-accent btn-check';
      checkBtn.textContent = '✓ Juftliklarni tekshirish';
      checkBtn.disabled = true;

      checkBtn.addEventListener('click', () => {
        if (resolved) return;
        let allCorrect = true;
        leftBtns.forEach((b, idx) => {
          b.disabled = true;
          const ok = assignments.get(idx) === idx;
          if (!ok) allCorrect = false;
          b.classList.add(ok ? 'opt-correct' : 'opt-wrong');
        });
        rightBtns.forEach((b) => { b.disabled = true; });
        checkBtn.disabled = true;

        const answerSummary = challenge.pairs.map((p) => `${p.left} → ${p.right}`).join(' | ');
        finish(allCorrect, allCorrect ? '' : `To'g'ri juftliklar: ${answerSummary}`);
      });

      bodyEl.appendChild(checkBtn);
    } else if (challenge.type === 'order') {
      const instr = document.createElement('p');
      instr.className = 'sub-instr';
      instr.textContent = 'Bosqichlarni ↑ va ↓ tugmalari orqali 1-bosqichdan oxirigacha to\'g\'ri tartibda tering:';
      bodyEl.appendChild(instr);

      let currentOrder = shuffleNonIdentity(challenge.steps.map((text, idx) => ({ text, correctIdx: idx })));
      const listEl = document.createElement('div');
      listEl.className = 'order-list';
      bodyEl.appendChild(listEl);

      function renderOrderList() {
        listEl.innerHTML = '';
        currentOrder.forEach((item, pos) => {
          const row = document.createElement('div');
          row.className = 'order-row';
          row.innerHTML = `
            <span class="order-num">${pos + 1}</span>
            <span class="order-text"></span>
            <div class="order-controls">
              <button type="button" class="order-move" data-dir="-1" ${pos === 0 || resolved ? 'disabled' : ''} aria-label="Yuqoriga">↑</button>
              <button type="button" class="order-move" data-dir="1" ${pos === currentOrder.length - 1 || resolved ? 'disabled' : ''} aria-label="Pastga">↓</button>
            </div>
          `;
          row.querySelector('.order-text').textContent = item.text;
          row.querySelectorAll('.order-move').forEach((mBtn) => {
            mBtn.addEventListener('click', () => {
              if (resolved) return;
              const dir = Number(mBtn.dataset.dir);
              const nextPos = pos + dir;
              if (nextPos < 0 || nextPos >= currentOrder.length) return;
              root.SoundFX && root.SoundFX.click();
              [currentOrder[pos], currentOrder[nextPos]] = [currentOrder[nextPos], currentOrder[pos]];
              renderOrderList();
            });
          });
          listEl.appendChild(row);
        });
      }

      renderOrderList();

      const checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = 'btn btn-accent btn-check';
      checkBtn.textContent = '✓ Tartibni tekshirish';

      checkBtn.addEventListener('click', () => {
        if (resolved) return;
        const isCorrect = currentOrder.every((item, idx) => item.correctIdx === idx);
        checkBtn.disabled = true;
        listEl.querySelectorAll('.order-row').forEach((row, idx) => {
          row.classList.add(currentOrder[idx].correctIdx === idx ? 'opt-correct' : 'opt-wrong');
          row.querySelectorAll('button').forEach((b) => { b.disabled = true; });
        });
        const summary = challenge.steps.map((s, i) => `${i + 1}) ${s}`).join(' → ');
        finish(isCorrect, isCorrect ? '' : `To'g'ri tartib: ${summary}`);
      });

      bodyEl.appendChild(checkBtn);
    } else if (challenge.type === 'sort') {
      const instr = document.createElement('p');
      instr.className = 'sub-instr';
      instr.textContent = 'Har bir elementning yonidagi ikki guruhdan mos tugmani tanlang:';
      bodyEl.appendChild(instr);

      const shuffledItems = shuffleArray(challenge.items.map((it, idx) => ({ ...it, idx })));
      const picks = new Map();
      const sortRows = document.createElement('div');
      sortRows.className = 'sort-rows';

      shuffledItems.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'sort-row';
        row.innerHTML = `
          <span class="sort-item-label"></span>
          <div class="sort-btn-group">
            <button type="button" class="sort-pick-btn" data-bucket="0"></button>
            <button type="button" class="sort-pick-btn" data-bucket="1"></button>
          </div>
        `;
        row.querySelector('.sort-item-label').textContent = item.label;
        const btns = row.querySelectorAll('.sort-pick-btn');
        btns[0].textContent = challenge.buckets[0];
        btns[1].textContent = challenge.buckets[1];

        btns.forEach((b) => {
          b.addEventListener('click', () => {
            if (resolved) return;
            root.SoundFX && root.SoundFX.click();
            const bucketVal = Number(b.dataset.bucket);
            picks.set(item.idx, bucketVal);
            btns.forEach((other) => other.classList.remove('is-selected'));
            b.classList.add('is-selected');
            checkBtn.disabled = picks.size < shuffledItems.length;
          });
        });

        sortRows.appendChild(row);
      });

      bodyEl.appendChild(sortRows);

      const checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = 'btn btn-accent btn-check';
      checkBtn.textContent = '✓ Saralashni tekshirish';
      checkBtn.disabled = true;

      checkBtn.addEventListener('click', () => {
        if (resolved) return;
        let allCorrect = true;
        const rows = sortRows.querySelectorAll('.sort-row');
        shuffledItems.forEach((item, rIdx) => {
          const ok = picks.get(item.idx) === item.bucket;
          if (!ok) allCorrect = false;
          rows[rIdx].classList.add(ok ? 'opt-correct' : 'opt-wrong');
          rows[rIdx].querySelectorAll('button').forEach((b) => { b.disabled = true; });
        });
        checkBtn.disabled = true;

        const reveal = shuffledItems.map((it) => `${it.label} → ${challenge.buckets[it.bucket]}`).join(' | ');
        finish(allCorrect, allCorrect ? '' : `To'g'ri taqsimot: ${reveal}`);
      });

      bodyEl.appendChild(checkBtn);
    }
  }

  root.ChallengeRenderer = {
    mountChallenge,
    shuffleArray,
    getTypeLabel
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
