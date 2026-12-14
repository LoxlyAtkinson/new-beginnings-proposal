/* Roadmap illustrations. The owner audio clock is the only clock. */
(()=>{'use strict';
const root=document.querySelector('#scene-roadmap');if(!root)return;
const host=root.querySelector('.month-copy'),clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>1-Math.pow(1-clamp(n),4);
const surface=document.createElement('div');surface.className='nb-road-artifact';surface.hidden=true;surface.tabIndex=-1;
host.append(surface);
let state=null;
const reviewRows=[
 ['Participation / return','Who returns?','Check repeat participation.'],
 ['Business commitment','What support is agreed?','Confirm each commitment.'],
 ['Founder workload','Can Patricia sustain it?','Match activity to capacity.'],
 ['Enquiries / bookings','Do enquiries reach a booking?','Review the booking journey.']
];
const branches=[
 ['Continue trial','Keep testing with the current forms.'],
 ['Adjust idea','Reduce or change the activity; test again.'],
 ['Scope app separately','Define the app work and request a separate quote.']
];
const top=(label,title)=>`<header class="nb-road-artifact-head"><span>${label}</span><strong>${title}</strong></header>`;
function reviewHTML(month){return top('ILLUSTRATED REVIEW · NOT ACTUAL RESULTS',month===2?'Evidence before an app decision':'Evidence before the next stage')+
 '<div class="nb-review-sheet">'+reviewRows.map((r,i)=>`<div class="nb-review-row" data-review="${i}"><span class="nb-review-index">0${i+1}</span><div><h3>${r[0]}</h3><p>${r[1]}</p></div><div class="nb-review-note"><small>EXAMPLE REVIEW NOTE</small><p>${r[2]}</p></div></div>`).join('')+'</div>'+
 '<div class="nb-review-handoff"><span class="nb-review-source">Review notes</span><svg viewBox="0 0 150 24" aria-hidden="true"><path d="M0 12H142M134 4l8 8-8 8"/></svg><strong>Agree a next action</strong></div>'+
 '<div class="nb-review-decision"><p class="nb-review-decision-label">Options to agree together · no decision approved</p><div class="nb-review-branches">'+branches.map((b,i)=>`<div class="nb-review-branch" data-branch="${i}"><span>${i+1}</span><strong>${b[0]}</strong></div>`).join('')+'</div><p class="nb-review-result"></p></div>'+
 '<p class="nb-road-boundary">Example workflow only. Patricia leads the decision; app development is scoped separately.</p>';
}
const outputs={
 0:{label:'PLANNED OUTPUT · EXAMPLE WORKFLOW',title:'One invitation. Two clear ways to respond.',stages:[
  [0,'Prepare the local invitation','Choose a route below','Hineni · Somerset West','Community participation','Business support'],
  [5.04,'Separate Hineni forms','Each response reaches the right conversation','Hineni · Somerset West','I want to take part','Our business could help'],
  [9.10,'Publish the agreed invitation','Invitation → appropriate sign-up form','Hineni · Somerset West','I want to take part','Our business could help'],
  [13.28,'Begin the New Beginning website','Service page → enquiry form','New Beginning · Home services','Service and area','Contact details for a reply']
 ]},
 1:{label:'PLANNED OUTPUT · EXAMPLE WORKFLOW',title:'From an invitation to a request.',stages:[
  [0,'Prepare the first local activity','Patricia leads the activity','Hineni · First local activity','Agreed invitation','Reply or question'],
  [6.72,'Support invitations and follow-up','Invitation → reply → personal follow-up','Hineni · First local activity','Activity invitation','Follow-up after taking part'],
  [9.02,'Capture business interest','Business details → conversation with Patricia','Business support','Business contact details','Discuss a clear offer of help'],
  [13.78,'Test an appointment request','Request → Patricia checks → confirmation','New Beginning · Test request','Example preferred time','Awaiting Patricia’s confirmation']
 ]},
 3:{label:'PLANNED IMPROVEMENT · EXAMPLE WORKFLOW',title:'A question becomes a clearer page.',stages:[
  [0,'Bring review notes forward','Review → a specific improvement','Review notebook','Common question','What needs a clearer answer?'],
  [9.26,'Clarify the invitation','An unclear next step → a specific invitation','Hineni · Invitation revision','Before: Join in','After: Ask about the next local activity'],
  [11.36,'Improve the website page','A service question → a clear answer','New Beginning · Page revision','Question: Where do you work?','Add: Somerset West & surrounds'],
  [21.30,'Use questions from the survey','Question → page change → test the next step','Feedback → next revision','What did people ask?','Update the relevant page or message']
 ]},
 4:{label:'PLANNED OUTPUT · EXAMPLE WORKFLOW',title:'Extend only what Patricia can support.',stages:[
  [0,'Review the invitation approach','Review before extending the invitation','Hineni · Invitation plan','Current area: Somerset West','Next: check capacity'],
  [5.06,'Use the approach that worked','Reviewed approach → next agreed invitation','Hineni · Invitation plan','Keep the clearer invitation','Invite more people in the current area'],
  [9.48,'Consider another area','Capacity check → agree whether to expand','Hineni · Capacity gate','Is there time to support another area?','If not: stay with the current area'],
  [12.66,'Let capacity set the boundary','Example: limited time → keep one local area','Hineni · Capacity gate','Patricia confirms available time','Continue locally until capacity allows']
 ]}
};
function outputHTML(month){const d=outputs[month];return top(d.label,d.title)+`<div class="nb-road-document"><div class="nb-road-document-brand">${month===3?'PAGE REVISION':'WORKING DRAFT'}</div><p class="nb-road-document-name"></p><div class="nb-road-document-fields"><div class="nb-road-field nb-road-field-from"><small>INPUT</small><strong></strong></div><span class="nb-road-field-arrow" aria-hidden="true">→</span><div class="nb-road-field nb-road-field-to"><small>PLANNED NEXT STEP</small><strong></strong></div></div></div><div class="nb-road-output"><small>ACTION</small><strong></strong><p></p></div><p class="nb-road-boundary">Illustration of the agreed work. No invitation, enquiry or appointment is sent.</p>`;}
function ensure(month){if(state?.month===month)return;surface.innerHTML=[2,5].includes(month)?reviewHTML(month):outputHTML(month);state={month};}
function setFocus(el){surface.querySelectorAll('.nb-road-current').forEach(n=>n.classList.remove('nb-road-current'));el?.classList.add('nb-road-current');return el||surface;}
function review(month,t,reduced){
 const times=month===2?[5.5,7.66,10.78,14.34]:[4.98,6.32,3.66,8.98];
 const rows=[...surface.querySelectorAll('.nb-review-row')];
 let focus=surface;
 rows.forEach((row,i)=>{const done=t>=times[i],p=done?(reduced?1:ease((t-times[i])/.6)):0;row.classList.toggle('nb-review-ready',done);row.querySelector('.nb-review-note').style.opacity=String(done?.4+.6*p:0);row.style.setProperty('--review-progress',p);});
 const decisionAt=month===2?18.04:10.34,decision=t>=decisionAt;
 surface.classList.toggle('nb-review-deciding',decision);
 surface.querySelector('.nb-review-handoff').style.setProperty('--handoff-progress',decision?(reduced?1:ease((t-decisionAt)/.8)):0);
 let selected=-1,phrase='';
 if(month===2){if(t>=23.40){selected=2;phrase='Spoken option 3 of 3';}else if(t>=22.06){selected=1;phrase='Spoken option 2 of 3';}else if(t>=20.84){selected=0;phrase='Spoken option 1 of 3';}}
 else if(decision){selected=1;phrase='Illustrated choice if workload needs reducing';}
 surface.querySelectorAll('[data-branch]').forEach((b,i)=>b.classList.toggle('nb-review-selected',i===selected));
 const result=surface.querySelector('.nb-review-result');
 result.textContent=selected<0?'Compare the evidence before choosing.':`Next: ${branches[selected][1]}`;
 result.hidden=!decision;
 const label=surface.querySelector('.nb-review-decision-label');
 label.textContent=month===5&&t>=21.72?'Next: confirm dates around access, approvals and availability.':month===5&&decision?'Example: workload needs reducing → adjust the idea.':'Options to agree together · no decision approved';
 surface.querySelector('.nb-review-decision').hidden=!decision;
 if(decision)focus=selected<0?surface.querySelector('.nb-review-handoff'):surface.querySelector('.nb-review-decision');
 else{let recent=-1;times.forEach((at,i)=>{if(t>=at&&(recent<0||at>times[recent]))recent=i;});if(recent>=0)focus=rows[recent];}
 return setFocus(focus);
}
function output(month,t,reduced){const stages=outputs[month].stages;let index=0;stages.forEach((s,i)=>{if(t>=s[0])index=i;});const s=stages[index],document=surface.querySelector('.nb-road-document');
 const separateForms=month===0&&index<3;
 surface.querySelector('.nb-road-field-from small').textContent=separateForms?'COMMUNITY FORM':'INPUT';
 surface.querySelector('.nb-road-field-to small').textContent=separateForms?'BUSINESS FORM':'PLANNED NEXT STEP';
 surface.querySelector('.nb-road-field-arrow').textContent=separateForms?'OR':'→';
 surface.querySelector('.nb-road-field-arrow').style.transform=separateForms?'none':'';
 surface.querySelector('.nb-road-document-name').textContent=s[3];surface.querySelector('.nb-road-field-from strong').textContent=s[4];surface.querySelector('.nb-road-field-to strong').textContent=s[5];surface.querySelector('.nb-road-output strong').textContent=s[1];surface.querySelector('.nb-road-output p').textContent=s[2];
 const p=reduced?1:ease((t-s[0])/.7);document.style.transform=`translateY(${10*(1-p)}px)`;surface.dataset.outputStage=String(index);return setFocus(surface.querySelector('.nb-road-output'));
}
window.__nbRoadmapSeek=(id,time,reduced=false)=>{
 const match=/^roadmap-0([0-5])$/.exec(id||'');if(!match){window.__nbRoadmapRelease();return null;}
 const month=Number(match[1]),t=Math.max(0,Number(time)||0);
 ensure(month);root.classList.add('nb-road-active');surface.hidden=false;
 surface.dataset.month=String(month+1);surface.dataset.time=t.toFixed(3);
 const focus=[2,5].includes(month)?review(month,t,reduced):output(month,t,reduced);
 surface.dataset.focus=focus.className;return focus;
};
window.__nbRoadmapRelease=()=>{root.classList.remove('nb-road-active');surface.hidden=true;state=null;};
// Manual month browsing always returns the original, complete paragraph view.
root.querySelectorAll('[data-month]').forEach(button=>button.addEventListener('click',()=>window.__nbRoadmapRelease()));
})();
