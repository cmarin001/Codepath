// How the code editor and the consoles look and behave. One set of choices for both, kept on this device like the colour scheme.
const bench=(()=>{
 const key='codepath-bench-1'
 // name: [label, where it applies, [[value, label]…], default]
 const options={
  size:['Text size','both',[[13,'13 px'],[14,'14 px'],[16,'16 px'],[18,'18 px'],[20,'20 px'],[24,'24 px']],14],
  line:['Line spacing','both',[[1.45,'Compact'],[1.7,'Normal'],[2,'Wide']],1.7],
  colours:['Colours','both',[['auto','Automatic'],['light','Light'],['dark','Dark']],'auto'],
  keys:['Symbol keys','both',[['on','Show'],['off','Hide']],'on'],
  tab:['Indentation','ide',[[2,'2 spaces'],[4,'4 spaces']],4],
  wrap:['Long lines','ide',[['off','Scroll'],['on','Wrap']],'off'],
  numbers:['Line numbers','ide',[['on','Show'],['off','Hide']],'on'],
  pairs:['Close brackets and quotes','ide',[['on','Automatically'],['off','By hand']],'on'],
  delay:['Live run starts after','ide',[[200,'0.2 s'],[340,'0.3 s'],[800,'0.8 s'],[1500,'1.5 s']],340],
  play:['Debugger speed','ide',[[1300,'Slow'],[650,'Normal'],[250,'Fast']],650],
  prompt:['Prompt','terminal',[['full','User and folder'],['folder','Folder only'],['short','$ only']],'folder'],
  height:['Console height','terminal',[[210,'Low'],[320,'Normal'],[520,'High']],320]
 }
 const values={},allowed=(k,v)=>options[k][2].find(o=>String(o[0])===String(v))?.[0]??options[k][3]
 let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
 for(const k in options)values[k]=allowed(k,saved[k])
 const api={values,options,allowed,tools,copy,changed:null}
 function apply(){
  const root=document.documentElement,css=(k,v)=>root.style.setProperty('--bench-'+k,v)
  css('size',values.size+'px');css('line',Math.round(values.size*values.line)+'px');css('tab',values.tab);css('height',values.height+'px')
  root.dataset.bench=[values.colours,...['wrap','numbers','keys'].map(k=>k+'-'+values[k])].join(' ')
 }
 const pick=(k,v)=>`<label><span>${options[k][0]}</span><select data-bench="${k}">${options[k][2].map(([x,t])=>`<option value="${x}" ${x===v?'selected':''}>${t}</option>`).join('')}</select></label>`
 // The settings button and its panel, with only the choices that this tool uses.
 function tools(where){
  const group=w=>Object.keys(options).filter(k=>options[k][1]===w).map(k=>pick(k,values[k])).join('')
  return `<button type="button" class="benchTool" popovertarget="benchMenu" title="Settings">${icon('tune',18)}<span>Settings</span></button>
  ${document.fullscreenEnabled?`<button type="button" class="benchTool" data-bench-full title="Full screen">${icon('expand',18)}<span>Full screen</span></button>`:''}
  <div popover id="benchMenu" role="dialog" aria-label="Settings"><div class="flex between"><h3>Settings</h3><button type="button" class="benchTool" popovertarget="benchMenu" popovertargetaction="hide" aria-label="Close">${icon('close',18)}</button></div>
  <p class="small">Changes apply at once and stay on this device.</p>${group(where)}<h4>Editor and console</h4>${group('both')}<button type="button" class="outline" data-bench-reset>Default settings</button></div>`
 }
 async function copy(text,button){
  let ok=true
  try{await navigator.clipboard.writeText(text)}catch{ok=false}
  const word=button.querySelector('span'),old=word.dataset.word??=word.textContent
  word.textContent=ok?'Copied':'Not copied';word.setAttribute('role','status');button.classList.add('said')
  setTimeout(()=>{word.textContent=old;button.classList.remove('said')},1600)
 }
 function store(){try{localStorage.setItem(key,JSON.stringify(values))}catch{}apply();api.changed?.()}
 if(globalThis.document?.addEventListener){
  apply()
  document.addEventListener('change',e=>{const k=e.target.dataset?.bench;if(!options[k])return;values[k]=allowed(k,e.target.value);store()})
  document.addEventListener('click',e=>{
   if(e.target.closest('[data-bench-reset]')){for(const k in options)values[k]=options[k][3];document.querySelectorAll('select[data-bench]').forEach(s=>s.value=values[s.dataset.bench]);store()}
   if(e.target.closest('[data-bench-full]')){if(document.fullscreenElement)document.exitFullscreen();else e.target.closest('.benchFrame').requestFullscreen().catch(()=>{})}
  })
 }
 return api
})()
