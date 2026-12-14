/* Source facts -> finished example page -> question -> review/edit.
 * Original HTML illustration. It never queries or claims results from a model.
 * id is the narration take ID; time is absolute seconds within that take.
 */
(()=>{'use strict';
 let mount,stage;
 const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>1-Math.pow(1-clamp(n),4);
 const phases=[0,40.7,50.8,64.94];
 const templates=[
  `<p class="nb-discovery-step">01 / Approved facts · example</p><dl class="nb-discovery-facts"><div data-fact="services"><dt>Services</dt><dd>Decluttering, styling and project coordination</dd></div><div data-fact="area"><dt>Area</dt><dd>Somerset West</dd></div><div data-fact="contact"><dt>Contact</dt><dd>Request a consultation through the website</dd></div></dl><div class="nb-discovery-providers" aria-label="Example AI services"><span data-provider="0">ChatGPT</span><span data-provider="1">Gemini</span><span data-provider="2">Copilot</span></div><p class="nb-discovery-next-question">Example question: home styling in Somerset West</p>`,
  `<p class="nb-discovery-step">02 / Published page · example</p><article class="nb-discovery-page"><p class="nb-discovery-page-brand">NEW BEGINNING HOLISTIC SPACES</p><h3>Home styling</h3><p>Decluttering, styling and project coordination for your home.</p><p class="nb-discovery-page-area">Serving Somerset West</p><span class="nb-discovery-action">Request a consultation ↗</span></article><p class="nb-discovery-note">Service, area and contact information in one page.</p>`,
  `<p class="nb-discovery-step">03 / Ask a local question</p><div class="nb-discovery-query">home styling in Somerset West</div><div class="nb-discovery-answer-result"><div class="nb-discovery-answer"><p class="nb-discovery-label">Illustrated answer · not a live result</p><p>New Beginning offers home styling in Somerset West. Enquire on the website.</p></div><p class="nb-discovery-note">Google and AI choose results. No position or recommendation is guaranteed.</p></div>`,
  `<p class="nb-discovery-step">04 / Review → next page improvement</p><p class="nb-discovery-check">Check: services, area, contact</p><div class="nb-discovery-edit before"><span>Page heading to review</span><strong>Home styling</strong></div><div class="nb-discovery-edit after"><span>Next edit: add the area</span><strong>Home styling in Somerset West</strong></div><p class="nb-discovery-note">Add the area to answer the local question.</p>`
 ];
 function ensure(){
  if(stage?.isConnected)return true;
  mount=document.querySelector('#scene-visibility .search-result');if(!mount)return false;
  stage=document.createElement('section');stage.className='nb-discovery-stage';stage.setAttribute('aria-label','Illustrated AI visibility work');stage.hidden=true;
  stage.innerHTML='<p class="nb-discovery-mark">New Beginning Holistic Spaces</p><p class="nb-discovery-label nb-discovery-truth">Illustrated work · not live results</p><div class="nb-discovery-body"></div><p class="nb-discovery-guarantee">Google and AI decide what appears. A position or recommendation is not guaranteed.</p>';
  mount.appendChild(stage);return true;
 }
 window.__nbDiscoveryRelease=function(){if(mount)mount.classList.remove('nb-discovery-active');if(stage)stage.hidden=true;};
 window.__nbDiscoverySeek=function(id,time,reduced){
  if(id!=='visibility-02'){window.__nbDiscoveryRelease();return null;}
  if(!ensure())return null;
  const t=Math.max(0,Number(time)||0),phase=t>=phases[3]?3:t>=phases[2]?2:t>=phases[1]?1:0;
  mount.classList.add('nb-discovery-active');stage.hidden=false;
  const body=stage.querySelector('.nb-discovery-body');
  if(stage.dataset.phase!==String(phase)){body.innerHTML=templates[phase];stage.dataset.phase=String(phase);}
  stage.classList.toggle('nb-discovery-answer-phase',phase===2);
  const p=reduced?1:ease((t-phases[phase])/.65);
  // Keep established words readable at a cold boundary; a finite entrance settles.
  body.style.opacity=String(.65+.35*p);body.style.transform=`translateY(${(1-p)*12}px)`;
  const truth=stage.querySelector('.nb-discovery-truth');truth.textContent=phase===3?'Illustrated review · not live results':'Illustrated work · not live results';
  const guarantee=stage.querySelector('.nb-discovery-guarantee');guarantee.style.background=t>=56.64&&t<64.94?'#e8dfd2':'transparent';
  if(phase===0){
   const fact=t>=8.96?'contact':t>=6.46?'area':'services';
   body.querySelectorAll('[data-fact]').forEach(row=>{row.style.borderLeftColor=row.dataset.fact===fact?'#775b2d':'transparent';});
   const providers=body.querySelector('.nb-discovery-providers');providers.style.visibility=t>=11.98?'visible':'hidden';
   const selected=t>=13.46?2:t>=13.08?1:0;
   providers.querySelectorAll('[data-provider]').forEach(el=>{el.style.borderBottomColor=Number(el.dataset.provider)===selected?'#775b2d':'transparent';});
   body.querySelector('.nb-discovery-next-question').style.visibility=t>=17.5?'visible':'hidden';
  }
  if(phase===3){const edit=body.querySelector('.after'),reveal=reduced?Number(t>=69.72):ease((t-69.72)/.7);edit.style.opacity=String(reveal);edit.style.transform=`translateY(${(1-reveal)*12}px)`;body.querySelector('.nb-discovery-note').style.visibility=t>=70.28?'visible':'hidden';}
  stage.dataset.take=id;stage.dataset.time=t.toFixed(3);
  if(phase===0)return t>=17.5?body.querySelector('.nb-discovery-next-question'):t>=11.98?body.querySelector('.nb-discovery-providers'):body.querySelector('[data-fact="'+(t>=8.96?'contact':t>=6.46?'area':'services')+'"]');
  if(phase===1)return body.querySelector('.nb-discovery-page');
  if(phase===2){stage.classList.add('nb-discovery-answer-phase');return stage.querySelector('.nb-discovery-answer-result');}
  stage.classList.remove('nb-discovery-answer-phase');
  return t>=69.72?body.querySelector('.nb-discovery-edit.after'):body.querySelector('.nb-discovery-edit.before');
 };
})();
