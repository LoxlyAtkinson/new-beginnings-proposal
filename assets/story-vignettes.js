/* Original SVG artwork; no external assets, runtime or clock. All examples are illustrative.
 * __nbVignette(sceneId, beat 0..3, secondsSinceBeat, reducedMotion)
 * Call in the composition iframe after its DOM exists. Safe for cold/random seeks.
 */
(()=>{'use strict';
 const hosts=new Map(),clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-Math.pow(1-clamp(x),4);
 const G=(x,y,s,art)=>`<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
 const check='<path class="nb-darkline" d="m-19 0 13 14 29-32"/>';
 const person=(x,y,s=1,arm='rest')=>G(x,y,s,`<circle class="nb-paper" cy="-47" r="20"/><path class="nb-fill" d="M-25-15Q0-33 25-15L34 62H-34Z"/><path class="nb-line" d="M-16 65v40m32-40v40M-27-3l-24 ${arm==='wave'?'-43':'49'}M27-3l24 ${arm==='wave'?'-43':'49'}"/>`);
 const home=(x,y,s=1)=>G(x,y,s,`<path class="nb-paper" d="M-106-12 0-108 106-12V112H-106Z"/><path class="nb-line" d="m-132-5 132-123L132-5"/><path class="nb-fill" d="M-19 44h47v68h-47Z"/><path class="nb-darkline" d="M-77 7h44v44h-44Zm22 0v44m-22-22h44M48 7h35v44H48Z"/><path class="nb-fine" d="M-123 113h247"/>`);
 const envelope=(x,y,s=1)=>G(x,y,s,`<rect class="nb-paper" x="-65" y="-45" width="130" height="90" rx="5"/><path class="nb-darkline" d="m-62-40 62 47 62-47M-62 42l42-35m82 35L20 7"/>`);
 const calendar=(x,y,s=1,confirmed=false)=>G(x,y,s,`<rect class="nb-paper" x="-81" y="-83" width="162" height="169" rx="11"/><path class="nb-darkline" d="M-81-35H81M-43-101v35m86-35v35"/><path class="nb-fine" d="M-51-12h102M-51 15h102M-51 42h60"/><rect class="nb-fill" x="13" y="28" width="51" height="44" rx="6"/>${confirmed?G(39,51,.65,check):'<circle cx="39" cy="50" r="8" fill="#1d1a17"/>'}`);
 const doc=(x,y,s=1,ticked=false)=>G(x,y,s,`<path class="nb-paper" d="M-74-104H36L75-65V105H-74Z"/><path class="nb-darkline" d="M36-104v40h39M-42-54h43M-40-16H40M-40 21H40M-40 58H14"/>${ticked?G(41,62,.85,`<circle class="nb-fill" r="32"/>${check}`):''}`);
 const browser=(x,y,s=1)=>G(x,y,s,`<rect class="nb-ink" x="-167" y="-124" width="334" height="248" rx="13"/><path class="nb-fine" d="M-167-82h334"/><circle fill="#bc9b5d" cx="-142" cy="-102" r="5"/><circle fill="#bc9b5d" cx="-122" cy="-102" r="5"/><circle fill="#bc9b5d" cx="-102" cy="-102" r="5"/>${home(-62,30,.55)}<path class="nb-line" d="M34-40h91M34-10h70M34 19h79"/><rect class="nb-fill" x="33" y="52" width="92" height="33" rx="5"/>`);
 const shop=(x,y,s=1)=>G(x,y,s,`<path class="nb-paper" d="M-112-46h224v149h-224Z"/><path class="nb-fill" d="m-130-38 24-62h212l24 62Z"/><path class="nb-darkline" d="M-130-38q26 29 52 0 26 29 52 0 26 29 52 0 26 29 52 0 26 29 52 0M-82-99l-10 62M-26-99v62M26-99v62M82-99l10 62"/><path class="nb-darkline" d="M-77 0h68v58h-68Zm99 0h56v103H22Z"/>`);
 const plant=(x,y,s=1)=>G(x,y,s,`<path class="nb-fill" d="M-25 0h50l-7 42h-36Z"/><path class="nb-line" d="M0 0v-59"/><path class="nb-paper" d="M0-22q-57-3-47-42Q-4-65 0-22Zm0-17q46 4 47-43Q7-87 0-39Z"/>`);
 const speech=(x,y,s=1)=>G(x,y,s,`<path class="nb-paper" d="M-58-38H58V30H8L-20 52V30H-58Z"/><path class="nb-darkline" d="M-32-13h64M-32 6h42"/>`);
 const flow=d=>`<path class="nb-flow" pathLength="1" d="${d}"/>`;
 const arrow=(x,y,rot=0)=>`<path class="nb-line" transform="translate(${x} ${y}) rotate(${rot})" d="m-13-13 13 13-13 13"/>`;
 function art(scene,mode,b){
  if(scene==='cover')return [
   home(300,290,1.28)+plant(120,423,.85)+`<path class="nb-fine" d="M94 445h410"/>`,
   browser(325,270,1.14)+person(103,366,.85)+flow('M119 318Q144 251 194 244')+arrow(194,244,-15),
   home(300,237,.78)+home(125,268,.46)+home(478,268,.46)+person(175,398,.83,'wave')+person(300,398,1)+person(425,398,.83,'wave')+flow('M173 440Q300 505 428 440'),
   person(108,352,.85)+envelope(270,240,.87)+calendar(430,350,1.05,false)+flow('M146 332Q182 253 215 253M327 260Q382 272 394 307')+arrow(394,307,55)
  ][b];
  if(scene==='next')return [
   doc(308,265,1.28,true)+person(110,388,.75)+person(489,388,.75),
   browser(295,276,1.03)+G(334,295,1,`<path class="nb-paper" d="M-55-5v-40a55 55 0 0 1 110 0V-5"/><rect class="nb-fill" x="-72" y="-7" width="144" height="116" rx="10"/>${G(0,46,1.15,check)}`)+flow('M87 375Q129 317 204 313'),
   calendar(300,300,1.75,true)+flow('M100 414Q125 461 202 449')+arrow(202,449,-15),
   home(300,242,.93)+person(164,398,.85,'wave')+person(429,398,.85,'wave')+G(300,431,.9,`<circle class="nb-fill" r="42"/>${check}`)
  ][b];
  if(mode==='business')return [
   shop(300,291,1.35),
   shop(398,290,.86)+person(109,367,.9)+envelope(263,238,.75)+flow('M151 328Q182 266 210 256M314 255l27 20'),
   person(161,355,1.05)+person(441,355,1.05)+speech(239,204,.9)+speech(380,244,.72),
   shop(300,244,.86)+person(169,397,.8)+person(432,397,.8)+doc(300,419,.5,true)
  ][b];
  if(mode==='resources')return [
   person(172,362,1)+doc(385,278,1),
   person(141,369,.85)+envelope(308,256,.85)+doc(458,343,.66)+flow('M178 320Q206 267 252 263M364 272Q392 278 423 310'),
   person(144,370,.94)+doc(360,285,1.3)+speech(177,204,.7),
   doc(252,276,1.13)+G(419,364,1,`<rect class="nb-paper" x="-58" y="-54" width="116" height="108" rx="11"/>${G(0,0,1.6,check)}`)+flow('M339 295Q383 292 407 311')
  ][b];
  return [
   home(363,242,.9)+person(183,364,1)+plant(460,420,.8),
   person(119,367,.84,'wave')+person(479,367,.84,'wave')+envelope(299,246,1.12)+flow('M155 324Q184 268 224 267M374 267Q413 267 445 324'),
   home(298,201,.64)+person(167,366,.91)+person(432,366,.91)+plant(300,396,1.3)+flow('M211 392h51M339 392h50'),
   home(300,242,.83)+person(167,379,.83,'wave')+person(431,379,.83,'wave')+flow('M119 349Q74 192 222 144Q377 89 466 222M469 413Q335 535 159 442')+arrow(466,222,63)+arrow(159,442,195)
  ][b];
 }
 function host(scene){
  if(hosts.has(scene)&&hosts.get(scene).isConnected)return hosts.get(scene);
  const frame=document.querySelector(`[data-composition-id="${scene}"]`);
  const mount=frame?.querySelector(scene==='cover'?'.slide-body':scene==='hineni'?'.hineni-photo':'.end-visual');
  if(!mount)return null;
  const el=document.createElement('div');el.className='nb-story-vignette';el.setAttribute('aria-hidden','true');mount.classList.add('nb-has-vignette');mount.appendChild(el);if(scene==='cover'){const note=mount.querySelector('.image-note');if(note)mount.appendChild(note);}hosts.set(scene,el);return el;
 }
 window.__nbVignette=function(scene,beat,time,reduced){
  if(!['cover','hineni','next'].includes(scene))return;
  const el=host(scene);if(!el)return;
  const b=Math.max(0,Math.min(3,Math.floor(Number(beat)||0)));
  const mode=scene==='hineni'?(window.__nbState?.().hineni||'supporter'):'default';
  const labels=scene==='cover'?['Grow Hineni','Home services','Join locally','How the pieces connect']:scene==='next'?['Agree the plan','Account access','Confirm the start','Start together']:mode==='business'?['Local businesses','Start a conversation','Discuss support','Agree the next step']:mode==='resources'?['Faith resources','Choose your messages','Requested resources','Your choice']:['Join the local group','Receive an invitation','Take part','Join in again'];
  el.dataset.label=labels[b];
  const key=`${scene}/${mode}/${b}`;
  if(el.dataset.state!==key){
   el.innerHTML=`<svg viewBox="0 0 600 600" focusable="false" aria-hidden="true"><path class="nb-halo" d="M300 35C461 35 557 146 557 303S456 565 300 565 43 451 43 303 139 35 300 35Z"/><g data-old>${art(scene,mode,Math.max(0,b-1))}</g><g data-current>${art(scene,mode,b)}</g></svg>`;
   el.dataset.state=key;
  }
  const t=Math.max(0,Number(time)||0),p=reduced?1:ease(t/.8);
  const old=el.querySelector('[data-old]'),current=el.querySelector('[data-current]');
  old.style.opacity=String(reduced||b===0?0:1-clamp(t/.3));
  current.style.opacity=String(reduced?1:b===0?.8+.2*p:clamp((t-.12)/.25));
  current.setAttribute('transform',`translate(0 ${(1-p)*16})`);
  const draw=reduced?1:ease((t-.25)/.8);
  current.querySelectorAll('.nb-flow').forEach(path=>path.style.strokeDashoffset=String(1-draw));
  el.dataset.beat=String(b);
 };
})();
