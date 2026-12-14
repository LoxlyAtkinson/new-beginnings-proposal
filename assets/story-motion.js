/* Sizzle story layer: seekable, phrase-timed local demonstrations. No independent clock. */
(()=>{'use strict';
const plan=window.NB_STORY_PLAN,$=s=>s?document.querySelector(s):null,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease=n=>{n=Math.max(0,Math.min(1,n));return 1-Math.pow(1-n,4)},clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const sample={first:'Alex',last:'Demo',email:'alex@example.test',phone:'000 000 0000',marketing:false};
let previous='',patchKey='',stageKey='',focus=null,last=null;
const cursor=document.createElement('div');cursor.className='story-cursor';cursor.setAttribute('aria-hidden','true');cursor.innerHTML='<svg viewBox="0 0 40 48"><path d="M3 3L35 27L21 29L15 43Z" fill="#bc9b5d" stroke="#1d1a17" stroke-width="2.5"/></svg><span>Demo</span>';cursor.hidden=true;
document.body.append(cursor);
const make=(tag,cls,html,parent)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;parent.append(e);return e;};
const site=$('.website-preview'),brand=$('.mock-brand');
const siteButtons=make('div','story-site-tabs','<button type="button" data-story-site="home" aria-pressed="true">Home services</button><button type="button" data-story-site="hineni" aria-pressed="false">Hineni</button>',site);
site.insertBefore(siteButtons,site.querySelector('.mock-site'));
function website(which){const hineni=which==='hineni';site.dataset.storySite=which;const img=$('.mock-site>img');img.src=hineni?'assets/community.webp':'assets/room-after.webp';img.alt=hineni?'Generated community scene in the proposed Hineni page':'Generated interior in the proposed home-services website';$('.mock-copy h2').innerHTML=hineni?'Small actions.<br>A stronger <em>community.</em>':'Spaces that<br>feel like <em>you.</em>';
 $('.mock-cta').textContent=hineni?'Join the local group ↗':"Let's plan your space ↗";siteButtons.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.storySite===which)));}
const originalWebsite=website;website=function(which){originalWebsite(which);$('.website-preview>.caption').textContent='Proposed website concept · AI-generated illustration';};
siteButtons.querySelectorAll('button').forEach(b=>b.onclick=()=>website(b.dataset.storySite));
make('div','story-facts','<span>Services</span><i aria-hidden="true">→</i><span>Areas</span><i aria-hidden="true">→</i><span>Contact</span>',$('.result-body'));
const post=make('div','story-post','<div class="story-post-author"><img src="assets/brand-icon.png" alt=""><span>NEW BEGINNING</span><small>POST CONCEPT</small></div><img class="story-post-photo" src="assets/community.webp" alt="Generated local community concept"><div class="story-post-copy"><h2>Small actions.<br>A stronger community.</h2><p>Join the next local activity.</p><span>Find out more ↗</span></div>',$('.compare-stage'));post.hidden=true;
const roadHost=$('#scene-roadmap .slide-body > .roadmap');
const road=make('div','story-road-line','<span>PLAN</span><svg viewBox="0 0 720 60" aria-hidden="true"><path class="story-road-track" d="M35 30H685"/><path class="story-road-fill" d="M35 30H685" pathLength="1"/>'+Array.from({length:6},(_,i)=>`<circle cx="${35+i*130}" cy="30" r="12" data-road-dot="${i}"/>`).join('')+'</svg>',roadHost);
roadHost.insertBefore(road,$('.month-detail'));
const term=make('div','story-term','<span>6 monthly service payments</span><div>'+Array.from({length:6},()=>'<i></i>').join('')+'</div>',$('.price-block'));$('.price-block').insertBefore(term,$('.term-total'));
const bookingNote=make('p','booking-hineni-note','Also works for Hineni business-support calls.',$('.booking-card'));bookingNote.hidden=true;$('.booking-card').insertBefore(bookingNote,$('.booking-card>.caption'));
const incCap=$('.included>.caption');if(incCap&&incCap.textContent.includes('One agreed schedule')){const parts=incCap.textContent.split('App development,');if(parts.length===2)incCap.innerHTML=`<span class="offer-cap-schedule">${parts[0].trim()}</span> <span class="offer-cap-separate">App development,${parts[1]}</span>`;}
function base(id){
 if(id.startsWith('website'))return{device:'desktop'};
 if(id.startsWith('visibility'))return{channel:['google','answers','ai'][Number(id.slice(-2))],area:'Somerset West'};
 if(id.startsWith('content'))return{content:'transformation',reveal:96};
 if(id.startsWith('capture'))return{lead:null,leadStage:0};
 if(id.startsWith('crm'))return{lead:{...sample},leadStage:Math.max(0,Number(id.slice(-2))-1)};
 if(id.startsWith('booking'))return{lead:{...sample},leadStage:2,day:'Monday',time:'09:00'};
 if(id.startsWith('hineni'))return{hineni:['supporter','business','resources'][Number(id.slice(-2))]};
 if(id.startsWith('roadmap'))return{month:Number(id.slice(-2))};
 if(id.startsWith('fee-detail'))return{rebuild:Number(id.slice(-2))?18000:17000};
 return{};
}
function clearFocus(){if(focus){focus.classList.remove('story-focus');focus.style.removeProperty('translate');focus=null;}}
function release(){clearFocus();cursor.hidden=true;bookingNote.hidden=true;document.documentElement.classList.remove('story-running');post.hidden=true;const hideRange=window.__nbState?.().content!=='transformation';if($('#room-reveal')){$('#room-reveal').hidden=hideRange;$('label[for="room-reveal"]').hidden=hideRange;}site.style.removeProperty('width');$('.before-label').style.removeProperty('visibility');$('.after-label').style.removeProperty('visibility');window.__nbContactsRelease?.();window.__nbFoundationRelease?.();window.__nbDiscoveryRelease?.();window.__nbRoadmapRelease?.();$('#scene-next').removeAttribute('data-story-next-beat');document.querySelectorAll('.lead-card').forEach(e=>{e.style.removeProperty('transform');e.style.removeProperty('opacity');});last=null;previous='';}
function updateForm(level,t,event){const form=$('#lead-form'),values={first:'Alex',last:'Demo',email:'alex@example.test',phone:'000 000 0000'};
 for(const [key,value] of Object.entries(values)){const required=key==='first'||key==='last'?1:key==='email'?2:3;const p=level>required?1:level===required?ease((t-event.at)/.85):0;form.elements[key].value=value.slice(0,Math.ceil(value.length*p));}
 form.elements.contact.checked=level>=4;form.elements.marketing.checked=false;
}
function scrollToFocus(scene,target,t,event){if(!target)return;const body=scene.querySelector('.slide-body');if(body.scrollHeight<=body.clientHeight+5)return;
 const rect=target.getBoundingClientRect(),br=body.getBoundingClientRect(),offset=rect.top-br.top+body.scrollTop;
 const portrait=document.documentElement.classList.contains('portrait');
 let desired=clamp(offset-(portrait&&rect.height>body.clientHeight*.62?18:body.clientHeight*.22),0,body.scrollHeight-body.clientHeight);
 if(!portrait){
  if(offset+rect.height<=body.clientHeight-12)desired=0;
  else{const intro=scene.querySelector('.intro');if(intro){const ir=intro.getBoundingClientRect(),end=ir.bottom-br.top+body.scrollTop;if(desired>0&&desired<end+12)desired=Math.min(end+20,body.scrollHeight-body.clientHeight);}}
 }else if(desired>0){
  if(offset+rect.height<=body.clientHeight-12)desired=0;
  else{
   desired=clamp(offset-16,0,body.scrollHeight-body.clientHeight);
   const h1=scene.querySelector('h1');if(h1){const hr=h1.getBoundingClientRect(),hTop=hr.top-br.top+body.scrollTop,hBot=hr.bottom-br.top+body.scrollTop;if(desired>hTop-8&&desired<hBot+12)desired=Math.min(hBot+20,body.scrollHeight-body.clientHeight);}
  }
 }
 const age=t-event.at;
 if(reduced||age>.9)body.scrollTop=desired;else if(age>=0){const start=Number(body.dataset.storyScrollStart||0);body.scrollTop=start+(desired-start)*ease(age/.9);}
}
function drawCursor(scene,events,t){
 if(reduced){cursor.hidden=true;return;}
 const clicks=events.filter(e=>e.click&&e.target),next=clicks.find(e=>t>=e.at-.8&&t<=e.at+(e.reveal?e.reveal[2]+.25:1.0));if(!next){cursor.hidden=true;return;}
 const target=$(next.target);if(!target){cursor.hidden=true;return;}const r=target.getBoundingClientRect(),w=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--w'))||1920;
 const fraction=next.reveal?(t<next.at?next.reveal[0]:window.__nbState().reveal)/100:.62;
 const x=r.left+Math.min(r.width*fraction,r.width-12),y=r.top+r.height*.65;const i=clicks.indexOf(next),prior=i?$(clicks[i-1].target)?.getBoundingClientRect():null;
 const from=prior?{x:prior.left+prior.width*.62,y:prior.top+prior.height*.65}:{x:w+45,y:y+80};const p=ease((t-(next.at-.8))/.8),arc=Math.sin(Math.PI*p)*Math.min(80,Math.abs(x-from.x)*.15);
 cursor.style.left=(from.x+(x-from.x)*p)+'px';cursor.style.top=(from.y+(y-from.y)*p-arc)+'px';cursor.style.transform=`scale(${t>=next.at&&t<next.at+.145?.85:1})`;cursor.hidden=false;
}
window.__nbStoryRelease=release;
window.__nbStorySeek=(id,rawTime,mode='playing')=>{
 const p=plan[id];if(!p||window.__activeScene!==p.scene)return null;
 const t=clamp(Number(rawTime)||0,0,p.duration),scene=$('#scene-'+p.scene),fresh=previous!==id||(last?.id===id&&t<last.time-.1);
 document.documentElement.classList.add('story-running');
 if(fresh){clearFocus();previous=id;patchKey='';stageKey='';scene.querySelector('.slide-body').scrollTop=0;window.gsap?.killTweensOf(scene.querySelectorAll('[data-anim]'));window.gsap?.set(scene.querySelectorAll('[data-anim]'),{opacity:1,y:0});if(id.startsWith('capture'))$('#lead-form').reset();if(p.scene==='website'){site.style.removeProperty('width');site.dataset.storyFullWidth='';}}
 let index=0;for(let i=0;i<p.events.length;i++)if(p.events[i].at<=t)index=i;
 const current=p.events[index],events=p.events.slice(0,index+1),state=base(id);let beat=0,beatAt=0,siteKind='home',fill=0,fillEvent=current,postKind=null,reveal=null,stage=p.scene==='foundation'?Math.max(0,Number(id.slice(-2))-1):null;
 for(const e of events){Object.assign(state,e.patch||{});if(e.beat!==undefined){beat=e.beat;beatAt=e.at;}if(e.site)siteKind=e.site;if(e.fill!==undefined){fill=e.fill;fillEvent=e;}if(e.post)postKind=e.post;if(e.reveal)reveal=e;if(e.stage!==undefined)stage=e.stage;if(e.lead!==undefined){state.lead={...sample};state.leadStage=e.lead;}}
 if(reveal){const [a,b,d]=reveal.reveal;state.reveal=Math.round(a+(b-a)*(reduced?1:ease((t-reveal.at)/d)));}
 const key=JSON.stringify(state);if(key!==patchKey){window.__nbSetNarrationState(state);patchKey=key;}
 if(stage!==null&&(stageKey!==String(stage)||window.__foundationModel?.getState().stage!==stage)){const button=$(`[data-stage="${stage}"]`);button?.click();if(window.__foundationModel)stageKey=String(stage);}
 if(p.scene==='foundation'&&!reduced){const model=window.__foundationModel;if(model?.ready){const s=model.getState(),n=Number(id.slice(-2)),yaw=n*.2+.2*ease(t/2.4),dx=yaw-s.rotation.yaw,dy=-.055-s.rotation.pitch;if(Math.abs(dx)+Math.abs(dy)>.0001)model.rotate(dx,dy);}}
 if(p.scene==='website'){
  if(site.dataset.storySite!==siteKind)website(siteKind);
  if(!site.dataset.storyFullWidth){const old=site.style.width,phone=site.classList.contains('phone');site.style.width='';site.classList.remove('phone');site.dataset.storyFullWidth=getComputedStyle(site).width;site.classList.add('phone');site.dataset.storyPhoneWidth=getComputedStyle(site).width;site.classList.toggle('phone',phone);site.style.width=old;}
  const event=events.filter(e=>e.patch?.device==='phone').at(-1),full=parseFloat(site.dataset.storyFullWidth),phone=parseFloat(site.dataset.storyPhoneWidth),progress=event?(reduced?1:ease((t-event.at)/.65)):0;site.style.width=(full+(phone-full)*progress)+'px';
 }
 if(p.scene==='capture')updateForm(fill,t,fillEvent);
 if(p.scene==='visibility'){
  const q=events.filter(e=>e.query).at(-1);if(q){const full=state.channel==='google'?'home styling in Somerset West':state.channel==='answers'?'refreshing a home in Somerset West':'home styling services · Somerset West';$('#query-text').textContent=full.slice(0,Math.ceil(full.length*(reduced?1:ease((t-q.at)/1.1))));}
  const f=events.filter(e=>e.facts!==undefined).at(-1);$('.story-facts').classList.toggle('story-facts-live',!!f);$('.story-facts').querySelectorAll('span').forEach((el,i)=>{const alpha=f?clamp((t-f.at-i*.24)/.6,0,1):0;el.style.opacity=reduced?'1':String(.4+.6*alpha);el.style.translate=reduced?'none':`0 ${12*(1-ease(alpha))}px`;});
 }
 if(p.scene==='content'){
  $('.before-label').style.visibility=state.reveal<15?'hidden':'visible';$('.after-label').style.visibility=state.reveal>85?'hidden':'visible';
  post.hidden=!postKind;const hideRange=!!postKind||state.content!=='transformation';$('#room-reveal').hidden=hideRange;$('label[for="room-reveal"]').hidden=hideRange;if(postKind){const variants={hineni:['Small actions.','A stronger community.','Join the next local activity.'],business:['Local businesses.','A shared purpose.','Start a conversation about supporting Hineni.'],article:['A fresh layout.','The same furniture.','Practical ideas for the home you live in.'],advert:['Ready for a','fresh beginning?','Explore styling, decluttering and project coordination.'],enquire:['Your next step.','Let’s talk.','Visit the website and leave your details.']};const v=variants[postKind];post.querySelector('h2').innerHTML=v[0]+'<br>'+v[1];post.querySelector('p').textContent=v[2];post.querySelector('.story-post-photo').src=['hineni','business'].includes(postKind)?'assets/community.webp':'assets/room-after.webp';}
 }
 if(p.scene==='roadmap'){
  const month=Number(id.slice(-2)),elapsed=ease(t/1.5);road.querySelector('.story-road-fill').style.strokeDashoffset=String(1-(month+elapsed)/6);road.querySelectorAll('circle').forEach((d,i)=>d.classList.toggle('past',i<=month));
 }
 if(p.scene==='booking'){bookingNote.hidden=!events.some(e=>e.hineniBooking);}
 if(p.scene==='offer'){$('.story-term').classList.toggle('story-term-live',events.some(e=>e.term));$('.included').querySelectorAll('p:not(.eyebrow):not(.caption)').forEach((el,i)=>el.classList.toggle('story-included',events.some(e=>e.include===i)));}
 window.__nbVignette?.(p.scene,beat,Math.max(0,t-beatAt),reduced);
 const artifact=window.__nbContactsSeek?.(id,t)||window.__nbFoundationSeek?.(id,t,beat,Math.max(0,t-beatAt),reduced)||window.__nbDiscoverySeek?.(id,t,reduced)||window.__nbRoadmapSeek?.(id,t,reduced);
 if(p.scene==='next')scene.dataset.storyNextBeat=String(beat);
 const mobile=document.documentElement.classList.contains('portrait'),after=!!current.afterFocus&&t-current.at>.85,target=artifact instanceof Element?artifact:$(artifact|| (mobile&&current.mobileFocus?current.mobileFocus:after?current.afterFocus:current.focus||current.target)),focusAt=current.at+(after ? .85 : 0);
 if(last?.id!==id||last?.index!==index||target!==focus){clearFocus();if(target){focus=target;focus.classList.add('story-focus');scene.querySelector('.slide-body').dataset.storyScrollStart=String(scene.querySelector('.slide-body').scrollTop);}}
 if(focus&&!reduced)focus.style.translate=`0 ${14*(1-ease((t-current.at)/.7))}px`;
 if(p.scene==='crm'){
  const card=scene.querySelector('.lead-card'),event=events.filter(e=>e.lead!==undefined).at(-1);if(card&&event){const age=ease((t-event.at)/.8),i=event.lead,zones=[...scene.querySelectorAll('.lead-zone')];const end=zones[i].getBoundingClientRect(),start=zones[Math.max(0,i-1)].getBoundingClientRect();card.style.transform=reduced?'none':`translate(${(i?start.left-end.left:-80)*(1-age)}px,${18*(1-age)}px)`;card.style.opacity=reduced?'1':String(.3+.7*age);}
 }
 scrollToFocus(scene,target,t,{at:focusAt});drawCursor(scene,p.events,t);
 document.documentElement.classList.add('story-running');last={id,index,time:t,scene:p.scene,target:current.target,focusAt,beat,mode};return last;
};
window.__nbStoryState=()=>last;
window.__nbStoryFocusRect=()=>focus?.getBoundingClientRect();
})();
