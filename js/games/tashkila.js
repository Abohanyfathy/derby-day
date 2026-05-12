// Tashkila Game Logic
Object.assign(TS, {
  p1: "",
  p2: "",
  scores: [0, 0],
  qIdx: 0,
  TOTAL_Q: 0,
  currentPlayer: 0,
  qScores: [0, 0],
  foundHome: new Set(),
  foundAway: new Set(),
  timeLeft: 30,
  done: false,
  mistakes: [0, 0],
  eliminated: [false, false],
  shuffledQ: null,
  _filtered: null,
});

// ── Tashkila filter categories
const TS_FILTERS = {
  all: null,
  ucl: [
    "بايرن ميونخ",
    "مانشستر يونايتد",
    "يوفنتوس",
    "مانشستر سيتي",
    "ليفربول",
    "برشلونة",
    "ريال مدريد",
    "أرسنال",
    "بوروسيا دورتموند",
    "باريس سان جيرمان",
    "إنتر ميلان",
    "أتلتيكو مدريد",
  ],
  national: [
    "فرنسا",
    "إنجلترا",
    "إسبانيا",
    "كرواتيا",
    "الأرجنتين",
    "المغرب",
    "إيطاليا",
    "ألمانيا",
    "البرازيل",
    "البرتغال",
    "هولندا",
    "السنغال",
  ],
  egypt: ["الأهلي", "الزمالك"],
};
let currentTsFilter = "all";

function setTsFilter(f) {
  currentTsFilter = f;
  document.querySelectorAll('[id^="tsf-"]').forEach((el) => {
    el.style.borderColor = el.id === "tsf-" + f ? "rgba(0,230,118,0.6)" : "";
    el.style.background = el.id === "tsf-" + f ? "rgba(0,230,118,0.08)" : "";
  });
}

function getFilteredTsQuestions() {
  if (currentTsFilter === "all") return TS_QUESTIONS;
  const teams = TS_FILTERS[currentTsFilter];
  return TS_QUESTIONS.filter(
    (q) => teams.includes(q.home.name) || teams.includes(q.away.name),
  );
}

function goTashkilaSetup() {
  currentMode = "tashkila";
  go("tashkila-filter");
  setTsFilter("all");
}

function startTashkilaFromFilter() {
  const n1 = document.getElementById("tsf-p1name").value.trim() || "لاعب 1";
  const n2 = document.getElementById("tsf-p2name").value.trim() || "لاعب 2";
  startTashkilaGame(n1, n2);
}

function getTsQ() {
  return (TS._filtered || TS_QUESTIONS)[TS.shuffledQ[TS.qIdx]];
}

function startTashkilaGame(n1, n2) {
  const filtered = getFilteredTsQuestions();
  if (!filtered.length) {
    alert("مفيش مباريات في هذا الفلتر!");
    return;
  }
  TS._filtered = filtered;
  TS.p1 = n1;
  TS.p2 = n2;
  TS.scores = [0, 0];
  TS.qIdx = 0;
  TS.currentPlayer = 0;
  TS.shuffledQ = shuffle([...Array(filtered.length).keys()]);
  TS.TOTAL_Q = filtered.length;
  document.getElementById("ts-sc-n1").textContent = TS.p1;
  document.getElementById("ts-sc-n2").textContent = TS.p2;
  document.getElementById("ts-rs-n1").textContent = TS.p1;
  document.getElementById("ts-rs-n2").textContent = TS.p2;
  go("tashkila");
  tsLoadQ();
}

function tsAllPlayers() {
  const q = getTsQ();
  const home = [],
    away = [];
  q.home.rows.forEach((row) => row.forEach((p) => home.push(p)));
  q.away.rows.forEach((row) => row.forEach((p) => away.push(p)));
  return { home, away };
}

function tsTotalCount() {
  const { home, away } = tsAllPlayers();
  return home.length + away.length;
}

function tsFoundCount() {
  return TS.foundHome.size + TS.foundAway.size;
}

function tsLoadQ() {
  const q = getTsQ();
  TS.done = false;
  TS.qScores = [0, 0];
  TS.foundHome = new Set();
  TS.foundAway = new Set();
  TS.mistakes = [0, 0];
  TS.eliminated = [false, false];
  TS.currentPlayer = 0;
  document.getElementById("ts-q-lbl").textContent =
    `مباراة ${TS.qIdx + 1} من ${TS.TOTAL_Q}`;
  document.getElementById("ts-match-title").textContent = q.title;
  document.getElementById("ts-result-summary").classList.remove("show");
  document.getElementById("ts-btn-next").style.display = "none";
  document.getElementById("ts-next-skip").style.display = "block";
  document.getElementById("ts-feedback").textContent = "";
  document.getElementById("ts-ans-input").value = "";
  document.getElementById("ts-ans-input").disabled = false;
  tsUpdateHearts();
  tsUpdateTurnUI();
  tsRenderPitch(false);
  tsStartTimer();
  setTimeout(() => document.getElementById("ts-ans-input").focus(), 100);
}

// ══════════════════════════════════════════════
// 🎨 Player Avatar System — Detailed footballer SVG, always works
// ══════════════════════════════════════════════

function nameHash(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++)
    h = (Math.imul(31, h) + name.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function makePlayerCard(name, posClass, isFound, isRevealed, playerId) {
  const h = nameHash(name);
  const uid = (h % 89999) + 10000;
  const photo = playerId ? sofa(playerId) : PLAYER_PHOTOS[name] || null;

  const themes = {
    gk: { c1: "#7c2d12", c2: "#c2410c", j: "#ea580c", a: "#fbbf24", n: "#fff" },
    def: {
      c1: "#1e3a8a",
      c2: "#1d4ed8",
      j: "#3b82f6",
      a: "#93c5fd",
      n: "#fff",
    },
    mid: {
      c1: "#14532d",
      c2: "#15803d",
      j: "#22c55e",
      a: "#86efac",
      n: "#052e16",
    },
    fwd: {
      c1: "#7f1d1d",
      c2: "#b91c1c",
      j: "#ef4444",
      a: "#fca5a5",
      n: "#fff",
    },
  };
  const t = themes[posClass] || themes.mid;
  const skins = [
    "#FDBCB4",
    "#F1C27D",
    "#E8A87C",
    "#C68642",
    "#8D5524",
    "#5C3317",
  ];
  const hairs = [
    "#1a0800",
    "#2c1a0e",
    "#1c1c1c",
    "#c8a060",
    "#8b0000",
    "#4a3000",
  ];
  const skin = skins[h % skins.length];
  const hair = hairs[(h >> 3) % hairs.length];
  const num = (h % 30) + 1;

  const parts = name.trim().split(" ");
  const short = parts[parts.length - 1];
  const label = short.length > 7 ? short.slice(0, 7) : short;

  // HIDDEN card
  if (!isFound && !isRevealed) {
    return `<svg width="52" height="66" viewBox="0 0 52 66" xmlns="http://www.w3.org/2000/svg" style="display:block;border-radius:7px;overflow:hidden;">
  <rect width="52" height="66" rx="6" fill="#0f172a"/>
  <rect width="52" height="66" rx="6" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.2"/>
  <ellipse cx="26" cy="22" rx="9" ry="9" fill="rgba(255,255,255,0.06)"/>
  <path d="M8 42 Q14 33 26 35 Q38 33 44 42 L45 62 L7 62 Z" fill="rgba(255,255,255,0.04)"/>
  <text x="26" y="56" text-anchor="middle" font-size="22" font-weight="900" fill="rgba(255,255,255,0.2)" font-family="Arial Black,Arial">?</text>
  <line x1="0" y1="62" x2="52" y2="62" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
  <text x="26" y="65" text-anchor="middle" font-size="5" fill="rgba(255,255,255,0.1)" font-family="Arial">لاعب مجهول</text>
</svg>`;
  }

  // FOUND / REVEALED card
  const bc = isFound ? "#00e676" : "#ffd600";
  const glow = isFound ? `filter="url(#gf${uid})"` : "";

  // If we have a photo, we use a different structure
  if (photo) {
    return `
    <div class="fifa-card ${isFound ? "found" : "revealed"}" style="width:52px; height:66px; border-radius:7px; position:relative; overflow:hidden; border:1.5px solid ${bc}; background:url(#bg${uid});">
      <div style="position:absolute; inset:0; background:linear-gradient(to bottom, ${t.c2}, ${t.c1});"></div>
      <div style="position:absolute; top:2px; left:2px; width:100%; height:100%; z-index:1;">
        <img src="${photo}" style="width:48px; height:48px; object-fit:cover; border-radius:50%; border:1px solid rgba(255,255,255,0.2);" onerror="this.style.display='none'">
      </div>
      <div style="position:absolute; bottom:0; left:0; width:100%; background:rgba(0,0,0,0.6); color:${bc}; font-size:6.5px; font-weight:900; text-align:center; padding:2px 0; z-index:2;">
        ${label}
      </div>
    </div>`;
  }

  return `<svg width="52" height="66" viewBox="0 0 52 66" xmlns="http://www.w3.org/2000/svg" style="display:block;border-radius:7px;overflow:hidden;">
  <defs>
    <linearGradient id="bg${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.c2}"/>
      <stop offset="100%" stop-color="${t.c1}"/>
    </linearGradient>
    <linearGradient id="jg${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.j}"/>
      <stop offset="100%" stop-color="${t.c1}"/>
    </linearGradient>
    ${isFound ? `<filter id="gf${uid}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>` : ""}
  </defs>
  <!-- bg -->
  <rect width="52" height="66" rx="6" fill="url(#bg${uid})"/>
  <rect width="52" height="66" rx="6" fill="none" stroke="${bc}" stroke-width="1.5" stroke-opacity="0.8"/>
  <!-- shine -->
  <rect x="0" y="0" width="52" height="26" rx="6" fill="rgba(255,255,255,0.04)"/>

  <!-- NECK -->
  <rect x="22" y="30" width="8" height="7" rx="1.5" fill="${skin}"/>

  <!-- JERSEY -->
  <path d="M8 40 Q14 34 22 37 L22 61 L30 61 L30 37 Q38 34 44 40 L46 61 L6 61 Z" fill="url(#jg${uid})"/>
  <path d="M19 37 Q26 42 33 37" fill="none" stroke="${t.a}" stroke-width="1.5" stroke-linecap="round"/>
  <text x="26" y="54" text-anchor="middle" font-size="11" font-weight="900" fill="${t.n}" font-family="Arial Black,Arial" opacity="0.9">${num}</text>

  <!-- ARMS -->
  <path d="M8 40 L4 52 Q6 54 9 52 L13 42" fill="url(#jg${uid})"/>
  <path d="M44 40 L48 52 Q46 54 43 52 L39 42" fill="url(#jg${uid})"/>

  <!-- HEAD -->
  <ellipse cx="26" cy="22" rx="10" ry="11" fill="${skin}" ${glow}/>

  <!-- HAIR -->
  <path d="M16 19 Q17 10 26 9 Q35 10 36 19 Q32 13 26 12 Q20 13 16 19 Z" fill="${hair}"/>

  <!-- EARS -->
  <ellipse cx="16" cy="23" rx="2" ry="2.5" fill="${skin}"/>
  <ellipse cx="36" cy="23" rx="2" ry="2.5" fill="${skin}"/>

  <!-- EYES -->
  <ellipse cx="21.5" cy="23" rx="2.2" ry="1.8" fill="white"/>
  <ellipse cx="30.5" cy="23" rx="2.2" ry="1.8" fill="white"/>
  <circle cx="22" cy="23.4" r="1.3" fill="#1a1a1a"/>
  <circle cx="31" cy="23.4" r="1.3" fill="#1a1a1a"/>
  <circle cx="22.5" cy="22.8" r="0.5" fill="white"/>
  <circle cx="31.5" cy="22.8" r="0.5" fill="white"/>

  <!-- EYEBROWS -->
  <path d="M19 20 Q21.5 18.5 24 20" fill="none" stroke="${hair}" stroke-width="1" stroke-linecap="round"/>
  <path d="M28 20 Q30.5 18.5 33 20" fill="none" stroke="${hair}" stroke-width="1" stroke-linecap="round"/>

  <!-- NOSE -->
  <path d="M24.5 26 Q26 28 27.5 26" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="0.9" stroke-linecap="round"/>

  <!-- MOUTH -->
  <path d="M23 29 Q26 31.5 29 29" fill="none" stroke="rgba(0,0,0,0.2)" stroke-width="1" stroke-linecap="round"/>

  <!-- NAME STRIP -->
  <rect x="0" y="57" width="52" height="9" fill="rgba(0,0,0,0.55)"/>
  <text x="26" y="64" text-anchor="middle" font-size="6.5" font-weight="900" fill="${bc}" font-family="Cairo,Arial">${label}</text>
</svg>`;
}

// ══════════════════════════════════════════════
// 📸 صور اللاعبين — SofaScore CDN (Verified 2024/2025)
// ══════════════════════════════════════════════
function sofa(id) {
  return `https://img.sofascore.com/api/v1/player/${id}/image`;
}
const PLAYER_PHOTOS = {
  // الكبار
  ميسي: sofa(12994),
  "ليونيل ميسي": sofa(12994),
  رونالدو: sofa(750),
  "كريستيانو رونالدو": sofa(750),
  صلاح: sofa(159665),
  "محمد صلاح": sofa(159665),
  مبابي: sofa(826643),
  "كيليان مبابي": sofa(826643),
  نيمار: sofa(124712),
  هالاند: sofa(839956),
  "دي بروين": sofa(70996),
  مودريتش: sofa(15466),
  بيلينجهام: sofa(991011),
  بيلينغهام: sofa(991011),
  فينيسيوس: sofa(868812),
  يامال: sofa(1402912),
  "لامين يامال": sofa(1402912),
  ليفاندوفسكي: sofa(41789),
  بيدري: sofa(992587),
  رودري: sofa(827606),
  أومتيتي: sofa(96547),
  نوير: sofa(8959),
  كيميش: sofa(259117),
  فالديز: sofa(11684),
  "فان برونكهورست": sofa(12800),
  بويول: sofa(3565),
  ماركيز: sofa(3563),
  أوليغر: sofa(1854657),
  "فان بوميل": sofa(2495),
  إدميلسون: sofa(4385),
  ديكو: sofa(4384),
  إيتو: sofa(11688),
  رونالدينيو: sofa(3581),
  جيولي: sofa(10992),
  ليمان: sofa(1422013),
  "أشلي كول": sofa(2),
  كامبل: sofa(520),
  "كولو توريه": sofa(534),
  إيبوي: sofa(533),
  جيلبرتو: sofa(531),
  "جيلبرتو سيلفا": sofa(531),
  فابريغاس: sofa(518),
  هليب: sofa(427),
  ليونبرغ: sofa(1422220),
  هنري: sofa(11),
  شتيغن: sofa(88625),
  أراوخو: sofa(925097),
  كوبارسي: sofa(1402913),
  كانسيلو: sofa(138892),
  غوندوغان: sofa(45853),
  روبيرتو: sofa(123976),
  "سيرجي روبيرتو": sofa(123976),
  هيرنانديز: sofa(352370),
  "لوكاس هيرنانديز": sofa(352370),
  بيرالدو: sofa(1108441),
  "لي كانغ إن": sofa(917087),
  غنابري: sofa(187433),
  غولر: sofa(1091116),
  أرنولد: sofa(795064),
  " ترينت الكسندر أرنولد": sofa(795064),
  "ألفارو غارسيا": sofa(1402716),
  "لويس غارسيا": sofa(29203),
  أسينسيو: sofa(1156645),
  "راؤول أسينسيو": sofa(1156645),
  هويسين: sofa(1176744),
  كاريراس: sofa(1085081),
  بالدي: sofa(997035),
  "إريك غارسيا": sofa(876214),
  غارسيا: sofa(876214),
  فيرمين: sofa(1153270),
  "خوان غارسيا": sofa(930267),
  "جوان غارسيا": sofa(930267),
  ديفيز: sofa(843665),
  غوريتسكا: sofa(184661),
  بيريشيتش: sofa(38710),
  "تير شتيغن": sofa(88625),
  سيميدو: sofa(252821),
  بيكيه: sofa(770),
  لونجليه: sofa(580550),
  "جوردي ألبا": sofa(35199),
  فيدال: sofa(18342),
  بوسكيتس: sofa(39433),
  روبرتو: sofa(123976),
  "دي يونغ": sofa(795222),
  سواريز: sofa(16943),
  ماينان: sofa(191210),
  "تيو هيرنانديز": sofa(788027),
  "ثيو هيرنانديز": sofa(788027),
  توموري: sofa(788255),
  كيير: sofa(21535),
  كالابريا: sofa(318607),
  كرونيتش: sofa(155449),
  تونالي: sofa(892673),
  سليمايكرس: sofa(901891),
  "بن ناصر": sofa(823733),
  أونانا: sofa(787498),
  باستوني: sofa(826188),
  أتشيربي: sofa(126816),
  دارميان: sofa(19352),
  ديماركو: sofa(284361),
  مخيتاريان: sofa(37151),
  تشالهانوغلو: sofa(135700),
  تشالهان: sofa(135700),
  باريلا: sofa(363856),
  دومفريس: sofa(843666),
  دومفريس: sofa(759520),
  دجيكو: sofa(14990),
  بوفون: sofa(2069),
  زامبروتا: sofa(2078),
  بيرلو: sofa(1765),
  كانافارو: sofa(2073),
  ماتيرازي: sofa(2047),
  غروسو: sofa(2866),
  كامورانيزي: sofa(2082),
  غاتوزو: sofa(1764),
  بيروتا: sofa(1783),
  توتي: sofa(1775),
  توني: sofa(2874),
  بارتيز: sofa(3473),
  أبيدال: sofa(3289),
  غالاس: sofa(1422708),
  سانيول: sofa(295),
  " ليليان تورام": sofa(2077),
  "ماركوس تورام": sofa(791702),
  فييرا: sofa(3),
  ماكيليلي: sofa(1217),
  مالودا: sofa(3304),
  ريبيري: sofa(5712),
  زيدان: sofa(4735),
  ساليبا: sofa(941168),
  رابيو: sofa(250737),
  "كولو مواني": sofa(871706),
  "أوناي سيمون": sofa(797291),
  كوكورييا: sofa(794939),
  ناتشو: sofa(69404),
  لابورت: sofa(149734),
  نافاس: sofa(11869),
  أولمو: sofa(789071),
  ويليامز: sofa(1085400),
  موراتا: sofa(125407),
  مينيان: sofa(191210),
  كومباني: sofa(6019),
  مندي: sofa(139225),
  "دافيد سيلفا": sofa(11781),
  سترلينغ: sofa(138534),
  ستيرلينغ: sofa(138534),
  أغويرو: sofa(17094),
  روز: sofa(16586),
  فيرتونخين: sofa(16921),
  ألدرفيريلد: sofa(44575),
  تريبير: sofa(69256),
  تريبيير: sofa(69256),
  سيسوكو: sofa(27014),
  وانياما: sofa(45956),
  الي: sofa(198028),
  إريكسن: sofa(105734),
  "لوكاس مورا": sofa(149710),
  سون: sofa(111505),
  بيكفورد: sofa(138530),
  ماغواير: sofa(149380),
  "لوك شاو": sofa(190839),
  رايس: sofa(856714),
  فيليبس: sofa(786028),
  ماونت: sofa(836694),
  "دي لورينزو": sofa(153257),
  بونوتشي: sofa(15444),
  كيلليني: sofa(2009),
  إيمرسون: sofa(155997),
  جورجينيو: sofa(132874),
  فيراتي: sofa(126691),
  إينسيني: sofa(106258),
  إيموبيلي: sofa(45923),
  كييزا: sofa(845386),
  رايا: sofa(581310),
  غابرييل: sofa(869792),
  هينكابي: sofa(1002837),
  موسكيرا: sofa(1144630),
  زوبيميندي: sofa(966837),
  أوديغارد: sofa(547410),
  مادويكي: sofa(966547),
  إيزي: sofa(864921),
  "ماتيوس نونيز": sofa(945122),
  خوسانوف: sofa(1194333),
  جويهي: sofa(877994),
  أوريلي: sofa(1142703),
  سيمينيو: sofa(934354),
  "ريان شرقي": sofa(979128),
  دوكو: sofa(934386),
  ميرتيساكر: sofa(369),
  فريدريتش: sofa(1422603),
  خضيرة: sofa(4726),
  تورشوفسكي: sofa(293),
  بودولسكي: sofa(1367),
  كاسياس: sofa(4694),
  كابديفيليا: sofa(28175),
  راموس: sofa(10710),
  "سيرجيو راموس": sofa(10710),
  "غونزالو راموس": sofa(934510),
  "غونزالو غارسيا": sofa(934510),
  تشافي: sofa(3575),
  بيدرو: sofa(35428),
  فيا: sofa(5121),
  إنيستا: sofa(3595),
  "لويس سكيلي": sofa(1423711),
  كيفيور: sofa(976037),
  تيمبر: sofa(958959),
  بارتي: sofa(316148),
  مارتينيلي: sofa(922573),
  ميرينو: sofa(592010),
  ساكا: sofa(934235),
  كوتينيو: sofa(119159),
  ميلنر: sofa(791),
  أوريجي: sofa(190399),
  شاكيري: sofa(65953),
  ألي: sofa(198028),
  وينكس: sofa(545780),
  ماتيب: sofa(51501),
  "ألكساندر-أرنولد": sofa(795064),
  فينالدوم: sofa(22126),
  هيندرسون: sofa(42694),
  فيرمينو: sofa(143697),
  تراب: sofa(38440),
  كورزاوا: sofa(135775),
  مونييه: sofa(128587),
  ماتويدي: sofa(5846),
  دراكسلر: sofa(142680),
  كافاني: sofa(21521),
  فودين: sofa(859765),
  ماينو: sofa(1142175),
  نيكو: sofa(1085400),
  فابيان: sofa(784655),
  "داني أولمو": sofa(789071),
  "لو نورماند": sofa(787751),
  كوكوريلا: sofa(794939),
  "دي ماركو": sofa(284361),
  بافارد: sofa(787505),
  أكونيا: sofa(578560),
  مونتييل: sofa(822933),
  أوتاميندي: sofa(74915),
  "لو سيلسو": sofa(798835),
  باريديس: sofa(255389),
  "دي بول": sofa(249399),
  "دي ماريا": sofa(30027),
  دانيلو: sofa(124992),
  لودي: sofa(851150),
  فريد: sofa(243623),
  ريتشارليسون: sofa(840217),
  إيفرتون: sofa(386198),
  باكيتا: sofa(839981),
  سومر: sofa(16206),
  بيسيك: sofa(906275),
  تورام: sofa(791702),
  "فيران توريس": sofa(855833),
  شتشيسني: sofa(50490),
  "جيرارد مارتن": sofa(1094827),
  توريس: sofa(855833),
  غافي: sofa(1103693),
  موسو: sofa(263651),
  مولينا: sofa(831799),
  لينجليه: sofa(580550),
  نورماند: sofa(787751),
  روجيري: sofa(965011),
  سيميوني: sofa(965011),
  يورينتي: sofa(1108441),
  كوكي: sofa(84539),
  لوكمان: sofa(824200),
  ألفاريز: sofa(944656),
  مارسيلو: sofa(17787),
  إيسكو: sofa(103417),
  رونالدو: sofa(750),
  "كريستيانو رونالدو": sofa(750),
  بيل: sofa(15354),
  ساندرو: sofa(84854),
  بناتيا: sofa(27068),
  "دي شيلغو": sofa(137667),
  بيانيتش: sofa(27678),
  ديبالا: sofa(45922),
  "دوجلاس كوستا": sofa(47908),
  "باولو ديبالا": sofa(45922),
  ماندجوكيتش: sofa(18886),
  كييليني: sofa(2009),
  إيدرسون: sofa(254491),
  ووكر: sofa(44614),
  ستونز: sofa(152077),
  دياز: sofa(318941), // روبن دياز
  برناردو: sofa(331209),
  هافيرتز: sofa(836705),
  كانتي: sofa(234148),
  أليسون: sofa(243609),
  ترينت: sofa(795064),
  ترنت: sofa(795064),
  كوناتي: sofa(826215),
  "فان دايك": sofa(151545),
  روبرتسون: sofa(262911),
  هندرسون: sofa(42694),
  فابينيو: sofa(243585),
  تياغو: sofa(53825),
  صلاح: sofa(159665),
  "محمد صلاح": sofa(159665),
  ماني: sofa(217704),
  "ساديو ماني": sofa(217704),
  "لويس دياز": sofa(883537),
  دياز: sofa(883537),
  كورتوا: sofa(70988),
  كارفاخال: sofa(138572),
  كارفخال: sofa(138572),
  ميليتاو: sofa(822519),
  ألابا: sofa(66492),
  ميندي: sofa(792073),
  كاسيميرو: sofa(122951),
  مودريتش: sofa(15466),
  كروس: sofa(26502),
  فالفيردي: sofa(831808),
  فينيسيوس: sofa(868812),
  بنزيما: sofa(3306),
  الشناوي: sofa(871735),
  معلول: sofa(332547),
  ياسر: sofa(333441),
  هاني: sofa(826545),
  الشحات: sofa(918606),
  السولية: sofa(1102389),
  قفشة: sofa(918914),
  أفشة: sofa(918914),
  أجايي: sofa(845094),
  حمدي: sofa(918913),
  أيمن: sofa(159647),
  محسن: sofa(243915),
  زيزو: sofa(547494),
  شيكابالا: sofa(105394),
  "أبو جبل": sofa(841940),
  "عبد الغني": sofa(927954),
  علاء: sofa(159645),
  "إسلام جابر": sofa(918601),
  عيد: sofa(1014789),
  حامد: sofa(560168),
  ساسي: sofa(332537),
  "مصطفى محمد": sofa(873551),
  مصطفى: sofa(873551),
  "بن شرقي": sofa(796467),
  مولر: sofa(35166),
  كلوزه: sofa(492),
  أوزيل: sofa(16176),
  لام: sofa(14920),
  بواتينغ: sofa(19382),
  هوملز: sofa(16632),
  شفاينشتايجر: sofa(326),
  كرامر: sofa(110967),
  هوفيديس: sofa(21482),
  روميرو: sofa(25566),
  زاباليتا: sofa(11796),
  ماسكيرانو: sofa(11378),
  ديميكيلس: sofa(301),
  غاراي: sofa(14914),
  روخو: sofa(46998),
  لافيتزي: sofa(22991),
  بيليا: sofa(17799),
  بيريز: sofa(33958),
  هيغواين: sofa(19438),
  ميسي: sofa(12994),
  جيرو: sofa(39070),
  ديمبيلي: sofa(818244),
  غريزمان: sofa(85859),
  تشواميني: sofa(859025),
  فوفانا: sofa(945062),
  "تيو هيرنانديز": sofa(788027),
  فاران: sofa(138310),
  كوندي: sofa(827212),
  لوريس: sofa(9048),
  بونو: sofa(360938),
  حكيمي: sofa(814594),
  داري: sofa(964795),
  سايس: sofa(187729),
  الياميق: sofa(877103),
  أمرابط: sofa(359272),
  أوناحي: sofa(991421),
  زياش: sofa(249437),
  بوفال: sofa(257205),
  مزراوي: sofa(847030),
  النصيري: sofa(846470),
  ستانيشيتش: sofa(927407),
  تاه: sofa(227672),
  أوباميكانو: sofa(798583),
  لايمر: sofa(355492),
  بافلوفيتش: sofa(1142251),
  كومان: sofa(280441),
  موسيالا: sofa(1010231),
  أوليسي: sofa(978838),
  كين: sofa(108579),
  "هاري كين": sofa(108579),
  دوناروما: sofa(824509),
  ماركينيوس: sofa(155995),
  باتشو: sofa(979480),
  مينديز: sofa(989768),
  نيفيز: sofa(1190933),
  فيتينيا: sofa(902029),
  رويز: sofa(784655),
  دوي: sofa(1154605),
  باركولا: sofa(996952),
  كفارا: sofa(889259),
  الشناوي: sofa(871735),
  "محمد الشناوي": sofa(871735),
  هاني: sofa(826545),
  "محمد هاني": sofa(826545),
  متولي: sofa(333447),
  "عبد المنعم": sofa(926506),
  "محمد عبد المنعم": sofa(926506),
  معلول: sofa(332547),
  "علي معلول": sofa(332547),
  الشحات: sofa(918606),
  "حسين الشحات": sofa(918606),
  السولية: sofa(1102389),
  ديانغ: sofa(933780),
  "عبد القادر": sofa(1000226),
  أفشة: sofa(918914),
  شريف: sofa(918784),
  لونين: sofa(857574),
  ناتشو: sofa(69404),
  كامافينجا: sofa(973887),
  روديجر: sofa(142622),
  رودريغو: sofa(910536),
  ألونسو: sofa(708),
  شفاينشتايغر: sofa(326),
  "بن عطية": sofa(27068),
  برنات: sofa(96368),
  رافينيا: sofa(12634),
  "داني ألفيس": sofa(4419),
  إنييستا: sofa(3595),
  راكيتيتش: sofa(7635),
  أزبيليكويتا: sofa(21555),
  أزبليكويتا: sofa(21555),
  هافرتز: sofa(836705),
  "ريس جيمس": sofa(885908),
  تشيلويل: sofa(802695),
  فيرنر: sofa(232306),
  محرز: sofa(158213),
  "رياض محرز": sofa(158213),
  زينتشينكو: sofa(287643),
  "أوليكسندر زينتشينكو": sofa(287643),
  بيسينا: sofa(350210),
  راسبادوري: sofa(865651),
  بيلوتي: sofa(220223),
  بيرنارديسكي: sofa(294597),
  رودريغيز: sofa(609752),
  تاغليافيكو: sofa(158243),
  "نيكولاس تاغليافيكو": sofa(158243),
  ألدرفايريلد: sofa(44575),
  "توبيدو ألدرفايريلد": sofa(44575),
  بوغبا: sofa(111802),
  "بول بوغبا": sofa(111802),
  فيلايني: sofa(21764),
  "ماروان فيلايني": sofa(21764),
  فيتسل: sofa(35612),
  شاذلي: sofa(32492),
  لوكاكو: sofa(78893),
  "روميلو لوكاكو": sofa(78893),
  هازارد: sofa(27583),
  "إيدين هازارد": sofa(27583),
  أريزابالاغا: sofa(232422),
  "كيبا أريزابالاغا": sofa(232422),
  زوما: sofa(139227),
  "كورت زوما": sofa(139227),
  كوفاتشيتش: sofa(136710),
  أبراهام: sofa(610766),
  "تامي أبراهام": sofa(610766),
  بوليسيتش: sofa(817957),
  "كريستيان بوليسيتش": sofa(817957),
  "أوكسلاد-تشامبرلين": sofa(10577),
  غوميز: sofa(318927),
  أدريان: sofa(50539),
  "فان دير سار": sofa(661),
  "إدوين فان دير سار": sofa(661),
  فابيو: sofa(40677),
  فيديتش: sofa(11184),
  "نيمانيا فيديتش": sofa(11184),
  فريديناند: sofa(748),
  "ريو فريديناند": sofa(748),
  إيفرا: sofa(3063),
  "باتريس إيفرا": sofa(3063),
  فالنسيا: sofa(11820),
  روني: sofa(751),
  "واين روني": sofa(751),
  بارك: sofa(2496),
  "جي-بارك": sofa(2496),
  "بارك جي-سونغ": sofa(2496),
  غيغز: sofa(754),
  "ريان غيغز": sofa(754),
  كاريك: sofa(938),
  "مايكل كاريك": sofa(938),
  "خافير هيرنانديز": sofa(34312),
  جيسوس: sofa(794839),
  فالبوينا: sofa(16540),
  ساكو: sofa(21134),
  ديبوشي: sofa(3579),
  كاباي: sofa(3574),
  "يوان كاباي": sofa(3574),
  ماسينا: sofa(259995),
  أكرد: sofa(877102),
  الخنوس: sofa(1126569),
  العينوي: sofa(1128530),
  صيباري: sofa(1063767),
  الزلزولي: sofa(1011375),
  الكعبي: sofa(919793),
  سار: sofa(1154657),
  نياكاتي: sofa(758168),
  ضيوف: sofa(1471764),
  كامارا: sofa(1389846),
  "إ. غاي": sofa(106337),
  "ب. غاي": sofa(879694),
  ندياي: sofa(914309),
  جاكسون: sofa(1085381),
  أوتامندي: sofa(74915),
  العويس: sofa(791416),
  الشهراني: sofa(160923),
  البليهي: sofa(1138857),
  "آل تمبكتي": sofa(881837),
  "عبد الحميد": sofa(966849),
  الفرج: sofa(148858),
  المالكي: sofa(818840),
  كنو: sofa(828524),
  الشهري: sofa(818779),
  البريكان: sofa(893307),
  الدوسري: sofa(160893),
  ليفاكوفيتش: sofa(190419),
  سوسا: sofa(357584),
  جفارديول: sofa(964994),
  لوفرين: sofa(39480),
  يورانوفيتش: sofa(791642),
  كوفاسيتش: sofa(136710),
  بروزوفيتش: sofa(108800),
  كراماريتش: sofa(67647),
  بيريشيتش: sofa(38710),
  باشاليتش: sofa(38710),
  "لاسانا ديارا": sofa(9642),
  بيبي: sofa(5884),
  "تشابي ألونسو": sofa(708),
  ألبيول: sofa(3041),
  أربيلوا: sofa(14167),
  "سيدو كيتا": sofa(3382),
  فاسكيز: sofa(255239),
  ريغيلون: sofa(858195),
  مازراوي: sofa(847030),
  بليند: sofa(44864),
  "دي ليخت": sofa(803031),
  "ماتيس دي ليخت": sofa(803031),
  شونه: sofa(10077),
  تاديتش: sofa(38560),
  "دوسان تاديتش": sofa(38560),
  نيريس: sofa(850993),
  "فان دي بيك": sofa(361790),
  "دون فان دي بيك": sofa(361790),
  إنزو: sofa(974505),
  "إنزو فيرنانديز": sofa(974505),
  "ماك أليستر": sofa(895324),
  ليبيوف: sofa(1421790),
  ديسايي: sofa(1421778),
  ليزارازو: sofa(310),
  بيتيت: sofa(1421782),
  ديشامب: sofa(1421781),
  كاريمبو: sofa(1421793),
  دجوركاييف: sofa(1421785),
  غيفارش: sofa(1421786),
  تافاريل: sofa(1420942),
  "روبرتو كارلوس": sofa(30131),
  ألداير: sofa(1420948),
  "جونيور بايانو": sofa(1421625),
  كافو: sofa(1753),
  سامبايو: sofa(1421627),
  دونغا: sofa(1420946),
  ليوناردو: sofa(1421522),
  ريفالدو: sofa(12926),
  بيبيتو: sofa(1420950),
  لياو: sofa(851284),
  "برونو فرنانديز": sofa(288205),
  بالينيا: sofa(364612),
  "ديوغو كوستا": sofa(843115),
  كانسيلو: sofa(138892),
  "جواو كانسيلو": sofa(138892),
  كريستنسن: sofa(186795),
  "أندرياس كريستنسن": sofa(186795),
  دوديك: sofa(696),
  تراوري: sofa(719),
  هيبيا: sofa(698),
  كاراغر: sofa(723),
  "جيمي كاراغر": sofa(723),
  فينان: sofa(697),
  رييس: sofa(514),
  جيرارد: sofa(701),
  كيويل: sofa(700),
  باروس: sofa(699),
  ديدا: sofa(1751),
  نستا: sofa(1757),
  "أليساندرو نيستا": sofa(1757),
  مالديني: sofa(1756),
  "باولو مالديني": sofa(1756),
  ستام: sofa(1760),
  سيدورف: sofa(1767),
  كاكا: sofa(1770),
  شيفتشينكو: sofa(15761),
  "أندري شيفتشينكو": sofa(15761),
  "أندريه شيفتشينكو": sofa(15761),
  كريسبو: sofa(1768),
  كوبل: sofa(556866),
  ماتسن: sofa(976263),
  شلوتيربيك: sofa(940871),
  رايرسون: sofa(800951),
  سابيتزر: sofa(133908),
  تشان: sofa(138156),
  براندت: sofa(226978),
  سانشو: sofa(851100),
  "جيدون سانشو": sofa(851100),
  أديمي: sofa(940054),
  فولكروغ: sofa(132645),
  "جوليو سيزار": sofa(1962),
  مايكون: sofa(17744),
  "ديفيد لويز": sofa(21300),
  دانتي: sofa(3577),
  فرناندينيو: sofa(13630),
  "لويس غوستافو": sofa(29735),
  بيرنارد: sofa(241488),
  هالك: sofa(34705),
  أوسكار: sofa(39400),
  فرد: sofa(12764),
  الونش: sofa(333459),
  "ابو الفتوح": sofa(880622),
  "إمام عاشور": sofa(967032),
  النني: sofa(159675),
  محمد: sofa(873551),
  مرموش: sofa(873554),
  سيس: sofa(115102),
  ديالو: sofa(280435),
  كوليبالي: sofa(126071),
  "شيخو كوياتيه": sofa(45944),
  جاي: sofa(106337),
  دييدهيو: sofa(293115),
  حجازي: sofa(159653),
  سيبايوس: sofa(547838),
  "لوكاس فاسكيز": sofa(255239),
  "فران غارسيا": sofa(851271),
  فرنانديز: sofa(974505),
  فارغاس: sofa(125787),
  موخيكا: sofa(344847),
  سانشيز: sofa(566102),
  كيستا: sofa(839095),
  أرياس: sofa(158583),
  "خوان ارياس": sofa(844096),
  ليرما: sofa(355796),
  ريوس: sofa(1015292),
  كوردوبا: sofa(281253),
  خاميس: sofa(107414),
  "جيراد مارتن": sofa(1094827),
  راشفورد: sofa(814590),
  "نيكو غونزاليس": sofa(901325),
  فارجاس: sofa(1119345),
  باينا: sofa(910031),
  ألمادا: sofa(944660),
  شاو: sofa(190839),
  يورو: sofa(1153315),
  اماد: sofa(971037),
  مزراوي: sofa(847030),
  دورجو: sofa(1397168),
  هويلوند: sofa(1086417),
  "برونو فرنانديز": sofa(288205),
  "بابي سار": sofa(1002711),
  فيكاريو: sofa(553606),
  بورو: sofa(913654),
  "فان دي فين": sofa(998247),
  أودوجي: sofa(983572),
  بينتانكور: sofa(791190),
  بيسوما: sofa(844842),
  جونسون: sofa(1085180),
  سولانكي: sofa(361420),
  ستيكلنبرغ: sofa(1941),
  برونكهورست: sofa(12800),
  ماثيسين: sofa(1422536),
  هيتينغا: sofa(1890),
  "فان دير فيل": sofa(21204),
  كاوت: sofa(2221),
  روبين: sofa(30037),
  "فان بيرسي": sofa(1),
  "عطية الله": sofa(919677),
  مرابط: sofa(359272),
  املاح: sofa(801211),
  بوفال: sofa(257205),
  كوستا: sofa(843115),
  جيريرو: sofa(246999),
  دالوت: sofa(843200),
  "روبن نيفيز": sofa(280955),
  اوتافيو: sofa(244801),
  "غونزالوا راموس": sofa(934510),
  فيليكس: sofa(851671),
  تيفيز: sofa(11384),
  ماركيزيو: sofa(27919),
  بارزالي: sofa(2860),
  ليختشتاينر: sofa(4392),
  "أوليفر كان": sofa(292),
  لينكه: sofa(1422102),
  راميلو: sofa(260),
  ميتزيلدر: sofa(1422103),
  فرينغز: sofa(313),
  هامان: sofa(710),
  يريميز: sofa(319),
  بودي: sofa(1422107),
  نوفيل: sofa(1422114),
  كليبرسون: sofa(1422237),
  لوسيو: sofa(296),
  "روكي جونيور": sofa(240),
  بيرنات: sofa(96368),
  ماركوس: sofa(39681),
  كيمبيمبي: sofa(352916),
  كيرر: sofa(281277),
  هيريرا: sofa(82474),
  باولينيو: sofa(115183),
  ميراندا: sofa(13017),
  فاغنر: sofa(25554),
  ويليان: sofa(31417),
  سيلفا: sofa(331209),
  إيكاردي: sofa(233114),
  فلورينزي: sofa(152420),
  نوبرت: sofa(339339),
  آكي: sofa(149663),
  "دي رون": sofa(100389),
  جاكبو: sofa(862967),
  بيرجوين: sofa(361798),
  ديباي: sofa(138833),
  سوباشيتش: sofa(41614),
  سترينيتش: sofa(38153),
  فيدا: sofa(51225),
  فرساليكو: sofa(70630),
  ماندزوكيتش: sofa(18886),
  ريبيتش: sofa(152769),
};
// Position → color dot class
function getPosDot(pos) {
  const p = pos.toUpperCase();
  if (p === "GK") return "gk";
  if (["CB", "RB", "LB", "RWB", "LWB"].includes(p)) return "def";
  if (["CM", "CDM", "CAM", "AM", "RM", "LM"].includes(p)) return "mid";
  return "fwd";
}
// Player silhouette SVG
const PLAYER_SVG = `<svg viewBox="0 0 30 42" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="15" cy="7" r="5.5" fill="rgba(255,255,255,0.12)"/>
  <path d="M7 17 Q15 13 23 17 L24 34 Q15 37 6 34 Z" fill="rgba(255,255,255,0.09)"/>
  <line x1="9" y1="34" x2="7" y2="42" stroke="rgba(255,255,255,0.1)" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="12" y1="34" x2="13" y2="42" stroke="rgba(255,255,255,0.1)" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="18" y1="34" x2="17" y2="42" stroke="rgba(255,255,255,0.1)" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="21" y1="34" x2="23" y2="42" stroke="rgba(255,255,255,0.1)" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;

function tsRenderPitch(revealAll) {
  const q = getTsQ();
  ["home", "away"].forEach((side) => {
    const team = q[side];
    const foundSet = side === "home" ? TS.foundHome : TS.foundAway;
    const container = document.getElementById("ts-pitch-" + side + "-full");
    const logo = CLUB_LOGOS[team.name] || "";
    let html = "";
    // Team header
    html += `<div class="pitch-team-header">
      ${logo ? `<img src="${logo}" class="pitch-team-logo-lg" onerror="this.style.display='none'"/>` : ``}
      <span class="pitch-team-name">${team.name}</span>
      <span class="pitch-formation-tag">${team.formation}</span>
    </div>`;
    // Rows — home rows go top→bottom (GK first), away rows go bottom→top (ST first, GK last)
    const rows = side === "away" ? [...team.rows].reverse() : team.rows;
    // Build flat idx map (always original order)
    const flatMap = [];
    let fIdx = 0;
    team.rows.forEach((row) => row.forEach(() => flatMap.push(fIdx++)));
    let absIdx = 0;
    // recalculate for away reversed
    let awayFlatMap = [];
    if (side === "away") {
      let fi = 0;
      [...team.rows]
        .reverse()
        .forEach((row) => row.forEach(() => awayFlatMap.push(fi++)));
    }
    // Just use the original flat index tracking
    let runIdx = 0; // runs through original team.rows order for foundSet
    // track position in original rows for foundSet lookup
    let origFlatCounters = {};
    let origTotal = 0;
    team.rows.forEach((row) => {
      row.forEach(() => origTotal++);
    });
    // map reversed row index → original flat index for away
    function getOrigIdx(rowIdx, colIdx, totalRows) {
      if (side === "home") {
        let fi = 0;
        for (let r = 0; r < rowIdx; r++) fi += team.rows[r].length;
        return fi + colIdx;
      } else {
        // reversed: rowIdx 0 = last original row
        const origRowIdx = team.rows.length - 1 - rowIdx;
        let fi = 0;
        for (let r = 0; r < origRowIdx; r++) fi += team.rows[r].length;
        return fi + colIdx;
      }
    }
    rows.forEach((row, rowIdx) => {
      html += `<div class="pitch-row-full ${side === "away" ? "away-side" : ""}">`;
      row.forEach((player, colIdx) => {
        const idx = getOrigIdx(rowIdx, colIdx, rows.length);
        const isFound = foundSet.has(idx);
        const isRevealed = revealAll && !isFound;
        const state = isFound ? "found" : isRevealed ? "revealed" : "unknown";
        const dotClass = getPosDot(player.pos);
        const cardSVG = makePlayerCard(
          player.name,
          dotClass,
          isFound,
          isRevealed,
          player.id,
        );
        html += `<div class="pitch-player">
          ${cardSVG}
          <div class="pitch-player-name ${state}">${isFound || isRevealed ? player.name : "???"}</div>
        </div>`;
      });
      html += "</div>";
    });
    container.innerHTML = html;
  });
}

function tsUpdateHearts() {
  [0, 1].forEach((p) => {
    const m = TS.mistakes[p];
    const hearts = ["❤️", "❤️", "❤️"]
      .map((h, i) => (i < 3 - m ? h : "🖤"))
      .join("");
    const el = document.getElementById("ts-hearts-" + p);
    if (el) el.textContent = hearts;
  });
}

function tsUpdateTurnUI() {
  const p = TS.currentPlayer;
  const name = p === 0 ? TS.p1 : TS.p2;
  const bar = document.getElementById("ts-turn-bar");
  bar.className = "turn-bar " + (p === 0 ? "t1" : "t2");
  document.getElementById("ts-turn-label").textContent = `دور ${name}`;
  const inp = document.getElementById("ts-ans-input");
  inp.className = "ans-input" + (p === 1 ? " t2-focus" : "");
  document.getElementById("ts-sc-v1").textContent = TS.scores[0];
  document.getElementById("ts-sc-v2").textContent = TS.scores[1];
}

function tsStartTimer() {
  clearInterval(TS.timerInterval);
  TS.timeLeft = 30;
  tsUpdateTimerUI(30);
  TS.timerInterval = setInterval(() => {
    TS.timeLeft--;
    tsUpdateTimerUI(TS.timeLeft);
    if (TS.timeLeft <= 0) {
      clearInterval(TS.timerInterval);
      tsAutoSkip();
    }
  }, 1000);
}

function tsUpdateTimerUI(t) {
  const arc = document.getElementById("ts-t-arc");
  const num = document.getElementById("ts-t-num");
  const pct = t / 30;
  arc.style.strokeDashoffset = Math.round(94.2 * (1 - pct));
  const col = t > 10 ? "var(--green)" : t > 5 ? "var(--gold)" : "var(--red)";
  arc.style.stroke = col;
  num.style.color = col;
  num.textContent = t;
}

function tsSwitchPlayer() {
  const other = TS.currentPlayer === 0 ? 1 : 0;
  if (TS.eliminated[other]) {
    document.getElementById("ts-ans-input").value = "";
    tsUpdateTurnUI();
    tsStartTimer();
    setTimeout(() => document.getElementById("ts-ans-input").focus(), 100);
    return;
  }
  TS.currentPlayer = other;
  document.getElementById("ts-ans-input").value = "";
  tsUpdateTurnUI();
  tsStartTimer();
  setTimeout(() => document.getElementById("ts-ans-input").focus(), 100);
}

function tsAutoSkip() {
  const p = TS.currentPlayer;
  TS.mistakes[p]++;
  tsUpdateHearts();
  const remaining = 3 - TS.mistakes[p];
  if (remaining <= 0) {
    TS.eliminated[p] = true;
    tsFeedback("انتهى الوقت! خرجت ❌", "wrong");
    if (TS.eliminated[0] && TS.eliminated[1]) {
      setTimeout(() => tsRevealAll(), 1200);
      return;
    }
    const other = p === 0 ? 1 : 0;
    if (!TS.eliminated[other]) {
      setTimeout(() => {
        TS.currentPlayer = other;
        document.getElementById("ts-ans-input").value = "";
        tsUpdateTurnUI();
        tsStartTimer();
        setTimeout(() => document.getElementById("ts-ans-input").focus(), 100);
      }, 1200);
    } else {
      setTimeout(() => tsRevealAll(), 1200);
    }
  } else {
    tsFeedback(
      `انتهى وقتك! فضل ${remaining} ${remaining === 1 ? "قلب" : "قلوب"} ⏱`,
      "timeout",
    );
    tsSwitchPlayer();
  }
}

function tsCheckAnswer() {
  if (TS.done) return;
  const inp = document.getElementById("ts-ans-input").value.trim();
  if (!inp) {
    tsFeedback("اكتب اسم اللاعب!", "wrong");
    return;
  }
  clearInterval(TS.timerInterval);
  const p = TS.currentPlayer;
  const { home, away } = tsAllPlayers();

  // search home
  let foundSide = null,
    foundIdx = -1;
  home.forEach((player, idx) => {
    if (TS.foundHome.has(idx)) return;
    if (fuzzy(inp, player.names)) {
      foundSide = "home";
      foundIdx = idx;
    }
  });
  if (foundSide === null) {
    away.forEach((player, idx) => {
      if (TS.foundAway.has(idx)) return;
      if (fuzzy(inp, player.names)) {
        foundSide = "away";
        foundIdx = idx;
      }
    });
  }

  if (foundSide !== null && foundIdx >= 0) {
    const foundSet = foundSide === "home" ? TS.foundHome : TS.foundAway;
    const players = foundSide === "home" ? home : away;
    foundSet.add(foundIdx);
    TS.qScores[p]++;
    TS.scores[p]++;
    document.getElementById("ts-sc-v1").textContent = TS.scores[0];
    document.getElementById("ts-sc-v2").textContent = TS.scores[1];
    const q = getTsQ();
    const teamName = foundSide === "home" ? q.home.name : q.away.name;
    tsFeedback(
      `✅ صح! ${players[foundIdx].name} (${teamName}) +1 نقطة`,
      "correct",
    );
    tsRenderPitch(false);
    document.getElementById("ts-ans-input").value = "";
    if (tsFoundCount() >= tsTotalCount()) {
      tsEndQ();
      return;
    }
    tsSwitchPlayer();
    return;
  }

  // check already found
  let alreadyName = null;
  home.forEach((player, idx) => {
    if (!TS.foundHome.has(idx)) return;
    if (fuzzy(inp, player.names)) {
      alreadyName = player.name;
    }
  });
  if (!alreadyName)
    away.forEach((player, idx) => {
      if (!TS.foundAway.has(idx)) return;
      if (fuzzy(inp, player.names)) {
        alreadyName = player.name;
      }
    });

  if (alreadyName) {
    TS.mistakes[p]++;
    tsUpdateHearts();
    document.getElementById("ts-ans-input").value = "";
    const remaining = 3 - TS.mistakes[p];
    if (remaining <= 0) {
      TS.eliminated[p] = true;
      tsFeedback(`${alreadyName} اتقال! ❌ خرجت`, "wrong");
      if (TS.eliminated[0] && TS.eliminated[1]) {
        setTimeout(() => tsRevealAll(), 1200);
        return;
      }
      const other = p === 0 ? 1 : 0;
      if (!TS.eliminated[other]) {
        setTimeout(() => {
          TS.currentPlayer = other;
          document.getElementById("ts-ans-input").value = "";
          tsUpdateTurnUI();
          tsStartTimer();
          setTimeout(
            () => document.getElementById("ts-ans-input").focus(),
            100,
          );
        }, 1200);
      } else {
        setTimeout(() => tsRevealAll(), 1200);
      }
    } else {
      tsFeedback(
        `${alreadyName} اتقال قبل كده! ✗ فضل ${remaining} ${remaining === 1 ? "قلب" : "قلوب"}`,
        "wrong",
      );
      tsSwitchPlayer();
    }
    return;
  }

  // wrong
  TS.mistakes[p]++;
  tsUpdateHearts();
  document.getElementById("ts-ans-input").value = "";
  const remaining = 3 - TS.mistakes[p];
  if (remaining <= 0) {
    TS.eliminated[p] = true;
    tsFeedback("غلط! ❌ خرجت من المباراة", "wrong");
    if (TS.eliminated[0] && TS.eliminated[1]) {
      setTimeout(() => tsRevealAll(), 1200);
      return;
    }
    const other = p === 0 ? 1 : 0;
    if (!TS.eliminated[other]) {
      setTimeout(() => {
        TS.currentPlayer = other;
        document.getElementById("ts-ans-input").value = "";
        tsUpdateTurnUI();
        tsStartTimer();
        setTimeout(() => document.getElementById("ts-ans-input").focus(), 100);
      }, 1200);
    } else {
      setTimeout(() => tsRevealAll(), 1200);
    }
  } else {
    tsFeedback(
      `غلط! فضل ${remaining} ${remaining === 1 ? "قلب" : "قلوب"} ✗`,
      "wrong",
    );
    tsSwitchPlayer();
  }
}

function tsFeedback(msg, type) {
  const fb = document.getElementById("ts-feedback");
  fb.textContent = msg;
  fb.className = "feedback-line fb-" + type;
}

function tsRevealAll() {
  clearInterval(TS.timerInterval);
  tsRenderPitch(true);
  tsEndQ();
}

function tsEndQ() {
  clearInterval(TS.timerInterval);
  TS.done = true;
  document.getElementById("ts-feedback").textContent = "";
  document.getElementById("ts-rs-v1").textContent = TS.qScores[0];
  document.getElementById("ts-rs-v2").textContent = TS.qScores[1];
  document.getElementById("ts-result-summary").classList.add("show");
  document.getElementById("ts-ans-input").disabled = true;
  document.getElementById("ts-next-skip").style.display = "none";
  const nb = document.getElementById("ts-btn-next");
  nb.style.display = "block";
  nb.textContent =
    TS.qIdx < (TS._filtered || TS_QUESTIONS).length - 1
      ? "المباراة التالية ←"
      : "النتيجة النهائية 🏆";
}

function tsNextQ() {
  document.getElementById("ts-ans-input").disabled = false;
  TS.qIdx++;
  if (TS.qIdx < (TS._filtered || TS_QUESTIONS).length) {
    tsLoadQ();
  } else {
    tsShowFinal();
  }
}

function tsShowFinal() {
  go("result");
  const s1 = TS.scores[0],
    s2 = TS.scores[1];
  document.getElementById("r-v1").textContent = s1;
  document.getElementById("r-v2").textContent = s2;
  document.getElementById("r-n1").textContent = TS.p1;
  document.getElementById("r-n2").textContent = TS.p2;
  const trophy = document.getElementById("r-trophy");
  const winner = document.getElementById("r-winner");
  const sub = document.getElementById("r-sub");
  if (s1 > s2) {
    trophy.textContent = "🏆";
    winner.textContent = TS.p1 + " يفوز!";
    sub.textContent = `بفارق ${s1 - s2} نقطة — كنج!`;
  } else if (s2 > s1) {
    trophy.textContent = "🏆";
    winner.textContent = TS.p2 + " يفوز!";
    sub.textContent = `بفارق ${s2 - s1} نقطة — كنج!`;
  } else {
    trophy.textContent = "🤝";
    winner.textContent = "تعادل!";
    sub.textContent = "الاتنين محترفين!";
  }
  setTimeout(() => {
    const cols = ["#00c853", "#ffd600", "#ff1744", "#fff", "#2979ff"];
    for (let i = 0; i < 70; i++) {
      const el = document.createElement("div");
      el.className = "confetti-p";
      el.style.cssText = `left:${Math.random() * 100}vw;background:${cols[i % 5]};width:${5 + Math.random() * 9}px;height:${5 + Math.random() * 9}px;animation-duration:${2 + Math.random() * 2.5}s;animation-delay:${Math.random()}s;`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
  }, 300);
}
