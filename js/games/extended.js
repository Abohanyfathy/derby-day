// Extended Game Handlers, Features & Hooks

// ═══════════════════════════════════════════════════════════════
// UNIFIED startGame + doEndGame hook (all modes)
// ═══════════════════════════════════════════════════════════════

doEndGame = function () {
  document.querySelector(".confirm-overlay")?.remove();
  clearInterval(G.timerInterval);
  clearInterval(TS.timerInterval);
  clearInterval(MZ.timerInterval);
  go("home");
};

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (currentMode === "cardgame" && !CGC.done) cgCheck();
    else if (currentMode === "derby" && !G.done) checkAnswer();
    else if (currentMode === "maaza" && !MZ.done) mzCheckAnswer();
    else if (currentMode === "tashkila" && !TS.done) tsCheckAnswer();
  }
});

// ═══════════════════════════════════════════════════════════════
// ✨ FEATURE 1-5: PARTICLES + DARK/LIGHT THEME + STREAK COUNTER
//    + DAILY CHALLENGE + ACHIEVEMENTS SYSTEM
// ═══════════════════════════════════════════════════════════════

// ── 1. FLOATING PARTICLES ─────────────────────────────────────
(function spawnParticles() {
  const colors = [
    "rgba(0,255,136,0.4)",
    "rgba(10,132,255,0.3)",
    "rgba(191,90,242,0.3)",
    "rgba(255,214,10,0.3)",
  ];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = Math.random() * 4 + 1;
    const dur = Math.random() * 20 + 15;
    const delay = Math.random() * 15;
    p.style.cssText = `left:${Math.random() * 100}vw;width:${size}px;height:${size}px;
      background:${colors[i % colors.length]};opacity:${Math.random() * 0.6 + 0.2};
      animation-duration:${dur}s;animation-delay:${delay}s;`;
    document.body.appendChild(p);
  }
})();

// ── 2. SCORE ANIMATION (numbers count up) ─────────────────────
function animateNumber(el, from, to, dur = 600) {
  const start = performance.now();
  const tick = (now) => {
    const pct = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - pct, 3);
    el.textContent = Math.round(from + (to - from) * ease);
    if (pct < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ── 3. TOAST NOTIFICATIONS ────────────────────────────────────
function showToast(msg, type = "info", dur = 2500) {
  const colors = {
    info: "var(--blue)",
    success: "var(--green)",
    error: "var(--red)",
    gold: "var(--gold)",
  };
  const t = document.createElement("div");
  t.style.cssText = `position:fixed;bottom:80px;left:50%;transform:translateX(-50%) translateY(20px);
    background:rgba(10,15,25,0.95);border:1px solid ${colors[type] || colors.info};
    border-radius:12px;padding:10px 20px;font-size:13px;font-weight:700;
    color:${colors[type] || colors.info};z-index:999;
    backdrop-filter:blur(20px);box-shadow:0 8px 30px rgba(0,0,0,0.5);
    transition:all 0.3s;opacity:0;white-space:nowrap;font-family:'Cairo',sans-serif;`;
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.opacity = "1";
    t.style.transform = "translateX(-50%) translateY(0)";
  }, 10);
  setTimeout(() => {
    t.style.opacity = "0";
    t.style.transform = "translateX(-50%) translateY(-10px)";
    setTimeout(() => t.remove(), 300);
  }, dur);
}

// ── 4. ACHIEVEMENTS SYSTEM ────────────────────────────────────
const ACHIEVEMENTS = [
  { id: "first_win", icon: "🥇", name: "الفوز الأول", desc: "اكسب أول لعبة" },
  {
    id: "speed_demon",
    icon: "⚡",
    name: "سريع البرق",
    desc: "أجب في أقل من 3 ثواني",
  },

  {
    id: "streak_5",
    icon: "🔥",
    name: "سلسلة نار",
    desc: "5 إجابات صح متتالية",
  },
  {
    id: "kimya_master",
    icon: "🧪",
    name: "كيميائي",
    desc: "العب 10 جولات كيميا",
  },
  {
    id: "card_expert",
    icon: "🎴",
    name: "خبير البطاقات",
    desc: "عرف 10 بطاقات فيفا",
  },

  {
    id: "night_owl",
    icon: "🦉",
    name: "بومة الليل",
    desc: "العب بعد منتصف الليل",
  },
  {
    id: "globe_trotter",
    icon: "🌍",
    name: "رحالة",
    desc: "90%+ في خمّن الجنسية",
  },
];

function getAchievements() {
  try {
    return JSON.parse(localStorage.getItem("achievements") || "[]");
  } catch (e) {
    return [];
  }
}
function unlockAchievement(id) {
  const unlocked = getAchievements();
  if (unlocked.includes(id)) return;
  unlocked.push(id);
  localStorage.setItem("achievements", JSON.stringify(unlocked));
  const ach = ACHIEVEMENTS.find((a) => a.id === id);
  if (!ach) return;
  // Show epic unlock toast
  const t = document.createElement("div");
  t.style.cssText = `position:fixed;top:20px;left:50%;transform:translateX(-50%) translateY(-80px);
    background:linear-gradient(135deg,rgba(255,214,10,0.15),rgba(255,214,10,0.05));
    border:1px solid rgba(255,214,10,0.4);border-radius:16px;padding:12px 20px;
    z-index:1000;backdrop-filter:blur(20px);box-shadow:0 8px 40px rgba(255,214,10,0.2);
    transition:all 0.5s cubic-bezier(0.34,1.1,0.64,1);font-family:'Cairo',sans-serif;
    text-align:center;min-width:200px;`;
  t.innerHTML = `<div style="font-size:28px;">${ach.icon}</div>
    <div style="font-size:10px;color:var(--gold);font-weight:700;letter-spacing:3px;">إنجاز جديد!</div>
    <div style="font-size:14px;font-weight:900;color:#fff;margin-top:2px;">${ach.name}</div>
    <div style="font-size:10px;color:rgba(255,255,255,0.4);">${ach.desc}</div>`;
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.transform = "translateX(-50%) translateY(0)";
  }, 50);
  setTimeout(() => {
    t.style.transform = "translateX(-50%) translateY(-80px)";
    t.style.opacity = "0";
    setTimeout(() => t.remove(), 500);
  }, 3500);
  playSound("goal");
}

// ── 5. DAILY CHALLENGE ────────────────────────────────────────
function getDailyChallenge() {
  const today = new Date().toDateString();
  const seed = today.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const idx = seed % QUESTIONS.length;
  return { q: QUESTIONS[idx], seed, date: today };
}
function goDailyChallenge() {
  const dc = getDailyChallenge();
  const played = localStorage.getItem("daily_" + dc.date);
  if (played) {
    showToast("لعبت التحدي اليومي! تعال بكره 📅", "gold");
    return;
  }
  showToast("🌅 التحدي اليومي!", "gold");
  currentMode = "derby";
  G.p1 = "أنت";
  G.p2 = "وقتك";
  G.scores = [0, 0];
  G.qIdx = 0;
  G.currentPlayer = 0;
  G.shuffledQ = [QUESTIONS.indexOf(dc.q)];
  go("game");
  loadQ();
  // Mark as played when done
  localStorage.setItem("daily_" + dc.date, "done");
  showToast("✅ لعبت التحدي اليومي!", "gold", 3000);
}

// ── 6. QUICK REPLAY BUTTON ────────────────────────────────────
function quickReplay() {
  const mode = currentMode;
  go("home");
  setTimeout(() => {
    if (mode === "derby") goSetup();
    else if (mode === "career") goCareerSetup();
    else if (mode === "maaza") goMazaSetup();
    else if (mode === "tashkila") goTashkilaSetup();
    else if (mode === "kimya") goKimyaSetup();
    else if (mode === "natgame") goNatGame();
    else if (mode === "cardgame") goCardGame();
    else go("home");
  }, 100);
}

// ── 7. RIPPLE EFFECT ON BUTTONS ───────────────────────────────
document.addEventListener("click", (e) => {
  const btn = e.target.closest(
    ".btn-start,.btn-check,.pressure-opt,.nat-flag-btn,.mode-card",
  );
  if (!btn) return;
  const ripple = document.createElement("span");
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  ripple.style.cssText = `position:absolute;width:${size}px;height:${size}px;
    border-radius:50%;background:rgba(255,255,255,0.15);
    left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;
    transform:scale(0);animation:rippleAnim 0.5s ease-out forwards;pointer-events:none;z-index:10;`;
  if (!btn.style.position || btn.style.position === "static")
    btn.style.position = "relative";
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});
const rippleStyle = document.createElement("style");
rippleStyle.textContent =
  "@keyframes rippleAnim{to{transform:scale(2.5);opacity:0;}}";
document.head.appendChild(rippleStyle);

// ── 8. SCREEN HISTORY + AUTO-FOCUS (merged) ──────────────────
// These must be module-level so the swipe handler (touchend) can access them
var screenHistory = [];
function initExtendedGo() {
  if (typeof go !== "undefined" && !go._wrapped) {
    const _origGo = go;
    go = function (scr) {
      if (typeof screenHistory !== "undefined") screenHistory.push(scr);
      _origGo(scr);
      // Auto-focus logic
      setTimeout(() => {
        const inp = document.querySelector("#s-" + scr + " .ans-input:not([disabled])");
        if (inp) inp.focus();
      }, 500);
    };
    go._wrapped = true;
    console.log("Navigation extended.");
  } else {
    setTimeout(initExtendedGo, 50);
  }
}
initExtendedGo();

// ── 9. HAPTIC FEEDBACK (mobile) ───────────────────────────────
function haptic(type = "light") {
  if (!navigator.vibrate) return;
  if (type === "light") navigator.vibrate(10);
  else if (type === "medium") navigator.vibrate(30);
  else if (type === "heavy") navigator.vibrate([50, 30, 50]);
  else if (type === "success") navigator.vibrate([10, 50, 10, 50, 10]);
}

// Hook haptic into correct/wrong answers - delay until playSound is defined
setTimeout(() => {
  if (typeof playSound !== "undefined" && !playSound._wrapped) {
    const _origPlaySound = playSound;
    playSound = function (type) {
      _origPlaySound(type);
      if (type === "correct") haptic("light");
      else if (type === "wrong") haptic("medium");
      else if (type === "goal") haptic("success");
    };
    playSound._wrapped = true;
  }
}, 150);

// ── 10. ANSWER STREAK TRACKER ─────────────────────────────────
let globalStreak = 0,
  globalMaxStreak = 0;
function trackStreak(correct) {
  if (correct) {
    globalStreak++;
    if (globalStreak > globalMaxStreak) {
      globalMaxStreak = globalStreak;
    }
    if (globalStreak === 5) {
      unlockAchievement("streak_5");
      showToast("🔥 5 إجابات صح متتالية!", "gold");
    }
    if (globalStreak === 10) {
      showToast("🔥🔥 10 متتالية! أسطورة!", "gold");
    }
  } else {
    globalStreak = 0;
  }
}

// ── 11. NIGHT MODE DETECTION ──────────────────────────────────
(function () {
  const hr = new Date().getHours();
  if (hr >= 0 && hr < 6) {
    unlockAchievement("night_owl");
    document.documentElement.style.setProperty("--bg", "#010508");
  }
})();

// ── 12. ANIMATED SCORE INCREMENT ─────────────────────────────
// Override scoreboard updates with animation
function setScoreAnimated(elId, newVal) {
  const el = document.getElementById(elId);
  if (!el) return;
  const old = parseInt(el.textContent) || 0;
  if (newVal > old) animateNumber(el, old, newVal, 500);
  else el.textContent = newVal;
}

// ── 13. MINI MAP / PROGRESS INDICATOR ────────────────────────
function showProgressBar(current, total, containerId) {
  const c = document.getElementById(containerId);
  if (!c) return;
  const pct = (current / total) * 100;
  c.style.cssText = `height:3px;background:rgba(255,255,255,0.06);border-radius:2px;
    margin-bottom:10px;overflow:hidden;`;
  c.innerHTML = `<div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--green),var(--cyan));
    border-radius:2px;transition:width 0.5s ease;"></div>`;
}

// ── 14. SWIPE TO GO BACK ─────────────────────────────────────
let touchStartX = 0;
document.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.touches[0].clientX;
  },
  { passive: true },
);
document.addEventListener(
  "touchend",
  (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff > 80 && screenHistory && screenHistory.length > 1 && _origGo) {
      screenHistory.pop();
      const prev = screenHistory[screenHistory.length - 1] || "home";
      _origGo(prev);
      showToast("↩️ رجوع", "info", 1000);
    }
  },
  { passive: true },
);

// ── 15. KEYBOARD SHORTCUTS ───────────────────────────────────
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") go("home");
  if (e.key === "h" && e.ctrlKey) {
    e.preventDefault();
    showHint && showHint();
  }
});

// ── 16. COPY RESULT TO CLIPBOARD ─────────────────────────────
function copyResult() {
  const text = `⚽ ديربي داي — نتيجتي: ${document.getElementById("r-v1")?.textContent} نقطة! العب انت كمان!`;
  navigator.clipboard
    ?.writeText(text)
    .then(() => showToast("✅ تم النسخ!", "success"));
}

// ── 17. RANDOM FOOTBALL FACT ON HOME ─────────────────────────
const FOOTBALL_FACTS = [
  "⚡ مبابي يجري بسرعة 36 كم/ساعة!",
  "🏆 ريال مدريد فاز بدوري الأبطال 15 مرة",
  "⚽ ميسي سجل 672 هدف مع برشلونة",
  "🌟 رونالدو سجل لـ 5 منتخبات في كأس العالم",
  "📊 هالاند سجل 52 هدفاً في موسم 22/23",
  "🇪🇬 صلاح أول لاعب مصري يفوز بالدوري الإنجليزي",
  "🧤 كاسياس لعب 177 مباراة في دوري الأبطال",
  "🎯 بيرلو سدد أقل من مشي في 90% من مبارياته",
];
function showRandomFact() {
  const fact =
    FOOTBALL_FACTS[Math.floor(Math.random() * FOOTBALL_FACTS.length)];
  showToast(fact, "gold", 4000);
}
// Show fact every 30 seconds on home
setInterval(() => {
  const home = document.getElementById("s-home");
  if (home?.classList.contains("active")) showRandomFact();
}, 30000);

// ── 19. DAILY CHALLENGE BUTTON ON HOME ───────────────────────
(function addDailyBtn() {
  const home = document.getElementById("s-home");
  const lbBtn = home?.querySelector(".btn-back");
  if (!lbBtn) return;
  const dcBtn = lbBtn.cloneNode();
  dcBtn.style.cssText =
    "width:100%;margin-top:8px;text-align:center;color:var(--cyan);border-color:rgba(50,173,230,0.25);font-weight:900;";
  dcBtn.textContent = "🌅 التحدي اليومي";
  dcBtn.onclick = goDailyChallenge;
  lbBtn.parentNode.insertBefore(dcBtn, lbBtn.nextSibling);
})();

// ── 20. ACHIEVEMENTS SCREEN ───────────────────────────────────
(function addAchievementsScreen() {
  const screen = document.createElement("div");
  screen.className = "screen";
  screen.id = "s-achievements";
  screen.innerHTML = `
    <button class="btn-back" onclick="go('home')">→ رجوع</button>
    <div class="setup-hdr"><h2>🏅 الإنجازات</h2><p>اجمع كل الإنجازات!</p></div>
    <div id="ach-list"></div>`;
  document.querySelector(".wrap").appendChild(screen);
  // Add achievements button on home
  setTimeout(() => {
    const home = document.getElementById("s-home");
    const lbBtn = home?.querySelector(".btn-back");
    if (!lbBtn) return;
    const achBtn = document.createElement("button");
    achBtn.className = "btn-back";
    achBtn.style.cssText =
      "width:100%;margin-top:8px;text-align:center;color:var(--purple);border-color:rgba(191,90,242,0.25);font-weight:900;";
    achBtn.textContent = "🏅 الإنجازات";
    achBtn.onclick = () => {
      go("achievements");
      const unlocked = getAchievements();
      const list = document.getElementById("ach-list");
      list.innerHTML = ACHIEVEMENTS.map((a) => {
        const got = unlocked.includes(a.id);
        return `<div style="display:flex;align-items:center;gap:12px;padding:10px 14px;
          background:${got ? "rgba(255,214,10,0.06)" : "rgba(255,255,255,0.02)"};
          border:1px solid ${got ? "rgba(255,214,10,0.2)" : "rgba(255,255,255,0.06)"};
          border-radius:14px;margin-bottom:8px;opacity:${got ? 1 : 0.4};">
          <div style="font-size:28px;">${got ? a.icon : "🔒"}</div>
          <div><div style="font-size:13px;font-weight:900;color:${got ? "var(--gold)" : "rgba(255,255,255,0.5)"};">${a.name}</div>
          <div style="font-size:10px;color:rgba(255,255,255,0.3);">${a.desc}</div></div>
        </div>`;
      }).join("");
    };
    lbBtn.parentNode.insertBefore(achBtn, lbBtn.nextSibling);
  }, 100);
})();

// ── 21. GOAL CELEBRATION OVERLAY ─────────────────────────────
function celebrateGoal(name) {
  const ov = document.createElement("div");
  ov.style.cssText = `position:fixed;inset:0;z-index:500;display:flex;align-items:center;
    justify-content:center;flex-direction:column;gap:10px;pointer-events:none;
    animation:fadeUp 0.3s ease;`;
  ov.innerHTML = `
    <div style="font-size:60px;animation:trophyIn 0.5s cubic-bezier(0.34,1.56,0.64,1);">⚽</div>
    <div style="font-family:'Exo 2',sans-serif;font-size:24px;font-weight:900;
      color:var(--green);text-shadow:var(--glow-green);">GOAL!</div>
    <div style="font-size:14px;color:rgba(255,255,255,0.7);font-weight:700;">${name}</div>`;
  document.body.appendChild(ov);
  setTimeout(() => ov.remove(), 1200);
}

// ── 22. COUNTDOWN TO GAME START ──────────────────────────────
function countdownStart(cb) {
  const ov = document.createElement("div");
  ov.style.cssText = `position:fixed;inset:0;z-index:300;background:rgba(0,0,0,0.9);
    display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;
    backdrop-filter:blur(10px);`;
  ov.innerHTML = `<div id="countdown-num" style="font-family:'Exo 2',sans-serif;font-size:80px;
    font-weight:900;color:var(--green);text-shadow:var(--glow-green);animation:trophyIn 0.4s ease;">3</div>
    <div style="font-size:13px;color:rgba(255,255,255,0.4);">استعد!</div>`;
  document.body.appendChild(ov);
  let n = 3;
  const iv = setInterval(() => {
    n--;
    const el = document.getElementById("countdown-num");
    if (n > 0 && el) {
      el.textContent = n;
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "trophyIn 0.4s ease";
    } else {
      clearInterval(iv);
      ov.remove();
      cb();
    }
  }, 800);
}

// ── 23. EMOJI REACTIONS ON SCORE ─────────────────────────────
function showEmojiReaction(isCorrect) {
  const emojis = isCorrect
    ? ["🎯", "✅", "🔥", "⚡", "💪", "🌟"]
    : ["😅", "🤔", "💀", "❌", "😬"];
  const em = emojis[Math.floor(Math.random() * emojis.length)];
  const el = document.createElement("div");
  el.textContent = em;
  el.style.cssText = `position:fixed;font-size:36px;
    left:${20 + Math.random() * 60}%;
    top:${30 + Math.random() * 30}%;
    animation:emojiFloat 1s ease forwards;z-index:400;pointer-events:none;`;
  const emojiAnim = document.createElement("style");
  emojiAnim.textContent =
    "@keyframes emojiFloat{0%{transform:scale(0) translateY(0);opacity:1;}100%{transform:scale(1.5) translateY(-60px);opacity:0;}}";
  document.head.appendChild(emojiAnim);
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}

// ── 24. COLOR THEME SWITCHER ──────────────────────────────────
const THEMES = {
  green: { primary: "#00ff88", secondary: "#0a84ff" },
  red: { primary: "#ff2d55", secondary: "#ff9f0a" },
  purple: { primary: "#bf5af2", secondary: "#32ade6" },
  gold: { primary: "#ffd60a", secondary: "#00ff88" },
};
function setTheme(name) {
  const t = THEMES[name];
  if (!t) return;
  document.documentElement.style.setProperty("--green", t.primary);
  document.documentElement.style.setProperty("--blue", t.secondary);
  localStorage.setItem("theme", name);
  showToast("🎨 تم تغيير الثيم!", "success");
}
// Apply saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme) setTheme(savedTheme);

// ── 25. QUESTION TIMER VISUAL ENHANCEMENT ────────────────────
// Pulse animation when timer is low
function pulseTimerRed(arcId, numId) {
  const arc = document.getElementById(arcId);
  const num = document.getElementById(numId);
  if (!arc || !num) return;
  arc.parentElement?.parentElement?.classList.add("timer-panic");
}
const panicStyle = document.createElement("style");
panicStyle.textContent = `
.timer-panic{animation:timerPanic 0.3s ease-in-out infinite alternate!important;}
@keyframes timerPanic{from{filter:none;}to{filter:drop-shadow(0 0 8px var(--red));}}`;
document.head.appendChild(panicStyle);

// ── 26. BEST SCORE DISPLAY ────────────────────────────────────
function getBestScore(mode) {
  return parseInt(localStorage.getItem("best_" + mode) || "0");
}
function saveBestScore(mode, score) {
  const best = getBestScore(mode);
  if (score > best) {
    localStorage.setItem("best_" + mode, score);
    showToast(`🏆 أفضل نتيجة جديدة: ${score}!`, "gold");
    return true;
  }
  return false;
}

// ── 27. FONT SIZE ACCESSIBILITY ──────────────────────────────
let fontScale = parseFloat(localStorage.getItem("fontScale") || "1");
function setFontScale(s) {
  fontScale = s;
  document.documentElement.style.fontSize = 16 * s + "px";
  localStorage.setItem("fontScale", s);
}
setFontScale(fontScale);

// ── 28. ANSWER HISTORY LOG ───────────────────────────────────
const answerLog = [];
function logAnswer(mode, q, correct, timeTaken) {
  answerLog.push({ mode, q, correct, time: timeTaken, ts: Date.now() });
  if (answerLog.length > 50) answerLog.shift();
}

// ── 30. EPIC FINAL RESULTS ANIMATION ─────────────────────────
const __origTsShowFinal = tsShowFinal;
tsShowFinal = function () {
  __origTsShowFinal();
  setTimeout(() => {
    const v1 = parseInt(document.getElementById("r-v1")?.textContent || 0);
    const v2 = parseInt(document.getElementById("r-v2")?.textContent || 0);
    const el1 = document.getElementById("r-v1");
    const el2 = document.getElementById("r-v2");
    if (el1) animateNumber(el1, 0, v1, 1000);
    if (el2) animateNumber(el2, 0, v2, 1000);
    // Epic confetti explosion
    const cols = [
      "#00ff88",
      "#ffd60a",
      "#ff2d55",
      "#0a84ff",
      "#bf5af2",
      "#fff",
      "#32ade6",
    ];
    for (let i = 0; i < 100; i++) {
      const el = document.createElement("div");
      el.className = "confetti-p";
      el.style.cssText = `left:${Math.random() * 100}vw;
        background:${cols[i % cols.length]};
        width:${4 + Math.random() * 10}px;height:${4 + Math.random() * 10}px;
        animation-duration:${1.5 + Math.random() * 3}s;
        animation-delay:${Math.random() * 0.5}s;
        border-radius:${Math.random() > 0.5 ? "50%" : "3px"};`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 5000);
    }
  }, 300);
};

// ═══════════════════════════════════════════════════════════════
// 🚀 20 ميزة جديدة — v12
// ═══════════════════════════════════════════════════════════════

// ── M1: PLAYER SEARCH AUTOCOMPLETE ──────────────────────────────
(function initAutocomplete() {
  // Build a flat list of all known player names from all data sources
  const allNames = new Set();
  if (typeof CGC_PLAYERS !== "undefined")
    CGC_PLAYERS.forEach((p) => allNames.add(p.name));
  if (typeof PLAYER_CLUBS !== "undefined")
    Object.keys(PLAYER_CLUBS).forEach((n) => allNames.add(n));
  if (typeof NAT_QUESTIONS !== "undefined")
    NAT_QUESTIONS.forEach((q) =>
      q.players.forEach((p) => allNames.add(p.name)),
    );
  if (typeof MZ_QUESTIONS !== "undefined")
    MZ_QUESTIONS.forEach((q) =>
      q.items.forEach((i) => i.names.forEach((n) => allNames.add(n))),
    );
  if (typeof TS_QUESTIONS !== "undefined")
    TS_QUESTIONS.forEach((q) => {
      [...q.home.rows, ...q.away.rows].forEach((row) =>
        row.forEach((p) => allNames.add(p.name)),
      );
    });
  const namesList = [...allNames].sort();

  // Create dropdown
  const dropdown = document.createElement("div");
  dropdown.id = "autocomplete-drop";
  dropdown.style.cssText = `position:fixed;background:rgba(8,15,28,0.97);
    border:1px solid rgba(0,255,136,0.2);border-radius:12px;
    max-height:160px;overflow-y:auto;z-index:999;display:none;
    box-shadow:0 8px 30px rgba(0,0,0,0.6);backdrop-filter:blur(20px);
    font-family:'Cairo',sans-serif;`;
  document.body.appendChild(dropdown);

  let activeInput = null;
  document.addEventListener("input", (e) => {
    const inp = e.target;
    if (!inp.classList.contains("ans-input")) return;
    activeInput = inp;
    const val = inp.value.trim();
    if (val.length < 1) {
      dropdown.style.display = "none";
      return;
    }
    const matches = namesList
      .filter((n) => n.includes(val) || norm(n).includes(norm(val)))
      .slice(0, 6);
    if (!matches.length) {
      dropdown.style.display = "none";
      return;
    }
    const rect = inp.getBoundingClientRect();
    dropdown.style.cssText += `;top:${rect.bottom + 4}px;left:${rect.left}px;width:${rect.width}px;display:block;`;
    dropdown.innerHTML = matches
      .map(
        (m) =>
          `<div onclick="document.getElementById('${inp.id}').value='${m}';document.getElementById('${inp.id}').dispatchEvent(new Event('input'));document.getElementById('${inp.id}').focus();"
        style="padding:10px 14px;font-size:13px;font-weight:700;color:#fff;cursor:pointer;border-bottom:1px solid rgba(255,255,255,0.05);transition:background 0.15s;"
        onmouseover="this.style.background='rgba(0,255,136,0.08)'" onmouseout="this.style.background=''">${m}</div>`,
      )
      .join("");
    dropdown.style.display = "block";
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#autocomplete-drop") && e.target !== activeInput)
      dropdown.style.display = "none";
  });
})();

// ── M2: QUESTION DIFFICULTY STARS ───────────────────────────────
function getDifficultyStars(qIdx, total) {
  const pct = qIdx / total;
  if (pct < 0.33) return { stars: "⭐", label: "سهل", color: "var(--green)" };
  if (pct < 0.66)
    return { stars: "⭐⭐", label: "متوسط", color: "var(--gold)" };
  return { stars: "⭐⭐⭐", label: "صعب", color: "var(--red)" };
}

// ── M3: MULTI-LANGUAGE PLAYER NAMES (fuzzy Arabic/English) ───────
// Already handled by norm() — but enhance to accept nicknames
const NICKNAMES = {
  ميسي: ["messi", "ليو", "leo", "الأفضل"],
  رونالدو: ["cr7", "cristiano", "ronaldo", "كريستيانو"],
  مبابي: ["mbappe", "كيليان", "kylian"],
  بنزيما: ["benzema", "كريم"],
  نيمار: ["neymar", "ني", "jr"],
  هالاند: ["haaland", "erling", "إيرلينج"],
  صلاح: ["salah", "mo", "مو"],
  مودريتش: ["modric", "luka", "لوكا"],
  كيميش: ["kimmich", "joshua", "جوشوا"],
  فينيسيوس: ["vinicius", "vini", "vinícius"],
};
const _origFuzzy =
  typeof fuzzy !== "undefined"
    ? fuzzy
    : function () {
        return false;
      };
const _origNorm =
  typeof norm !== "undefined"
    ? norm
    : function (s) {
        return s
          .trim()
          .replace(/[أإآ]/g, "ا")
          .replace(/ة/g, "ه")
          .replace(/ى/g, "ي")
          .replace(/ً|ٌ|ٍ|َ|ُ|ِ|ّ|ْ/g, "")
          .replace(/\s+/g, " ")
          .toLowerCase();
      };
fuzzy = function (inp, names) {
  if (_origFuzzy(inp, names)) return true;
  // Check nicknames
  const inpNorm = _origNorm(inp);
  for (const [player, nicks] of Object.entries(NICKNAMES)) {
    if (nicks.some((n) => inpNorm === norm(n) || norm(n).includes(inpNorm))) {
      return names.some(
        (n) => norm(n).includes(norm(player)) || norm(player).includes(norm(n)),
      );
    }
  }
  return false;
};

// ── M4: LIVE MATCH COMMENTARY STYLE FEEDBACK ────────────────────
const CORRECT_MSGS = [
  "⚽ GOAL! إجابة صح!",
  "🔥 ممتاز يا بطل!",
  "💪 عارف كرة!",
  "🎯 في الصميم!",
  "⚡ سريع وصح!",
  "🌟 أسطورة!",
  "🏆 إجابة تليق بالبطل!",
  "👏 برافو عليك!",
];
const WRONG_MSGS = [
  "❌ دي مش الإجابة!",
  "😅 حاول تاني!",
  "🤔 فكر كويس!",
  "😬 قريب بس غلط!",
  "💀 مش هي!",
  "😤 ركز أكتر!",
];
function getCorrectMsg() {
  return CORRECT_MSGS[Math.floor(Math.random() * CORRECT_MSGS.length)];
}
function getWrongMsg() {
  return WRONG_MSGS[Math.floor(Math.random() * WRONG_MSGS.length)];
}

// ── M5: FULLSCREEN MODE ──────────────────────────────────────────
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
    showToast("📱 وضع الشاشة الكاملة", "info", 1500);
  } else {
    document.exitFullscreen?.();
  }
}
// Add fullscreen button to sound toggle area
const fsBtn = document.createElement("div");
fsBtn.style.cssText = `position:fixed;top:12px;right:56px;z-index:50;
  width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.06);
  border:1px solid rgba(255,255,255,0.12);display:flex;align-items:center;
  justify-content:center;cursor:pointer;font-size:14px;transition:all 0.2s;`;
fsBtn.textContent = "⛶";
fsBtn.onclick = toggleFullscreen;
document.body.appendChild(fsBtn);

// ── M6: SETTINGS PANEL ──────────────────────────────────────────
(function createSettingsPanel() {
  const panel = document.createElement("div");
  panel.id = "settings-panel";
  panel.style.cssText = `position:fixed;bottom:0;left:50%;transform:translateX(-50%) translateY(100%);
    width:min(480px,100vw);background:rgba(5,10,20,0.98);
    border:1px solid rgba(255,255,255,0.1);border-radius:20px 20px 0 0;
    padding:1.5rem;z-index:500;transition:transform 0.4s cubic-bezier(0.34,1.1,0.64,1);
    backdrop-filter:blur(30px);font-family:'Cairo',sans-serif;`;
  panel.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.2rem;">
      <div style="font-family:'Exo 2',sans-serif;font-size:18px;font-weight:900;color:#fff;">⚙️ الإعدادات</div>
      <div onclick="closeSettings()" style="cursor:pointer;color:rgba(255,255,255,0.4);font-size:20px;">✕</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(255,255,255,0.04);border-radius:12px;">
        <span style="color:rgba(255,255,255,0.7);font-size:13px;">🔊 الصوت</span>
        <div onclick="toggleSound()" id="s-sound-toggle" style="width:44px;height:24px;background:var(--green);border-radius:12px;position:relative;cursor:pointer;transition:background 0.3s;">
          <div id="s-sound-knob" style="width:20px;height:20px;background:#fff;border-radius:50%;position:absolute;top:2px;right:2px;transition:right 0.3s;"></div>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(255,255,255,0.04);border-radius:12px;">
        <span style="color:rgba(255,255,255,0.7);font-size:13px;">🎨 الثيم</span>
        <div style="display:flex;gap:6px;">
          ${Object.keys(THEMES)
            .map(
              (t) =>
                `<div onclick="setTheme('${t}')" style="width:24px;height:24px;border-radius:50%;background:${THEMES[t].primary};cursor:pointer;border:2px solid rgba(255,255,255,0.2);"></div>`,
            )
            .join("")}
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(255,255,255,0.04);border-radius:12px;">
        <span style="color:rgba(255,255,255,0.7);font-size:13px;">🔤 حجم الخط</span>
        <div style="display:flex;gap:6px;">
          <div onclick="setFontScale(0.9)" style="padding:4px 10px;border-radius:8px;background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.6);cursor:pointer;font-size:11px;">A-</div>
          <div onclick="setFontScale(1)" style="padding:4px 10px;border-radius:8px;background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.6);cursor:pointer;font-size:11px;">A</div>
          <div onclick="setFontScale(1.15)" style="padding:4px 10px;border-radius:8px;background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.6);cursor:pointer;font-size:13px;">A+</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(255,255,255,0.04);border-radius:12px;">
        <span style="color:rgba(255,255,255,0.7);font-size:13px;">⛶ شاشة كاملة</span>
        <div onclick="toggleFullscreen()" style="padding:5px 14px;border-radius:8px;background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.6);cursor:pointer;font-size:12px;font-weight:700;">تشغيل</div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(255,255,255,0.04);border-radius:12px;">
        <span style="color:rgba(255,255,255,0.7);font-size:13px;">🗑️ مسح كل البيانات</span>
        <div onclick="clearAllData()" style="padding:5px 14px;border-radius:8px;background:rgba(255,45,85,0.15);border:1px solid rgba(255,45,85,0.3);color:var(--red);cursor:pointer;font-size:12px;font-weight:700;">مسح</div>
      </div>
    </div>`;
  document.body.appendChild(panel);

  // Settings button
  const settBtn = document.createElement("div");
  settBtn.style.cssText = `position:fixed;top:12px;right:100px;z-index:50;
    width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.06);
    border:1px solid rgba(255,255,255,0.12);display:flex;align-items:center;
    justify-content:center;cursor:pointer;font-size:16px;`;
  settBtn.textContent = "⚙️";
  settBtn.onclick = openSettings;
  document.body.appendChild(settBtn);
})();

function openSettings() {
  document.getElementById("settings-panel").style.transform =
    "translateX(-50%) translateY(0)";
  document.getElementById("s-sound-toggle").style.background = soundOn
    ? "var(--green)"
    : "rgba(255,255,255,0.1)";
  document.getElementById("s-sound-knob").style.right = soundOn
    ? "2px"
    : "20px";
}
function closeSettings() {
  document.getElementById("settings-panel").style.transform =
    "translateX(-50%) translateY(100%)";
}
function clearAllData() {
  if (!confirm("هتمسح كل نتائجك وإنجازاتك؟")) return;
  localStorage.clear();
  showToast("🗑️ تم مسح كل البيانات", "error");
  closeSettings();
}

// ── M7: ONLINE STATUS INDICATOR ──────────────────────────────────
function checkOnline() {
  const ind = document.createElement("div");
  ind.id = "online-ind";
  ind.style.cssText = `position:fixed;bottom:16px;left:16px;z-index:50;
    padding:4px 10px;border-radius:20px;font-size:10px;font-weight:700;
    font-family:'Cairo',sans-serif;transition:all 0.3s;`;
  document.body.appendChild(ind);
  function update() {
    const on = navigator.onLine;
    ind.textContent = on ? "🟢 متصل" : "🔴 غير متصل";
    ind.style.background = on ? "rgba(0,255,136,0.08)" : "rgba(255,45,85,0.08)";
    ind.style.color = on ? "var(--green)" : "var(--red)";
  }
  update();
  window.addEventListener("online", () => {
    update();
    showToast("🟢 رجعت الإنترنت!", "success");
  });
  window.addEventListener("offline", () => {
    update();
    showToast("🔴 انقطعت الإنترنت!", "error");
  });
}
checkOnline();

// ── M8: ANIMATED COUNTDOWN BEFORE GAME ──────────────────────────
// Wrap startGame to show countdown for multiplayer modes
const __baseStartGame2 = startGame;
startGame = function () {
  const twoPlayerModes = ["derby", "career", "maaza", "kimya", "tashkila", "speed", "speedgame", "impossible"];
  if (twoPlayerModes.includes(currentMode)) {
    const n1 = document.getElementById("p1name").value.trim() || "لاعب 1";
    showCountdown3(() => __baseStartGame2());
  } else {
    __baseStartGame2();
  }
};

function showCountdown3(cb) {
  const ov = document.createElement("div");
  ov.style.cssText = `position:fixed;inset:0;z-index:400;background:rgba(0,0,0,0.92);
    display:flex;flex-direction:column;align-items:center;justify-content:center;
    gap:12px;backdrop-filter:blur(16px);animation:fadeUp 0.3s ease;`;
  ov.innerHTML = `
    <div id="cd-num" style="font-family:'Exo 2',sans-serif;font-size:100px;font-weight:900;
      color:var(--green);text-shadow:var(--glow-green);
      animation:trophyIn 0.3s cubic-bezier(0.34,1.56,0.64,1);">3</div>
    <div style="font-size:14px;color:rgba(255,255,255,0.4);letter-spacing:3px;">استعد!</div>`;
  document.body.appendChild(ov);
  let n = 3;
  function tick() {
    n--;
    const el = document.getElementById("cd-num");
    if (!el) {
      clearInterval(iv);
      return;
    }
    if (n > 0) {
      el.textContent = n;
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "trophyIn 0.3s cubic-bezier(0.34,1.56,0.64,1)";
      el.style.color = n === 2 ? "var(--gold)" : "var(--red)";
      el.style.textShadow = n === 2 ? "var(--glow-gold)" : "var(--glow-red)";
      playSound("correct");
    } else {
      clearInterval(iv);
      ov.style.opacity = "0";
      setTimeout(() => {
        ov.remove();
        cb();
      }, 300);
      playSound("goal");
    }
  }
  const iv = setInterval(tick, 900);
}

// ── M9: SCORE MULTIPLIER DISPLAY ─────────────────────────────────
let scoreMultiplier = 1;
function setMultiplier(x) {
  scoreMultiplier = x;
  if (x > 1) showToast(`🔥 مضاعف ×${x}!`, "gold", 2000);
}

// ── M10: RAGE QUIT PREVENTION ────────────────────────────────────
window.addEventListener("beforeunload", (e) => {
  const activeGame = [
    "derby",
    "career",
    "maaza",
    "tashkila",
    "kimya",
    "natgame",
    "cardgame",
    "speed",
    "impossible",
    
  ];
  if (activeGame.includes(currentMode)) {
    e.preventDefault();
    e.returnValue = "";
  }
});

// ── M11: RECENT GAMES HISTORY ────────────────────────────────────
const recentGames = JSON.parse(localStorage.getItem("recentGames") || "[]");
function saveRecentGame(mode, score, winner) {
  recentGames.unshift({
    mode,
    score,
    winner,
    date: new Date().toLocaleString("ar"),
  });
  if (recentGames.length > 10) recentGames.pop();
  localStorage.setItem("recentGames", JSON.stringify(recentGames));
}

// ── M12: CELEBRATION WORDS POP ───────────────────────────────────
function popWord(word, color = "var(--green)") {
  const el = document.createElement("div");
  el.textContent = word;
  el.style.cssText = `position:fixed;
    top:${25 + Math.random() * 30}%;left:${20 + Math.random() * 60}%;
    font-family:'Exo 2',sans-serif;font-size:${24 + Math.random() * 16}px;
    font-weight:900;color:${color};pointer-events:none;z-index:600;
    text-shadow:0 0 20px ${color};
    animation:emojiFloat 1.2s cubic-bezier(0.34,1.1,0.64,1) forwards;`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

// ── M13: MINI GAMES LEADERBOARD WIDGET ON HOME ───────────────────
(function addMiniLBHome() {
  const home = document.getElementById("s-home");
  const lbBtn = home?.querySelector('.btn-back[onclick*="leaderboard"]');
  if (!lbBtn) return;
  const widget = document.createElement("div");
  widget.style.cssText = `background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.07);
    border-radius:14px;padding:10px 14px;margin-top:8px;`;
  widget.id = "mini-lb-home";
  lbBtn.parentNode.insertBefore(widget, lbBtn);
  function refresh() {
    const solo = getLB("solo").slice(0, 3);
    if (!solo.length) {
      widget.style.display = "none";
      return;
    }
    widget.innerHTML = `<div style="font-size:9px;color:rgba(255,255,255,0.25);font-weight:700;
      letter-spacing:3px;margin-bottom:8px;">🏆 أعلى النتائج</div>
      ${solo
        .map(
          (e, i) => `<div style="display:flex;justify-content:space-between;
        align-items:center;padding:5px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
        <span style="font-size:12px;color:rgba(255,255,255,0.6);">${["🥇", "🥈", "🥉"][i]} ${e.name}</span>
        <span style="font-family:'Exo 2',sans-serif;font-weight:900;color:var(--green);">${e.score}</span>
      </div>`,
        )
        .join("")}`;
  }
  refresh();
})();

// ── M14: RANDOM CHALLENGE MODE ───────────────────────────────────
function goRandomMode() {
  const modes = [
    "derby",
    "career",
    "maaza",
    "tashkila",
    "kimya",
    "solo",
    "statsgame",
    "natgame",
    "cardgame",
    "pressure",
  ];
  const pick = modes[Math.floor(Math.random() * modes.length)];
  showToast(`🎲 لعبة عشوائية: ${pick}!`, "gold", 2000);
  setTimeout(() => {
    const fns = {
      derby: goSetup,
      career: goCareerSetup,
      maaza: goMazaSetup,
      tashkila: goTashkilaSetup,
      kimya: goKimyaSetup,
      solo: goSolo,
      statsgame: goStatsGame,
      natgame: goNatGame,
      cardgame: goCardGame,
      pressure: goPressure,
      
    };
    fns[pick]?.();
  }, 700);
}
// Add random button to home
setTimeout(() => {
  const home = document.getElementById("s-home");
  const lbBtn = home?.querySelector('.btn-back[onclick*="leaderboard"]');
  if (!lbBtn) return;
  const rndBtn = document.createElement("button");
  rndBtn.className = "btn-back";
  rndBtn.style.cssText =
    "width:100%;margin-top:8px;text-align:center;color:var(--purple);border-color:rgba(191,90,242,0.25);font-weight:900;";
  rndBtn.textContent = "🎲 لعبة عشوائية";
  rndBtn.onclick = goRandomMode;
  lbBtn.after(rndBtn);
}, 200);

// ── M15: KEYBOARD NAVIGATION HINTS ───────────────────────────────
(function addKeyHints() {
  const hint = document.createElement("div");
  hint.style.cssText = `position:fixed;bottom:16px;right:16px;z-index:50;
    font-size:9px;color:rgba(255,255,255,0.15);font-family:'Cairo',sans-serif;
    text-align:right;line-height:1.8;pointer-events:none;`;
  hint.innerHTML = `Enter ← تأكيد<br>Esc ← الرئيسية`;
  document.body.appendChild(hint);
})();

// ── M16: GAME PAUSE (for solo) ───────────────────────────────────
let soloPaused = false;
function toggleSoloPause() {
  if (currentMode !== "solo") return;
  soloPaused = !soloPaused;
  if (soloPaused) {
    clearInterval(SOLO.timerInterval);
    showToast("⏸️ اللعبة متوقفة — اضغط تاني للاستمرار", "info", 9999);
  } else {
    // Restart timer from where we left off
    SOLO.timerInterval = setInterval(() => {
      if (soloPaused) return;
      SOLO.timeLeft--;
      const el = document.getElementById("solo-timer");
      if (el) el.textContent = SOLO.timeLeft;
      if (SOLO.timeLeft <= 0) {
        clearInterval(SOLO.timerInterval);
        soloEnd();
      }
    }, 1000);
    showToast("▶️ استمر!", "success", 1500);
  }
}
document.addEventListener("keydown", (e) => {
  if (e.key === " " && currentMode === "solo") {
    e.preventDefault();
    toggleSoloPause();
  }
});

// ── M17: PLAYER STATS HOVER CARD (tashkila) ──────────────────────
// When a player is found in tashkila, show their club history on tap
document.addEventListener("click", (e) => {
  const card = e.target.closest(".pitch-player");
  if (!card) return;
  const nameEl = card.querySelector(".pitch-player-name");
  if (!nameEl || nameEl.classList.contains("unknown")) return;
  const name = nameEl.textContent;
  const clubs = PLAYER_CLUBS?.[name];
  if (!clubs?.length) return;
  showToast(`${name}: ${clubs.slice(0, 3).join(" ← ")}`, "info", 3000);
});

// ── M18: TOTAL GAMES PLAYED COUNTER ──────────────────────────────
let totalGames = parseInt(localStorage.getItem("totalGames") || "0");
function incrementGames() {
  totalGames++;
  localStorage.setItem("totalGames", totalGames);
  if (totalGames === 1) unlockAchievement("first_win");
  if (totalGames === 50) showToast("🎉 50 لعبة! إنت بطل حقيقي!", "gold", 4000);
  if (totalGames === 100) showToast("💯 100 لعبة! GOAT!", "gold", 4000);
}

// Hook into result screen
const __origTSF2 = tsShowFinal;
tsShowFinal = function () {
  __origTSF2();
  incrementGames();
  saveRecentGame("tashkila", TS.scores[0] + TS.scores[1], "");
};

// ── M19: DARK FLASH ON WRONG ANSWER ──────────────────────────────
function wrongFlash() {
  const flash = document.createElement("div");
  flash.style.cssText = `position:fixed;inset:0;background:rgba(255,45,85,0.12);
    z-index:399;pointer-events:none;animation:wrongFlashAnim 0.4s ease forwards;`;
  const flashStyle = document.createElement("style");
  flashStyle.textContent =
    "@keyframes wrongFlashAnim{0%{opacity:1;}100%{opacity:0;}}";
  document.head.appendChild(flashStyle);
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 400);
}
function correctFlash() {
  const flash = document.createElement("div");
  flash.style.cssText = `position:fixed;inset:0;background:rgba(0,255,136,0.06);
    z-index:399;pointer-events:none;animation:correctFlashAnim 0.5s ease forwards;`;
  const cFlashStyle = document.createElement("style");
  cFlashStyle.textContent =
    "@keyframes correctFlashAnim{0%{opacity:1;}100%{opacity:0;}}";
  document.head.appendChild(cFlashStyle);
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 500);
}

// Hook into checkAnswer for flash effects
const __origCA = checkAnswer;
checkAnswer = function () {
  const prev = G.totalAnswered;
  __origCA();
  setTimeout(() => {
    if (G.totalAnswered > prev) correctFlash();
  }, 50);
};

// ── M20: ANIMATED HOME BUTTON (pulse when idle) ──────────────────
let idleTimer;
function resetIdle() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    const home = document.getElementById("s-home");
    if (home?.classList.contains("active")) return;
    const ball = document.querySelector(".ball-wrap");
    if (ball) ball.style.animation = "ballFloat 1s ease-in-out infinite";
  }, 60000);
}
document.addEventListener("click", resetIdle);
document.addEventListener("keydown", resetIdle);
resetIdle();

// ── FINAL: Update home stats ─────────────────────────────────────
setTimeout(() => {
  const pills = document.querySelectorAll(".home-stat-pill span");
  if (pills[0]) animateNumber(pills[0], 0, 12, 800);
  if (pills[1]) animateNumber(pills[1], 0, 250, 1000);
  if (pills[2]) animateNumber(pills[2], 0, 350, 1200);
  if (totalGames > 0)
    showToast(
      "\u{1F3AE} \u0644\u0639\u0628\u062a " +
        totalGames +
        " \u0644\u0639\u0628\u0629 \u0642\u0628\u0644 \u0643\u062f\u0627!",
      "info",
      3000,
    );
}, 1500);

// ── goSpeedGame + goImpossible ────────────────────────────────────

