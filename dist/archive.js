// The Archive: the hub of the big game. Every game is a door. Only the SQL investigation is built, and it loads when its door is opened.
const archive=(()=>{
const key=()=>(globalThis.accountPrefix||'')+'codepath-detective-v1',store=()=>globalThis.progressStore||localStorage
const T=(en,es)=>preferences.values.language==='es'?es:en,tr=s=>{const [en,es]=String(s).split('|');return T(en,es??en)}
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const hero=()=>ranked.player().hero??5
let game=null
const load=()=>{try{const s=JSON.parse(store().getItem(key()));return s?.cases?s:{cases:{}}}catch{return {cases:{}}}}
const save=s=>{try{store().setItem(key(),JSON.stringify(s));return true}catch{return false}}
async function show(){
 const id=location.hash.startsWith('#case-')?location.hash.slice(6):''
 if(!game){
  main.innerHTML='<section id="dt"><p role="status">'+T('Opening the archive…','Abriendo el archivo…')+'</p></section>'
  try{game=await import('./detective.js')}catch{main.innerHTML='<section id="dt"><p role="alert">'+T('The archive did not open. Check your connection and reload the page.','El archivo no abrió. Revisa tu conexión y recarga la página.')+'</p></section>';return}
 }
 if(page===12)game.show({root:main,id,T,tr,esc,hero:hero(),load,save})
}
function hash(){
 if(location.hash==='#archive'||location.hash.startsWith('#case-')){const h=location.hash;go(12,h);return true}
}
return {show,hash,leave:()=>game?.leave(),lang:()=>{if(page===12)show()}}
})()
globalThis.archive=archive
