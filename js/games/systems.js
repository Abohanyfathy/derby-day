// Sound, Leaderboard & Systems
// ═══════════════════════════════════════════════════
// 🔊 SOUND SYSTEM
// ═══════════════════════════════════════════════════
let soundOn = localStorage.getItem('soundOn') !== 'false';
function toggleSound(){
  soundOn = !soundOn;
  localStorage.setItem('soundOn', soundOn);
  document.getElementById('sound-toggle').textContent = soundOn ? '🔊' : '🔇';
}
document.getElementById('sound-toggle').textContent = soundOn ? '🔊' : '🔇';

function playSound(type){
  if(!soundOn) return;
  try {
    const ctx = new (window.AudioContext||window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    if(type==='correct'){
      o.frequency.setValueAtTime(523,ctx.currentTime);
      o.frequency.setValueAtTime(659,ctx.currentTime+0.1);
      o.frequency.setValueAtTime(784,ctx.currentTime+0.2);
      g.gain.setValueAtTime(0.15,ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.5);
      o.start(); o.stop(ctx.currentTime+0.5);
    } else if(type==='wrong'){
      o.frequency.setValueAtTime(200,ctx.currentTime);
      o.frequency.setValueAtTime(150,ctx.currentTime+0.15);
      g.gain.setValueAtTime(0.12,ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.3);
      o.start(); o.stop(ctx.currentTime+0.3);
    } else if(type==='goal'){
      [523,659,784,1047].forEach((f,i)=>{
        const o2=ctx.createOscillator(); const g2=ctx.createGain();
        o2.connect(g2); g2.connect(ctx.destination);
        o2.frequency.value=f;
        g2.gain.setValueAtTime(0.18,ctx.currentTime+i*0.1);
        g2.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+i*0.1+0.25);
        o2.start(ctx.currentTime+i*0.1); o2.stop(ctx.currentTime+i*0.1+0.25);
      });
    }
  } catch(e){}
}

// ═══════════════════════════════════════════════════
// 🏆 LEADERBOARD SYSTEM
// ═══════════════════════════════════════════════════
function getLB(mode){ try{ return JSON.parse(localStorage.getItem('lb_'+mode)||'[]'); }catch(e){return[];} }
function saveLB(mode, data){ localStorage.setItem('lb_'+mode, JSON.stringify(data)); }
function addToLB(mode, name, score, meta){
  const lb = getLB(mode);
  lb.push({name, score, meta, date: new Date().toLocaleDateString('ar')});
  lb.sort((a,b)=>b.score-a.score);
  saveLB(mode, lb.slice(0,10));
}
function renderLeaderboard(tab){
  // update tab UI
  document.querySelectorAll('.lb-tab').forEach(t=>t.classList.remove('active'));
  const tabEl = document.getElementById('lbt-'+tab);
  if(tabEl) tabEl.classList.add('active');
  const lb = getLB(tab);
  const list = document.getElementById('lb-list');
  if(!lb.length){ list.innerHTML=`<div class="lb-empty">🏆<br>مفيش نتائج لسه<br><span style="font-size:11px;">العب وخش الليدربورد!</span></div>`; return; }
  list.innerHTML = lb.map((e,i)=>{
    const rankClass = i===0?'r1':i===1?'r2':i===2?'r3':'rN';
    const rankLabel = i===0?'🥇':i===1?'🥈':i===2?'🥉':i+1;
    return `<div class="lb-entry">
      <div class="lb-rank ${rankClass}">${rankLabel}</div>
      <div class="lb-info"><div class="lb-name">${e.name}</div><div class="lb-meta">${e.meta||''} — ${e.date||''}</div></div>
      <div class="lb-score">${e.score}</div>
    </div>`;
  }).join('');
}
function showLbTab(tab){ renderLeaderboard(tab); }
function clearLeaderboard(){
  if(!confirm('تمسح كل الليدربورد؟')) return;
  ['derby','kimya','tashkila','maaza','whoami','clubnat'].forEach(m=>localStorage.removeItem('lb_'+m));
  renderLeaderboard('derby');
}

// ═══════════════════════════════════════════════════
// 💡 HINT SYSTEM (for derby game)
// ═══════════════════════════════════════════════════
let hintsUsed = 0;
function showHint(){
  const q = getQ();
  if(!q || !q.ranks) return;
  const unanswered = q.ranks.filter((_,i)=>G.answered[i]===null);
  if(!unanswered.length){ document.getElementById('hint-bubble').textContent='الكل اتجاوب!'; document.getElementById('hint-bubble').classList.add('show'); return; }
  const r = unanswered[0];
  const info = r.info || '';
  const firstLetter = (r.names[0]||'')[0] || '?';
  const hint = `أول حرف: "${firstLetter}" ${info ? '— ' + info : ''}`;
  const bubble = document.getElementById('hint-bubble');
  bubble.textContent = '💡 ' + hint;
  bubble.classList.add('show');
  hintsUsed++;
}

// ═══════════════════════════════════════════════════
// 📤 SHARE RESULT
// ═══════════════════════════════════════════════════
function shareResult(){
  const n1=document.getElementById('r-n1').textContent;
  const n2=document.getElementById('r-n2').textContent;
  const v1=document.getElementById('r-v1').textContent;
  const v2=document.getElementById('r-v2').textContent;
  const winner = v1>v2?n1:v2>v1?n2:'تعادل';
  const text = `⚽ تحدي كرة القدم — ديربي داي\n🏆 ${winner === 'تعادل' ? 'تعادل!' : winner + ' فاز!'}\n${n1}: ${v1} نقطة\n${n2}: ${v2} نقطة\nالعب انت كمان! 🔥`;
  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

// ═══════════════════════════════════════════════════
// ⏳ OPPONENT TURN OVERLAY
// ═══════════════════════════════════════════════════
function showOppOverlay(name, onReady){
  const ov = document.getElementById('opp-overlay');
  document.getElementById('opp-name').textContent = name + ' 🎮';
  ov.classList.add('show');
  ov._onReady = onReady;
}
function hideOppOverlay(){
  const ov = document.getElementById('opp-overlay');
  ov.classList.remove('show');
  if(ov._onReady) ov._onReady();
}

// ═══════════════════════════════════════════════════
// 🧪 KIMYA (CHEMISTRY) GAME
// ═══════════════════════════════════════════════════

// PLAYER DATABASE: player → list of clubs they played for
