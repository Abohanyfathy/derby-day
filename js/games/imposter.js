// Imposter (Spy) Game Logic
let imposterData = {
  players: [], // Array of { name: string, score: number }
  secretPlayer: "",
  imposterIdx: -1,
  currentTurn: 0,
  votingTurn: 0,
  isOver: false,
  round: 1,
  votes: [], // Array of indices representing who each player voted for
  cardRevealed: false
};

const FAMOUS_PLAYERS = [
  // أساطير عالمية
  "ليونيل ميسي", "كريستيانو رونالدو", "مارادونا", "بيليه", "زين الدين زيدان",
  "رونالدينيو", "الظاهرة رونالدو", "يوهان كرويف", "فرانز بيكنباور", "روبرتو كارلوس",
  "تييري هنري", "كاكا", "ديفيد بيكهام", "زلاتان إبراهيموفيتش", "باولو مالديني",
  "جيرارد", "لامبارد", "بيرلو", "بوفون", "إيكر كاسياس",
  
  // نجوم حاليين عالميين
  "محمد صلاح", "كيليان مبابي", "إيرلينج هالاند", "نيمار", "كريم بنزيما",
  "فينيسيوس جونيور", "كيفين دي بروين", "روبرت ليفاندوفسكي", "لوكا مودريتش", "هاري كين",
  "أنطوان غريزمان", "جود بيلينجهام", "فيل فودين", "بوكايو ساكا", "جمال موسيالا",
  "رودري", "بيرناردو سيلفا", "فرينكي دي يونج", "فان دايك", "سيرجيو راموس",
  
  // نجوم مصريين (قدامى وحاليين)
  "محمود الخطيب", "أبو تريكة", "محمد الشناوي", "شيكابالا", "أحمد سيد زيزو",
  "حسام حسن", "عصام الحضري", "وائل جمعة", "محمد بركات", "عماد متعب",
  "حازم إمام", "عبد الله السعيد", "إبراهيم عادل", "محمود تريزيجيه", "عمر مرموش",
  "مصطفى محمد", "محمد النني", "رمضان صبحي", "مجدي أفشة", "عمرو السولية",
  "إبراهيم حسن", "أحمد حسن", "محمد زيدان", "هاني رمزي", "أحمد حجازي",
  
  // نجوم عرب
  "رياض محرز", "أشرف حكيمي", "ياسين بونو", "سالم الدوسري", "حكيم زياش",
  "يوسف النصيري", "سفيان أمرابط", "بشار عبد الله", "سامي الجابر", "سعيد العويران",
  "عمر السومة", "بغداد بونجاح", "إسماعيل بن ناصر", "علي مبخوت", "موسى التعمري",
  
  // نجوم الدوري الإنجليزي والأوروبي
  "صلاح", "ماني", "فيرمينو", "أليسون بيكر", "إيديرسون", "روبن دياز",
  "برونو فيرنانديز", "ماركوس راشفورد", "سون هيونج مين", "ألكسندر أرنولد",
  "ديكلان رايس", "مارتن أوديجارد", "لويس دياز", "داروين نونيز", "جابرييل جيسوس",
  
  // حراس مرمى ومدافعين
  "مانويل نوير", "تيبو كورتوا", "مارك أندريه تير شتيجن", "يان أوبلاك", "إيميليانو مارتينيز",
  "كيميتش", "كانتي", "كاسيميرو", "أشرف حكيمي", "جواو كانسيلو"
];

function goImposterSetup() {
  go('imposter-setup');
}

function addImposterPlayer() {
  const container = document.getElementById('imposter-players-list');
  const count = container.children.length + 1;
  const div = document.createElement('div');
  div.className = 'input-row';
  div.style.marginBottom = '10px';
  div.innerHTML = `<input class="ans-input" placeholder="اسم اللاعب ${count}" value="لاعب ${count}" />`;
  container.appendChild(div);
}

function startImposter() {
  const inputs = document.querySelectorAll('#imposter-players-list .ans-input');
  const names = Array.from(inputs).map(i => i.value.trim()).filter(n => n !== "");

  if (names.length < 3) {
    alert("تحتاج 3 لاعبين على الأقل!");
    return;
  }

  // Initialize players with scores
  imposterData.players = names.map(n => ({ name: n, score: 0 }));
  imposterData.round = 1;
  
  initImposterRound();
}

function initImposterRound() {
  imposterData.secretPlayer = FAMOUS_PLAYERS[Math.floor(Math.random() * FAMOUS_PLAYERS.length)];
  imposterData.imposterIdx = Math.floor(Math.random() * imposterData.players.length);
  imposterData.currentTurn = 0;
  imposterData.votingTurn = 0;
  imposterData.isOver = false;
  imposterData.votes = [];
  imposterData.cardRevealed = false;

  go('imposter-game');
  resetImposterUI();
  updateImposterTurnUI();
}

function resetImposterUI() {
  document.getElementById('imposter-turn-info').style.display = 'block';
  document.getElementById('imposter-role-card').style.display = 'flex';
  document.getElementById('imposter-role-card').classList.remove('revealed');
  document.getElementById('imposter-next-action').style.display = 'none';
  document.getElementById('imposter-discussion').style.display = 'none';
  document.getElementById('imposter-voting').style.display = 'none';
  document.getElementById('imposter-final').style.display = 'none';
  document.getElementById('imp-guess-feedback').textContent = '';
  document.getElementById('imp-guess-input').value = '';
  document.getElementById('imp-guess-input').disabled = false;
  document.getElementById('imp-guess-zone').style.display = 'none';
  document.getElementById('imp-next-round-btn').style.display = 'none';
}

function updateImposterTurnUI() {
  const p = imposterData.players[imposterData.currentTurn];
  document.getElementById('imp-player-now').textContent = `دور اللاعب: ${p.name}`;
  document.getElementById('imposter-role-card').classList.remove('revealed');
  imposterData.cardRevealed = false;
  
  if (imposterData.currentTurn === imposterData.imposterIdx) {
    document.getElementById('imp-role-text').textContent = "🕵️ أنت الإمبوستر (الجاسوس)";
    document.getElementById('imp-role-text').style.color = "var(--red)";
  } else {
    document.getElementById('imp-role-text').textContent = `اللاعب هو: ${imposterData.secretPlayer}`;
    document.getElementById('imp-role-text').style.color = "var(--blue)";
  }
}

function revealImposterRole() {
  const card = document.getElementById('imposter-role-card');
  if (!imposterData.cardRevealed) {
    // Reveal
    card.classList.add('revealed');
    imposterData.cardRevealed = true;
    document.getElementById('imposter-next-action').style.display = 'none';
    playSound('pop');
  } else {
    // Hide
    card.classList.remove('revealed');
    imposterData.cardRevealed = false;
    document.getElementById('imposter-next-action').style.display = 'block';
    playSound('pop');
  }
}

function nextImposterTurn() {
  imposterData.currentTurn++;
  if (imposterData.currentTurn < imposterData.players.length) {
    document.getElementById('imposter-next-action').style.display = 'none';
    updateImposterTurnUI();
  } else {
    // All players have seen their roles
    document.getElementById('imposter-turn-info').style.display = 'none';
    document.getElementById('imposter-role-card').style.display = 'none';
    document.getElementById('imposter-next-action').style.display = 'none';
    document.getElementById('imposter-discussion').style.display = 'block';
  }
}

function startVoting() {
  document.getElementById('imposter-discussion').style.display = 'none';
  document.getElementById('imposter-voting').style.display = 'block';
  imposterData.votingTurn = 0;
  renderVotingUI();
}

function renderVotingUI() {
  const voter = imposterData.players[imposterData.votingTurn];
  document.getElementById('voting-status').textContent = `${voter.name}: مين تعتقد إنه الجاسوس؟`;
  
  const container = document.getElementById('voting-players-grid');
  container.innerHTML = '';
  
  imposterData.players.forEach((p, i) => {
    if (i === imposterData.votingTurn) return;
    const btn = document.createElement('button');
    btn.className = 'aim-opt-btn';
    btn.style.marginBottom = '8px';
    btn.textContent = p.name;
    btn.onclick = () => castVote(i);
    container.appendChild(btn);
  });
}

function castVote(targetIdx) {
  imposterData.votes.push(targetIdx);
  imposterData.votingTurn++;
  
  if (imposterData.votingTurn < imposterData.players.length) {
    renderVotingUI();
  } else {
    revealTheImposter();
  }
}

function revealTheImposter() {
  document.getElementById('imposter-voting').style.display = 'none';
  document.getElementById('imposter-final').style.display = 'block';
  
  const imposterIdx = imposterData.imposterIdx;
  const imposterName = imposterData.players[imposterIdx].name;
  document.getElementById('imp-final-name').textContent = imposterName;
  
  let correctVotes = 0;
  imposterData.players.forEach((p, i) => {
    if (i !== imposterIdx && imposterData.votes[i] === imposterIdx) {
      p.score += 1;
      correctVotes++;
    }
  });
  
  const feedback = document.getElementById('imp-reveal-feedback');
  if (correctVotes > 0) {
    feedback.textContent = `✅ ${correctVotes} لاعبين عرفوا الجاسوس!`;
    feedback.style.color = "var(--green)";
    playSound('goal');
  } else {
    feedback.textContent = `❌ محدش عرف الجاسوس! كان ${imposterName}`;
    feedback.style.color = "var(--red)";
    playSound('wrong');
  }
  
  document.getElementById('imp-guess-zone').style.display = 'block';
  updateScoreboard();
}

function checkImposterGuess() {
  const guess = document.getElementById('imp-guess-input').value.trim();
  if (!guess) return;

  const isCorrect = fuzzy(guess, [imposterData.secretPlayer]);
  const feedback = document.getElementById('imp-guess-feedback');

  if (isCorrect) {
    feedback.textContent = "✅ الجاسوس عرف اللاعب وخد نقطة!";
    feedback.className = "feedback-line fb-correct";
    imposterData.players[imposterData.imposterIdx].score += 1;
    playSound('goal');
  } else {
    feedback.textContent = `❌ الجاسوس معرفش اللاعب! كان ${imposterData.secretPlayer}`;
    feedback.className = "feedback-line fb-wrong";
    playSound('wrong');
  }
  
  updateScoreboard();
  document.getElementById('imp-guess-input').disabled = true;
  document.getElementById('imp-next-round-btn').style.display = 'block';
}

function updateScoreboard() {
  const container = document.getElementById('imp-scoreboard');
  container.innerHTML = '<h3 style="margin-bottom:10px; color:var(--gold);">النقاط الحالية:</h3>';
  
  const sorted = [...imposterData.players].sort((a,b) => b.score - a.score);
  
  sorted.forEach(p => {
    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.justifyContent = 'space-between';
    row.style.marginBottom = '5px';
    row.innerHTML = `<span>${p.name}</span> <span>${p.score}</span>`;
    container.appendChild(row);
  });
}

function nextImposterRound() {
  imposterData.round++;
  initImposterRound();
}
