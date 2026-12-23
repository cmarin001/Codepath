// The Archive: the hub of the big game. Every game is a door. Only the SQL investigation is built, and it loads when its door is opened.
const archive=(()=>{
const key=()=>(globalThis.accountPrefix||'')+'codepath-detective-v1',store=()=>globalThis.progressStore||localStorage
const T=(en,es)=>preferences.values.language==='es'?es:en,tr=s=>{const [en,es]=String(s).split('|');return T(en,es??en)}
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const hero=()=>ranked.player().hero??5
let game=null,quest=null
const load=()=>{try{const s=JSON.parse(store().getItem(key()));return s?.cases?s:{cases:{}}}catch{return {cases:{}}}}
const save=s=>{try{store().setItem(key(),JSON.stringify(s));return true}catch{return false}}
async function show(){
 if(location.hash.startsWith('#motiff'))return adventure()
 quest?.leave()
 const id=location.hash.startsWith('#case-')?location.hash.slice(6):''
 if(!game){
  main.innerHTML='<section id="dt"><p role="status">'+T('Opening the archive…','Abriendo el archivo…')+'</p></section>'
  try{game=await import('./detective.js')}catch{main.innerHTML='<section id="dt"><p role="alert">'+T('The archive did not open. Check your connection and reload the page.','El archivo no abrió. Revisa tu conexión y recarga la página.')+'</p></section>';return}
 }
 if(page===12)game.show({root:main,id,T,tr,esc,hero:hero(),load,save})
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
 if(location.hash==='#archive'||location.hash.startsWith('#motiff')||location.hash.startsWith('#case-')){const h=location.hash;go(12,h);return true}
}
return {show,hash,open,invite,leave:()=>{game?.leave();quest?.leave()},lang:()=>{if(page===12)show()}}
})()
globalThis.archive=archive
