// Kimya (Chemistry) Game Logic — Automated Club Selection
let KM = {
  p1:"", p2:"", scores:[0,0],
  qIdx:0, TOTAL_Q:10,
  currentPlayer:0,
  homeClub:"", awayClub:"",
  done:false,
  _submittedPlayer:""
};

function goKimyaSetup(){
  currentMode='kimya';
  document.getElementById('setup-title').textContent = 'الكيميا';
  document.getElementById('setup-sub').textContent = 'خمّن اللاعب المشترك بين الناديين';
  go('setup');
}

function startKimyaGame(n1, n2){
  KM.p1 = n1; KM.p2 = n2;
  KM.scores = [0,0];
  KM.currentPlayer = 0;
  KM.qIdx = 0;
  
  document.getElementById('km-n1').textContent = n1;
  document.getElementById('km-n2').textContent = n2;
  document.getElementById('km-rs-n1').textContent = n1;
  document.getElementById('km-rs-n2').textContent = n2;
  
  go('kimya');
  kmLoadRound();
}

function kmLoadRound(){
  KM.done = false;
  KM.qIdx++;
  
  // Auto-pick 2 clubs with a common player
  const pair = kmAutoPickClubs();
  KM.homeClub = pair.c1;
  KM.awayClub = pair.c2;

  document.getElementById('km-player-input').value = '';
  document.getElementById('km-player-input').disabled = false;
  document.getElementById('km-player-feedback').textContent = '';
  document.getElementById('km-result').classList.remove('show');
  document.getElementById('km-judge-area').style.display = 'none';
  document.getElementById('km-btn-next').style.display = 'none';
  
  const turnName = KM.currentPlayer === 0 ? KM.p1 : KM.p2;
  document.getElementById('km-phase').textContent = `دور ${turnName} — مين لعب هنا وهنا؟`;
  
  kmUpdateVsBar();
}

function kmAutoPickClubs(){
  const players = Object.keys(PLAYER_CLUBS).filter(p => PLAYER_CLUBS[p].length >= 2);
  const randomPlayer = players[Math.floor(Math.random() * players.length)];
  const playerClubs = PLAYER_CLUBS[randomPlayer];
  
  // Pick 2 random clubs from this player
  let c1Idx = Math.floor(Math.random() * playerClubs.length);
  let c2Idx = Math.floor(Math.random() * playerClubs.length);
  while(c1Idx === c2Idx){ c2Idx = Math.floor(Math.random() * playerClubs.length); }
  
  return { c1: playerClubs[c1Idx], c2: playerClubs[c2Idx] };
}

function kmUpdateVsBar(){
  const c1 = KIMYA_CLUBS.find(c => c.name === KM.homeClub) || {name:KM.homeClub, logo:""};
  const c2 = KIMYA_CLUBS.find(c => c.name === KM.awayClub) || {name:KM.awayClub, logo:""};
  
  document.getElementById('km-home-badge').innerHTML = `
    ${c1.logo ? `<img src="${c1.logo}" class="kimya-team-logo" onerror="this.style.display='none'"/>` : ''}
    <div class="kimya-team-name">${KM.homeClub}</div>
  `;
  document.getElementById('km-away-badge').innerHTML = `
    ${c2.logo ? `<img src="${c2.logo}" class="kimya-team-logo" onerror="this.style.display='none'"/>` : ''}
    <div class="kimya-team-name">${KM.awayClub}</div>
  `;
}

function kimyaSubmitPlayer(){
  if(KM.done) return;
  const inp = document.getElementById('km-player-input').value.trim();
  if(!inp) return;
  
  KM._submittedPlayer = inp;
  document.getElementById('km-player-input').disabled = true;
  
  // Automatic check first
  const isCorrectAuto = kmCheckAnswerAuto(inp, KM.homeClub, KM.awayClub);
  
  if(isCorrectAuto){
    kimyaJudge(true);
  } else {
    // If not found in DB, show judge area for manual override
    document.getElementById('km-judge-area').style.display = 'block';
    const otherName = KM.currentPlayer === 0 ? KM.p2 : KM.p1;
    document.getElementById('km-phase').textContent = `${otherName}: صح ولا غلط؟`;
  }
}

function kmCheckAnswerAuto(player, c1, c2){
  // Check if player exists in our limited DB
  const norm = (s) => s.replace(/\s/g, '').toLowerCase();
  const targetPlayer = Object.keys(PLAYER_CLUBS).find(p => norm(p) === norm(player));
  
  if(targetPlayer){
    const clubs = PLAYER_CLUBS[targetPlayer];
    return clubs.includes(c1) && clubs.includes(c2);
  }
  return false;
}

function kimyaJudge(isCorrect){
  KM.done = true;
  document.getElementById('km-judge-area').style.display = 'none';
  
  const res = document.getElementById('km-result');
  res.classList.add('show');
  
  if(isCorrect){
    KM.scores[KM.currentPlayer]++;
    res.className = 'kimya-player-result found show';
    res.innerHTML = `
      <div style="font-size:12px;opacity:0.6;">إجابة صحيحة!</div>
      <div class="kimya-player-name">${KM._submittedPlayer}</div>
      <div class="kimya-player-clubs">${KM.homeClub} & ${KM.awayClub}</div>
    `;
    playSound('goal');
  } else {
    res.className = 'kimya-player-result none show';
    res.innerHTML = `
      <div style="font-size:12px;opacity:0.6;">للأسف غلط!</div>
      <div class="kimya-player-name">${KM._submittedPlayer}</div>
      <div style="font-size:11px;opacity:0.5;">مجاش في الفريقين</div>
    `;
    playSound('wrong');
  }
  
  document.getElementById('km-v1').textContent = KM.scores[0];
  document.getElementById('km-v2').textContent = KM.scores[1];
  document.getElementById('km-rs-v1').textContent = KM.scores[0];
  document.getElementById('km-rs-v2').textContent = KM.scores[1];
  document.getElementById('km-result-summary').classList.add('show');
  document.getElementById('km-btn-next').style.display = 'block';
}

function kimyaSkip(){
  if(KM.done) return;
  KM.currentPlayer = KM.currentPlayer === 0 ? 1 : 0;
  kmLoadRound();
}

function kimyaNextRound(){
  if(KM.qIdx >= KM.TOTAL_Q){
    go('home'); // Or show final results
    return;
  }
  KM.currentPlayer = KM.currentPlayer === 0 ? 1 : 0;
  document.getElementById('km-result-summary').classList.remove('show');
  kmLoadRound();
}
