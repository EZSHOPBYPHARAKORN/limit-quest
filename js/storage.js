(function(){
  const KEY="limitQuestProgressV1";
  const defaults={playerName:"",sound:true,unlockedStage:1,stageStars:{},stats:{highScore:0,plays:0,totalAnswered:0,totalCorrect:0,totalStars:0,category:{}}};
  const clone=x=>JSON.parse(JSON.stringify(x));
  function load(){
    try{
      const saved=JSON.parse(localStorage.getItem(KEY)||"null");
      if(!saved) return clone(defaults);
      return {...clone(defaults),...saved,stats:{...clone(defaults.stats),...(saved.stats||{}),category:{...(saved.stats?.category||{})}},stageStars:{...(saved.stageStars||{})}};
    }catch(e){console.warn("อ่านข้อมูลเดิมไม่ได้ จึงเริ่มข้อมูลใหม่",e);return clone(defaults)}
  }
  let data=load();
  function save(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){console.warn("บันทึกข้อมูลไม่ได้",e)}}
  function recordGame(result){
    const s=data.stats;s.plays++;s.highScore=Math.max(s.highScore,result.score);s.totalAnswered+=result.answers.length;s.totalCorrect+=result.correct;
    result.answers.forEach(a=>{const c=s.category[a.question.category]||(s.category[a.question.category]={correct:0,wrong:0});a.correct?c.correct++:c.wrong++});
    if(result.mode==="story"&&result.passed){const old=data.stageStars[result.stageId]||0;data.stageStars[result.stageId]=Math.max(old,result.stars);data.unlockedStage=Math.max(data.unlockedStage,Math.min(5,result.stageId+1))}
    s.totalStars=Object.values(data.stageStars).reduce((a,b)=>a+b,0);save();
  }
  window.StorageService={get:()=>data,setName:n=>{data.playerName=n.trim();save()},setSound:v=>{data.sound=!!v;save()},recordGame,reset:()=>{data=clone(defaults);save()},snapshot:()=>clone(data)};
})();
