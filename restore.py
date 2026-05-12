import base64

# This is a reconstructed index.html with the correct Arabic text.
# I will use base64 to ensure it's written exactly as intended.
html_content = """
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <title>Derby Day — ديربي داي</title>
    <meta name="description" content="لعبة كرة القدم التفاعلية الأولى — تحدي أصحابك في 10 أوضاع مختلفة!" />
    <meta name="theme-color" content="#020810" />
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚽</text></svg>" />
    <link rel="stylesheet" href="css/styles.css" />
    <script>
      window.SOFA_CDN_OK = null;
      (function () {
        const testImg = new Image();
        testImg.onload = () => { window.SOFA_CDN_OK = true; };
        testImg.onerror = () => { window.SOFA_CDN_OK = false; };
        testImg.src = "https://img.sofascore.com/api/v1/player/38488/image";
      })();
    </script>
  </head>
  <body>
    <div class="wrap">
      <!-- HOME -->
      <div class="screen active" id="s-home">
        <div class="home-top">
          <div class="ball-wrap">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="ballGrad" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stop-color="#f8f8f8" />
                  <stop offset="100%" stop-color="#c8c8c8" />
                </radialGradient>
                <filter id="ballShadow">
                  <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity="0.4" />
                </filter>
              </defs>
              <circle cx="50" cy="50" r="46" fill="url(#ballGrad)" filter="url(#ballShadow)" />
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="1" />
              <polygon points="50,12 62,24 58,40 42,40 38,24" fill="#111" opacity="0.9" />
              <polygon points="16,38 30,28 42,40 36,55 20,52" fill="#111" opacity="0.9" />
              <polygon points="84,38 70,28 58,40 64,55 80,52" fill="#111" opacity="0.9" />
              <polygon points="22,70 26,54 38,55 43,70 33,80" fill="#111" opacity="0.9" />
              <polygon points="78,70 74,54 62,55 57,70 67,80" fill="#111" opacity="0.9" />
              <polygon points="50,84 43,70 57,70" fill="#111" opacity="0.9" />
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(0,255,136,0.3)" stroke-width="2" />
              <circle cx="35" cy="32" r="8" fill="rgba(255,255,255,0.15)" />
            </svg>
          </div>
          <div class="logo-title">DERBY DAY</div>
          <div class="logo-sub">⚡ تحدي كرة القدم ⚡</div>
          <div class="home-stats-row">
            <div class="home-stat-pill">🎮 <span>9</span> ألعاب</div>
            <div class="home-stat-pill">❓ <span>200+</span> سؤال</div>
            <div class="home-stat-pill">⚽ <span>300+</span> لاعب</div>
          </div>
        </div>
        <div class="modes-grid">
          <div class="mode-card on" data-color="green" onclick="goSetup()">
            <span class="badge">ديربي</span>
            <span class="mode-icon">🏆</span>
            <div class="mode-name">تحدي الديربي</div>
            <div class="mode-desc">النمط الكلاسيكي للأذكياء</div>
          </div>
          <div class="mode-card on" data-color="blue" onclick="goCareerSetup()">
            <span class="badge">مهنة</span>
            <span class="mode-icon">👟</span>
            <div class="mode-name">مسيرة اللاعب</div>
            <div class="mode-desc">خمن اللاعب من أنديته</div>
          </div>
          <div class="mode-card on" data-color="purple" onclick="goMazaSetup()">
            <span class="badge">ماذا</span>
            <span class="mode-icon">❓</span>
            <div class="mode-name">ماذا تعرف؟</div>
            <div class="mode-desc">معلومات دقيقة جداً</div>
          </div>
          <div class="mode-card on" data-color="green" onclick="goTashkilaSetup()">
            <span class="badge">تشكيل</span>
            <span class="mode-icon">📋</span>
            <div class="mode-name">التشكيلة</div>
            <div class="mode-desc">خمن المباراة من التشكيل</div>
          </div>
          <div class="mode-card on" data-color="gold" onclick="goKimyaSetup()">
            <span class="badge" style="background: linear-gradient(135deg, var(--gold), #b8860b); color: #000;">كيمياء</span>
            <span class="mode-icon">🧪</span>
            <div class="mode-name">الكيمياء</div>
            <div class="mode-desc">الربط بين اللاعبين</div>
          </div>
          <div class="mode-card on" data-color="gold" onclick="goCardGame()">
            <span class="badge" style="background: linear-gradient(135deg, var(--gold), #b8860b); color: #000;">كروت</span>
            <span class="mode-icon">🃏</span>
            <div class="mode-name">تحدي الكروت</div>
            <div class="mode-desc">خمّن من البطاقة</div>
          </div>
          <div class="mode-card on" data-color="cyan" onclick="goSpeedGame()">
            <span class="badge" style="background: linear-gradient(135deg, var(--cyan), #1a6b8a); color: #fff;">سرعة</span>
            <span class="mode-icon">⚡</span>
            <div class="mode-name">تحدي السرعة</div>
            <div class="mode-desc">أسرع إجابة ضد الوقت!</div>
          </div>
          <div class="mode-card on" data-color="red" onclick="goImpossible()">
            <span class="badge" style="background: linear-gradient(135deg, var(--red), #7f0000); color: #fff;">صعب</span>
            <span class="mode-icon">🔥</span>
            <div class="mode-name">المستحيل</div>
            <div class="mode-desc">أسئلة للخبراء فقط!</div>
          </div>
          <div class="mode-card on" data-color="cyan" onclick="goWhoAmI()">
            <span class="badge" style="background: linear-gradient(135deg, var(--cyan), #00838f); color: #fff;">لاعب</span>
            <span class="mode-icon">👤</span>
            <div class="mode-name">من أنا؟</div>
            <div class="mode-desc">خمن اللاعب من تلميحات</div>
          </div>
          <div class="mode-card on" data-color="red" onclick="goImposterSetup()">
            <span class="badge" style="background: linear-gradient(135deg, var(--red), #7f0000); color: #fff;">حفلة</span>
            <span class="mode-icon">🕵️</span>
            <div class="mode-name">الإمبوستر</div>
            <div class="mode-desc">مين الجاسوس اللي بينكم؟</div>
          </div>
          <div class="mode-card on" data-color="blue" onclick="goNatGame()">
            <span class="badge" style="background: linear-gradient(135deg, var(--blue), #003366); color: #fff;">جنسية</span>
            <span class="mode-icon">🌍</span>
            <div class="mode-name">خمّن الجنسية</div>
            <div class="mode-desc">اللاعب ده مجنس إيه؟</div>
          </div>
        </div>
        <button class="btn-back" style="width: 100%; margin-top: 12px; text-align: center; color: var(--gold); border-color: rgba(255, 214, 10, 0.25); font-weight: 900;" onclick="go('leaderboard'); renderLeaderboard('derby');">🏆 الليدربورد</button>
      </div>

      <!-- SETUP -->
      <div class="screen" id="s-setup">
        <button class="btn-back" onclick="go('home')">→ رجوع</button>
        <div class="setup-hdr">
          <h2 id="setup-title">ديربي داي</h2>
          <p id="setup-sub">أدخل أسماء اللاعبين وابدأ التحدي</p>
        </div>
        <div class="pvs">
          <div class="pbox p1">
            <div class="av">⚽</div>
            <label>اللاعب الأول</label>
            <input type="text" id="p1name" placeholder="اكتب اسمك" maxlength="16" />
          </div>
          <div class="vs-c">VS</div>
          <div class="pbox p2">
            <div class="av">🥅</div>
            <label>اللاعب التاني</label>
            <input type="text" id="p2name" placeholder="اكتب اسمك" maxlength="16" />
          </div>
        </div>
        <button class="btn-start" onclick="startGame()">ابدأ التحدي 🔥</button>
      </div>

      <!-- GAME -->
      <div class="screen" id="s-game">
        <div style="display: flex; gap: 8px; margin-bottom: 0.75rem">
          <button class="btn-back" style="margin-bottom: 0" onclick="confirmEndGame('derby')">🏠 الرئيسية</button>
          <button class="btn-back" style="margin-bottom: 0; margin-right: auto; border-color: rgba(255, 23, 68, 0.3); color: rgba(255, 100, 100, 0.6);" onclick="confirmEndGame('derby')">إنهاء اللعبة ✖</button>
        </div>
        <div class="scoreboard">
          <div class="sc-p sc-p1"><div class="sc-n" id="sc-n1">لاعب 1</div><div class="sc-v" id="sc-v1">0</div><div id="hearts-0" style="font-size: 14px; margin-top: 3px; letter-spacing: 2px">❤️❤️❤️</div></div>
          <div class="sc-div">—</div>
          <div class="sc-p sc-p2"><div class="sc-n" id="sc-n2">لاعب 2</div><div class="sc-v" id="sc-v2">0</div><div id="hearts-1" style="font-size: 14px; margin-top: 3px; letter-spacing: 2px">❤️❤️❤️</div></div>
        </div>
        <div class="turn-bar t1" id="turn-bar">
          <span class="turn-label" id="turn-label">دور لاعب 1</span>
          <div class="timer-row">
            <svg width="38" height="38" viewBox="0 0 38 38">
              <circle cx="19" cy="19" r="15" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="2.5" />
              <circle id="t-arc" cx="19" cy="19" r="15" fill="none" stroke="var(--green)" stroke-width="2.5" stroke-dasharray="94.2" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90 19 19)" style="transition: stroke-dashoffset 0.9s linear, stroke 0.3s;" />
            </svg>
            <span class="t-num" id="t-num" style="color: var(--green)">30</span>
          </div>
        </div>
        <div class="q-card">
          <div class="q-num-lbl" id="q-lbl">سؤال 1 من 8</div>
          <div class="q-title" id="q-title"></div>
          <div class="q-hint" id="q-hint"></div>
          <div class="rank-list" id="rank-list"></div>
          <div class="input-zone" id="input-zone">
            <div class="input-zone-label" id="input-zone-label">اكتب اسم لاعب أو فريق</div>
            <div class="input-row">
              <input class="ans-input" id="ans-input" type="text" placeholder="اكتب هنا..." autocomplete="off" autocorrect="off" spellcheck="false" />
              <button class="btn-check" id="btn-check" onclick="checkAnswer()">تحقق ✓</button>
            </div>
            <div class="feedback-line" id="feedback"></div>
            <div style="display: flex; gap: 8px; margin-top: 8px">
              <button class="skip-btn" style="flex: 1" id="skip-btn" onclick="skipTurn()">تخطي دوري ←</button>
              <button class="skip-btn" style="flex: 1; border-color: rgba(255, 214, 0, 0.3); color: var(--gold);" id="skip-q-btn" onclick="skipQuestion()">تخطي السؤال ⭐</button>
              <button class="hint-btn" id="hint-btn" onclick="showHint()">💡</button>
            </div>
            <div class="hint-bubble" id="hint-bubble"></div>
            <button class="skip-btn" id="reveal-rest-btn" style="width: 100%; margin-top: 6px; display: none; border-color: rgba(41, 121, 255, 0.4); color: var(--blue);" onclick="revealRemaining()">👍 إظهار الإجابات المتبقية</button>
          </div>
        </div>
        <div class="result-summary" id="result-summary">
          <div class="rs-title">نتيجة هذا السؤال</div>
          <div class="rs-scores">
            <div class="rs-box p1"><div class="rsn" id="rs-n1">لاعب 1</div><div class="rsv" id="rs-v1">0</div></div>
            <div class="rs-box p2"><div class="rsn" id="rs-n2">لاعب 2</div><div class="rsv" id="rs-v2">0</div></div>
          </div>
        </div>
        <button class="btn-next" id="btn-next" onclick="nextQ()">التالي ←</button>
      </div>

      <!-- RESULT -->
      <div class="screen" id="s-result">
        <div class="res-screen">
          <span class="res-trophy" id="r-trophy"></span>
          <div class="res-winner" id="r-winner"></div>
          <div class="res-sub" id="r-sub"></div>
          <div class="res-grid">
            <div class="res-box2 p1"><div class="rb-n" id="r-n1">لاعب 1</div><div class="rb-v" id="r-v1">0</div></div>
            <div class="res-box2 p2"><div class="rb-n" id="r-n2">لاعب 2</div><div class="rb-v" id="r-v2">0</div></div>
          </div>
          <div class="stats-grid" id="r-stats-grid" style="display: none">
            <div class="stat-card"><div class="stat-val" id="r-stat-acc">0%</div><div class="stat-lbl">دقة الإجابات</div></div>
            <div class="stat-card"><div class="stat-val" id="r-stat-fast">-</div><div class="stat-lbl">أسرع إجابة</div></div>
            <div class="stat-card"><div class="stat-val" id="r-stat-qs">0</div><div class="stat-lbl">أسئلة لُعبت</div></div>
            <div class="stat-card"><div class="stat-val" id="r-stat-streak">0</div><div class="stat-lbl">أعلى سلسلة</div></div>
          </div>
          <button class="share-btn" id="r-share-btn" onclick="shareResult()" style="display: none"><span>📤</span> شارك النتيجة على واتساب</button>
          <button class="btn-replay" onclick="go('home')" style="margin-top: 10px">العب مرة ثانية 🔄</button>
        </div>
      </div>

      <!-- CAREER -->
      <div class="screen" id="s-career">
        <div style="display: flex; gap: 8px; margin-bottom: 0.75rem">
          <button class="btn-back" style="margin-bottom: 0" onclick="confirmEndGame('career')">🏠 الرئيسية</button>
          <button class="btn-back" style="margin-bottom: 0; margin-right: auto; border-color: rgba(255, 23, 68, 0.3); color: rgba(255, 100, 100, 0.6);" onclick="confirmEndGame('career')">إنهاء اللعبة ✖</button>
        </div>
        <div class="scoreboard">
          <div class="sc-p sc-p1"><div class="sc-n" id="c-sc-n1">لاعب 1</div><div class="sc-v" id="c-sc-v1" style="color: var(--green)">0</div></div>
          <div class="sc-div">—</div>
          <div class="sc-p sc-p2"><div class="sc-n" id="c-sc-n2">لاعب 2</div><div class="sc-v" id="c-sc-v2" style="color: var(--red)">0</div></div>
        </div>
        <div class="turn-bar t1" id="c-turn-bar">
          <span class="turn-label" id="c-turn-label">دور لاعب 1</span>
          <span style="font-size: 12px; color: rgba(255, 255, 255, 0.35)" id="c-q-lbl">تحدي 1 من 10</span>
        </div>
        <div class="q-card">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
            <div class="career-mode-label">خمن اللاعب من مسيرته</div>
            <div class="career-pts-badge" id="c-points-badge"><span id="c-points-val">10</span> نقطة</div>
          </div>
          <div class="clubs-path" id="clubs-path"></div>
          <div class="c-answer-reveal" id="c-answer-reveal"></div>
          <div class="input-zone" id="c-input-zone" style="margin-top: 0.75rem">
            <div class="input-zone-label">من هو اللاعب؟ — الاثنين يكتبوا في نفس الوقت</div>
            <div style="display: flex; flex-direction: column; gap: 8px">
              <div style="display: flex; gap: 8px; align-items: center">
                <span style="font-size: 11px; font-weight: 700; color: var(--green); width: 62px; flex-shrink: 0; text-align: center;" id="c-p1-lbl">لاعب 1</span>
                <input class="ans-input" id="c-ans-p1" type="text" placeholder="اكتب هنا..." autocomplete="off" autocorrect="off" spellcheck="false" style="border-color: rgba(0, 200, 83, 0.4)" />
                <button class="btn-check" style="background: var(--green)" onclick="submitCareerAnswer(0)">✓</button>
              </div>
              <div style="display: flex; gap: 8px; align-items: center">
                <span style="font-size: 11px; font-weight: 700; color: var(--red); width: 62px; flex-shrink: 0; text-align: center;" id="c-p2-lbl">لاعب 2</span>
                <input class="ans-input t2-focus" id="c-ans-p2" type="text" placeholder="اكتب هنا..." autocomplete="off" autocorrect="off" spellcheck="false" style="border-color: rgba(255, 23, 68, 0.4)" />
                <button class="btn-check" style="background: var(--red)" onclick="submitCareerAnswer(1)">✓</button>
              </div>
            </div>
            <div style="display: flex; gap: 10px; margin-top: 8px; align-items: center;"><div class="feedback-line" id="c-feedback" style="flex: 1; margin-top: 0"></div></div>
            <div style="display: flex; gap: 8px; margin-top: 8px">
              <button class="skip-btn" style="flex: 1; border-color: rgba(41, 121, 255, 0.35); color: var(--blue);" id="c-reveal-btn" onclick="revealNextClub()">كشف نادي تاني ←</button>
              <button class="skip-btn" style="flex: 1; border-color: rgba(255, 214, 0, 0.3); color: var(--gold);" onclick="skipCareerQuestion()">تخطي ⭐</button>
            </div>
          </div>
        </div>
        <div class="result-summary" id="c-result-summary">
          <div class="rs-title">كان اللاعب: <span id="c-rs-player" style="color: var(--gold); font-size: 14px"></span></div>
          <div class="rs-scores">
            <div class="rs-box p1"><div class="rsn" id="c-rs-n1">لاعب 1</div><div class="rsv" id="c-rs-v1">0</div></div>
            <div class="rs-box p2"><div class="rsn" id="c-rs-n2">لاعب 2</div><div class="rsv" id="c-rs-v2">0</div></div>
          </div>
        </div>
        <button class="btn-next" id="c-btn-next" onclick="nextCareerQ()">التحدي التالي ←</button>
      </div>

      <!-- MAAZA TA3RAF -->
      <div class="screen" id="s-maaza">
        <div style="display: flex; gap: 8px; margin-bottom: 0.75rem">
          <button class="btn-back" style="margin-bottom: 0" onclick="confirmEndGame('maaza')">🏠 الرئيسية</button>
          <button class="btn-back" style="margin-bottom: 0; margin-right: auto; border-color: rgba(255, 23, 68, 0.3); color: rgba(255, 100, 100, 0.6);" onclick="confirmEndGame('maaza')">إنهاء اللعبة ✖</button>
        </div>
        <div class="scoreboard">
          <div class="sc-p sc-p1"><div class="sc-n" id="mz-sc-n1">لاعب 1</div><div class="sc-v" id="mz-sc-v1" style="color: var(--green)">0</div><div id="mz-hearts-0" style="font-size: 14px; margin-top: 3px; letter-spacing: 2px">❤️❤️❤️</div></div>
          <div class="sc-div">—</div>
          <div class="sc-p sc-p2"><div class="sc-n" id="mz-sc-n2">لاعب 2</div><div class="sc-v" id="mz-sc-v2" style="color: var(--red)">0</div><div id="mz-hearts-1" style="font-size: 14px; margin-top: 3px; letter-spacing: 2px">❤️❤️❤️</div></div>
        </div>
        <div class="turn-bar t1" id="mz-turn-bar"><span class="turn-label" id="mz-turn-label">دور لاعب 1</span><div class="timer-row"><svg width="38" height="38" viewBox="0 0 38 38"><circle cx="19" cy="19" r="15" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="2.5" /><circle id="mz-t-arc" cx="19" cy="19" r="15" fill="none" stroke="var(--green)" stroke-width="2.5" stroke-dasharray="94.2" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90 19 19)" style="transition: stroke-dashoffset 0.9s linear, stroke 0.3s;" /></svg><span class="t-num" id="mz-t-num" style="color: var(--green)">30</span></div></div>
        <div class="q-card">
          <div class="q-num-lbl" id="mz-q-lbl">سؤال 1 من 5</div>
          <div class="q-title" id="mz-q-title"></div>
          <div class="q-hint" style="font-size: 11px; color: rgba(255, 255, 255, 0.3); margin-bottom: 0.75rem; font-style: italic;" id="mz-q-hint"></div>
          <div id="mz-answered-list" style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 0.75rem; min-height: 32px;"></div>
          <div style="background: rgba(255, 255, 255, 0.07); border-radius: 6px; height: 6px; margin-bottom: 0.9rem; overflow: hidden;"><div id="mz-progress" style="height: 100%; background: var(--green); width: 0%; transition: width 0.3s; border-radius: 6px;"></div></div>
          <div class="input-zone" id="mz-input-zone"><div class="input-zone-label" id="mz-input-label">اكتب هنا</div><div class="input-row"><input class="ans-input" id="mz-ans-input" type="text" placeholder="اكتب هنا..." autocomplete="off" autocorrect="off" spellcheck="false" /><button class="btn-check" id="mz-btn-check" onclick="mzCheckAnswer()">تحقق ✓</button></div><div class="feedback-line" id="mz-feedback"></div><div style="display: flex; gap: 8px; margin-top: 8px"><button class="skip-btn" style="flex: 1; border-color: rgba(255, 214, 0, 0.3); color: var(--gold);" onclick="mzSkipQuestion()">تخطي السؤال ⭐</button></div></div>
        </div>
        <div class="result-summary" id="mz-result-summary">
          <div class="rs-title">نتيجة هذا السؤال</div>
          <div class="rs-scores">
            <div class="rs-box p1"><div class="rsn" id="mz-rs-n1">لاعب 1</div><div class="rsv" id="mz-rs-v1">0</div></div>
            <div class="rs-box p2"><div class="rsn" id="mz-rs-n2">لاعب 2</div><div class="rsv" id="mz-rs-v2">0</div></div>
          </div>
        </div>
        <button class="btn-next" id="mz-btn-next" onclick="mzNextQ()">التالي ←</button>
      </div>

      <!-- TASHKILA SETUP FILTER -->
      <div class="screen" id="s-tashkila-filter">
        <button class="btn-back" onclick="go('home')">→ رجوع</button>
        <div class="setup-hdr"><h2>التشكيلة</h2><p>اختر نوع المباريات اللي تحب تلعبها</p></div>
        <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 1.5rem;">
          <div class="mode-card on" onclick="setTsFilter('all')" id="tsf-all" style="display: grid; grid-template-columns: auto 1fr; text-align: right; gap: 10px; padding: 1rem;"><span style="font-size: 28px">🌍</span><div><div class="mode-name" style="text-align: right">كل المباريات</div><div class="mode-desc" style="text-align: right">كل التشكيلات المتاحة</div></div></div>
          <div class="mode-card on" onclick="setTsFilter('ucl')" id="tsf-ucl" style="display: grid; grid-template-columns: auto 1fr; text-align: right; gap: 10px; padding: 1rem;"><span style="font-size: 28px">🏆</span><div><div class="mode-name" style="text-align: right">دوري أبطال أوروبا</div><div class="mode-desc" style="text-align: right">نهائيات ومباريات كبيرة</div></div></div>
          <div class="mode-card on" onclick="setTsFilter('national')" id="tsf-national" style="display: grid; grid-template-columns: auto 1fr; text-align: right; gap: 10px; padding: 1rem;"><span style="font-size: 28px">🌍</span><div><div class="mode-name" style="text-align: right">منتخبات</div><div class="mode-desc" style="text-align: right">مباريات كأس العالم والبطولات الدولية</div></div></div>
          <div class="mode-card on" onclick="setTsFilter('egypt')" id="tsf-egypt" style="display: grid; grid-template-columns: auto 1fr; text-align: right; gap: 10px; padding: 1rem;"><span style="font-size: 28px">🇪🇬</span><div><div class="mode-name" style="text-align: right">الكرة المصرية</div><div class="mode-desc" style="text-align: right">الأهلي والزمالك والمباريات المصرية</div></div></div>
        </div>
        <div class="pvs">
          <div class="pbox p1"><div class="av">⚽</div><label>اللاعب الأول</label><input type="text" id="tsf-p1name" placeholder="اكتب اسمك" maxlength="16" /></div>
          <div class="vs-c">VS</div>
          <div class="pbox p2"><div class="av">🥅</div><label>اللاعب التاني</label><input type="text" id="tsf-p2name" placeholder="اكتب اسمك" maxlength="16" /></div>
        </div>
        <button class="btn-start" onclick="startTashkilaFromFilter()">ابدأ التحدي 🔥</button>
      </div>

      <!-- TASHKILA GAME -->
      <div class="screen" id="s-tashkila">
        <div style="display: flex; gap: 8px; margin-bottom: 0.6rem"><button class="btn-back" style="margin-bottom: 0" onclick="confirmEndGame('tashkila')">🏠 الرئيسية</button><button class="btn-back" style="margin-bottom: 0; margin-right: auto; border-color: rgba(255, 23, 68, 0.3); color: rgba(255, 100, 100, 0.6);" onclick="confirmEndGame('tashkila')">إنهاء ✖</button></div>
        <div class="ts-scoreboard">
          <div class="sc-p sc-p1"><div class="sc-n" id="ts-sc-n1">لاعب 1</div><div class="sc-v" id="ts-sc-v1" style="color: var(--green)">0</div><div id="ts-hearts-0" style="font-size: 13px; margin-top: 2px; letter-spacing: 2px">❤️❤️❤️</div></div>
          <div class="sc-div">—</div>
          <div class="sc-p sc-p2"><div class="sc-n" id="ts-sc-n2">لاعب 2</div><div class="sc-v" id="ts-sc-v2" style="color: var(--red)">0</div><div id="ts-hearts-1" style="font-size: 13px; margin-top: 2px; letter-spacing: 2px">❤️❤️❤️</div></div>
        </div>
        <div class="turn-bar t1" id="ts-turn-bar"><span class="turn-label" id="ts-turn-label">دور لاعب 1</span><div class="timer-row"><svg width="34" height="34" viewBox="0 0 38 38"><circle cx="19" cy="19" r="15" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="2.5" /><circle id="ts-t-arc" cx="19" cy="19" r="15" fill="none" stroke="var(--green)" stroke-width="2.5" stroke-dasharray="94.2" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90 19 19)" style="transition: stroke-dashoffset 0.9s linear, stroke 0.3s;" /></svg><span class="t-num" id="ts-t-num" style="color: var(--green)">30</span></div></div>
        <div class="q-num-lbl" id="ts-q-lbl" style="text-align: center; margin-bottom: 3px">مباراة 1 من 10</div>
        <div class="ts-match-title" id="ts-match-title">بايرن ميونخ vs برشلونة</div>
        <div class="full-pitch-wrap" id="ts-full-pitch"><svg class="pitch-lines-svg" viewBox="0 0 100 195" preserveAspectRatio="none"><rect x="3" y="3" width="94" height="189" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="0.8" /><line x1="3" y1="97.5" x2="97" y2="97.5" stroke="rgba(255,255,255,0.25)" stroke-width="0.8" /><circle cx="50" cy="97.5" r="14" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="0.8" /><circle cx="50" cy="97.5" r="1.2" fill="rgba(255,255,255,0.4)" /><rect x="22" y="3" width="56" height="22" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="0.7" /><rect x="35" y="3" width="30" height="10" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="0.7" /><rect x="22" y="170" width="56" height="22" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="0.7" /><rect x="35" y="182" width="30" height="10" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="0.7" /></svg><div class="pitch-content"><div class="pitch-half-section home-side" id="ts-pitch-home-full"></div><div style="height: 28px"></div><div class="pitch-half-section away-side" id="ts-pitch-away-full"></div></div></div>
        <div class="ts-input-zone"><div class="input-row"><input class="ans-input" id="ts-ans-input" type="text" placeholder="اكتب اسم أي لاعب من الفريقين..." autocomplete="off" autocorrect="off" spellcheck="false" /><button class="btn-check" onclick="tsCheckAnswer()">✓</button></div><div class="feedback-line" id="ts-feedback"></div><div style="display: flex; gap: 8px; margin-top: 8px"><button class="skip-btn" style="flex: 1; border-color: rgba(255, 214, 0, 0.3); color: var(--gold);" onclick="tsRevealAll()">👍 كشف الكل</button><button class="skip-btn" style="flex: 1; border-color: rgba(41, 121, 255, 0.4); color: var(--blue);" onclick="tsNextQ()" id="ts-next-skip">تخطى المباراة ⭐</button></div></div>
        <div class="result-summary" id="ts-result-summary"><div class="rs-title">نتيجة هذه المباراة</div><div class="rs-scores"><div class="rs-box p1"><div class="rsn" id="ts-rs-n1">لاعب 1</div><div class="rsv" id="ts-rs-v1">0</div></div><div class="rs-box p2"><div class="rsn" id="ts-rs-n2">لاعب 2</div><div class="rsv" id="ts-rs-v2">0</div></div></div></div>
        <button class="btn-next" id="ts-btn-next" onclick="tsNextQ()" style="display: none">المباراة التالية ←</button>
      </div>

      <!-- KIMYA GAME SCREEN -->
      <div class="screen" id="s-kimya">
        <div style="display: flex; gap: 8px; margin-bottom: 0.6rem"><button class="btn-back" style="margin-bottom: 0" onclick="confirmEndGame('kimya')">🏠 الرئيسية</button><button class="btn-back" style="margin-bottom: 0; margin-right: auto; border-color: rgba(255, 23, 68, 0.3); color: rgba(255, 100, 100, 0.6);" onclick="confirmEndGame('kimya')">إنهاء ✖</button></div>
        <div class="kimya-score-bar"><div class="kimya-sc"><div class="ksv" id="km-v1" style="color: var(--green)">0</div><div class="ksn" id="km-n1">لاعب 1</div></div><div style="font-size: 11px; color: rgba(255, 255, 255, 0.2); align-self: center;">VS</div><div class="kimya-sc"><div class="ksv" id="km-v2" style="color: var(--red)">0</div><div class="ksn" id="km-n2">لاعب 2</div></div></div>
        <div class="kimya-phase" id="km-phase">اختر الفريق الأول 🟢</div>
        <div class="q-card" style="padding: 1rem"><div class="kimya-round-info" id="km-round">جولة 1 من 7</div><div class="kimya-vs-bar" id="km-vs-bar"><div class="kimya-team-badge" id="km-home-badge"><div style="width: 40px; height: 40px; border-radius: 50%; background: rgba(0, 230, 118, 0.1); border: 2px dashed rgba(0, 230, 118, 0.3); display: flex; align-items: center; justify-content: center; font-size: 20px;">🟢</div><div class="kimya-team-name" style="color: rgba(255, 255, 255, 0.3)">الفريق الأول</div></div><div class="kimya-vs-text">🔗<br />كيميا</div><div class="kimya-team-badge" id="km-away-badge"><div style="width: 40px; height: 40px; border-radius: 50%; background: rgba(255, 23, 68, 0.1); border: 2px dashed rgba(255, 23, 68, 0.3); display: flex; align-items: center; justify-content: center; font-size: 20px;">🔴</div><div class="kimya-team-name" style="color: rgba(255, 255, 255, 0.3)">الفريق الثاني</div></div></div><div class="kimya-player-result" id="km-result"></div></div>
        <div class="input-zone" style="margin-bottom: 0.75rem"><div style="font-size: 9px; color: rgba(255, 255, 255, 0.3); font-weight: 700; letter-spacing: 3px; margin-bottom: 8px;">اكتب اسم لاعب لعب في الفريقين</div><div class="input-row"><input class="ans-input" id="km-player-input" type="text" placeholder="اسم اللاعب..." autocomplete="off" autocorrect="off" spellcheck="false" /><button class="btn-check" onclick="kimyaSubmitPlayer()">✓</button></div><div class="feedback-line" id="km-player-feedback"></div></div>
        <div id="km-judge-area" style="display: none"><div style="font-size: 12px; color: rgba(255, 255, 255, 0.5); text-align: center; margin-bottom: 8px;">هل الإجابة صح؟</div><div style="display: flex; gap: 8px"><button class="btn-check" onclick="kimyaJudge(true)" style="flex: 1; padding: 14px; font-size: 15px; background: linear-gradient(135deg, var(--green), var(--green-d));">✅ صح!</button><button class="btn-check" onclick="kimyaJudge(false)" style="flex: 1; padding: 14px; font-size: 15px; background: linear-gradient(135deg, var(--red), #c4122e);">❌ غلط!</button></div></div>
        <button class="skip-btn" onclick="kimyaSkip()" style="width: 100%; margin-top: 8px; border-color: rgba(255, 214, 0, 0.3); color: var(--gold);">تخطي ⭐</button>
        <div class="feedback-line" id="km-feedback" style="margin-top: 8px; text-align: center"></div>
        <div class="result-summary" id="km-result-summary" style="margin-top: 10px"><div class="rs-title" id="km-rs-title">نتيجة هذه الجولة</div><div class="rs-scores"><div class="rs-box p1"><div class="rsn" id="km-rs-n1">لاعب 1</div><div class="rsv" id="km-rs-v1">0</div></div><div class="rs-box p2"><div class="rsn" id="km-rs-n2">لاعب 2</div><div class="rsv" id="km-rs-v2">0</div></div></div></div>
        <button class="btn-next" id="km-btn-next" onclick="kimyaNextRound()" style="display: none; margin-top: 8px">الجولة التالية ←</button>
      </div>

      <!-- LEADERBOARD SCREEN -->
      <div class="screen" id="s-leaderboard">
        <button class="btn-back" onclick="go('home')">→ الرئيسية</button>
        <div class="setup-hdr"><h2>🏆 الليدربورد</h2><p>أفضل اللاعبين والمحترفين</p></div>
        <div id="leaderboard-content" style="background: rgba(255,255,255,0.03); border-radius: 16px; padding: 10px;"></div>
      </div>

      <!-- NAT GAME -->
      <div class="screen" id="s-natgame">
        <div style="display: flex; gap: 8px; margin-bottom: 0.6rem"><button class="btn-back" style="margin-bottom: 0" onclick="confirmEndGame('natgame')">🏠</button><div style="flex: 1; text-align: center; align-self: center; font-family: 'Exo 2', sans-serif; font-size: 22px; font-weight: 900; color: var(--green);" id="ng-score">0</div><div style="align-self: center; font-size: 10px; color: rgba(255, 255, 255, 0.3);" id="ng-q-lbl">1/15</div><button class="btn-back" style="margin-bottom: 0; border-color: rgba(255, 23, 68, 0.3); color: rgba(255, 100, 100, 0.6);" onclick="confirmEndGame('natgame')">✖</button></div>
        <div style="height: 4px; background: rgba(255, 255, 255, 0.06); border-radius: 2px; margin-bottom: 0.75rem; overflow: hidden;"><div id="ng-progress-bar" style="height: 100%; background: linear-gradient(90deg, var(--green), var(--gold)); border-radius: 2px; transition: width 0.4s; width: 0%;"></div></div>
        <div class="q-card" style="padding: 1.2rem"><div style="font-size: 10px; color: rgba(255, 255, 255, 0.3); letter-spacing: 3px; font-weight: 700; margin-bottom: 10px; text-align: center;">هؤلاء اللاعبين من نفس المنتخب — من هو؟</div><div id="ng-players-list"></div></div>
        <div class="nat-flag-grid" id="ng-flags-grid"></div>
        <div class="feedback-line" id="ng-feedback" style="text-align: center; margin-top: -4px; margin-bottom: 8px; min-height: 20px;"></div>
      </div>

      <!-- FIFA CARD GAME -->
      <div class="screen" id="s-cardgame">
        <div style="display: flex; gap: 8px; margin-bottom: 0.6rem"><button class="btn-back" style="margin-bottom: 0" onclick="confirmEndGame('cardgame')">🏠</button><div style="flex: 1; text-align: center; align-self: center; font-size: 9px; color: rgba(255, 255, 255, 0.3); letter-spacing: 3px;" id="cg-q-lbl">بطاقة 1 من 12</div><button class="btn-back" style="margin-bottom: 0; border-color: rgba(255, 23, 68, 0.3); color: rgba(255, 100, 100, 0.6);" onclick="confirmEndGame('cardgame')">✖</button></div>
        <div id="cg-card-wrap"></div>
        <div class="input-zone"><div style="font-size: 9px; color: rgba(255, 255, 255, 0.3); margin-bottom: 8px; letter-spacing: 3px; font-weight: 700;">من هو هذا اللاعب؟</div><div class="input-row"><input class="ans-input" id="cg-ans" type="text" placeholder="اكتب الاسم..." autocomplete="off" autocorrect="off" spellcheck="false" /><button class="btn-check" onclick="cgCheck()">✓</button></div><div class="feedback-line" id="cg-feedback"></div><div style="display: flex; gap: 8px; margin-top: 8px"><button class="hint-btn" onclick="cgRevealStat()" id="cg-hint-btn">👀 اكشف إحصائية</button><button class="skip-btn" style="flex: 1; border-color: rgba(255, 214, 0, 0.3); color: var(--gold);" onclick="cgSkip()">تخطي ⭐</button></div></div>
        <div class="result-summary" id="cg-result-summary"><div class="rs-title" id="cg-rs-title">كان اللاعب</div><div class="rs-scores"><div class="rs-box p1" style="flex: 1"><div class="rsn">نقاط</div><div class="rsv" id="cg-rs-score" style="color: var(--green)"></div></div><div class="rs-box p2" style="flex: 1"><div class="rsn">دقة</div><div class="rsv" id="cg-rs-acc" style="color: var(--gold)"></div></div></div></div>
        <button class="btn-next" id="cg-btn-next" onclick="cgNext()" style="display: none; margin-top: 8px">التالي ←</button>
      </div>

      <!-- WHO AM I GAME -->
      <div class="screen" id="s-whoami">
        <div style="display: flex; gap: 8px; margin-bottom: 0.6rem"><button class="btn-back" style="margin-bottom: 0" onclick="confirmEndGame('whoami')">🏠</button><div style="flex: 1; text-align: center; align-self: center; font-size: 9px;" id="wai-q-lbl">تحدي 1 من 10</div><button class="btn-back" style="margin-bottom: 0; border-color: rgba(255, 23, 68, 0.3); color: rgba(255, 100, 100, 0.6);" onclick="confirmEndGame('whoami')">✖</button></div>
        <div class="q-card" style="padding: 1.5rem; text-align: center;"><div style="font-size: 10px; color: var(--cyan); font-weight: 700; letter-spacing: 3px; margin-bottom: 12px;">من هو هذا اللاعب؟</div><div id="wai-hints-container" style="display: flex; flex-direction: column; gap: 10px"></div></div>
        <div class="input-zone"><div class="input-row"><input class="ans-input" id="wai-ans" type="text" placeholder="اكتب الاسم هنا..." autocomplete="off" autocorrect="off" spellcheck="false" /><button class="btn-check" onclick="waiCheck()">✓</button></div><div class="feedback-line" id="wai-feedback"></div><div style="display: flex; gap: 8px; margin-top: 8px"><button class="hint-btn" id="wai-hint-btn" onclick="waiShowNextHint()" style="flex: 1">👀 كشف تلميح آخر</button><button class="skip-btn" style="flex: 1; border-color: rgba(255, 214, 0, 0.3); color: var(--gold);" onclick="waiSkip()">تخطي ⭐</button></div></div>
        <div class="result-summary" id="wai-result-summary"><div class="rs-title" id="wai-rs-title">كان اللاعب</div><div class="rs-scores"><div class="rs-box p1" style="flex: 1"><div class="rsn">النقاط</div><div class="rsv" id="wai-rs-score" style="color: var(--green)">0</div></div></div></div>
        <button class="btn-next" id="wai-btn-next" onclick="waiNext()" style="display: none; margin-top: 8px">التالي ←</button>
      </div>

      <!-- IMPOSTER SETUP -->
      <div class="screen" id="s-imposter-setup">
        <button class="btn-back" onclick="go('home')">→ رجوع</button>
        <div class="setup-hdr"><h2>لعبة الإمبوستر (الجاسوس)</h2><p>تحتاج 3 لاعبين على الأقل. الكل هيعرف اسم لاعب إلا واحد هيكون "إمبوستر".</p></div>
        <div id="imposter-players-list" style="margin-bottom: 20px;"><div class="input-row" style="margin-bottom: 10px;"><input class="ans-input" placeholder="اسم اللاعب 1" value="لاعب 1" /></div><div class="input-row" style="margin-bottom: 10px;"><input class="ans-input" placeholder="اسم اللاعب 2" value="لاعب 2" /></div><div class="input-row" style="margin-bottom: 10px;"><input class="ans-input" placeholder="اسم اللاعب 3" value="لاعب 3" /></div></div>
        <button class="btn-back" style="width: 100%; margin-bottom: 10px; border-color: var(--cyan); color: var(--cyan);" onclick="addImposterPlayer()">+ إضافة لاعب</button>
        <button class="btn-start" onclick="startImposter()">ابدأ اللعبة 🕵️‍♂️</button>
      </div>

      <!-- IMPOSTER GAME -->
      <div class="screen" id="s-imposter-game">
        <div style="display: flex; gap: 8px; margin-bottom: 1rem"><button class="btn-back" style="margin-bottom: 0" onclick="confirmEndGame('imposter')">🏠 الرئيسية</button><div style="flex: 1; text-align: center; align-self: center; font-weight: 900; color: var(--red);">الإمبوستر</div></div>
        <div class="q-card" style="padding: 2rem; text-align: center;"><div id="imposter-turn-info"><div style="font-size: 14px; color: rgba(255,255,255,0.5); margin-bottom: 10px;" id="imp-player-now">دور اللاعب: لاعب 1</div><h3 style="margin-bottom: 20px;">اضغط للكشف (ثم اضغط للإخفاء)</h3></div><div id="imposter-role-card" class="imposter-card-inner" onclick="revealImposterRole()"><div class="imp-card-front">?</div><div class="imp-card-back" id="imp-role-text">اسم اللاعب</div></div><div id="imposter-next-action" style="display: none; margin-top: 20px;"><p style="font-size: 12px; color: var(--gold); margin-bottom: 15px;">تمام؟ ادي الموبايل للي بعدك</p><button class="btn-check" style="width: 100%;" onclick="nextImposterTurn()">التالي ←</button></div><div id="imposter-discussion" style="display: none; margin-top: 20px;"><h2 style="color: var(--gold); margin-bottom: 10px;">وقت المناقشة! 🗣️</h2><p style="font-size: 14px; margin-bottom: 20px;">حاولوا تعرفوا مين الجاسوس اللي مش عارف اللاعب.</p><button class="btn-start" style="background: var(--cyan); color: #000;" onclick="startVoting()">بدأ التصويت 🗳️</button></div><div id="imposter-voting" style="display: none; margin-top: 20px;"><h2 style="color: var(--cyan); margin-bottom: 10px;">مين الجاسوس؟</h2><p id="voting-status" style="font-size: 12px; margin-bottom: 15px; opacity: 0.7;"></p><div id="voting-players-grid"></div></div><div id="imposter-final" style="display: none; margin-top: 20px;"><div id="imp-reveal-feedback" style="font-weight: 900; margin-bottom: 10px;"></div><h2 style="color: var(--red); margin-bottom: 5px;">الإمبوستر كان:</h2><h1 id="imp-final-name" style="margin-bottom: 20px; font-size: 32px;">لاعب 2</h1><div id="imp-guess-zone" style="display: none;"><p style="font-size: 14px; margin-bottom: 15px; color: var(--cyan);">يا جاسوس، لو عرفت مين اللاعب اللي كنا بنتكلم عليه هتكسب نقطة!</p><div class="input-row"><input class="ans-input" id="imp-guess-input" placeholder="اسم اللاعب هو..." /><button class="btn-check" onclick="checkImposterGuess()">تحقق ✓</button></div><div id="imp-guess-feedback" class="feedback-line"></div></div><div id="imp-scoreboard" style="margin-top: 20px; padding: 15px; background: rgba(255,255,255,0.05); border-radius: 12px; font-size: 14px;"></div><button class="btn-next" id="imp-next-round-btn" onclick="nextImposterRound()" style="display: none; margin-top: 20px; width: 100%;">الجولة التالية 🔄</button><button class="btn-replay" onclick="go('home')" style="margin-top: 10px; opacity: 0.6; font-size: 11px;">العودة للرئيسية 🏠</button></div></div>
      </div>

      <!-- AYELMATSH -->
      <div class="screen" id="s-ayelmatsh">
        <div style="display:flex;gap:8px;margin-bottom:0.6rem;align-items:center;"><button class="btn-back" style="margin-bottom:0;" onclick="confirmEndGame('ayelmatsh')">🏠</button><div style="flex:1;text-align:center;"><div style="font-size:8px;color:rgba(255,255,255,0.3);letter-spacing:3px;margin-bottom:2px;">أي الماتش؟ 🕵️</div><div style="height:3px;background:rgba(255,255,255,0.06);border-radius:2px;overflow:hidden;"><div id="aim-progress" style="height:100%;background:linear-gradient(90deg,#ffd600,#00e676);border-radius:2px;transition:width .4s;width:0%"></div></div></div><div style="text-align:center;"><div style="font-size:8px;color:rgba(255,255,255,0.3);letter-spacing:2px;" id="aim-q-lbl">1/5</div><div style="font-family:'Exo 2',sans-serif;font-size:20px;font-weight:900;color:var(--gold);" id="aim-score">0</div></div><button class="btn-back" style="margin-bottom:0;border-color:rgba(255,23,68,0.3);color:rgba(255,100,100,0.6);" onclick="confirmEndGame('ayelmatsh')">✖</button></div>
        <div style="display:flex;flex-direction:column;gap:4px;background:linear-gradient(180deg,rgba(0,80,20,0.35),rgba(0,60,15,0.25));border:1px solid rgba(0,200,80,0.15);border-radius:14px;padding:10px 8px;"><div id="aim-team-home"></div><div style="display:flex;align-items:center;justify-content:center;border-top:1px dashed rgba(255,255,255,0.08);border-bottom:1px dashed rgba(255,255,255,0.08);padding:3px 0;"><span style="font-size:9px;color:rgba(255,255,255,0.2);letter-spacing:3px;">VS</span></div><div id="aim-team-away"></div></div>
        <div style="font-size:11px;color:rgba(255,255,255,0.4);text-align:center;margin:6px 0 8px;">🏆 خمن المباراة من أندية اللاعبين</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;" id="aim-options-grid"></div>
        <div class="feedback-line" id="aim-feedback" style="text-align:center;margin-top:8px;"></div>
      </div>
    </div>
    <div class="sound-toggle" id="sound-toggle" onclick="toggleSound()" title="الصوت">🔊</div>
    <script>window.go = window.go || function(scr) { console.warn(`Navigation to ${scr} queued. Core not ready.`); window._navQueue = scr; }; window.__coreLoaded = false;</script>
    <script src="js/core.js?v=5"></script>
    <script src="js/data/logos.js"></script>
    <script src="js/data/questions.js"></script>
    <script src="js/data/career.js"></script>
    <script src="js/data/maaza.js"></script>
    <script src="js/data/tashkila.js"></script>
    <script src="js/data/kimya.js"></script>
    <script src="js/data/nationality.js"></script>
    <script src="js/data/cards.js"></script>
    <script src="js/data/new_games_data.js"></script>
    <script src="js/games/maaza.js"></script>
    <script src="js/games/tashkila.js"></script>
    <script src="js/games/systems.js"></script>
    <script src="js/games/kimya.js"></script>
    <script src="js/games/extended.js"></script>
    <script src="js/games/speed_impossible.js"></script>
    <script src="js/games/new_games.js"></script>
    <script src="js/games/imposter.js"></script>
    <script src="js/games/nationality.js"></script>
    <style>
      .aim-team-header{font-size:10px;font-weight:900;color:#fff;text-align:center;margin-bottom:3px;}
      .aim-row{display:flex;justify-content:center;gap:5px;margin:2px 0;}
      .aim-player-slot{display:flex;flex-direction:column;align-items:center;gap:1px;width:50px;}
      .aim-badge{width:34px;height:34px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.12);border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden;}
      .aim-club-logo{width:26px;height:26px;object-fit:contain;}
      .aim-club-fallback{font-size:8px;font-weight:900;color:rgba(255,255,255,0.65);text-align:center;padding:2px;}
      .aim-club-name{font-size:6px;color:rgba(255,255,255,0.5);text-align:center;max-width:50px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}
      .aim-pos-tag{font-size:5.5px;color:var(--gold);opacity:0.55;font-weight:700;}
      .aim-opt-btn{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:10px 6px;font-size:11px;font-weight:700;color:#fff;font-family:'Cairo',sans-serif;cursor:pointer;transition:all .15s;text-align:center;line-height:1.4;width:100%;display:block;}
      .aim-opt-btn:active{transform:scale(0.97);}
      .aim-opt-btn.aim-correct{background:rgba(0,200,80,0.15)!important;border-color:rgba(0,200,80,0.6)!important;color:#00e676!important;}
      .aim-opt-btn.aim-wrong{background:rgba(255,23,68,0.12)!important;border-color:rgba(255,23,68,0.4)!important;color:#ff1744!important;}
      .imposter-card-inner { width: 200px; height: 120px; margin: 0 auto; position: relative; perspective: 1000px; cursor: pointer; }
      .imp-card-front, .imp-card-back { width: 100%; height: 100%; position: absolute; backface-visibility: hidden; display: flex; align-items: center; justify-content: center; border-radius: 15px; font-weight: bold; transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1); box-shadow: 0 10px 20px rgba(0,0,0,0.3); }
      .imp-card-front { background: linear-gradient(135deg, #1e293b, #0f172a); border: 2px solid rgba(255,255,255,0.1); color: var(--gold); font-size: 40px; }
      .imp-card-back { background: #fff; color: #000; transform: rotateY(180deg); font-size: 18px; padding: 10px; text-align: center; }
      .imposter-card-inner.revealed .imp-card-front { transform: rotateY(180deg); }
      .imposter-card-inner.revealed .imp-card-back { transform: rotateY(0deg); }
    </style>
  </body>
</html>
"""

# Write as bytes to avoid any Python encoding defaults
with open('index.html', 'wb') as f:
    f.write(html_content.encode('utf-8'))
print("index.html has been completely restored.")
