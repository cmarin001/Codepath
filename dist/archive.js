// The Archive: the hub of the big game. Every game is a door, and each one loads when its door is opened.
const archive=(()=>{
const key=()=>(globalThis.accountPrefix||'')+'codepath-detective-v1',store=()=>globalThis.progressStore||localStorage
const T=(en,es)=>preferences.values.language==='es'?es:en,tr=s=>{const [en,es]=String(s).split('|');return T(en,es??en)}
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const hero=()=>ranked.player().hero??5
let game=null,quest=null,era=null,rift=null
const load=()=>{try{const s=JSON.parse(store().getItem(key()));return s?.cases?s:{cases:{}}}catch{return {cases:{}}}}
const save=s=>{try{store().setItem(key(),JSON.stringify(s));return true}catch{return false}}
async function show(){
 if(location.hash.startsWith('#motiff')){era?.leave();rift?.leave();return adventure()}
 quest?.leave()
 if(isEra()){rift?.leave();return bench()?studio():design()}
 era?.leave()
 if(isRift())return fracture()
 rift?.leave()
 const id=location.hash.startsWith('#case-')?location.hash.slice(6):''
 if(!game){
  main.innerHTML='<section id="dt"><p role="status">'+T('Opening the archive…','Abriendo el archivo…')+'</p></section>'
  try{game=await import('./detective.js')}catch{main.innerHTML='<section id="dt"><p role="alert">'+T('The archive did not open. Check your connection and reload the page.','El archivo no abrió. Revisa tu conexión y recarga la página.')+'</p></section>';return}
 }
 if(page===12)game.show({root:main,id,T,tr,esc,hero:hero(),load,save})
}
// The architecture game. Its files, its styles and its words load with its door.
const isEra=()=>/^#era(-|$)/.test(location.hash)
async function design(){
 game?.leave()
 if(!era){
  main.innerHTML='<section id="er"><p role="status">'+T('Unrolling the plans…','Desplegando los planos…')+'</p></section>'
  try{
   await styles('era.css')
   era=await import('./era.js')
  }catch{main.innerHTML='<section id="er"><p role="alert">'+T('The gate did not open. Check your connection and reload the page.','La puerta no abrió. Revisa tu conexión y recarga la página.')+'</p></section>';return}
 }
 if(page!==12||!isEra())return
 const place=(globalThis.accountPrefix||'')+'codepath-era-v1',read=k=>{try{return JSON.parse(store().getItem(k))}catch{return null}}
 era.show({root:main,T,tr,esc,hero:hero(),load:()=>read(place),save:v=>{try{store().setItem(place,JSON.stringify(v));return true}catch{return false}},hub:()=>go(12,'#archive'),
  missions:()=>missions.map(m=>({title:localeText(m.title),topic:localeText(m.topic)})),old:()=>read((globalThis.accountPrefix||'')+'codepath-design-v1')||{},
  founding:i=>{location.hash=Number.isInteger(i)?'#era-founder-'+(i+1):'#era-'+i}})
}
// The ten founding missions and the two laboratories are rooms of the same gate.
const bench=()=>/^#era-(?:founder-([1-9]|10)|(flow|messages))$/.exec(location.hash)
function studio(){
 game?.leave();era?.leave();const [,n,lab]=bench()
 document.querySelector('#eraBack')?.remove();main.insertAdjacentHTML('beforebegin','<p id="eraBack" translate="no"><button class="outline" onclick="go(12,\'#era-founders\')">← '+T('Designing the New Era','Diseñar la nueva era')+'</button></p>')
 if(lab)campaign[lab]();else campaign.open(n-1)
}
// The security game. It borrows the board styles of the architecture game.
const isRift=()=>/^#rift(-|$)/.test(location.hash)
const styles=href=>document.querySelector('link[href="'+href+'"]')?null:new Promise((ok,no)=>{const l=Object.assign(document.createElement('link'),{rel:'stylesheet',href,onload:ok,onerror:()=>{l.remove();no()}});document.head.append(l)})
async function fracture(){
 game?.leave()
 if(!rift){
  main.innerHTML='<section id="er"><p role="status">'+T('Crossing the crack…','Cruzando la grieta…')+'</p></section>'
  try{await styles('era.css');await styles('rift.css');rift=await import('./rift.js')}catch{main.innerHTML='<section id="er"><p role="alert">'+T('The gate did not open. Check your connection and reload the page.','La puerta no abrió. Revisa tu conexión y recarga la página.')+'</p></section>';return}
 }
 if(page!==12||!isRift())return
 const place=(globalThis.accountPrefix||'')+'codepath-rift-v1'
 rift.show({root:main,T,tr,esc,hero:hero(),load:()=>{try{return JSON.parse(store().getItem(place))}catch{return null}},save:v=>{try{store().setItem(place,JSON.stringify(v));return true}catch{return false}},hub:()=>go(12,'#archive')})
}
// The first world opens with the lessons on logic and control flow, passed and not only read.
const open=()=>journey.proven('logic')||['truth','flow'].every(l=>roadmap.evidence()('n:'+l).passed)
async function adventure(){
 game?.leave()
 if(!quest){
  main.innerHTML='<section id="qs"><p role="status">'+T('Opening MOTIFF…','Abriendo MOTIFF…')+'</p></section>'
  try{quest=await import('./quest.js')}catch{main.innerHTML='<section id="qs"><p role="alert">'+T('The adventure did not open. Check your connection and reload the page.','La aventura no abrió. Revisa tu conexión y recarga la página.')+'</p></section>';return}
 }
 if(page===12&&location.hash.startsWith('#motiff'))quest.show({root:main,hub:()=>go(12,'#archive')})
}
const invite=()=>open()?'<div class="rmQuest"><b>'+T('Your companion needs your help. Put your programming knowledge into action.','Tu compañero necesita tu ayuda. Pon en práctica lo que sabes de programación.')+'</b> <button class="primary" onclick="go(12,\'#motiff\')">'+T('Enter MOTIFF','Entrar a MOTIFF')+' →</button></div>':''
function hash(){
 if(location.hash==='#archive'||location.hash.startsWith('#motiff')||isEra()||isRift()||location.hash.startsWith('#case-')){const h=location.hash;go(12,h);return true}
}
return {show,hash,open,invite,leave:()=>{game?.leave();quest?.leave();era?.leave();rift?.leave()},lang:()=>{if(page===12)show()}}
})()
globalThis.archive=archive
