(function(){
  const state={active:false,timer:null};
  const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x};
  function shuffledQuestion(q){const items=q.choices.map((text,index)=>({text,correct:index===q.answer}));const mixed=shuffle(items);return {...q,choices:mixed.map(x=>x.text),answer:mixed.findIndex(x=>x.correct)}}
  function selectQuestions(config){
    let pool=QUESTION_BANK.filter(q=>config.mode==="story"?q.stage===config.stageId:(config.category==="mixed"||q.category===config.category));
    if(config.mode==="practice"&&config.difficulty){const exact=pool.filter(q=>q.difficulty===config.difficulty);if(exact.length>=5)pool=exact}
    return shuffle(pool).slice(0,5).map(shuffledQuestion);
  }
  function start(config){
    stopTimer();Object.assign(state,{active:true,config,questions:selectQuestions(config),index:0,score:0,hearts:3,combo:0,maxCombo:0,correct:0,wrong:0,answers:[],hintUsed:false,locked:false,timeLeft:45,startedAt:Date.now()});renderQuestion();
  }
  function renderQuestion(){
    if(state.index>=state.questions.length||state.hearts<=0)return finish();
    const q=state.questions[state.index];state.locked=false;state.hintUsed=false;state.timeLeft=45;
    UI.render(`<div class="game-layout"><div class="panel game-main">
      <div class="hud"><div class="hud-item"><span class="hud-label">คะแนน</span><span class="hud-value" id="hud-score">${state.score}</span></div><div class="hud-item"><span class="hud-label">ข้อ</span><span class="hud-value">${state.index+1}/5</span></div><div class="hud-item"><span class="hud-label">หัวใจ</span><span id="hud-hearts" class="hud-value hearts">${"♥".repeat(state.hearts)}${"♡".repeat(3-state.hearts)}</span></div><div class="hud-item"><span class="hud-label">Combo</span><span id="hud-combo" class="hud-value">×${Math.max(1,state.combo)}</span></div><div class="hud-item"><span class="hud-label">เวลา</span><span id="timer" class="hud-value timer">45</span></div></div>
      <div class="progress-track"><div class="progress-fill" style="width:${state.index/5*100}%"></div></div>
      <div class="question-meta"><span class="tag">${UI.categoryName(q.category)}</span><span class="tag">${difficultyLabel(q.difficulty)}</span></div>
      <div class="question-box">${UI.math(q.question)}</div>
      <div class="choice-list">${q.choices.map((c,i)=>`<button class="choice" data-choice="${i}"><span class="choice-key">${String.fromCharCode(65+i)}</span><span>${UI.math(c,false)}</span></button>`).join("")}</div>
      <div id="feedback"></div></div>
      <aside class="panel game-side"><div class="side-block"><h3>💡 ต้องการตัวช่วย?</h3><p>คำใบ้จะหัก 25 คะแนน แต่คะแนนไม่ติดลบ</p><button class="btn btn-secondary" id="hint-btn" style="width:100%;margin-top:12px">ใช้คำใบ้</button></div><div class="side-block"><h3>กติกาด่าน</h3><p>${state.config.mode==="story"?"ตอบถูกอย่างน้อย 4 จาก 5 ข้อเพื่อผ่านด่าน":"ฝึกได้อย่างอิสระ ผลลัพธ์จะถูกบันทึกในสถิติ"}</p></div><div class="side-block"><h3>โบนัส</h3><p>ตอบเร็วรับสูงสุด 50 คะแนน และตอบถูกต่อเนื่องเพิ่มตัวคูณ Combo</p></div></aside></div>`);
    document.querySelectorAll("[data-choice]").forEach(b=>b.addEventListener("click",()=>answer(Number(b.dataset.choice),false)));
    document.getElementById("hint-btn").onclick=useHint;startTimer();
  }
  function startTimer(){stopTimer();state.timer=setInterval(()=>{if(!state.active||state.locked)return;state.timeLeft--;const t=document.getElementById("timer");if(t){t.textContent=state.timeLeft;t.classList.toggle("danger",state.timeLeft<=10)}if(state.timeLeft<=0)answer(null,true)},1000)}
  function stopTimer(){if(state.timer){clearInterval(state.timer);state.timer=null}}
  function useHint(){if(state.hintUsed||state.locked)return;state.hintUsed=true;state.score=Math.max(0,state.score-25);document.getElementById("hud-score").textContent=state.score;document.getElementById("hint-btn").disabled=true;UI.modal("คำใบ้",`<p>${state.questions[state.index].hint}</p>`);AudioService.click()}
  function answer(choiceIndex,timedOut){
    if(state.locked)return;state.locked=true;stopTimer();const q=state.questions[state.index],correct=!timedOut&&choiceIndex===q.answer;
    document.querySelectorAll("[data-choice]").forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add("correct");if(i===choiceIndex&&!correct)b.classList.add("wrong")});
    let gained=0;if(correct){state.correct++;state.combo++;state.maxCombo=Math.max(state.maxCombo,state.combo);const timeBonus=Math.round(state.timeLeft/45*50);const multiplier=1+Math.min(1,(state.combo-1)*.15);gained=Math.round((100+timeBonus)*multiplier);state.score+=gained;AudioService.correct()}else{state.wrong++;state.combo=0;state.hearts--;timedOut?AudioService.timeout():AudioService.wrong()}
    state.answers.push({question:q,selected:choiceIndex,correct,timedOut,score:gained});
    document.getElementById("hud-score").textContent=state.score;
    document.getElementById("hud-hearts").textContent="♥".repeat(state.hearts)+"♡".repeat(3-state.hearts);
    document.getElementById("hud-combo").textContent=`×${Math.max(1,state.combo)}`;
    const feedback=document.getElementById("feedback");feedback.innerHTML=`<div class="explanation"><h3 class="feedback-title ${correct?"correct-text":"wrong-text"}">${correct?`✓ ถูกต้อง! +${gained} คะแนน`:timedOut?"⌛ หมดเวลา":"✕ ยังไม่ถูกต้อง"}</h3><ol>${q.explanation.map(s=>`<li>${s}</li>`).join("")}</ol><div class="next-row"><button class="btn btn-primary" id="next-btn">${state.index===4||state.hearts===0?"ดูสรุปผล":"ข้อต่อไป"} →</button></div></div>`;
    document.getElementById("next-btn").onclick=()=>{state.index++;renderQuestion()};
  }
  function finish(){stopTimer();state.active=false;const elapsed=Math.round((Date.now()-state.startedAt)/1000),accuracy=Math.round(state.correct/state.answers.length*100)||0,stars=state.correct===5?3:state.correct===4?2:state.correct>=2?1:0,passed=state.config.mode==="story"&&state.correct>=4;
    const result={mode:state.config.mode,stageId:state.config.stageId,score:state.score,correct:state.correct,wrong:state.wrong,accuracy,elapsed,maxCombo:state.maxCombo,stars,passed,answers:state.answers,config:state.config};state.result=result;StorageService.recordGame(result);if(passed)AudioService.pass();window.App.showResult(result)
  }
  function difficultyLabel(d){return {easy:"ง่าย",medium:"ปานกลาง",hard:"ยาก"}[d]||d}
  window.Game={start,retry:()=>start(state.result.config),getResult:()=>state.result,stop:()=>{state.active=false;stopTimer()}};
})();
