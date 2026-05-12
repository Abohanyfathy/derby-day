// Core Utilities, Navigation & Derby Game Logic

// ══════════════════════════════════════════════
// GLOBAL STATE INITIALIZATION
// ══════════════════════════════════════════════
var G = {
  p1: "لاعب 1",
  p2: "لاعب 2",
  scores: [0, 0],
  qIdx: 0,
  currentPlayer: 0,
  shuffledQ: [],
  done: false,
  qScores: [0, 0],
  answered: [],
  totalAnswered: 0,
  mistakes: [0, 0],
  eliminated: [false, false],
  timerInterval: null,
  timeLeft: 30,
};

var TS = { timerInterval: null };
var MZ = { timerInterval: null };

// ══════════════════════════════════════════════
// CORE FUNCTIONS
// ══════════════════════════════════════════════
function getQ() {
  if (!QUESTIONS || QUESTIONS.length === 0) return null;
  const qIndex = G.shuffledQ[G.qIdx];
  return QUESTIONS[qIndex];
}

var norm = function (s) {
  return s
    .trim()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ً|ٌ|ٍ|َ|ُ|ِ|ّ|ْ/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase();
};
var lev = function (a, b) {
  const m = a.length,
    n = b.length;
  if (!m) return n;
  if (!n) return m;
  const d = [];
  for (let i = 0; i <= m; i++) {
    d[i] = [i];
    for (let j = 1; j <= n; j++) d[i][j] = i ? 0 : j;
  }
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i][j] =
        a[i - 1] === b[j - 1]
          ? d[i - 1][j - 1]
          : 1 + Math.min(d[i - 1][j], d[i][j - 1], d[i - 1][j - 1]);
  return d[m][n];
};
var fuzzy = function (inp, names) {
  const a = norm(inp);
  if (!a || a.length < 2) return false;
  for (const name of names) {
    const b = norm(name);
    // Exact match
    if (a === b) return true;
    // One word of input matches one word of name exactly
    const aWords = a.split(" ").filter((w) => w.length >= 3);
    const bWords = b.split(" ").filter((w) => w.length >= 3);
    for (const aw of aWords) {
      for (const bw of bWords) {
        if (aw === bw) return true;
        // Only allow 1 typo for words >=5 chars
        if (aw.length >= 5 && bw.length >= 5 && lev(aw, bw) === 1) return true;
      }
    }
    // Full name levenshtein for short names
    if (b.length <= 6 && a.length >= 3) {
      const thr = b.length <= 4 ? 1 : 2;
      if (lev(a, b) <= thr) return true;
    }
  }
  return false;
};

// ── Confirm end game dialog ──────────────────
var confirmEndGame = function (mode) {
  const overlay = document.createElement("div");
  overlay.className = "confirm-overlay";
  overlay.innerHTML = `<div class="confirm-box">
    <h3>إنهاء اللعبة؟</h3>
    <p>هتخسر تقدمك الحالي</p>
    <div class="confirm-btns">
      <button class="confirm-yes" onclick="doEndGame()">آه، إنهاء</button>
      <button class="confirm-no" onclick="this.closest('.confirm-overlay').remove()">لا، رجوع</button>
    </div>
  </div>`;
  document.body.appendChild(overlay);
};
var doEndGame = function () {
  document.querySelector(".confirm-overlay")?.remove();
  clearInterval(G.timerInterval);
  clearInterval(TS.timerInterval);
  clearInterval(MZ.timerInterval);
  go("home");
};
var go = function (scr) {
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById("s-" + scr).classList.add("active");
};
var currentMode = "derby";
var goSetup = function () {
  currentMode = "derby";
  go("setup");
  document.getElementById("setup-title").textContent = "ديربي داي";
  document.getElementById("setup-sub").textContent =
    "أدخل أسماء اللاعبين وابدأ التحدي";
};
var goCareerSetup = function () {
  currentMode = "career";
  go("setup");
  document.getElementById("setup-title").textContent = "مسيرة اللاعب";
  document.getElementById("setup-sub").textContent =
    "أدخل أسماء اللاعبين وابدأ التحدي";
};

var shuffle = function (arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

var startGame = function () {
  try {
    const n1 = document.getElementById("p1name").value.trim() || "لاعب 1";
    const n2 = document.getElementById("p2name").value.trim() || "لاعب 2";
    
    if (currentMode === "career") { startCareerGame(n1, n2); return; }
    if (currentMode === "maaza") { startMazaGame(n1, n2); return; }
    if (currentMode === "tashkila") { startTashkilaGame(n1, n2); return; }
    if (currentMode === "kimya") { startKimyaGame(n1, n2); return; }
    if (currentMode === "natgame") { startNationalitySpeed(n1, n2); return; }
    
    if (currentMode === "speed" || currentMode === "speedgame") {
      if (typeof buildAndStartSpeed === "function") { buildAndStartSpeed(n1, n2); return; }
    }
    if (currentMode === "impossible") {
      if (typeof buildAndStartImpossible === "function") { buildAndStartImpossible(n1, n2); return; }
    }

    // Default Derby Game
    if (!QUESTIONS || QUESTIONS.length === 0) {
      if (typeof showToast === "function") showToast("⚠️ خطأ: لم يتم تحميل الأسئلة!", "error");
      return;
    }

    G.p1 = n1; G.p2 = n2;
    G.scores = [0, 0]; G.qIdx = 0; G.currentPlayer = 0;
    G.shuffledQ = shuffle([...Array(QUESTIONS.length).keys()]);
    
    document.getElementById("sc-n1").textContent = G.p1;
    document.getElementById("sc-n2").textContent = G.p2;
    document.getElementById("r-n1").textContent = G.p1;
    document.getElementById("r-n2").textContent = G.p2;
    document.getElementById("rs-n1").textContent = G.p1;
    document.getElementById("rs-n2").textContent = G.p2;
    
    go("game");
    loadQ();
  } catch (err) {
    console.error("Start Game Error:", err);
    if (typeof showToast === "function") showToast("❌ حدث خطأ أثناء بدء اللعبة", "error");
  }
};

function loadQ() {
  const q = getQ(); // ✅ إصلاح
  G.done = false;
  G.qScores = [0, 0];
  G.answered = new Array(q.ranks.length).fill(null);
  G.totalAnswered = 0;
  G.currentPlayer = 0;
  G.mistakes = [0, 0];
  G.eliminated = [false, false];
  updateHearts();

  document.getElementById("q-lbl").textContent =
    `سؤال ${G.qIdx + 1} من ${QUESTIONS.length}`;
  document.getElementById("q-title").textContent = q.title;
  document.getElementById("q-hint").textContent = q.hint;
  document.getElementById("result-summary").classList.remove("show");
  document.getElementById("btn-next").style.display = "none";
  document.getElementById("input-zone").style.display = "block";

  renderList();
  updateTurnUI();
  document.getElementById("feedback").textContent = "";
  document.getElementById("ans-input").value = "";
  document.getElementById("btn-check").disabled = false;
  startTimer();
  setTimeout(() => document.getElementById("ans-input").focus(), 100);
}

function renderList() {
  const q = getQ(); // ✅ إصلاح
  const list = document.getElementById("rank-list");

  const seenRanks = new Set();
  const rows = [];

  q.ranks.forEach((r, i) => {
    if (seenRanks.has(r.rank)) return;
    seenRanks.add(r.rank);

    const siblings = q.ranks
      .map((rr, ii) => ({ rr, ii }))
      .filter(({ rr }) => rr.rank === r.rank);
    const anyAnswered = siblings.some(({ ii }) => G.answered[ii] !== null);
    const ansObj = siblings.find(({ ii }) => G.answered[ii] !== null);

    if (!anyAnswered) {
      rows.push(`<div class="rank-item pending" id="ri-${i}">
        <div class="rank-num" style="color:transparent;border-color:rgba(255,255,255,0.07);">?</div>
        <div class="rank-info">
          <div class="rank-answer" style="color:rgba(255,255,255,0.15);">؟؟؟</div>
          <div class="rank-meta" style="color:transparent;">—</div>
        </div>
      </div>`);
    } else {
      const ans = ansObj ? G.answered[ansObj.ii] : null;
      const isSkipped = ans && ans.skipped;
      const allNames = r.display ? r.display : [r.names[0]];
      const displayNames = allNames.join(" / ");
      const fontSize = allNames.length > 1 ? "12px" : "13px";
      if (isSkipped) {
        rows.push(`<div class="rank-item" style="background:rgba(255,214,0,0.06);border-color:rgba(255,214,0,0.2);" id="ri-${i}">
          <div class="rank-num" style="background:rgba(255,214,0,0.15);border-color:rgba(255,214,0,0.4);color:var(--gold);">${r.rank}</div>
          <div class="rank-info">
            <div class="rank-answer" style="color:var(--gold);font-size:${fontSize};">${displayNames}</div>
            <div class="rank-meta">${r.info}</div>
          </div>
          <span style="font-size:10px;padding:2px 7px;border-radius:20px;background:rgba(255,214,0,0.15);color:var(--gold);font-weight:700;">تم الكشف</span>
        </div>`);
      } else {
        const who =
          ans && ans.player === 0
            ? `<span class="rank-who p1w">${G.p1}</span>`
            : `<span class="rank-who p2w">${G.p2}</span>`;
        rows.push(`<div class="rank-item done-correct" id="ri-${i}">
          <div class="rank-num" style="background:rgba(0,200,83,0.2);border-color:var(--green);color:var(--green);">${r.rank}</div>
          <div class="rank-info">
            <div class="rank-answer" style="color:var(--green);font-size:${fontSize};">${displayNames} ✓</div>
            <div class="rank-meta">${r.info}</div>
          </div>
          ${who}
        </div>`);
      }
    }
  });

  list.innerHTML = rows.join("");
}

function revealRemaining() {
  if (G.done) return;
  clearInterval(G.timerInterval);
  const q = getQ();
  q.ranks.forEach((_, i) => {
    if (G.answered[i] === null) {
      G.answered[i] = { player: -1, input: "", correct: false, skipped: true };
      G.totalAnswered++;
    }
  });
  renderList();
  endQuestion(true);
}

function updateHearts() {
  [0, 1].forEach((p) => {
    const m = G.mistakes[p];
    const hearts = ["❤️", "❤️", "❤️"]
      .map((h, i) => (i < 3 - m ? h : "🖤"))
      .join("");
    const el = document.getElementById("hearts-" + p);
    if (el) el.textContent = hearts;
  });
  // show reveal button if both eliminated
  const revBtn = document.getElementById("reveal-rest-btn");
  if (revBtn) {
    revBtn.style.display =
      (G.eliminated[0] && G.eliminated[1]) ||
      ((G.mistakes[0] >= 3 || G.eliminated[0]) &&
        (G.mistakes[1] >= 3 || G.eliminated[1]))
        ? "block"
        : "none";
  }
}

function updateTurnUI() {
  const p = G.currentPlayer;
  const name = p === 0 ? G.p1 : G.p2;
  const bar = document.getElementById("turn-bar");
  bar.className = "turn-bar " + (p === 0 ? "t1" : "t2");
  document.getElementById("turn-label").textContent = `دور ${name}`;
  const inp = document.getElementById("ans-input");
  inp.className = "ans-input" + (p === 1 ? " t2-focus" : "");
  document.getElementById("sc-v1").textContent = G.scores[0];
  document.getElementById("sc-v2").textContent = G.scores[1];
}

function startTimer() {
  clearInterval(G.timerInterval);
  G.timeLeft = 30;
  updateTimerUI(30);
  G.timerInterval = setInterval(() => {
    G.timeLeft--;
    updateTimerUI(G.timeLeft);
    if (G.timeLeft <= 0) {
      clearInterval(G.timerInterval);
      autoSkip();
    }
  }, 1000);
}

function updateTimerUI(t) {
  const arc = document.getElementById("t-arc");
  const num = document.getElementById("t-num");
  const pct = t / 30;
  arc.style.strokeDashoffset = Math.round(94.2 * (1 - pct));
  const col = t > 10 ? "var(--green)" : t > 5 ? "var(--gold)" : "var(--red)";
  arc.style.stroke = col;
  num.style.color = col;
  num.textContent = t;
}

function autoSkip() {
  const p = G.currentPlayer;
  G.mistakes[p]++;
  updateHearts();
  const remaining = 3 - G.mistakes[p];
  if (remaining <= 0) {
    G.eliminated[p] = true;
    showFeedback(`انتهى الوقت! خرجت من السؤال ❌`, "wrong");
    if (G.eliminated[0] && G.eliminated[1]) {
      setTimeout(() => autoRevealAndEnd(), 1200);
      return;
    }
    const other = p === 0 ? 1 : 0;
    if (!G.eliminated[other]) {
      setTimeout(() => {
        G.currentPlayer = other;
        document.getElementById("ans-input").value = "";
        updateTurnUI();
        startTimer();
        setTimeout(() => document.getElementById("ans-input").focus(), 100);
      }, 1200);
    } else {
      setTimeout(() => autoRevealAndEnd(), 1200);
    }
  } else {
    showFeedback(
      `انتهى وقتك! فضل ${remaining} ${remaining === 1 ? "قلب" : "قلوب"} ⏱`,
      "timeout",
    );
    switchPlayer();
  }
}

function skipTurn() {
  clearInterval(G.timerInterval);
  showFeedback("تخطيت دورك", "timeout");
  switchPlayer();
}

function switchPlayer() {
  G.currentPlayer = G.currentPlayer === 0 ? 1 : 0;
  document.getElementById("ans-input").value = "";
  updateTurnUI();
  startTimer();
  setTimeout(() => document.getElementById("ans-input").focus(), 100);
}

function showFeedback(msg, type) {
  const fb = document.getElementById("feedback");
  fb.textContent = msg;
  fb.className = "feedback-line fb-" + type;
}

function checkAnswer() {
  if (G.done) return;
  const inp = document.getElementById("ans-input").value.trim();
  if (!inp) {
    showFeedback("اكتب إجابة أولًا!", "wrong");
    return;
  }

  clearInterval(G.timerInterval);
  const q = getQ(); // ✅ إصلاح
  const p = G.currentPlayer;

  let foundIdx = -1;
  for (let i = 0; i < q.ranks.length; i++) {
    if (G.answered[i] !== null) continue;
    if (fuzzy(inp, q.ranks[i].names)) {
      foundIdx = i;
      break;
    }
  }

  if (foundIdx >= 0) {
    const matchedRank = q.ranks[foundIdx].rank;
    const siblings = q.ranks
      .map((rr, ii) => ({ rr, ii }))
      .filter(({ rr }) => rr.rank === matchedRank);
    const alreadyDone = siblings.some(({ ii }) => G.answered[ii] !== null);
    if (!alreadyDone) {
      siblings.forEach(({ ii }) => {
        G.answered[ii] = { player: p, input: inp, correct: true };
        G.totalAnswered++;
      });
      const pts = matchedRank;
      G.qScores[p] += pts;
      G.scores[p] += pts;
      const displayArr = q.ranks.find((rr) => rr.rank === matchedRank)
        .display || [q.ranks.find((rr) => rr.rank === matchedRank).names[0]];
      const msg =
        displayArr.length > 1
          ? `صح! مركز ${matchedRank} — ${displayArr.join(" / ")} — +${pts} نقطة 🔥`
          : `صح! مركز ${matchedRank} — +${pts} نقطة 🔥`;
      showFeedback(msg, "correct");
      renderList();
      document.getElementById("sc-v1").textContent = G.scores[0];
      document.getElementById("sc-v2").textContent = G.scores[1];
      if (G.totalAnswered >= q.ranks.length) {
        endQuestion();
        return;
      }
      document.getElementById("ans-input").value = "";
      switchPlayer();
      return;
    } else {
      // اللاعب قال اسم اتذكر — نديه فرصة تانية 10 ثواني
      showFeedback("⚡ اتذكر! عندك 10 ثواني تقول غيره", "dup");
      document.getElementById("ans-input").value = "";
      clearInterval(G.timerInterval);
      G.timeLeft = 10;
      updateTimerUI(10);
      G.timerInterval = setInterval(() => {
        G.timeLeft--;
        updateTimerUI(G.timeLeft);
        if (G.timeLeft <= 0) {
          clearInterval(G.timerInterval);
          autoSkip();
        }
      }, 1000);
      return;
    }
  }

  G.mistakes[p]++;
  updateHearts();
  const remaining = 3 - G.mistakes[p];
  if (remaining <= 0) {
    G.eliminated[p] = true;
    showFeedback(`خرجت من السؤال! ❌ انتهت حياتك`, "wrong");
    document.getElementById("ans-input").value = "";
    if (G.eliminated[0] && G.eliminated[1]) {
      setTimeout(() => autoRevealAndEnd(), 1200);
    } else {
      const other = p === 0 ? 1 : 0;
      if (G.eliminated[other]) {
        setTimeout(() => autoRevealAndEnd(), 1200);
      } else {
        setTimeout(() => {
          G.currentPlayer = other;
          document.getElementById("ans-input").value = "";
          updateTurnUI();
          startTimer();
          setTimeout(() => document.getElementById("ans-input").focus(), 100);
        }, 1200);
      }
    }
  } else {
    showFeedback(
      `غلط! فضل معك ${remaining} ${remaining === 1 ? "قلب" : "قلوب"} ✗`,
      "wrong",
    );
    document.getElementById("ans-input").value = "";
    switchPlayer();
  }
}

function skipQuestion() {
  clearInterval(G.timerInterval);
  G.qIdx++;
  if (G.qIdx < QUESTIONS.length) {
    loadQ();
  } else {
    showFinalResult();
  }
}

function endQuestion(skipped) {
  clearInterval(G.timerInterval);
  G.done = true;
  document.getElementById("input-zone").style.display = "none";
  document.getElementById("feedback").textContent = "";

  const sum = document.getElementById("result-summary");
  document.getElementById("rs-v1").textContent = G.qScores[0];
  document.getElementById("rs-v2").textContent = G.qScores[1];
  sum.classList.add("show");

  const nb = document.getElementById("btn-next");
  nb.style.display = "block";
  nb.textContent =
    G.qIdx < QUESTIONS.length - 1
      ? `السؤال ${G.qIdx + 2} ←`
      : "النتيجة النهائية 🏆";
}

// nextQ و showFinalResult مُعرَّفان أسفل هذا الملف (نسخة واحدة كاملة)

// ══════════════════════════════════════════════
// مسيرة اللاعب — Career Game
// ══════════════════════════════════════════════

function nextQ() {
  G.qIdx++;
  if (G.qIdx < QUESTIONS.length) {
    loadQ();
  } else {
    showFinalResult();
  }
}

function showFinalResult() {
  clearInterval(G.timerInterval);
  const s1 = G.scores[0], s2 = G.scores[1];
  const winner = s1 > s2 ? 0 : s2 > s1 ? 1 : 2;
  const winMsg = winner === 0 ? G.p1 : winner === 1 ? G.p2 : "تعادل!";
  const trophy = winner === 2 ? "🤝" : "🏆";

  document.getElementById("r-trophy").textContent = trophy;
  document.getElementById("r-winner").textContent = winner === 2 ? "تعادل!" : winMsg + " يفوز!";
  document.getElementById("r-sub").textContent =
    winner === 2 ? "الاتنين محترفين!" : `بفارق ${Math.abs(s1 - s2)} نقطة — كنج!`;
  document.getElementById("r-v1").textContent = s1;
  document.getElementById("r-v2").textContent = s2;
  document.getElementById("r-n1").textContent = G.p1;
  document.getElementById("r-n2").textContent = G.p2;

  // Save to leaderboard
  if (typeof addToLB === 'function') {
    addToLB('derby', `${G.p1} vs ${G.p2}`, Math.max(s1, s2), `${s1} - ${s2}`);
  }

  go("result");

  // Confetti 🎊
  setTimeout(() => {
    const cols = ["#00c853", "#ffd600", "#ff1744", "#fff", "#2979ff"];
    for (let i = 0; i < 70; i++) {
      const el = document.createElement("div");
      el.className = "confetti-p";
      el.style.cssText = `left:${Math.random() * 100}vw;background:${cols[i % cols.length]};width:${5 + Math.random() * 9}px;height:${5 + Math.random() * 9}px;animation-duration:${2 + Math.random() * 2.5}s;animation-delay:${Math.random()}s;`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
  }, 300);
}

function autoRevealAndEnd() {
  const q = getQ();
  q.ranks.forEach((_, i) => {
    if (G.answered[i] === null) {
      G.answered[i] = { player: -1, input: "", correct: false, skipped: true };
    }
  });
  renderList();
  // Changed from showFinalResult() to endQuestion() so answers stay visible
  setTimeout(() => endQuestion(), 1500);
}

// showHint مُعرَّف في systems.js (نسخة أكمل)

// goSpeedGame و goImpossible مُعرَّفان في speed_impossible.js

// goWhoAmI و goClubNat مُعرَّفان في new_games.js

// renderLeaderboard, shareResult, getLB, saveLB — مُعرَّفان في systems.js

// Expose core navigation functions to inline event handlers
window.go = go;
window.goSetup = goSetup;
window.goCareerSetup = goCareerSetup;
window.startGame = startGame;
window.__coreLoaded = true;
if(window._navQueue) { go(window._navQueue); delete window._navQueue; }
window.shuffle = shuffle;
window.fuzzy = fuzzy;
window.norm = norm;
window.confirmEndGame = confirmEndGame;
window.doEndGame = doEndGame;
