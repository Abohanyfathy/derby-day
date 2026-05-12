const NAT_SPD = {
  p1: '', p2: '', scores: [0, 0], qIdx: 0, TOTAL: 15, done: false,
  shuffledQ: null, currentQ: null
};

window.goNatGame = function() {
  currentMode = 'natgame';
  go('setup');
  document.getElementById('setup-title').textContent = 'خمّن الجنسية 🌍';
  document.getElementById('setup-sub').textContent = 'ما هي الجنسية "الأخرى" لهذا اللاعب؟';
}

function startNationalitySpeed(n1, n2) {
  currentMode = 'natgame';
  NAT_SPD.p1 = n1; NAT_SPD.p2 = n2; NAT_SPD.scores = [0, 0]; NAT_SPD.qIdx = 0; NAT_SPD.done = false;
  NAT_SPD.TOTAL = Math.min(15, DUAL_NAT_DATA.length);
  NAT_SPD.shuffledQ = shuffle([...Array(DUAL_NAT_DATA.length).keys()]);
  
  let screen = document.getElementById('s-natgame');
  if (!screen) {
    screen = document.createElement('div');
    screen.className = 'screen';
    screen.id = 's-natgame';
    document.querySelector('.wrap').appendChild(screen);
  }
  
  screen.innerHTML = `
  <div style="display:flex;gap:8px;margin-bottom:0.6rem;">
    <button class="btn-back" style="margin-bottom:0;" onclick="confirmEndGame('natgame')">🏠</button>
    <div style="flex:1;text-align:center;align-self:center;font-size:9px;color:rgba(255,255,255,0.3);letter-spacing:3px;" id="nat-q-lbl">سؤال 1 من ${NAT_SPD.TOTAL}</div>
    <button class="btn-back" style="margin-bottom:0;border-color:rgba(255,45,85,0.3);color:rgba(255,100,100,0.6);" onclick="confirmEndGame('natgame')">✕</button>
  </div>
  <div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:18px;padding:0.75rem 1rem;margin-bottom:0.75rem;">
    <div style="text-align:center;"><div style="font-size:9px;color:rgba(255,255,255,0.3);letter-spacing:2px;margin-bottom:3px;">${n1}</div><div style="font-family:'Exo 2',sans-serif;font-size:32px;font-weight:900;color:var(--green);" id="nat-v1">0</div></div>
    <div style="font-size:11px;color:rgba(255,255,255,0.1);">VS</div>
    <div style="text-align:center;"><div style="font-size:9px;color:rgba(255,255,255,0.3);letter-spacing:2px;margin-bottom:3px;">${n2}</div><div style="font-family:'Exo 2',sans-serif;font-size:32px;font-weight:900;color:var(--red);" id="nat-v2">0</div></div>
  </div>
  <div class="q-card" style="text-align:center; background: linear-gradient(135deg, rgba(10,132,255,0.1), rgba(0,0,0,0)); border: 1px solid rgba(10,132,255,0.2);">
    <div style="font-size:9px;color:var(--cyan);font-weight:700;letter-spacing:3px;margin-bottom:10px;">ما هي الجنسية الأصلية/الأخرى للاعب؟</div>
    <div style="font-size:24px;font-weight:900;color:#fff;line-height:1.2;" id="nat-player-name">⚡</div>
    <div id="nat-player-type" style="font-size:10px; color:var(--gold); margin-top:5px; opacity:0.8;"></div>
  </div>
  
  <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:1rem;">
    <div style="background:rgba(0,255,136,0.05);border:1px solid rgba(0,255,136,0.15);border-radius:14px;padding:10px;">
      <div style="font-size:10px;color:var(--green);font-weight:900;margin-bottom:6px;">${n1}</div>
      <div style="display:flex;gap:8px;">
        <input class="ans-input" id="nat-ans-0" type="text" placeholder="اكتب الجنسية..." style="flex:1;height:42px;" autocomplete="off" />
        <button class="btn-check" onclick="natCheck(0)" style="width:50px;height:42px;border-radius:10px;">✓</button>
      </div>
    </div>
    <div style="background:rgba(255,45,85,0.05);border:1px solid rgba(255,45,85,0.15);border-radius:14px;padding:10px;">
      <div style="font-size:10px;color:var(--red);font-weight:900;margin-bottom:6px;">${n2}</div>
      <div style="display:flex;gap:8px;">
        <input class="ans-input" id="nat-ans-1" type="text" placeholder="اكتب الجنسية..." style="flex:1;height:42px;" autocomplete="off" />
        <button class="btn-check" onclick="natCheck(1)" style="width:50px;height:42px;border-radius:10px;background:var(--red);">✓</button>
      </div>
    </div>
  </div>

  <button class="btn-start" id="nat-start-btn" onclick="natStart()" style="margin-top:0px;">ابدأ ▶</button>
  <div class="feedback-line" id="nat-feedback" style="margin-bottom:10px;"></div>

  <div class="result-summary" id="nat-result-summary">
    <div class="rs-title" id="nat-rs-title">نتيجة</div>
    <div class="rs-scores">
      <div class="rs-box p1"><div class="rsn">${n1}</div><div class="rsv" id="nat-rs-v1">0</div></div>
      <div class="rs-box p2"><div class="rsn">${n2}</div><div class="rsv" id="nat-rs-v2">0</div></div>
    </div>
  </div>
  <button class="btn-next" id="nat-btn-next" onclick="natNext()" style="display:none;margin-top:8px;">التالي ←</button>`;
  
  go('natgame');
  natLoadQ();
}

function natLoadQ() {
  NAT_SPD.done = false;
  const q = DUAL_NAT_DATA[NAT_SPD.shuffledQ[NAT_SPD.qIdx]];
  NAT_SPD.currentQ = q;
  
  document.getElementById('nat-q-lbl').textContent = `سؤال ${NAT_SPD.qIdx + 1} من ${NAT_SPD.TOTAL}`;
  document.getElementById('nat-player-name').textContent = q.name;
  document.getElementById('nat-player-type').textContent = q.legend ? '⚽ أسطورة معتزل' : '🏃 لاعب حالي';
  
  document.getElementById('nat-start-btn').style.display = 'block';
  document.getElementById('nat-result-summary').classList.remove('show');
  document.getElementById('nat-btn-next').style.display = 'none';
  document.getElementById('nat-feedback').textContent = '';
  document.getElementById('nat-ans-0').value = '';
  document.getElementById('nat-ans-1').value = '';
  document.getElementById('nat-ans-0').disabled = true;
  document.getElementById('nat-ans-1').disabled = true;
}

function natStart() {
  document.getElementById('nat-start-btn').style.display = 'none';
  document.getElementById('nat-ans-0').disabled = false;
  document.getElementById('nat-ans-1').disabled = false;
  document.getElementById('nat-ans-0').focus();
}

function natCheck(player) {
  if (NAT_SPD.done) return;
  const inp = document.getElementById('nat-ans-' + player).value.trim();
  if (!inp) return;
  
  const q = NAT_SPD.currentQ;
  // Standardize nationality names for comparison
  const correct = norm(inp) === norm(q.nat) || (q.alt && q.alt.some(a => norm(inp) === norm(a)));
  
  if (correct) {
    NAT_SPD.done = true;
    NAT_SPD.scores[player]++;
    document.getElementById('nat-v1').textContent = NAT_SPD.scores[0];
    document.getElementById('nat-v2').textContent = NAT_SPD.scores[1];
    document.getElementById('nat-feedback').className = 'feedback-line fb-correct';
    document.getElementById('nat-feedback').textContent = `✅ ${player === 0 ? NAT_SPD.p1 : NAT_SPD.p2} جاوب صح! الجنسية: ${q.nat}`;
    playSound?.('goal');
    if (typeof correctFlash === 'function') correctFlash();
    natShowResult();
  } else {
    document.getElementById('nat-ans-' + player).style.border = '1px solid var(--red)';
    setTimeout(() => document.getElementById('nat-ans-' + player).style.border = '', 800);
    haptic?.('heavy');
  }
}

function natShowResult() {
  document.getElementById('nat-ans-0').disabled = true;
  document.getElementById('nat-ans-1').disabled = true;
  document.getElementById('nat-rs-v1').textContent = NAT_SPD.scores[0];
  document.getElementById('nat-rs-v2').textContent = NAT_SPD.scores[1];
  document.getElementById('nat-result-summary').classList.add('show');
  const nb = document.getElementById('nat-btn-next');
  nb.style.display = 'block';
  nb.textContent = NAT_SPD.qIdx + 1 < NAT_SPD.TOTAL ? 'السؤال التالي ←' : 'النتيجة النهائية 🏆';
}

function natNext() {
  NAT_SPD.qIdx++;
  if (NAT_SPD.qIdx >= NAT_SPD.TOTAL) {
    go('result');
    const s1 = NAT_SPD.scores[0], s2 = NAT_SPD.scores[1];
    document.getElementById('r-trophy').textContent = '🌍';
    document.getElementById('r-winner').textContent = s1 > s2 ? NAT_SPD.p1 + ' عالمي!' : s2 > s1 ? NAT_SPD.p2 + ' عالمي!' : 'تعادل عالمي!';
    document.getElementById('r-sub').textContent = `${NAT_SPD.p1}: ${s1} — ${NAT_SPD.p2}: ${s2}`;
    document.getElementById('r-n1').textContent = NAT_SPD.p1; document.getElementById('r-v1').textContent = s1;
    document.getElementById('r-n2').textContent = NAT_SPD.p2; document.getElementById('r-v2').textContent = s2;
    document.getElementById('r-stats-grid').style.display = 'none';
    document.getElementById('r-share-btn').style.display = 'flex';
    if (typeof addToLB === 'function') addToLB('natgame', NAT_SPD.p1 + ' vs ' + NAT_SPD.p2, Math.max(s1, s2), s1 + '-' + s2);
  } else {
    natLoadQ();
  }
}
