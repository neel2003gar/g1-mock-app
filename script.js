// Basic SPA-like test runner for practice and full mock test pages

/* Contract
Inputs: DOM data attributes on <body>:
  - data-page: 'practice' | 'fulltest' | 'home' | 'about'
  - data-test-id: 'test1' | 'test2' | 'full'
  - data-limit: number of questions to present
  - data-timer: seconds for countdown (only fulltest)
Data: window.G1_QUESTIONS from questions.js with groups { test1, test2, full }
Outputs: Renders question, prevents skipping, tracks answers, shows results, and auto-submits on timer end.
*/

(function () {
  const body = document.body;
  const page = body.getAttribute('data-page');
  // Always set up session header/clock if present on page
  setupSessionMeta();
  setupFooterYear();
  setupMetaTicker();
  if (!page || (page !== 'practice' && page !== 'fulltest')) return;

  const testId = body.getAttribute('data-test-id') || 'test1';
  const limit = Number(body.getAttribute('data-limit') || '20');
  const hasTimer = page === 'fulltest';
  const timerSeconds = Number(body.getAttribute('data-timer') || '0');

  const qArea = document.getElementById('questionArea');
  const resultArea = document.getElementById('resultArea');
  const nextBtn = document.getElementById('nextBtn');
  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('progressText');
  const timerEl = document.getElementById('timer');
  const skipBtn = document.getElementById('skipBtn');
  // Pre-test overlay elements (full test only)
  const preOverlay = document.getElementById('pretestOverlay');
  const preCard = document.getElementById('pretestCard');
  let countdownIv = null;
  let countdownRunning = false;
  let testStarted = false;
  // Warn on refresh/navigation while a test is in progress
  let confirmOnExit = false;
  function handleBeforeUnload(e) {
    if (!confirmOnExit) return;
    e.preventDefault();
    // Most browsers show a generic message; setting returnValue triggers the prompt.
    const msg = 'You have a test in progress. If you leave or refresh, everything will be lost.';
    e.returnValue = msg;
    return msg;
  }
  window.addEventListener('beforeunload', handleBeforeUnload);
  const acceptCb = document.getElementById('acceptRules');
  const beginBtn = document.getElementById('beginCountdownBtn');
  let countdownNum = null;

  const all = (window.G1_QUESTIONS && window.G1_QUESTIONS[testId]) || [];
  const questions = shuffle(all).slice(0, limit).map((q, i) => ({ ...q, id: i + 1 }));

  let index = 0; // 0-based
  const answers = new Array(questions.length).fill(null); // store selected option index
  let startedAt = null;
  let remaining = hasTimer ? timerSeconds : 0;
  let timerHandle = null;
  let locked = false; // lock after selecting to avoid double actions
  let autoAdvanceHandle = null;

  function shuffle(arr) {
    return arr.slice().sort(() => Math.random() - 0.5);
  }

  function renderQuestion() {
    const q = questions[index];
    if (!q) return;
    const selected = answers[index];

    const media = q.image ? `<div class="question-media"><img alt="Question related sign" src="${q.image}"></div>` : '';
    const letters = ['A', 'B', 'C', 'D'];
    const optionsHtml = q.options.map((opt, i) => {
      const checked = selected === i ? 'checked' : '';
      const selectedClass = selected === i ? ' selected' : '';
      return `<label class="option${selectedClass}" data-index="${i}">
        <span class="opt-letter" aria-hidden="true">${letters[i] || ''}</span>
        <input type="radio" name="opt" value="${i}" ${checked}/> 
        <span class="opt-text">${opt}</span>
      </label>`;
    }).join('');

    qArea.innerHTML = `
      <div class="question">
        <div class="question-title">${q.prompt}</div>
        ${media}
        <div class="options" id="options">${optionsHtml}</div>
      </div>
    `;
    qArea.querySelectorAll('input[name="opt"]').forEach((el) => {
      el.addEventListener('change', (e) => {
        if (locked) return;
        const chosen = Number(e.target.value);
        answers[index] = chosen;
        locked = true;
        // Immediate feedback coloring and disable inputs
        showImmediateFeedback(chosen);
        disableOptions();
        nextBtn.disabled = false;
        if (skipBtn) skipBtn.disabled = true;
        // Auto-advance after a short delay to let the user see feedback
        clearTimeout(autoAdvanceHandle);
        autoAdvanceHandle = setTimeout(() => {
          next();
        }, 900);
      });
    });

    // Progress
  const current = index + 1;
  const pct = Math.round((current) / questions.length * 100);
    progressBar.style.width = `${pct}%`;
    progressText.textContent = `Question ${current} of ${questions.length}`;

    // Button state
  nextBtn.textContent = current === questions.length ? 'Submit' : 'Next';
  nextBtn.disabled = answers[index] == null;
  locked = false;
  if (skipBtn) skipBtn.disabled = false;
  }

  function computeResults() {
    let correctCount = 0;
    const review = questions.map((q, i) => {
      const chosen = answers[i];
      const correct = chosen === q.answer;
      if (correct) correctCount++;
      return { q, chosen, correct };
    });
    return { correctCount, total: questions.length, review };
  }

  function showResults(reason = 'submitted') {
    // Fill progress to end
    progressBar.style.width = '100%';
    const { correctCount, total, review } = computeResults();
    const passMark = Math.ceil(total * 0.75);
    const passed = correctCount >= passMark;

    const items = review.map((r, i) => {
      const idx = i + 1;
      const chosenText = r.chosen != null ? r.q.options[r.chosen] : 'No answer';
      const correctText = r.q.options[r.q.answer];
      const cls = r.correct ? 'correct' : 'incorrect';
      const media = r.q.image ? `<div class="question-media"><img alt="Sign" src="${r.q.image}"></div>` : '';
      return `
        <div class="answer-item ${cls}">
          <div><strong>Q${idx}:</strong> ${r.q.prompt}</div>
          ${media}
          <div><strong>Your answer:</strong> ${chosenText}</div>
          <div><strong>Correct:</strong> ${correctText}</div>
        </div>
      `;
    }).join('');

  const spent = startedAt ? Math.max(0, Math.floor((Date.now() - startedAt) / 1000)) : 0;
    const timeUsed = hasTimer ? formatTime(spent) : '';

    resultArea.innerHTML = `
      <div class="result-header">
        <div class="score">Score: ${correctCount}/${total}</div>
        <div class="pill ${passed ? 'pass' : 'fail'}">${passed ? 'Pass' : 'Fail'}</div>
      </div>
      ${hasTimer ? `<div class="muted">Time used: ${timeUsed} ${reason === 'timeout' ? '(auto-submitted)' : ''}</div>` : ''}
      <div class="answer-review">${items}</div>
      <div class="test-actions" style="margin-top:14px">
        <a class="btn" href="./index.html">Return Home</a>
        <button id="retakeBtn" class="btn btn-primary">Retake</button>
      </div>
    `;
    resultArea.classList.remove('hidden');
    qArea.classList.add('hidden');
    nextBtn.disabled = true;
    if (timerHandle) clearInterval(timerHandle);
  // Allow leaving without warning once the test is over
  confirmOnExit = false;
  window.removeEventListener('beforeunload', handleBeforeUnload);

    const retake = document.getElementById('retakeBtn');
    if (retake) retake.addEventListener('click', () => {
      // Simple reload to reset randomized order
      location.reload();
    });
  }

  function next() {
  if (answers[index] == null) return; // prevent skipping unless using Skip button
    if (index === questions.length - 1) {
      showResults('submitted');
    } else {
      index++;
      renderQuestion();
    }
  }

  function skip() {
    // Mark as incorrect by leaving null; but advance
    // For results, null will count as incorrect
    if (index === questions.length - 1) {
      showResults('submitted');
    } else {
      index++;
      renderQuestion();
    }
  }

  function tickTimer() {
    if (!hasTimer || !timerEl) return;
    remaining--;
    if (remaining <= 0) {
      timerEl.textContent = '00:00';
      showResults('timeout');
      return;
    }
    timerEl.textContent = formatTime(remaining);
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  // Pre-test flow for full mock test
  function setupPretestFlow() {
    // Require scrolling rules to bottom before enabling checkbox
    const scrollBox = document.getElementById('pretestScroll');
    if (scrollBox && acceptCb) {
      const needsScroll = scrollBox.scrollHeight > scrollBox.clientHeight + 8;
      if (needsScroll) {
        const checkEnable = () => {
          const atBottom = scrollBox.scrollTop + scrollBox.clientHeight >= scrollBox.scrollHeight - 8;
          acceptCb.disabled = !atBottom;
        };
        checkEnable();
        scrollBox.addEventListener('scroll', checkEnable);
      } else {
        // Content fits; allow accepting immediately
        acceptCb.disabled = false;
      }
    }

    if (acceptCb && beginBtn) {
      beginBtn.disabled = !acceptCb.checked;
      acceptCb.addEventListener('change', () => {
        beginBtn.disabled = !acceptCb.checked;
      });
    }

    if (beginBtn) {
      beginBtn.addEventListener('click', runCountdown);
    }
  }

  function runCountdown() {
    if (testStarted || countdownRunning) return;
    if (!preOverlay || !preCard) return startTestUI();
    countdownRunning = true;
    // Use the existing card, center it, and inject countdown
    preCard.classList.add('center');
    preCard.innerHTML = `
      <div class="countdown-number" id="countdownNumber">5</div>
      <div class="muted">Starting the mock test…</div>
    `;
    countdownNum = document.getElementById('countdownNumber');
    let c = 5;
    const finishStart = () => {
      if (countdownIv) clearInterval(countdownIv);
      testStarted = true;
      countdownRunning = false;
      // Remove overlay from DOM entirely
      preOverlay.remove();
      const mainEl = document.querySelector('main');
      if (mainEl) mainEl.classList.remove('hidden');
      document.body.classList.remove('modal-open');
      startTestUI();
    };
    if (countdownNum) countdownNum.textContent = String(c);
    countdownIv = setInterval(() => {
      c -= 1;
      if (countdownNum) countdownNum.textContent = String(c);
      if (c <= 0) {
        finishStart();
      }
    }, 1000);
    // Safety fallback in case timers are throttled
    setTimeout(() => { if (!testStarted) finishStart(); }, 6000);
  }

  function startTestUI() {
  // Record the actual test start time
  startedAt = Date.now();
  // Enable confirmation on refresh/navigation while taking the test
  confirmOnExit = true;
  renderQuestion();
    nextBtn.addEventListener('click', next);
    if (skipBtn) skipBtn.addEventListener('click', skip);
    if (hasTimer && timerEl) {
      timerEl.textContent = formatTime(remaining);
      timerHandle = setInterval(tickTimer, 1000);
    }
  }

  // Init
  if (page === 'fulltest' && preOverlay) {
    const mainEl = document.querySelector('main');
    if (mainEl) mainEl.classList.add('hidden');
  document.body.classList.add('modal-open');
    setupPretestFlow();
  } else {
    startTestUI();
  }

  // Helpers
  function showImmediateFeedback(chosenIndex) {
    const q = questions[index];
    const optionLabels = qArea.querySelectorAll('.option');
    optionLabels.forEach((lbl) => {
      const i = Number(lbl.getAttribute('data-index'));
      lbl.classList.remove('correct', 'incorrect', 'selected');
      if (i === chosenIndex) lbl.classList.add('selected');
      if (i === q.answer) lbl.classList.add('correct');
      if (i === chosenIndex && chosenIndex !== q.answer) lbl.classList.add('incorrect');
    });
  }

  function disableOptions() {
    qArea.querySelectorAll('input[name="opt"]').forEach((el) => {
      el.disabled = true;
    });
  }

  function setupSessionMeta() {
    // Update function re-queries the DOM so duplicated ticker content stays in sync
    const hasAnyTargets = () =>
      document.querySelector('#sessionId, .js-session-id') &&
      document.querySelector('#sessionStart, .js-session-start') &&
      document.querySelector('#currentTime, .js-clock');
    if (!hasAnyTargets()) return;
    const key = 'g1_session_v1';
    let sess = null;
    try { sess = JSON.parse(localStorage.getItem(key) || 'null'); } catch {}
    if (!sess) {
      sess = { id: genSessionId(), startedAt: Date.now() };
      localStorage.setItem(key, JSON.stringify(sess));
    }
    const startedText = new Date(sess.startedAt).toLocaleString();
    const updateAll = () => {
      document.querySelectorAll('#sessionId, .js-session-id').forEach((el) => (el.textContent = sess.id));
      document.querySelectorAll('#sessionStart, .js-session-start').forEach((el) => (el.textContent = startedText));
      const now = new Date().toLocaleTimeString();
      document.querySelectorAll('#currentTime, .js-clock').forEach((el) => (el.textContent = now));
    };
    updateAll();
    setInterval(updateAll, 1000);
  }

  function genSessionId() {
    const rnd = Math.random().toString(36).slice(2, 8).toUpperCase();
    const ts = Date.now().toString(36).slice(-4).toUpperCase();
    return `G1-${ts}-${rnd}`;
  }

  function setupFooterYear() {
    const el = document.getElementById('yearCopy');
    if (el) el.textContent = new Date().getFullYear();
  }

  // Seamless news-style ticker for session meta
  function setupMetaTicker() {
    const tickers = Array.from(document.querySelectorAll('.meta-ticker'));
    if (!tickers.length) return;
    tickers.forEach((ticker) => {
      const track = ticker.querySelector('.meta-track');
      if (!track) return;
      const content = track.innerHTML.trim();
      if (content && !track.dataset.duped) {
        // Duplicate nodes to preserve structure
        const frag = document.createDocumentFragment();
        const wrapper = document.createElement('div');
        wrapper.innerHTML = content;
        // First copy
        Array.from(wrapper.childNodes).forEach((n) => frag.appendChild(n.cloneNode(true)));
        // Second copy
        Array.from(wrapper.childNodes).forEach((n) => frag.appendChild(n.cloneNode(true)));
        track.innerHTML = '';
        track.appendChild(frag);
        // Remove duplicate id attributes beyond the first occurrence
        const seen = new Set();
        track.querySelectorAll('[id]').forEach((el) => {
          const id = el.getAttribute('id');
          if (seen.has(id)) {
            el.removeAttribute('id');
          } else {
            seen.add(id);
          }
        });
        track.dataset.duped = '1';
      }
      requestAnimationFrame(() => {
        const halfWidth = track.scrollWidth / 2;
        // Use a slightly faster speed for the tiny top bar, slower for the main meta
        const isMini = ticker.classList.contains('mini');
        const pxPerSec = isMini ? 55 : 40; // mini scrolls a touch quicker
        const minDur = isMini ? 14 : 18;
        const duration = Math.max(minDur, Math.round(halfWidth / pxPerSec));
        track.style.animationDuration = duration + 's';
      });
    });
  }
})();
