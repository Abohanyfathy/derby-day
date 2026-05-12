// New Games Logic: Who Am I & Club from Nationalities

// --- WHO AM I LOGIC ---
const WAI = {
  p1: "لاعب 1", p2: "لاعب 2",
  scores: [0, 0],
  qIdx: 0,
  TOTAL: 10,
  hintIdx: 0,
  done: false,
  shuffledQ: null
};

function goWhoAmI() {
  currentMode = 'whoami';
  WAI.p1 = G.p1 || "لاعب 1";
  WAI.p2 = G.p2 || "لاعب 2";
  WAI.scores = [0, 0];
  WAI.qIdx = 0;
  WAI.done = false;
  WAI.shuffledQ = shuffle([...Array(WHO_AM_I_DATA.length).keys()]).slice(0, WAI.TOTAL);
  
  document.getElementById('wai-n1').textContent = WAI.p1;
  document.getElementById('wai-n2').textContent = WAI.p2;
  document.getElementById('wai-l1').textContent = WAI.p1;
  document.getElementById('wai-l2').textContent = WAI.p2;
  document.getElementById('wai-v1').textContent = '0';
  document.getElementById('wai-v2').textContent = '0';
  
  go('whoami');
  waiLoadQ();
}

function waiGetQ() {
  return WHO_AM_I_DATA[WAI.shuffledQ[WAI.qIdx]];
}

function waiLoadQ() {
  WAI.done = false;
  WAI.hintIdx = 0;
  const q = waiGetQ();
  document.getElementById('wai-q-lbl').textContent = `تحدي ${WAI.qIdx + 1} من ${WAI.TOTAL}`;
  document.getElementById('wai-ans-p1').value = '';
  document.getElementById('wai-ans-p2').value = '';
  document.getElementById('wai-ans-p1').disabled = false;
  document.getElementById('wai-ans-p2').disabled = false;
  document.getElementById('wai-feedback').textContent = '';
  document.getElementById('wai-result-summary').classList.remove('show');
  document.getElementById('wai-btn-next').style.display = 'none';
  document.getElementById('wai-hint-btn').disabled = false;
  document.getElementById('wai-hint-btn').textContent = '👁️ كشف تلميح آخر';

  const container = document.getElementById('wai-hints-container');
  container.innerHTML = `
    <div class="wai-hint show" style="background:rgba(255,255,255,0.05); padding:12px; border-radius:10px; border-right:4px solid var(--cyan); font-size:14px; text-align:right;">
      <span style="color:var(--cyan); font-weight:bold; font-size:11px; display:block; margin-bottom:4px;">تلميح 1 (3 نقاط)</span>
      ${q.hints[0]}
    </div>
  `;
}

function waiShowNextHint() {
  if (WAI.done || WAI.hintIdx >= 2) return;
  WAI.hintIdx++;
  const q = waiGetQ();
  const container = document.getElementById('wai-hints-container');
  const pts = WAI.hintIdx === 1 ? '2' : '1';
  const color = WAI.hintIdx === 1 ? 'var(--gold)' : 'var(--red)';
  
  const div = document.createElement('div');
  div.className = 'wai-hint show';
  div.style.cssText = `background:rgba(255,255,255,0.05); padding:12px; border-radius:10px; border-right:4px solid ${color}; font-size:14px; text-align:right; margin-top:8px; display:block !important; opacity:1 !important; transform:none !important;`;
  div.innerHTML = `
    <span style="color:${color}; font-weight:bold; font-size:11px; display:block; margin-bottom:4px;">تلميح ${WAI.hintIdx + 1} (${pts} نقاط)</span>
    ${q.hints[WAI.hintIdx]}
  `;
  container.appendChild(div);

  if (WAI.hintIdx >= 2) {
    document.getElementById('wai-hint-btn').disabled = true;
    document.getElementById('wai-hint-btn').textContent = 'لا توجد تلميحات أخرى';
  }
}

function waiCheckInput(playerIdx) {
  if (WAI.done) return;
  const inpId = playerIdx === 0 ? 'wai-ans-p1' : 'wai-ans-p2';
  const inp = document.getElementById(inpId).value.trim();
  if (inp.length < 3) return; // Minimum length to check

  const q = waiGetQ();
  if (fuzzy(inp, q.names)) {
    WAI.done = true;
    const pts = [3, 2, 1][WAI.hintIdx];
    WAI.scores[playerIdx] += pts;
    
    document.getElementById('wai-v1').textContent = WAI.scores[0];
    document.getElementById('wai-v2').textContent = WAI.scores[1];
    
    const winnerName = playerIdx === 0 ? WAI.p1 : WAI.p2;
    document.getElementById('wai-feedback').className = 'feedback-line fb-correct';
    document.getElementById('wai-feedback').textContent = `✅ صح! ${winnerName} أسرع (+${pts})`;
    
    document.getElementById('wai-ans-p1').disabled = true;
    document.getElementById('wai-ans-p2').disabled = true;
    
    playSound('goal');
    waiShowResult();
  }
}

function waiCheck() { 
  // Old function replaced by waiCheckInput for speed
}

function waiSkip() {
  if (WAI.done) return;
  WAI.done = true;
  const q = waiGetQ();
  document.getElementById('wai-feedback').className = 'feedback-line fb-timeout';
  document.getElementById('wai-feedback').textContent = `الإجابة هي: ${q.player}`;
  waiShowResult();
}

function waiShowResult() {
  document.getElementById('wai-ans-p1').disabled = true;
  document.getElementById('wai-ans-p2').disabled = true;
  document.getElementById('wai-hint-btn').disabled = true;
  document.getElementById('wai-rs-title').textContent = `اللاعب هو: ${waiGetQ().player}`;
  document.getElementById('wai-rs-player').textContent = waiGetQ().player;
  document.getElementById('wai-result-summary').classList.add('show');
  document.getElementById('wai-btn-next').style.display = 'block';
  document.getElementById('wai-btn-next').textContent = WAI.qIdx < WAI.TOTAL - 1 ? 'التالي ←' : 'النتيجة النهائية 🏆';
}

function waiNext() {
  WAI.qIdx++;
  if (WAI.qIdx < WAI.TOTAL && WAI.qIdx < WAI.shuffledQ.length) {
    waiLoadQ();
  } else {
    waiFinal();
  }
}

function waiFinal() {
  go('result');
  const s1 = WAI.scores[0], s2 = WAI.scores[1];
  const winner = s1 > s2 ? 0 : s2 > s1 ? 1 : 2;
  const winMsg = winner === 0 ? WAI.p1 + ' كسب!' : winner === 1 ? WAI.p2 + ' كسب!' : "تعادل!";
  
  document.getElementById('r-winner').textContent = winMsg;
  document.getElementById('r-sub').textContent = `${WAI.p1}: ${s1} — ${WAI.p2}: ${s2}`;
  document.getElementById('r-n1').textContent = WAI.p1;
  document.getElementById('r-v1').textContent = s1;
  document.getElementById('r-n2').textContent = WAI.p2;
  document.getElementById('r-v2').textContent = s2;
  
  document.getElementById('r-stats-grid').style.display = 'none';
  document.getElementById('r-share-btn').style.display = 'flex';
  
  if (typeof addToLB === 'function') {
    addToLB('whoami', WAI.p1 + ' vs ' + WAI.p2, Math.max(s1, s2), s1 + '-' + s2);
  }
}
