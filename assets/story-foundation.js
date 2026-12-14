/* Tangible fictional handoffs inside the existing model/photo surfaces. */
(()=>{'use strict';const $=s=>document.querySelector(s),ease=n=>1-Math.pow(1-Math.max(0,Math.min(1,n)),4);let foundation=null,hineni=null,foundationKey='',hineniKey='';
const chrome=body=>'<div class="sf-browser"><span>● ● ●</span><b>NEW BEGINNING</b><small>ILLUSTRATED WORKFLOW</small></div>'+body;
const field=(label,value)=>`<div class="sf-field"><span>${label}</span><strong>${value}</strong></div>`;
const site=()=>chrome('<div class="sf-site"><img src="assets/room-after.webp" alt=""><div><span>HOME SERVICES · SOMERSET WEST</span><h2>Make room<br>for a fresh start.</h2><p>Declutter · Style · Coordinate</p><b class="sf-action">Request a consultation ↗</b></div></div>');
function foundationBody(n,t){
 if(n===0)return site();
 if(n===1){const query='home styling in Somerset West',typed=query.slice(0,Math.ceil(query.length*ease((t-.7)/1.2)));return chrome(`<div class="sf-search">⌕ ${typed||' '}</div><div class="sf-result"><small>EXAMPLE RESULT</small><h2>New Beginning<br>Holistic Spaces</h2><p>Decluttering, styling & project coordination</p><span class="sf-location">Somerset West & surrounds</span></div>`);}
 if(n===2){const p=ease((t-.6)/2.3);return chrome('<div class="sf-form"><h2>Let’s plan your space.</h2>'+field('Name','Alex Demo'.slice(0,Math.ceil(9*p)))+field('Email','alex@example.test'.slice(0,Math.ceil(17*p)))+'<div class="sf-response">'+(p>.9?'✓ ':'□ ')+'Contact me about my enquiry.</div></div>');}
 const bookingAt=window.NB_STORY_PLAN['foundation-03'].events.find(e=>e.next==='booking')?.at||10.4;
 const connectAt=window.NB_STORY_PLAN['foundation-03'].events.find(e=>e.connected)?.at||13.78;
 if(t>=connectAt)return chrome('<div class="sf-outcome"><small>CONNECTED SYSTEM · FOUR PIECES</small><h2>One clear path to a reply.</h2><div class="sf-connected"><span>01 Website</span><span>02 Be found</span><span>03 Contact details</span><span>04 Take part / book</span></div><div class="sf-handoff"><span>Interested person</span><i>→</i><span>Knows what to do</span></div></div>');
 const booking=t>bookingAt;
 return chrome(booking?'<div class="sf-outcome"><small>NEW BEGINNING · EXAMPLE REQUEST</small><h2>Alex requests a consultation.</h2><div class="sf-slot"><span>MON</span><strong>09:00</strong><b>Requested</b></div><div class="sf-handoff"><span>Alex</span><i>→</i><span>Patricia confirms</span></div></div>':'<div class="sf-outcome"><small>HINENI · EXAMPLE NEXT STEP</small><h2>An invitation to take part.</h2><p>Greet your neighbours.<br>Help care for your area.</p><div class="sf-handoff"><span>Alex joins</span><i>→</i><span>Receive invitation</span></div></div>');
}
function mount(which){const host=which==='foundation'?$('.model-wrap'):$('.hineni-photo'),el=document.createElement('div');el.className=which==='foundation'?'story-foundation-product':'story-hineni-product';el.setAttribute('aria-hidden','true');host.append(el);return el;}
function hineniBody(mode,beat,t){
 const badge='<small class="sf-example">FICTIONAL EXAMPLE · ALEX</small>';
 if(mode==='supporter'){
  if(beat===0)return badge+'<h2>Join the local group.</h2><p>A small start in Somerset West.</p><div class="sf-handoff"><span>Alex</span><i>→</i><span>Hineni</span></div>';
  if(beat===1)return badge+'<h2>A short sign-up.</h2>'+field('Name','Alex Demo')+field('Email','alex@example.test')+'<b class="sf-action">Ask to take part ↗</b>';
  if(beat===2)return badge+'<h2>One clear invitation.</h2><div class="sf-invitation"><span>HINENI · LOCAL ACTIVITY</span><strong>Greet your neighbours.</strong><p>Take a small action in your area.</p></div>';
  if(beat===3)return badge+'<h2>A small action,<br>in your area.</h2><div class="sf-neighbours"><span>Alex</span><i>↔</i><span>Neighbour</span></div><p>Say hello. Help care for the area.</p>';
  if(beat===4)return badge+'<h2>Follow up after the activity.</h2><div class="sf-message">Alex: “I took part.”</div><p>A reply tells us what actually happened.</p>';
  return badge+'<h2>Invite Alex back.</h2><div class="sf-message">“Would you join the next activity?”</div><div class="sf-choice"><b>Yes</b><span>Not this time</span></div><p>Next step: send the agreed invitation.</p>';
 }
 if(mode==='business')return [
  '<small class="sf-example">ILLUSTRATED BUSINESS JOURNEY</small><h2>A separate business invitation.</h2><p>Discuss how your business could support Hineni.</p><b class="sf-action">Let’s talk ↗</b>',
  '<small class="sf-example">ILLUSTRATED BUSINESS JOURNEY</small><h2>Make contact.</h2><div class="sf-message">“We’d like to discuss support.”</div><p>Capture interest and arrange a conversation.</p>',
  '<small class="sf-example">ILLUSTRATED BUSINESS JOURNEY</small><h2>Patricia leads the conversation.</h2><div class="sf-handoff"><span>Business interest</span><i>→</i><span>Patricia</span></div><p>Discuss what is practical.</p>',
  '<small class="sf-example">ILLUSTRATED BUSINESS JOURNEY</small><h2>Agree the next step.</h2><div class="sf-invitation"><strong>What can the business contribute?</strong><p>Patricia and the business decide.</p></div>'
 ][Math.min(3,beat)];
 return badge+[
  '<h2>Requested faith resources.</h2><p>Material approved by Patricia.</p><div class="sf-invitation"><strong>Faith & identity</strong><p>Choose whether to receive it.</p></div>',
  '<h2>Let Alex choose.</h2><div class="sf-response">✓ Send me the requested resources.</div><p>Participation does not mean automatic marketing consent.</p>',
  '<h2>Send what was requested.</h2><div class="sf-handoff"><span>Approved material</span><i>→</i><span>Alex</span></div><p>Patricia leads the content and local activities.</p>',
  '<h2>Keep messages relevant.</h2><div class="sf-message">Requested resources. Agreed follow-up.</div><p>Alex chooses whether to continue.</p>'
 ][Math.min(3,beat)];
}
window.__nbFoundationSeek=(id,t,beat,age,reduced)=>{
 if(id.startsWith('foundation-')){
  foundation ||=mount('foundation');const n=Number(id.slice(-2)),connectAt=window.NB_STORY_PLAN['foundation-03'].events.find(e=>e.connected)?.at||13.78,key=n+':'+(n===1?Math.floor(t*20):n===2?Math.floor(t*20):n===3&&t>=connectAt?'connected':n===3&&t>10.4?'booking':'initial');
  if(foundationKey!==key){foundation.innerHTML=foundationBody(n,t);foundationKey=key;}
  $('.model-wrap').classList.add('story-has-product');foundation.hidden=false;foundation.style.translate=reduced?'none':`0 ${18*(1-ease(t/.65))}px`;foundation.style.opacity=String(reduced?1:.8+.2*ease(t/.6));return foundation;
 }
 if(id.startsWith('hineni-')){
  hineni ||=mount('hineni');const mode=window.__nbState().hineni,key=mode+':'+beat;
  if(hineniKey!==key){hineni.innerHTML=hineniBody(mode,beat,t);hineniKey=key;}
  $('.hineni-photo').classList.add('story-has-product');hineni.hidden=false;hineni.style.translate=reduced?'none':`0 ${14*(1-ease(age/.6))}px`;hineni.style.opacity=String(reduced?1:.7+.3*ease(age/.6));return hineni;
 }
 return null;
};
window.__nbFoundationRelease=()=>{if(foundation)foundation.hidden=true;if(hineni)hineni.hidden=true;$('.model-wrap').classList.remove('story-has-product');$('.hineni-photo').classList.remove('story-has-product');};
})();
