// Maaza Ta3raf Game Logic
Object.assign(MZ, {
  p1:"", p2:"", scores:[0,0],
  qIdx:0, TOTAL_Q:52,
  currentPlayer:0,
  qScores:[0,0],
  answered:[], // set of answered item indices
  nextOrderedIdx:0,
  timeLeft:30,
  done:false,
  mistakes:[0,0], eliminated:[false,false],
  shuffledQ:null
});

function goMazaSetup(){currentMode='maaza';go('setup');document.getElementById('setup-title').textContent='ماذا تعرف';document.getElementById('setup-sub').textContent='أدخل أسماء اللاعبين وابدأ التحدي';}

function startMazaGame(n1,n2){
  MZ.p1=n1; MZ.p2=n2;
  MZ.scores=[0,0];
  MZ.qIdx=0;
  MZ.currentPlayer=0;
  MZ.shuffledQ=shuffle([...Array(MZ_QUESTIONS.length).keys()]);
  document.getElementById('mz-sc-n1').textContent=MZ.p1;
  document.getElementById('mz-sc-n2').textContent=MZ.p2;
  document.getElementById('mz-rs-n1').textContent=MZ.p1;
  document.getElementById('mz-rs-n2').textContent=MZ.p2;
  go('maaza');
  mzLoadQ();
}

function getMzQ(){ return MZ_QUESTIONS[MZ.shuffledQ[MZ.qIdx]]; }


function mzLoadQ(){
  const q=getMzQ();
  MZ.done=false;
  MZ.qScores=[0,0];
  MZ.answered=new Set();
  MZ.nextOrderedIdx=0;
  MZ.mistakes=[0,0];
  MZ.eliminated=[false,false];
  MZ.currentPlayer=0;
  document.getElementById('mz-q-lbl').textContent=`سؤال ${MZ.qIdx+1} من ${MZ.TOTAL_Q}`;
  const mzQType=q.type||'list';
  document.getElementById('mz-input-label').textContent=mzQType==='ordered'?'اكتب الاسم + السنة':'اكتب هنا';
  document.getElementById('mz-q-title').textContent=q.title;
  document.getElementById('mz-q-hint').textContent=q.hint;
  document.getElementById('mz-result-summary').classList.remove('show');
  document.getElementById('mz-btn-next').style.display='none';
  document.getElementById('mz-input-zone').style.display='block';
  document.getElementById('mz-feedback').textContent='';
  document.getElementById('mz-ans-input').value='';
  mzUpdateHearts();
  mzUpdateTurnUI();
  mzRenderAnswered();
  mzStartTimer();
  setTimeout(()=>document.getElementById('mz-ans-input').focus(),100);
}

function mzRenderAnswered(){
  const q=getMzQ();
  const list=document.getElementById('mz-answered-list');
  const chips=[];
  if(q.type==='ordered'){
    // show all items, answered in green, next item highlighted, rest grey
    q.items.forEach((item,idx)=>{
      if(MZ.answered.has(idx)){
        chips.push(`<span class="club-chip new" style="background:rgba(0,200,83,0.2);border-color:var(--green);color:var(--green);">${idx+1}. ${item.display} ✓</span>`);
      } else if(idx===MZ.nextOrderedIdx){
        chips.push(`<span class="club-chip question" style="font-size:10px;">${idx+1}. ???</span>`);
      } else {
        chips.push(`<span class="club-chip" style="opacity:0.3;font-size:10px;">${idx+1}. ...</span>`);
      }
    });
  } else {
    MZ.answered.forEach(idx=>{
      const item=q.items[idx];
      chips.push(`<span class="club-chip new">${item.display}</span>`);
    });
  }
  list.innerHTML=chips.join('');
  // update progress
  const pct=Math.round((MZ.answered.size/q.items.length)*100);
  document.getElementById('mz-progress').style.width=pct+'%';
}

function mzUpdateHearts(){
  [0,1].forEach(p=>{
    const m=MZ.mistakes[p];
    const hearts=['❤️','❤️','❤️'].map((h,i)=>i<(3-m)?h:'🖤').join('');
    const el=document.getElementById('mz-hearts-'+p);
    if(el) el.textContent=hearts;
  });
}

function mzUpdateTurnUI(){
  const p=MZ.currentPlayer;
  const name=p===0?MZ.p1:MZ.p2;
  const bar=document.getElementById('mz-turn-bar');
  bar.className='turn-bar '+(p===0?'t1':'t2');
  document.getElementById('mz-turn-label').textContent=`دور ${name}`;
  const inp=document.getElementById('mz-ans-input');
  inp.className='ans-input'+(p===1?' t2-focus':'');
  document.getElementById('mz-sc-v1').textContent=MZ.scores[0];
  document.getElementById('mz-sc-v2').textContent=MZ.scores[1];
}

function mzStartTimer(){
  clearInterval(MZ.timerInterval);
  MZ.timeLeft=30;
  mzUpdateTimerUI(30);
  MZ.timerInterval=setInterval(()=>{
    MZ.timeLeft--;
    mzUpdateTimerUI(MZ.timeLeft);
    if(MZ.timeLeft<=0){clearInterval(MZ.timerInterval);mzAutoSkip();}
  },1000);
}

function mzUpdateTimerUI(t){
  const arc=document.getElementById('mz-t-arc');
  const num=document.getElementById('mz-t-num');
  const pct=t/30;
  arc.style.strokeDashoffset=Math.round(94.2*(1-pct));
  const col=t>10?'var(--green)':t>5?'var(--gold)':'var(--red)';
  arc.style.stroke=col;
  num.style.color=col;
  num.textContent=t;
}

function mzAutoSkip(){
  const p=MZ.currentPlayer;
  MZ.mistakes[p]++;
  mzUpdateHearts();
  const remaining=3-MZ.mistakes[p];
  if(remaining<=0){
    MZ.eliminated[p]=true;
    mzShowFb(`انتهى الوقت! خرجت من السؤال ❌`,'wrong');
    if(MZ.eliminated[0]&&MZ.eliminated[1]){setTimeout(()=>mzEndQuestion(),1200);return;}
    const other=p===0?1:0;
    if(!MZ.eliminated[other]){
      setTimeout(()=>{
        MZ.currentPlayer=other;
        document.getElementById('mz-ans-input').value='';
        mzUpdateTurnUI();mzStartTimer();
        setTimeout(()=>document.getElementById('mz-ans-input').focus(),100);
      },1200);
    } else {setTimeout(()=>mzEndQuestion(),1200);}
  } else {
    mzShowFb(`انتهى وقتك! فضل ${remaining} ${remaining===1?'قلب':'قلوب'} ⏱`,'timeout');
    mzSwitchPlayer();
  }
}

function mzSwitchPlayer(){
  const other=MZ.currentPlayer===0?1:0;
  if(MZ.eliminated[other]){
    document.getElementById('mz-ans-input').value='';
    mzUpdateTurnUI();mzStartTimer();
    setTimeout(()=>document.getElementById('mz-ans-input').focus(),100);
    return;
  }
  MZ.currentPlayer=other;
  document.getElementById('mz-ans-input').value='';
  mzUpdateTurnUI();mzStartTimer();
  setTimeout(()=>document.getElementById('mz-ans-input').focus(),100);
}

function mzShowFb(msg,type){
  const fb=document.getElementById('mz-feedback');
  fb.textContent=msg; fb.className='feedback-line fb-'+type;
}

function mzCheckAnswer(){
  if(MZ.done)return;
  const inp=document.getElementById('mz-ans-input').value.trim();
  if(!inp){mzShowFb('اكتب إجابة أولًا!','wrong');return;}
  clearInterval(MZ.timerInterval);
  const q=getMzQ();
  const p=MZ.currentPlayer;

  const isOrdered = (q.type === 'ordered');

  if(isOrdered){
    // ORDERED: must answer next item in sequence
    const nextIdx = MZ.nextOrderedIdx;
    if(nextIdx >= q.items.length){mzEndQuestion();return;}
    const nextItem = q.items[nextIdx];
    // strict match: input must contain the year AND team name
    const normInp = norm(inp);
    const normNames = nextItem.names.map(n=>norm(n));
    const isCorrect = normNames.some(n=>normInp===n || (normInp.length>=3 && n.includes(normInp) && normInp.length>=Math.ceil(n.length*0.55)) || (normInp.length>=3 && normInp.includes(n) && n.length>=Math.ceil(normInp.length*0.55)));
    if(isCorrect){
      MZ.answered.add(nextIdx);
      MZ.nextOrderedIdx++;
      MZ.qScores[p]++;MZ.scores[p]++;
      document.getElementById('mz-sc-v1').textContent=MZ.scores[0];
      document.getElementById('mz-sc-v2').textContent=MZ.scores[1];
      mzShowFb(`✅ صح! ${nextItem.display} +1 نقطة`,'correct');
      mzRenderAnswered();
      document.getElementById('mz-ans-input').value='';
      if(MZ.nextOrderedIdx>=q.items.length){mzEndQuestion();return;}
      mzSwitchPlayer();return;
    } else {
      // wrong for ordered
      MZ.mistakes[p]++;mzUpdateHearts();
      document.getElementById('mz-ans-input').value='';
      const remaining=3-MZ.mistakes[p];
      mzShowFb(`غلط! المطلوب: ${nextItem.display} — فضل ${remaining} ${remaining===1?'قلب':'قلوب'} ✗`,'wrong');
      if(remaining<=0){
        MZ.eliminated[p]=true;
        if(MZ.eliminated[0]&&MZ.eliminated[1]){setTimeout(()=>mzEndQuestion(),1200);return;}
        const other=p===0?1:0;
        if(!MZ.eliminated[other]){setTimeout(()=>{MZ.currentPlayer=other;document.getElementById('mz-ans-input').value='';mzUpdateTurnUI();mzStartTimer();setTimeout(()=>document.getElementById('mz-ans-input').focus(),100);},1200);}
        else{setTimeout(()=>mzEndQuestion(),1200);}
      } else { mzSwitchPlayer(); }
      return;
    }
  }

  // LIST type: find match anywhere
  let foundIdx=-1;
  for(let i=0;i<q.items.length;i++){
    if(MZ.answered.has(i))continue;
    if(fuzzy(inp,q.items[i].names)){foundIdx=i;break;}
  }

  if(foundIdx>=0){
    MZ.answered.add(foundIdx);
    MZ.qScores[p]++;
    MZ.scores[p]++;
    document.getElementById('mz-sc-v1').textContent=MZ.scores[0];
    document.getElementById('mz-sc-v2').textContent=MZ.scores[1];
    mzShowFb(`✅ صح! ${q.items[foundIdx].display} +1 نقطة`,'correct');
    mzRenderAnswered();
    document.getElementById('mz-ans-input').value='';
    if(MZ.answered.size>=q.items.length){mzEndQuestion();return;}
    mzSwitchPlayer();
    return;
  }

  // check if it was already answered (said a repeated name)
  let alreadyIdx=-1;
  for(let i=0;i<q.items.length;i++){
    if(!MZ.answered.has(i))continue;
    if(fuzzy(inp,q.items[i].names)){alreadyIdx=i;break;}
  }
  if(alreadyIdx>=0){
    // اتقال قبل كده — يُحتسب غلطة
    MZ.mistakes[p]++;
    mzUpdateHearts();
    document.getElementById('mz-ans-input').value='';
    const remaining=3-MZ.mistakes[p];
    if(remaining<=0){
      MZ.eliminated[p]=true;
      mzShowFb(`${q.items[alreadyIdx].display} اتقال قبل كده! ❌ خرجت`,'wrong');
      if(MZ.eliminated[0]&&MZ.eliminated[1]){setTimeout(()=>mzEndQuestion(),1200);return;}
      const other=p===0?1:0;
      if(!MZ.eliminated[other]){
        setTimeout(()=>{MZ.currentPlayer=other;document.getElementById('mz-ans-input').value='';mzUpdateTurnUI();mzStartTimer();setTimeout(()=>document.getElementById('mz-ans-input').focus(),100);},1200);
      } else {setTimeout(()=>mzEndQuestion(),1200);}
    } else {
      mzShowFb(`${q.items[alreadyIdx].display} اتقال قبل كده! ✗ فضل ${remaining} ${remaining===1?'قلب':'قلوب'}`,'wrong');
      mzSwitchPlayer();
    }
    return;
  }

  // wrong answer
  MZ.mistakes[p]++;
  mzUpdateHearts();
  const remaining=3-MZ.mistakes[p];
  document.getElementById('mz-ans-input').value='';
  if(remaining<=0){
    MZ.eliminated[p]=true;
    mzShowFb('غلط! ❌ خرجت من السؤال','wrong');
    if(MZ.eliminated[0]&&MZ.eliminated[1]){setTimeout(()=>mzEndQuestion(),1200);return;}
    const other=p===0?1:0;
    if(!MZ.eliminated[other]){
      setTimeout(()=>{MZ.currentPlayer=other;document.getElementById('mz-ans-input').value='';mzUpdateTurnUI();mzStartTimer();setTimeout(()=>document.getElementById('mz-ans-input').focus(),100);},1200);
    } else {setTimeout(()=>mzEndQuestion(),1200);}
  } else {
    mzShowFb(`غلط! فضل ${remaining} ${remaining===1?'قلب':'قلوب'} ✗`,'wrong');
    mzSwitchPlayer();
  }
}

function mzSkipQuestion(){
  clearInterval(MZ.timerInterval);
  MZ.qIdx++;
  if(MZ.qIdx<MZ_QUESTIONS.length){mzLoadQ();}
  else{mzShowFinal();}
}

function mzEndQuestion(){
  clearInterval(MZ.timerInterval);
  MZ.done=true;
  document.getElementById('mz-input-zone').style.display='none';
  document.getElementById('mz-feedback').textContent='';
  document.getElementById('mz-rs-v1').textContent=MZ.qScores[0];
  document.getElementById('mz-rs-v2').textContent=MZ.qScores[1];
  document.getElementById('mz-result-summary').classList.add('show');
  const nb=document.getElementById('mz-btn-next');
  nb.style.display='block';
  nb.textContent=MZ.qIdx<MZ_QUESTIONS.length-1?'السؤال التالي ←':'النتيجة النهائية 🏆';
}

function mzNextQ(){
  MZ.qIdx++;
  if(MZ.qIdx<MZ_QUESTIONS.length){mzLoadQ();}
  else{mzShowFinal();}
}

function mzShowFinal(){
  go('result');
  const s1=MZ.scores[0],s2=MZ.scores[1];
  document.getElementById('r-v1').textContent=s1;
  document.getElementById('r-v2').textContent=s2;
  document.getElementById('r-n1').textContent=MZ.p1;
  document.getElementById('r-n2').textContent=MZ.p2;
  const trophy=document.getElementById('r-trophy');
  const winner=document.getElementById('r-winner');
  const sub=document.getElementById('r-sub');
  if(s1>s2){trophy.textContent='🏆';winner.textContent=MZ.p1+' يفوز!';sub.textContent=`بفارق ${s1-s2} نقطة — كنج!`;}
  else if(s2>s1){trophy.textContent='🏆';winner.textContent=MZ.p2+' يفوز!';sub.textContent=`بفارق ${s2-s1} نقطة — كنج!`;}
  else{trophy.textContent='🤝';winner.textContent='تعادل!';sub.textContent='الاتنين محترفين!';}
  setTimeout(()=>{
    const cols=['#00c853','#ffd600','#ff1744','#fff','#2979ff'];
    for(let i=0;i<70;i++){
      const el=document.createElement('div');el.className='confetti-p';
      el.style.cssText=`left:${Math.random()*100}vw;background:${cols[i%5]};width:${5+Math.random()*9}px;height:${5+Math.random()*9}px;animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()}s;`;
      document.body.appendChild(el);setTimeout(()=>el.remove(),4000);
    }
  },300);
}


// ══════════════════════════════════════════════
// ⚽ التشكيلة — TASHKILA GAME (Two Pitches)
// ══════════════════════════════════════════════

// Each question: { title, home:{name,formation,rows}, away:{name,formation,rows} }
// rows = array of row-arrays, each player: {name, pos, names:[aliases]}

