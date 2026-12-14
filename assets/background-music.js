(()=>{'use strict';
const bar=document.querySelector('.narration-bar'),voice=bar?.querySelector('audio');if(!bar||!voice)return;
const button=document.createElement('button');button.type='button';button.className='music-toggle';button.setAttribute('aria-label','Music: on, background audio');button.setAttribute('title','Subtle background music plays with narration');
const bed=document.createElement('audio');bed.id='background-music';bed.src='assets/background.mp3';bed.preload='metadata';bed.loop=true;bed.volume=0;
bar.insertBefore(button,bar.querySelector('.voice-status'));bar.append(bed);
let enabled=true,fade=0,settle=0,request=0;
function label(){button.textContent=enabled?'Music: on':'Music: off';button.setAttribute('aria-pressed',String(enabled));button.setAttribute('aria-label',enabled?'Music: on, background audio':'Music: off, background audio');}
function ramp(target,ms=550){cancelAnimationFrame(fade);const from=bed.volume,start=performance.now();function step(now){const t=Math.max(0,Math.min(1,(now-start)/ms));bed.volume=Math.max(0,Math.min(1,from+(target-from)*t));if(t<1)fade=requestAnimationFrame(step);else if(target===0)bed.pause();}fade=requestAnimationFrame(step);}
async function start(){clearTimeout(settle);if(!enabled||voice.paused||voice.ended)return;const id=++request;try{await bed.play();if(id!==request||!enabled||voice.paused){ramp(0);return;}ramp(1,1000);}catch(e){if(id===request){enabled=false;bed.pause();label();button.title='Background music was blocked. Switch it on to retry.';}}}
function stop(){request++;clearTimeout(settle);cancelAnimationFrame(fade);bed.pause();bed.volume=0;}
voice.addEventListener('playing',start);
voice.addEventListener('pause',()=>{clearTimeout(settle);settle=setTimeout(()=>{if(voice.paused)stop();},120);});
voice.addEventListener('ended',()=>{clearTimeout(settle);settle=setTimeout(()=>{if(window.__nbVoiceState?.().mode!=='playing')stop();},180);});
voice.addEventListener('error',stop);
addEventListener('nb-narration-mode',e=>{if(['idle','paused','complete','missing','error'].includes(e.detail))stop();});
button.onclick=()=>{enabled=!enabled;label();if(enabled)start();else stop();};
bed.addEventListener('error',()=>{enabled=false;request++;cancelAnimationFrame(fade);bed.pause();label();button.textContent='Music unavailable';button.title='Narration remains available without music.';button.disabled=true;});
addEventListener('pagehide',()=>{request++;clearTimeout(settle);cancelAnimationFrame(fade);bed.pause();});
window.__nbMusicState=()=>({enabled,paused:bed.paused,time:bed.currentTime,volume:bed.volume,source:bed.getAttribute('src')});
label();dispatchEvent(new Event('nb-narration-layout'));
})();
