// What a guest may open. Everybody may look around and try each part; an account opens the rest.
// This is the only list. An address that starts like one of these and does not match it asks for an account.
// shortcut: the rule lives in the browser, because the repository is public anyway. Move it to server.cjs if content ever becomes private.
const members=(()=>{
const T=(en,es)=>preferences.values.language==='es'?es:en
const free={
 era:/^era(-(1|w1-\d{3}|founders|founder-1|method|album))?$/,
 rift:/^rift(-(1|w1-\d{3}|method|folder|road(-\w+)?))?$/,
 motiff:/^motiff(-(1|w1-\d{3}|garden.*))?$/,
 case:/^case-(bread|bells|vans|levels(-\d+)?|level-([1-9]\d?|100))$/,
 module:/^module-(\d+|1-\d+)$/,
 ranked:/^$/,
 drill:/^drill-([1-9]\d?|100)$/,
 master:/^master(-array)?$/
}
// The eight long lessons and the first short one of each subject.
const taste=id=>visuals.list.findIndex(l=>l.id===id)<8||visuals.packs.some(p=>p.lessons[0][0]===id)
const signed=()=>!!globalThis.progressStore
function open(address){
 const h=address.replace(/^#/,''),kind=h.split('-')[0]
 return signed()||(kind==='see'?taste(h.slice(4)):!free[kind]||free[kind].test(h))
}
// Draws the invitation in place of the page and says so. The address stays, so signing in returns here.
let last
function wall(address){
 if(open(address))return false
 last=address;history.replaceState(null,'',location.pathname+location.search+'#'+address.replace(/^#/,''))
 const game=/^#?(era|rift|motiff|case)/.test(address)
 main.innerHTML='<section class="cp-empty cpWall" translate="no">'+icon('lock',28)+'<h1>'+T('Sign in to open this part','Entra para abrir esta parte')+'</h1><p>'+
 T('Without an account you can try the first part of each course and game, and your progress stays in this browser. A free account opens all the lessons and games, and keeps your progress on any device.','Sin cuenta puedes probar la primera parte de cada curso y juego, y tu progreso se queda en este navegador. Una cuenta gratis abre todas las lecciones y juegos, y guarda tu progreso en cualquier dispositivo.')+
 '</p><p class="flex wraptext"><button class="primary" onclick="members.enter()">'+T('Sign in','Entrar')+'</button><button class="outline" onclick="go('+(game?"12,'#archive'":'11')+')">'+(game?T('Back to the Archive','Volver al Archivo'):T('Back to the Roadmap','Volver al Mapa'))+'</button></p></section>'
 return true
}
// The address goes along, so the person returns to the same place.
const enter=()=>{const a=document.querySelector('#cpAccount a');if(a){a.href=a.href.split('#')[0]+location.hash;a.click()}}
const mark=address=>open(address)?'':'<span role="img" aria-label="'+T('Needs an account','Necesita una cuenta')+'">'+icon('lock',16)+'</span> '
document.querySelector('#language')?.addEventListener('change',()=>{if(main.querySelector('.cpWall'))setTimeout(()=>wall(last))})
return {open,wall,enter,mark}
})()
globalThis.members=members
