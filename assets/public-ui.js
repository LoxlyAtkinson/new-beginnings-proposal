(()=>{'use strict';
const bar=document.querySelector('.narration-bar');
if(bar){let height=-1;new ResizeObserver(()=>{const next=bar.getBoundingClientRect().height;const m=window.__nbVoiceState?.().mode;if(height<0||(Math.abs(next-height)>20&&m!=='playing'&&m!=='loading')){height=next;dispatchEvent(new Event('nb-narration-layout'));}}).observe(bar);}
// Dismiss hover/focus tooltip after pointer tap on nav controls without harming keyboard focus.
document.addEventListener('click',e=>{const btn=e.target.closest?.('[data-hf-nav-cluster] button');if(btn&&e.detail>0)btn.blur();},true);
// Navigation recreates its buttons. Keep keyboard users on the same named control.
document.addEventListener('click',e=>{
 const btn=e.target.closest?.('[data-hf-nav-cluster] button');
 if(!btn||!e.isTrusted||e.detail!==0)return;
 const label=btn.getAttribute('aria-label');if(!label)return;
 let observer,timer;
 const restore=()=>{const next=[...document.querySelectorAll('[data-hf-nav-cluster] button')].find(b=>b.getAttribute('aria-label')===label&&!b.disabled);
  if(next&&(!btn.isConnected||document.activeElement===document.body)){next.focus({preventScroll:true});observer?.disconnect();clearTimeout(timer);return true;}return false;};
 observer=new MutationObserver(restore);observer.observe(document.body,{childList:true,subtree:true});
 timer=setTimeout(()=>observer.disconnect(),1500);requestAnimationFrame(restore);
},true);
// Support in-tab hash navigation (#slide=N and #slide=11&branch=fees).
addEventListener('hashchange',()=>{
 const deck=document.querySelector('hyperframes-slideshow'),c=deck?.controller;if(!c)return;
 const h=new URLSearchParams(location.hash.replace(/^#/,''));
 const slide=Number(h.get('slide')),branch=h.get('branch');
 if(branch==='fees'){if(c.position.sequenceId!=='fees'){if(c.position.sequenceId!=='main')c.backToMain();c.goToSlide(10);c.enterBranch('fees');}}
 else if(slide>=1&&slide<=12){if(c.position.sequenceId!=='main')c.backToMain();c.goToSlide(slide-1);}
});
})();
