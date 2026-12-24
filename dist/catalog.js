// The component catalog: every shared part with the real style sheets, in every state. It reads no learner data.
import {gate} from './scenery.js'
const root=document.documentElement,main=document.querySelector('main'),ask=new URLSearchParams(location.search)
const realms=['kingdom','archive','era','rift'],themes=['light','dark']
// A state such as :hover cannot be held still, so each of those rules gets a twin with a class.
const states={':hover':'.is-hover',':active':'.is-pressed',':focus-visible':'.is-focus'}
function hold(){
 const twins=[]
 for(const sheet of document.styleSheets)for(const rule of sheet.cssRules){
  if(!rule.selectorText||!/:(hover|active|focus-visible)/.test(rule.selectorText))continue
  twins.push(rule.cssText.replace(rule.selectorText,rule.selectorText.replace(/:(hover|active|focus-visible)/g,s=>states[s])))
 }
 document.head.append(Object.assign(document.createElement('style'),{textContent:twins.join('\n')}))
}
const row=(name,rule,cells,id='')=>'<section class="ctRow" id="'+id+'"><h2>'+name+'</h2><p>'+rule+'</p><div class="ctCells">'+cells.map(([state,html])=>'<figure><div>'+html+'</div><figcaption>'+state+'</figcaption></figure>').join('')+'</div></section>'
const button=(kind,label)=>[['Default',''],['Hover','class="is-hover"'],['Focus','class="is-focus"'],['Pressed','class="is-pressed"'],['Disabled','disabled']].map(([state,extra])=>{const mark=/class="(.*)"/.exec(extra)?.[1]||'';return [state,'<button class="'+kind+' '+mark+'" '+(mark?'':extra)+'>'+label+'</button>']})
const field=(extra,mark='')=>'<input type="text" class="'+mark+'" aria-label="Name of the design" value="Town library" '+extra+'>'
const swatch=list=>list.map(([name,on])=>[name,'<span class="ctSwatch" style="background:var(--color-'+name+');color:var(--color-'+on+')">Aa</span>'])
const piece=(kind,state,name)=>'<div class="ctNode"><button class="erNode '+kind+' '+state+'">'+icon(kind==='g-data'?'layers':kind==='g-safety'?'lock':'machine',26)+'<b>'+name+'</b><small>M · 2 copies</small><span class="erUse"><i style="width:'+(state==='full'?100:state==='hot'?80:35)+'%"></i></span></button></div>'
const told=share=>key=>{const n=Math.round(share*100),level=(w,k)=>Object.fromEntries(Array.from({length:k},(_,i)=>['w'+w+'-'+String(i+1).padStart(3,'0'),{s:key.includes('quest')?1:3}]))
 return key.includes('era')||key.includes('rift')?{levels:level(1,n)}:key.includes('quest')?{levels:Object.assign({},...Array.from({length:Math.round(share*13)},(_,i)=>level(i+1,100)))}:key.includes('detective')?{cases:Object.fromEntries(Array.from({length:Math.round(share*60)},(_,i)=>['c'+i,{closed:true}]))}:null}
function draw(){
 const {realm,theme}=root.dataset,pick=(name,list,now)=>'<div class="ctPick" role="group" aria-label="'+name+'">'+list.map(v=>'<button class="'+(v===now?'primary':'outline')+'" aria-pressed="'+(v===now)+'" data-'+name+'="'+v+'">'+v+'</button>').join('')+'</div>'
 main.innerHTML='<h1>Component catalog</h1><p>These are the live style sheets of the product. The rules are in docs/design-system.md.</p>'+pick('realm',realms,realm)+pick('theme',themes,theme)+
 row('Colour','Use a surface with its text. Every pair here is checked for contrast in all realms and themes.',swatch([['surface-base','text-primary'],['surface-raised','text-secondary'],['surface-selected','text-primary'],['surface-sunken','text-secondary'],['action-primary','action-text'],['status-success-surface','status-success'],['status-warning-surface','status-warning'],['status-danger-surface','status-danger'],['status-info-surface','status-info']]))+
 row('Type','Grenze or Jersey for titles, Atkinson Hyperlegible for everything that is read.',[['Title · 3xl','<b style="font:600 var(--text-3xl)/1.15 var(--font-heading)">Build the bridge</b>'],['Section · 2xl','<b style="font:600 var(--text-2xl)/1.15 var(--font-heading)">Your next mission</b>'],['Body · md','A program is a list of instructions.'],['Support · sm','<span style="font-size:var(--text-sm);color:var(--color-text-secondary)">10 min · Easy</span>'],['Code · mono','<code style="font-family:var(--font-mono)">val total = 6 * 25L</code>']])+
 row('Primary action','One for each screen or panel: the next step.',button('primary',icon('play',16)+' Run'))+
 row('Secondary action','Any other action that matters.',button('outline','Reset'))+
 row('Choice','A button that stays down uses aria-pressed.',[['Not selected','<button class="outline" aria-pressed="false">Blocks</button>'],['Selected','<button class="primary" aria-pressed="true">Code</button>']])+
 row('Field','The label is always visible. An error says how to fix it.',[['Default',field('')],['Focus',field('','is-focus')],['Read only',field('readonly')],['Disabled',field('disabled')],['Error',field('aria-invalid="true" aria-describedby="ctE"')+'<p class="cp-error" id="ctE">Write a name of 60 letters or fewer.</p>'],['List','<select class="ctSelect" aria-label="Speed"><option>Normal</option><option>Slow</option></select>']])+
 row('Progress','Always with the numbers beside it.',[['Empty','<progress max="100" value="0"></progress> 0 / 100'],['In progress','<progress max="100" value="42"></progress> 42 / 100'],['Complete','<progress max="100" value="100"></progress> 100 / 100']])+
 row('Card','A raised surface with one border. No card inside a card.',[['Default','<article class="card pad"><h3>Variables and types</h3><p>Kotlin fundamentals · 10 min</p></article>'],['Selected','<article class="card pad" style="background:var(--color-surface-selected);border-color:var(--color-action-primary)"><h3>Variables and types</h3><p>Continue where you stopped.</p></article>'],['Not available','<article class="card pad ctOff"><h3>'+icon('lock',20)+' Null, casts and errors</h3><p>Pass Variables and types first.</p></article>']])+
 row('Notice','An icon or a word carries the meaning, never the colour alone.',[['success','Correct'],['warning','Careful'],['danger','Not yet'],['info','Good to know']].map(([k,t])=>[t,'<p class="ctNote" style="background:var(--color-status-'+k+'-surface);border-color:var(--color-status-'+k+')"><b>'+t+'.</b> The goal needs 99% of the requests.</p>']))+
 row('Waiting, empty and broken','Show the shape of the page while it loads. A failure names its cause and offers one way out.',[['Loading','<div class="cp-skeleton" role="status"><p>Opening the archive…</p><i style="--h:28px;--w:70%"></i><i style="--h:80px"></i></div>'],['Empty','<div class="cp-empty">'+icon('plan',28)+'<p>No saved designs yet.</p><button class="outline">Open the free laboratory</button></div>'],['Error','<div class="cp-empty">'+icon('review',28)+'<p>The server did not send one of the files. Your progress is safe in this browser.</p><button class="primary">Try again</button></div>'],['Offline','<p class="cp-offline" style="width:100%;margin:0">You are offline. What you do is saved in this browser.</p>']])+
 row('Piece of a system','One hue for each family, always with an icon and a name.',[['Service',piece('','','Orders')],['Data',piece('g-data','','Orders database')],['Message',piece('g-message','','Order queue')],['Protection',piece('g-safety','','Rate limit')],['Entrance',piece('g-edge','','Users')],['Selected',piece('','on','Orders')],['Busy',piece('','hot','Orders')],['Full',piece('','full','Orders')],['Down',piece('','down','Orders')]],'er')+
 row('Gate','The picture inside the arch comes from the saved record: start, halfway and restored.',['detective archive','kingdom kingdom','era era','rift rift'].flatMap(x=>{const [id,r]=x.split(' ');return [0,.5,1].map(s=>[r+' '+s*100+'%','<canvas class="ctGate" data-gate="'+id+'" data-r="'+r+'" data-s="'+s+'" role="img" aria-label="'+r+' at '+s*100+' percent"></canvas>'])}))+
 row('Icons','24 grid, one stroke, square ends. Never an emoji.',Object.keys(icons).map(name=>[name,icon(name,24)]))
 main.querySelectorAll('[data-realm],[data-theme]').forEach(b=>b.onclick=()=>{Object.assign(root.dataset,{...b.dataset});history.replaceState(null,'','?realm='+root.dataset.realm+'&theme='+root.dataset.theme);draw()})
 main.querySelectorAll('.ctGate').forEach(c=>gate(c,c.dataset.gate,c.dataset.r,told(+c.dataset.s)))
}
document.head.append(Object.assign(document.createElement('style'),{textContent:`
.ctRow{margin:var(--space-10) 0}.ctRow>p{max-width:70ch;margin:var(--space-1) 0 var(--space-4)}
.ctCells{display:flex;flex-wrap:wrap;gap:var(--space-5);align-items:flex-start}
.ctCells figure{margin:0;max-width:100%}.ctCells figcaption{margin-top:var(--space-2);font-size:var(--text-xs);color:var(--color-text-secondary)}
.ctCells .card,.ctNote,.ctCells .cp-skeleton,.ctCells .cp-empty,.ctCells .cp-offline{width:min(280px,calc(100vw - 48px))!important;box-sizing:border-box;margin:0}
.ctSwatch{display:grid;place-items:center;width:104px;height:64px;border:1px solid var(--color-border-default);font-weight:700}
.ctPick{display:flex;flex-wrap:wrap;gap:var(--space-2);margin:var(--space-3) 0}.ctNote{padding:var(--space-3);border:1px solid;border-radius:var(--radius-md)}
.ctOff{border-style:dashed!important;background:none!important;box-shadow:none!important}.ctGate{width:198px;max-width:100%;image-rendering:pixelated}
.ctNode{position:relative;width:148px;height:78px}.ctCells progress{width:200px}`}))
if(realms.includes(ask.get('realm')))root.dataset.realm=ask.get('realm')
if(themes.includes(ask.get('theme')))root.dataset.theme=ask.get('theme')
hold();draw()
