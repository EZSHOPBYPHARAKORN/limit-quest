(function(){
  let ctx;
  const getCtx=()=>ctx||(ctx=new(window.AudioContext||window.webkitAudioContext)());
  function tone(freq,duration=.09,type="sine",delay=0,volume=.06){
    if(!StorageService.get().sound) return;
    try{const c=getCtx(),o=c.createOscillator(),g=c.createGain(),t=c.currentTime+delay;o.type=type;o.frequency.setValueAtTime(freq,t);g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(g).connect(c.destination);o.start(t);o.stop(t+duration)}catch(e){}
  }
  window.AudioService={
    click:()=>tone(440,.05,"sine",0,.03),
    correct:()=>{tone(523,.09);tone(659,.1,"sine",.08);tone(784,.14,"sine",.16)},
    wrong:()=>{tone(220,.12,"sawtooth",0,.035);tone(165,.18,"sawtooth",.1,.03)},
    timeout:()=>{tone(330,.12,"square",0,.025);tone(260,.2,"square",.13,.02)},
    pass:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.18,"sine",i*.1,.055))
  };
})();
