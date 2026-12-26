// The Coding Adventure: worlds, levels and the player that shows a program running. Rules live in the other quest files.
import {api,languages,parse,print,toBlocks,tokens,nameIn} from './quest-lang.js'
import {missing,record,trial,stars} from './quest-check.js'
import {bands,byId,concepts,demo,families,levelsOf,playable,proofs,worlds} from './quest-levels.js'
import {amounts,bandNames,both,parts,extra,facts,notes,problems,advice} from './quest-text.js'
import * as R from './quest-state.js'
import {plan} from './quest-plan.js'
import {board} from './quest-board.js'
import {blocks} from './quest-blocks.js'
import {foes,foe,boss,place,face} from './quest-foes.js'
import {reasons} from './quest-trial.js'
import * as garden from './garden-levels.js'
import {board as stage} from './garden3d.js'
import {film,captions} from './garden-film.js'
let x,s,L,view=null,player=null,parsed=null
const key=()=>(globalThis.accountPrefix||'')+'codepath-quest-v1',store=()=>globalThis.progressStore||localStorage
const T=(en,es)=>preferences.values.language==='es'?es:en,es=()=>preferences.values.language==='es'
const hero=()=>s.hero??([4,5].includes(ranked.player().hero)?ranked.player().hero:4),heroName=()=>hero()===4?'Mango':'Limón'
const tr=t=>{const p=both(t);return (es()?p[1]??p[0]:p[0]).replaceAll('{hero}',heroName())}
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),e=t=>esc(tr(t))
const $=q=>x.root.querySelector(q),load=()=>{let v;try{v=JSON.parse(store().getItem(key()))}catch{}return R.clean(v)}
let saved=true
const save=()=>{try{store().setItem(key(),JSON.stringify(s));saved=true}catch{saved=false}}
// A lesson counts when it was passed, or when a module that contains it was shown by assessment. Java and Rust also teach variables and functions.
const know=u=>roadmap.evidence()(u).passed||curriculum.modules.some(m=>journey.proven(m.id)&&(curriculum.units(m).includes(u)||u[0]==='l'&&+u.slice(2)<4&&['java','rust'].includes(m.id)))
const link=(h,text,cls='outline')=>'<button class="'+cls+'" data-go="'+h+'">'+text+'</button>'
const starRow=r=>'<span class="qsStars" aria-label="'+R.marks(r)+' / 3">'+[1,2,4].map(b=>'<i class="'+(r&&r.s&b?'on':'')+'">★</i>').join('')+'</span>'

export function show(ctx){
 leave();x=ctx;s=load()
 if(members.wall(location.hash))return
 if(location.hash.startsWith('#motiff-garden'))return moonlit(location.hash.slice(15))
 const h=location.hash.slice(1).replace(/^motiff-?/,''),l=/^w\d+-\d{3}$/.test(h)&&byId(h)
 L=null
 if(l){if(R.open(s,l,know))return level(l);return closed(l)}
 if(/^\d+$/.test(h)&&worlds[h-1])return land(+h)
 map()
}
export function leave(){garden.exit();player?.stop();player=null;view?.stop?.();view=null;for(const b of extras.splice(0))b.stop()}
const extras=[]
// The world a level belongs to. The garden stands beside them.
const realm=l=>l.garden?garden.home:worlds[l.world-1],back=l=>l.garden?'garden':l.world
const go=h=>{history.pushState(null,'',location.pathname+location.search+'#motiff'+(h?'-'+h:''));show(x);scrollTo(0,0)}
function frame(body,cls=''){x.root.innerHTML='<section id="qs" translate="no" class="'+cls+'">'+body+'</section>';$('#qs').addEventListener('click',ev=>{const b=ev.target.closest('[data-go],[data-lesson],[data-hero]');if(!b)return;if(b.dataset.go!==undefined)go(b.dataset.go);if(b.dataset.lesson)roadmap.openUnit(b.dataset.lesson);if(b.dataset.hero){s.hero=+b.dataset.hero;save();const keep=L&&view?.state();show(x);if(keep)view?.restore(keep)}})}
const heroes=()=>'<div class="qsHeroes" role="group" aria-label="'+T('Companion','Compañero')+'">'+[4,5].map(h=>'<button data-hero="'+h+'" aria-pressed="'+(hero()===h)+'"><img src="pet-'+(h===4?'mango':'limon')+'.webp" alt=""> '+(h===4?T('King Mango','Rey Mango'):T('Grandmaster Limón','Gran maestro Limón'))+'</button>').join('')+'</div>'

// A painted place with the villain that guards it. The words sit on the dark side of the picture.
const scene=(n,f,words,friend='')=>'<div class="qsScene'+(f.big?' big':'')+'"><img class="qsPlace" src="'+place(n)+'" alt="">'+friend+'<img class="qsFoe" src="'+f.src+'" alt="'+e(f.name)+'"><div class="qsTitle">'+words+'<p class="qsTaunt"><b>'+e(f.name)+':</b> <span>'+e(f.say[0])+'</span></p></div></div>'

// ---- the worlds
function map(){
 const total=playable*100,done=worlds.reduce((n,_,i)=>n+(i<playable?R.count(s,i+1):0),0),review=Object.keys(s.concepts).filter(c=>s.concepts[c].review),shown=Object.keys(concepts).filter(c=>R.mastered(s,c))
 frame('<nav class="qsTop"><button class="outline" data-hub>← '+T('Archive','Archivo')+'</button></nav><p class="qsKick">MOTIFF</p><h1>'+T('The Coding Adventure','La aventura del código')+'</h1><p class="qsLead">'+T('Write programs and '+heroName()+' follows them, step by step. What you learn on the roadmap becomes something you can do here.','Escribe programas y '+heroName()+' los sigue, paso a paso. Lo que aprendes en el mapa se vuelve algo que puedes hacer aquí.')+'</p>'+heroes()+
 '<p><b>'+done+' / '+total+'</b> '+T('levels solved','niveles resueltos')+(shown.length?' · '+shown.length+' '+T('ideas shown in practice','ideas demostradas en la práctica'):'')+'</p>'+
 '<button class="gdCard" data-go="garden"><img src="'+film.poster+'" alt=""><span><b>'+e(garden.home.name)+'</b><small>'+T('An animated short and three missions. ','Un corto animado y tres misiones. ')+e(garden.home.learn)+'</small></span></button>'+
 (review.length?'<div class="qsNote"><b>'+T('Worth another look','Vale la pena repasar')+'</b><p>'+review.map(c=>e(concepts[c][0])).join(' · ')+'</p></div>':'')+
 '<ol class="qsWorlds">'+worlds.map((w,i)=>{const r=R.world(s,i+1,know),n=r.built?R.count(s,i+1):0
  return '<li class="'+(r.open?'open':r.built?'shut':'later')+' '+(w.id||'')+'"><'+(r.built?'button data-go="'+(i+1)+'"':'div')+'><span class="qsView"><img loading="lazy" src="'+place(i+1)+'" alt=""><img loading="lazy" class="qsFoe" src="'+face(i+1,true)+'" alt=""><span class="qsNum">'+(i+1)+'</span></span><span><b>'+e(w.name)+'</b><small>'+e(w.learn)+'</small><small class="qsGuard">'+T('Guarded by ','Lo guarda: ')+e(foes[i].boss[0])+'</small></span><em>'+(r.open?members.mark('motiff-'+(i+1))+n+' / 100':r.built?icon('lock',16)+' '+T('Locked','Cerrado'):T('Not built yet','Aún sin construir'))+'</em></'+(r.built?'button':'div')+'></li>'}).join('')+'</ol>')
 $('[data-hub]').onclick=()=>x.hub()
}
// ---- the garden: a short film and three missions. Each one opens the next.
function moonlit(n){
 garden.enter()
 const all=garden.levels(),solved=l=>!!s.levels[l.id]?.s,open=l=>l.n===1||solved(all[l.n-2])||solved(l),l=all[n-1]
 if(l&&open(l))return level(l)
 const next=all.find(l=>open(l)&&!solved(l)),es_=es()?'es':'en'
 frame('<nav class="qsTop">'+link('','← '+T('Worlds','Mundos'))+'</nav><p class="qsKick">MOTIFF</p><h1>'+e(garden.home.name)+'</h1><p class="qsLead">'+e(garden.home.learn)+'</p>'+
 '<figure class="gdFilm"><video id="gdVideo" preload="none" playsinline poster="'+film.poster+'" aria-label="'+T('Opening film, about a minute. The captions tell the story.','Película de apertura, cerca de un minuto. Los subtítulos cuentan la historia.')+'"></video><button class="gdPlay" id="gdPlay"><b aria-hidden="true">▶</b> '+T('Watch “The Sixth Note”','Ver «La sexta nota»')+'</button><p id="gdSay" aria-live="polite"></p></figure>'+
 '<p class="qsRow">'+(next?link('garden-'+next.n,(all.some(solved)?T('Continue','Continuar'):T('Enter the garden','Entrar al jardín'))+' →','primary'):'<b>'+T('The mouse has a new friend. Every mission is solved.','El ratón tiene un nuevo amigo. Todas las misiones están resueltas.')+'</b>')+'</p>'+heroes()+
 '<ol class="qsWorlds">'+all.map(l=>'<li class="'+(open(l)?'open':'shut')+'"><button data-go="garden-'+l.n+'" '+(open(l)?'':'disabled')+'><span class="qsNum">'+l.n+'</span><span><b>'+e(title(l))+'</b><small>'+e(families[l.family][1])+'</small></span><em>'+(open(l)?starRow(s.levels[l.id]):icon('lock',16)+' '+T('Solve the one before','Resuelve la anterior'))+'</em></button></li>').join('')+'</ol>','garden')
 // The film is one small file. Loading it whole means it plays from any server.
 const v=$('#gdVideo'),say=$('#gdSay');let url
 // The browser disables its own play button while a video has no source, so the first start has a button of ours.
 $('#gdPlay').onclick=async ev=>{const b=ev.currentTarget;b.disabled=true;say.textContent=T('Loading the film…','Cargando la película…');try{const r=await fetch(film.src);if(!r.ok)throw 0;url=URL.createObjectURL(await r.blob());if(!v.isConnected)return URL.revokeObjectURL(url);v.src=url;v.controls=true;say.textContent='';say.className='gdRead';b.hidden=true;if(!v.textTracks.length){const track=v.addTextTrack('subtitles',T('English','Español'),es_);for(const c of captions)track.addCue(new VTTCue(c.from,c.to,c[es_]));track.mode='showing'}v.focus();await v.play()}catch{b.disabled=false;if(!url)say.textContent=T('The film could not be loaded. The garden is open anyway.','No se pudo cargar la película. El jardín está abierto de todos modos.')}}
 // The words are on the picture, also in full screen. Screen readers get the same words from the paragraph.
 v.ontimeupdate=()=>{const c=captions.find(c=>v.currentTime>=c.from&&v.currentTime<c.to),t=c?c[es_]:'';if(say.textContent!==t)say.textContent=t}
 extras.push({stop(){v.pause();if(url)URL.revokeObjectURL(url)}})
}
const needs=r=>(r.need.length?'<p>'+T('To enter, pass these lessons. Reading them is not enough: each one ends with its own exercises.','Para entrar, supera estas lecciones. Leerlas no basta: cada una termina con sus ejercicios.')+'</p><p class="qsRow">'+r.need.map(l=>'<button class="primary" data-lesson="'+l+'">'+esc(journey.tr(roadmap.unitName(l)))+' →</button>').join('')+'</p>':'')+(r.before?'<p>'+T('Solve '+r.before+' more levels of the previous world.','Resuelve '+r.before+' niveles más del mundo anterior.')+'</p>':'')
function closed(l){frame('<nav class="qsTop">'+link(l.world,'← '+e(worlds[l.world-1].name))+'</nav><h1>'+icon('lock',28)+' '+T('Not open yet','Todavía cerrado')+'</h1>'+(needs(R.world(s,l.world,know))||'<p>'+T('Solve more levels of the earlier groups first.','Resuelve primero más niveles de los grupos anteriores.')+'</p>'))}
function land(n){
 const w=worlds[n-1],r=R.world(s,n,know)
 if(!r.built)return map()
 const all=levelsOf(n),next=all.find(l=>!s.levels[l.id]?.s&&R.open(s,l,know))
 frame('<nav class="qsTop">'+link('','← '+T('Worlds','Mundos'))+'</nav>'+scene(n,{big:true,name:foes[n-1].boss[0],say:foes[n-1].boss.slice(1),src:face(n,true)},'<p class="qsKick">'+T('World','Mundo')+' '+n+'</p><h1>'+e(w.name)+'</h1><p class="qsLead">'+e(w.learn)+'</p>')+
 (r.open?'<p class="qsRow">'+(next?link(next.id,(R.count(s,n)?T('Continue','Continuar'):T('Start','Empezar'))+' · '+next.n+' →','primary'):'<b>'+T('Every open level is solved.','Todos los niveles abiertos están resueltos.')+'</b>')+'</p>':'<div class="qsNote"><b>'+icon('lock',16)+' '+T('This world is still closed','Este mundo sigue cerrado')+'</b>'+needs(r)+'</div>')+
 bands.map((_,b)=>{const [from,to]=R.range(b),left=r.open?R.band(s,n,b):1
  return '<section class="qsBand"><h2>'+e(bandNames[b])+' <small>'+from+'–'+to+'</small></h2>'+(r.open&&left?'<p class="qsSmall">'+icon('lock',16)+' '+T('Opens after '+left+' more solved above.','Se abre con '+left+' más resueltos arriba.')+'</p>':'')+'<ol class="qsLevels">'+all.slice(from-1,to).map(l=>{const k=s.levels[l.id];return '<li><button data-go="'+l.id+'" '+(left?'disabled':'')+' class="'+(k?.s?'done':'')+(boss(l)?' boss':'')+'" title="'+e(title(l))+'" aria-label="'+l.n+'. '+e(title(l))+(boss(l)?' · '+e(foes[n-1].boss[0]):'')+'">'+(boss(l)?'<img loading="lazy" src="'+face(n,true)+'" alt="">':'')+'<b>'+l.n+'</b>'+(l.concept?'<i class="qsNew" title="'+T('New idea','Idea nueva')+'">●</i>':'')+starRow(k)+'</button></li>'}).join('')+'</ol></section>'}).join('')+
 '<p class="qsSmall"><i class="qsNew">●</i> '+T('teaches a new idea','enseña una idea nueva')+' · ★ '+T('works','funciona')+' · ★ '+T('no wasted actions','sin acciones de sobra')+' · ★ '+T('nothing said twice','nada dicho dos veces')+'</p>','w'+n)
}

// ---- the words of a level
const title=l=>{const t=families[l.family][0];return t[l.n%t.length]}
const said=c=>c.k==='ask'?tr(facts[c.name][0]):c.k==='not'?tr(facts[c.a.name][1]):said(c.a)+(c.op==='&&'?T(' and ',' y '):T(', or else ',', o bien '))+said(c.b)
function mission(l){
 const out=[l.repair?tr(extra.repair):'',tr(families[l.family][1])]
 if(l.rule)out.push(tr(extra.rule).replace('{x}',said(l.rule)))
 for(const [k,v] of l.notes||[])out.push(tr(notes[k]).replace('{x}',()=>amounts[k+':'+v]?tr(amounts[k+':'+v]):v))
 if(l.fn)out.push(tr(extra['fn'+l.fn]))
 for(const n of l.need||[])out.push(tr(extra['need-'+n]))
 out.push(...l.parts.map(p=>tr(parts[p])));if(l.places[0].order)out.push(tr(extra.sign).replace('{x}',[...l.places[0].order.toUpperCase()].join(', ')))
 if(l.code){const asks=l.allow.filter(a=>api[a][0]!=='do').map(a=>nameIn(a,s.lang)+'()');out.push(asks.length?tr(extra.only).replace('{x}',asks.join(', ')):tr(extra.none))}
 else if(l.ban.length)out.push(T('turnLeft is not available.','turnLeft no está disponible.'))
 if(l.places[0].time)out.push(tr(extra.time));else if(l.need?.includes('team'))out.push(tr(extra.orders))
 if(l.budget)out.push(T('Energy: '+l.budget+' actions.','Energía: '+l.budget+' acciones.'))
 if(l.places.length>1)out.push(T('The same program must work on all '+l.places.length+' maps.','El mismo programa debe funcionar en los '+l.places.length+' mapas.'))
 return out.filter(Boolean)
}
// The first square where the good program does something other than walking, or where the broken one leaves the plan.
function focus(l,at){
 const good=record(l.places[at],l.ref),spot=ev=>{const s=ev.world.state,p=ev.who&&s.friend||s;return [p.x,p.y]}
 if(l.start){const bad=record(l.places[at],l.start),i=good.events.findIndex((v,k)=>bad.events[k]?.name!==v.name||bad.events[k]?.value!==v.value);return spot(good.events[Math.max(0,i-1)]||good.events[0])}
 return spot(good.events.find(v=>v.name!=='moveForward'&&(!l.code||v.k==='act'||v.k==='ask'))||good.events[0])
}
const colour=(code,lang)=>tokens(code,lang).map(t=>{const c={note:'c',str:'s',num:'n',key:'k',bad:'x'}[t.k]||(t.k==='id'&&(t.t==='cat'||t.t==='friend'?'o':Object.keys(api).some(a=>nameIn(a,lang)===t.t)?'f':''));return c?'<i class="'+c+'">'+esc(t.t)+'</i>':esc(t.t)}).join('')
let sound
function beep(f,ms=70){if(!s.sound)return;try{sound??=new AudioContext();const o=sound.createOscillator(),g=sound.createGain();o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(.06,sound.currentTime);g.gain.exponentialRampToValueAtTime(.001,sound.currentTime+ms/1000);o.connect(g).connect(sound.destination);o.start();o.stop(sound.currentTime+ms/1000)}catch{}}

// The numbers of the boards as text, because the animal may stand on them.
const boards=p=>Object.values(p.signs||{}).filter(Array.isArray).map((v,i,all)=>'<span>'+icon('folder',16)+' '+T('Board','Tablero')+(all.length>1?' '+(i+1):'')+': <b>'+v.join(', ')+'</b></span>').join('')

// ---- a new idea: what, why, an example, and a prediction before seeing it run
function teach(id,done){
 const c=concepts[id],place=demo(c[3],c[5]),tree=parse(c[4],'kotlin'),r=record(place,tree),end=r.world.state,code=print(tree,s.lang).text
 const path=[];for(const v of [{world:r.first},...r.events]){const q=[v.world.state.x,v.world.state.y];if(!path.some(p=>p+''===q+''))path.push(q)}
 for(const [y,row] of place.rows.entries())for(const [cx,ch] of [...row].entries())if(!'#~'.includes(ch)&&!path.some(p=>p+''===cx+','+y))path.push([cx,y])
 const answer=[end.x,end.y]+'',spots=[...path.filter(p=>p+''!==answer).slice(-2),path.find(p=>p+''===answer)].sort((a,b)=>a[0]-b[0]||a[1]-b[1])
 $('#qs').insertAdjacentHTML('beforeend','<div class="qsTeach" role="dialog" aria-modal="true" aria-labelledby="qsTeachT"><div><p class="qsKick">'+T('New idea','Idea nueva')+'</p><h2 id="qsTeachT">'+e(c[0])+'</h2><p>'+e(c[1])+'</p><p><b>'+T('Why it matters. ','Por qué importa. ')+'</b>'+e(c[2])+'</p><div class="qsDemo"><pre>'+colour(code,s.lang)+'</pre><div><div class="qsSky">'+boards(place)+'</div><div id="qsDemo"></div></div></div><p id="qsAsk"><b>'+T('Predict: where does '+heroName()+' stop?','Predice: ¿dónde se detiene '+heroName()+'?')+'</b></p><div class="qsRow" id="qsPick">'+spots.map((_,i)=>'<button class="outline" data-i="'+i+'">'+'ABC'[i]+'</button>').join('')+'</div><p class="qsRow"><button class="'+(s.seen[id]?'primary':'outline')+'" id="qsTeachGo">'+(s.seen[id]?T('Back to the level','Volver al nivel'):T('Skip','Saltar'))+'</button></p></div></div>')
 const box=$('.qsTeach'),b=board($('#qsDemo'),{who:hero()===4?'mango':'limon',es:es(),theme:0,small:true});extras.push(b);b.draw(r.first,{spots})
 let timer;const close=()=>{clearInterval(timer);b.stop();box.remove();s.seen[id]=1;save();done()}
 $('#qsTeachGo').onclick=close;box.onkeydown=ev=>{if(ev.key==='Escape')close();if(ev.key==='Tab'){const f=[...box.querySelectorAll('button')],i=f.indexOf(document.activeElement);if(ev.shiftKey?i<=0:i===f.length-1){ev.preventDefault();f.at(ev.shiftKey?-1:0).focus()}}}
 $('#qsPick').onclick=ev=>{const k=ev.target.closest('button');if(!k)return;const right=spots[k.dataset.i]+''===answer;$('#qsPick').remove();let i=0
  $('#qsAsk').innerHTML='<b>'+(right?T('Yes. Watch it run.','Sí. Mira cómo se ejecuta.'):T('Not there. Watch each step.','Ahí no. Mira cada paso.'))+'</b>'
  timer=setInterval(()=>{const v=r.events[i++];if(!v){clearInterval(timer);b.draw(r.world,{spots,pose:'idle'});$('#qsAsk').innerHTML+=' '+T('It stops at ','Se detiene en ')+'<b>'+'ABC'[spots.findIndex(p=>p+''===answer)]+'</b>.';return}b.draw(v.world,{spots,ms:350,pose:v.name,who:v.who})},500)
  $('#qsTeachGo').className='primary';$('#qsTeachGo').textContent=T('Try it yourself','Ahora tú')+' →';$('#qsTeachGo').focus()}
 $('#qsPick button').focus({preventScroll:true})
}

// Where the roadmap explains the idea of a level from world 7 on.
const lesson=l=>['','','','','','','l:4','l:9','l:11','l:7','l:20','l:14','l:13','l:7'][l.world-1].replace(/.*/,u=>({set:'l:5',map:'l:5',stack:'l:6',face:'l:10',many:'l:10',compose2:'l:10',hof:'l:12',lamvalue:'l:12',observer:'l:21',lock:'l:18',atomic:'l:18',deadlock:'l:19',await:'l:15'})[l.concepts.find(c=>['set','map','stack','face','many','compose2','hof','lamvalue','observer','deadlock','lock','atomic','await'].includes(c))]||u)
// Words that follow a dot, by world. The first ones appear as buttons while the learner writes.
const after={kotlin:[['size','add','removeAt','contains','containsKey','getOrDefault','isEmpty','isNotEmpty','remove'],['filter','map','sum','count','any','all','none','fold','maxOrNull','minOrNull']],java:[['size','get','add','remove','contains','containsKey','getOrDefault','put','isEmpty'],['stream','filter','map','mapToInt','toList','sum','count','anyMatch','allMatch','noneMatch','reduce']],rust:[['len','push','remove','contains','contains_key','get','insert','is_empty','unwrap_or'],['iter','copied','filter','map','collect','sum','count','any','all','fold']]}

// What tasks use, after a dot. And the shapes of the last two worlds: written once in Kotlin, printed in the language of the learner.
const teamwork={kotlin:['addAndGet','get','set','withLock','send','receive','await','join'],java:['submit','get','addAndGet','set','put','take'],rust:['spawn','join','unwrap','fetch_add','load','store','lock','send','recv']}
const opens='runBlocking(Dispatchers.Default) {\n    launch {\n        ',kits=[
 [l=>l.allow.includes('readList'),()=>'val numbers = cat.readList()'],[()=>1,()=>'var n = 0'],[()=>1,()=>'val list = mutableListOf<Int>()\nfor (n in list) {\n    println(n)\n}'],
 [l=>l.need?.includes('team'),l=>opens+(l.places[0].friend?'friend.moveForward()':'println(1)')+'\n    }\n    cat.moveForward()\n}'],
 [l=>l.concepts.includes('await'),()=>'runBlocking(Dispatchers.Default) {\n    val a = async { 2 * 3 }\n    val n = a.await()\n    println(n)\n}'],
 [l=>l.concepts.includes('join')||l.family==='handoff',()=>'runBlocking(Dispatchers.Default) {\n    val job = launch {\n        friend.moveForward()\n    }\n    job.join()\n}'],
 [l=>l.need?.includes('count')||l.concepts.includes('atomic'),()=>'val total = AtomicInteger(0)\n'+opens+'total.addAndGet(1)\n    }\n}\nval n = total.get()'],
 [l=>l.need?.includes('lock'),()=>'val door = Mutex()\n'+opens+'door.withLock {\n            println(1)\n        }\n    }\n}'],
 [l=>l.need?.includes('mail'),()=>'val mail = Channel<Int>(Channel.UNLIMITED)\n'+opens+'mail.send(1)\n    }\n    val n = mail.receive()\n    println(n)\n}'],
 [l=>l.need?.includes('lam'),()=>'val numbers = listOf(1, 2)\nval some = numbers.filter { n -> n > 1 }'],
 [l=>l.concepts.includes('set'),()=>'val seen = mutableSetOf<Int>()'],
 [l=>l.need?.includes('face'),()=>'interface Rule {\n    fun apply(n: Int): Int\n}\n\nclass Twice : Rule {\n    override fun apply(n: Int): Int = n * 2\n}'],
 [l=>l.need?.includes('class'),()=>'class Purse {\n    private var coins = 0\n\n    fun add(n: Int) {\n        coins += n\n    }\n}'],
 [l=>l.fn||l.need?.includes('recur')||l.concepts.includes('await')||l.world>12,()=>'fun find(n: Int): Int {\n    if (n == 0) {\n        return 0\n    }\n    return 1 + find(n - 1)\n}']]
export const kit=(l,lang)=>kits.filter(k=>k[0](l)).map(k=>print(parse(k[1](l),'kotlin'),lang).text)

// ---- one level
function level(l){
 L=l;const w=realm(l),mem=s.levels[l.id],drafts=s.code[l.id]??={}
 const fresh=()=>l.start?JSON.parse(JSON.stringify(l.start)):[]
 let tree=fresh(),text='',at=0,rec=null,pos=-1,timer=0,playing=false,hints=0,editor=null,breaks=new Set(),judged=false,spot=null,lines=[],order=0
 const lang=()=>s.lang,mode=()=>l.code?'code':s.mode
 if(drafts[lang()]!==undefined){text=drafts[lang()];try{const t=toBlocks(parse(text,lang()));if(t)tree=t;else if(!l.code)s.mode='code'}catch{if(!l.code)s.mode='code'}}
 else text=print(tree,lang()).text
 const missionText=()=>'<h2>'+T('Your mission','Tu misión')+'</h2>'+mission(l).map(m=>'<p>'+esc(m)+'</p>').join('')+'<p class="qsSmall">'+T('You practise: ','Practicas: ')+l.concepts.map(c=>'<button class="qsIdea" data-idea="'+c+'">'+e(concepts[c][0])+'</button>').join(' ')+'</p>'
 const said=w.say[hero()],voice=said[l.n%said.length],rival=l.garden?null:foe(l),pal='pet-'+(hero()===4?'mango':'limon')+'.webp',heading='<h1>'+l.n+'. '+e(title(l))+'</h1>'
 frame('<nav class="qsTop">'+link(back(l),'← '+e(w.name))+'<span>'+(l.garden?l.n+' / 3':e(bandNames[l.band])+' · '+l.n+' / 100')+' · ≈ '+l.minutes+' min</span>'+starRow(mem)+'<button class="outline" id="qsSound" aria-pressed="'+!!s.sound+'">'+(s.sound?'🔊':'🔇')+' '+T('Sound','Sonido')+'</button></nav>'+
 (rival?scene(l.world,rival,(rival.big?'<p class="qsKick">'+T('Boss level','Nivel del jefe')+'</p>':'')+heading,'<img class="qsPal" src="'+pal+'" alt="">'):heading)+'<div class="qsGame"><div class="qsLeft"><div class="qsMaps" id="qsMaps"></div><div id="qsSky" class="qsSky"></div><div id="qsBoard"></div><p class="qsNow" id="qsNow" role="status"></p>'+
 '<div class="qsPlay"><button class="primary" id="qsRun">▶ '+T('Run','Ejecutar')+'</button><button class="outline" id="qsStep">'+T('One step','Un paso')+' →</button><button class="outline" id="qsBack" aria-label="'+T('One step back','Un paso atrás')+'">←</button><button class="outline" id="qsAgain">⟲ '+T('Restart','Reiniciar')+'</button><label>'+T('Speed','Velocidad')+' <select id="qsSpeed">'+[[.5,T('slow','lenta')],[1,'normal'],[2.5,T('fast','rápida')],[8,T('very fast','muy rápida')]].map(([v,n])=>'<option value="'+v+'" '+(s.speed==v?'selected':'')+'>'+n+'</option>').join('')+'</select></label></div>'+
 '<label class="qsTime">'+T('Timeline','Línea de tiempo')+' <input type="range" id="qsTime" min="0" max="0" value="0" disabled><span id="qsCount"></span></label><div id="qsWatch"></div><div id="qsOut" aria-live="polite"></div></div>'+
 '<div class="qsRight"><div class="qsSay"><img src="'+pal+'" alt=""><p>'+e(voice)+'</p></div><div class="qsMission">'+missionText()+'</div>'+
 '<div class="qsModes" role="group" aria-label="'+T('Editor','Editor')+'">'+(l.code?'<b>'+T('From this world on you write code.','Desde este mundo escribes código.')+'</b>':[['blocks',T('Blocks','Bloques')],['both',T('Blocks and code','Bloques y código')],['code',T('Code','Código')]].map(([m,n])=>'<button data-mode="'+m+'" aria-pressed="'+(s.mode===m)+'">'+n+'</button>').join(''))+'<label>'+T('Language','Lenguaje')+' <select id="qsLang">'+Object.entries(languages).map(([k,n])=>'<option value="'+k+'" '+(k===lang()?'selected':'')+'>'+n+'</option>').join('')+'</select></label></div>'+
 '<div id="qsEdit"></div><div class="qsHints"><h2>'+T('Hints','Pistas')+'</h2><div id="qsHints"></div><button class="outline" id="qsHint"></button></div></div></div>',l.garden?'garden':'w'+l.world)
 const world=()=>rec?pos<0?rec.first:rec.events[pos].world:record(l.places[at],[]).first
 const b=(l.garden?stage:board)($('#qsBoard'),{who:hero()===4?'mango':'limon',es:es()})
 const keep=()=>{drafts[lang()]=text.slice(0,8000);save()}
 const edited=()=>{halt();rec=null;pos=-1;order=0;judged=false;keep();paint();$('#qsOut').innerHTML=''}
 const halt=()=>{clearTimeout(timer);playing=false;$('#qsRun').innerHTML='▶ '+T('Run','Ejecutar')}

 function maps(){
  $('#qsMaps').innerHTML=l.places.length>1?'<span>'+T('Map','Mapa')+'</span>'+l.places.map((_,i)=>'<button data-map="'+i+'" aria-pressed="'+(i===at)+'">'+(i+1)+'</button>').join('')+(l.garden&&l.places.length<12?'<button id="gdNew">+ '+T('New garden','Jardín nuevo')+'</button>':''):''
  const f=l.places[at].flags;$('#qsSky').innerHTML=f?Object.entries(f).map(([k,v])=>'<span class="'+(v?'on':'')+'">'+({isRaining:v?'🌧️':'🌤️',isNight:v?'🌙':'☀️',isLanternLit:v?'🏮':'▫️'})[k]+' '+e(facts[k][v?0:1])+'</span>').join(''):(l.places[at].friend?'<span><i style="color:#ff7a62">▲</i> cat: '+heroName()+'</span><span><i style="color:#7db4ff">▲</i> friend: '+(hero()===4?'Limón':'Mango')+'</span>':'')+boards(l.places[at])
  $('#qsBoard').classList.toggle('night',!!f?.isNight);$('#qsBoard').classList.toggle('rain',!!f?.isRaining)
 }
 function edit(){
  $('#qs').querySelectorAll('[data-mode]').forEach(m=>m.setAttribute('aria-pressed',m.dataset.mode===s.mode))
  const box=$('#qsEdit'),blocky=mode()!=='code'
  box.innerHTML=(blocky?'<div id="qsBlocks"></div>':'')+(mode()==='both'?'<div class="qsCode" id="qsView"></div>':'')+(blocky?'':'<div class="qsCode live"><div class="qsGutter" id="qsGutter"></div><div class="qsPaper"><pre id="qsInk" aria-hidden="true"></pre><textarea id="qsText" spellcheck="false" autocapitalize="off" autocomplete="off" maxlength="8000" aria-label="'+T('Program','Programa')+'"></textarea></div></div><div class="qsRow" id="qsWords"></div><p class="qsSmall">'+T('Click a line number to pause there. Tab completes a word.','Haz clic en un número de línea para pausar ahí. Tab completa una palabra.')+'</p>')
  editor=null
  if(blocky)editor=blocks($('#qsBlocks'),{tree,allow:l.allow,forms:l.forms,es:es(),most:l.most,changed(){text=print(tree,lang()).text;edited()}})
  else{
   const area=$('#qsText');area.value=text
   area.oninput=()=>{text=area.value;edited();words()};area.onclick=area.onkeyup=words;area.onscroll=()=>{$('#qsInk').scrollLeft=area.scrollLeft}
   area.onkeydown=ev=>{
    if(ev.key==='Enter'&&(ev.ctrlKey||ev.metaKey)){ev.preventDefault();run()}
    else if(ev.key==='Tab'&&!ev.shiftKey){const w=suggest();if(w.part&&w.list.length){ev.preventDefault();put(w,w.list[0])}}
    else if(ev.key==='Enter'){const a=area.selectionStart,row=area.value.slice(0,a).split('\n').at(-1),pad=/^\s*/.exec(row)[0]+(row.trimEnd().endsWith('{')?'    ':'');if(pad){ev.preventDefault();area.setRangeText('\n'+pad,a,area.selectionEnd,'end');area.oninput()}}
   }
   $('#qsWords').onclick=ev=>{const k=ev.target.closest('button');if(!k)return;k.dataset.s?shapeIn(shapes()[k.dataset.s]):put(suggest(),k.dataset.w)}
   $('#qsGutter').onclick=ev=>{const n=+ev.target.closest('button')?.dataset.line;if(!n)return;breaks.has(n)?breaks.delete(n):breaks.add(n);paint()}
   words()
  }
  paint()
 }
 // Completion: the names this level offers, filtered by the word under the cursor.
 // Later worlds also offer the shapes of the language and the names the learner already created.
 const shapes=()=>{const k=lang(),w=(a,b,c)=>({kotlin:a,java:b,rust:c})[k],c=k==='rust'?t=>t+' {\n    \n}':t=>t.replace(/^(if|while) (.*)$/,'$1 ($2)')+' {\n    \n}'
  const lists=[w('val numbers = cat.readList()','List<Integer> numbers = cat.readList();','let numbers = cat.read_list();'),w('val list = mutableListOf<Int>()','List<Integer> list = new ArrayList<>();','let mut list: Vec<i32> = Vec::new();'),w('for (n in numbers) {\n    \n}','for (int n : numbers) {\n    \n}','for &n in &numbers {\n    \n}')].map((t,i)=>i||l.allow.includes('readList')?t:'')
  return !l.code?[]:l.world>11?kit(l,k):[l.allow.includes('readSign')?w('val n = cat.readSign()','int n = cat.readSign();','let n = cat.read_sign();'):'',w('var n = 0','int n = 0;','let mut n = 0;'),w('n += 1','n += 1;','n += 1;'),c('if n > 0'),c('while n > 0'),w('repeat(n) {\n    \n}','for (int i = 0; i < n; i++) {\n    \n}','for _ in 0..n {\n    \n}'),...(l.fn?[w('fun step(n: Int) {\n    \n}','static void step(int n) {\n    \n}','fn step(cat: &mut Cat, n: i32) {\n    \n}'),w('fun find(n: Int): Int {\n    return n\n}','static int find(int n) {\n    return n;\n}','fn find(n: i32) -> i32 {\n    n\n}')]:[]),...(l.world===7?[...lists,w('val seen = mutableSetOf<Int>()','Set<Integer> seen = new HashSet<>();','let mut seen: HashSet<i32> = HashSet::new();'),w('val times = mutableMapOf<Int, Int>()','Map<Integer, Integer> times = new HashMap<>();','let mut times: HashMap<i32, i32> = HashMap::new();')]:l.world===8?[...lists,w('class Purse {\n    private var coins = 0\n\n    fun add(n: Int) {\n        coins += n\n    }\n}','class Purse {\n    private int coins = 0;\n\n    void add(int n) {\n        coins += n;\n    }\n}','struct Purse {\n    coins: i32,\n}\n\nimpl Purse {\n    fn new() -> Purse {\n        Purse { coins: 0 }\n    }\n\n    fn add(&mut self, n: i32) {\n        self.coins += n;\n    }\n}'),w('val purse = Purse()','Purse purse = new Purse();','let mut purse = Purse::new();'),...(l.need?.includes('face')?[w('interface Rule {\n    fun apply(n: Int): Int\n}','interface Rule {\n    int apply(int n);\n}','trait Rule {\n    fn apply(&self, n: i32) -> i32;\n}'),w('class Twice : Rule {\n    override fun apply(n: Int): Int = n * 2\n}','class Twice implements Rule {\n    public int apply(int n) {\n        return n * 2;\n    }\n}','struct Twice;\n\nimpl Rule for Twice {\n    fn apply(&self, n: i32) -> i32 {\n        n * 2\n    }\n}')]:[])]:l.world===9?[lists[0],lists[2],w('val some = numbers.filter { n -> n > 0 }','List<Integer> some = numbers.stream().filter(n -> n > 0).toList();','let some: Vec<i32> = numbers.iter().copied().filter(|n| *n > 0).collect();'),w('val total = numbers.sum()','int total = numbers.stream().mapToInt(n -> n).sum();','let total: i32 = numbers.iter().sum();'),w('val lucky = { n: Int -> n % 3 == 0 }','Predicate<Integer> lucky = n -> n % 3 == 0;','let lucky = |n: i32| n % 3 == 0;')]:l.world===10?[...lists,w('numbers[i]','numbers.get(i)','numbers[i]'),w('val mid = (low + high) / 2','int mid = (low + high) / 2;','let mid = (low + high) / 2;'),w('val t = list[i]\nlist[i] = list[j]\nlist[j] = t','int t = list.get(i);\nlist.set(i, list.get(j));\nlist.set(j, t);','let t = list[i];\nlist[i] = list[j];\nlist[j] = t;'),w('fun find(n: Int): Int {\n    if (n == 0) {\n        return 0\n    }\n    return 1 + find(n - 1)\n}','static int find(int n) {\n    if (n == 0) {\n        return 0;\n    }\n    return 1 + find(n - 1);\n}','fn find(n: i32) -> i32 {\n    if n == 0 {\n        return 0;\n    }\n    1 + find(n - 1)\n}'),w('val seen = mutableSetOf<Int>()','Set<Integer> seen = new HashSet<>();','let mut seen: HashSet<i32> = HashSet::new();')]:l.world===11?[lists[0],lists[2],w('interface Rule {\n    fun apply(n: Int): Int\n}','interface Rule {\n    int apply(int n);\n}','trait Rule {\n    fn apply(&self, n: i32) -> i32;\n}'),w('class Twice : Rule {\n    override fun apply(n: Int): Int = n * 2\n}','class Twice implements Rule {\n    public int apply(int n) {\n        return n * 2;\n    }\n}','struct Twice;\n\nimpl Rule for Twice {\n    fn apply(&self, n: i32) -> i32 {\n        n * 2\n    }\n}'),w('class Plus(private val inner: Rule) : Rule {\n    override fun apply(n: Int): Int = inner.apply(n) + 1\n}','class Plus implements Rule {\n    private final Rule inner;\n\n    Plus(Rule inner) {\n        this.inner = inner;\n    }\n\n    public int apply(int n) {\n        return inner.apply(n) + 1;\n    }\n}','struct Plus {\n    inner: Box<dyn Rule>,\n}\n\nimpl Plus {\n    fn new(inner: Box<dyn Rule>) -> Plus {\n        Plus { inner }\n    }\n}\n\nimpl Rule for Plus {\n    fn apply(&self, n: i32) -> i32 {\n        self.inner.apply(n) + 1\n    }\n}'),w('val rules = mutableListOf<Rule>()','List<Rule> rules = new ArrayList<>();','let mut rules: Vec<Box<dyn Rule>> = Vec::new();')]:[])].filter(t=>t&&(!l.need?.includes('pure')||!/var n|mut n|int n = 0|n \+= 1|while/.test(t)))}
 const mine=()=>[...new Set([...text.matchAll(/\b(?:val|var|let(?: mut)?|int|boolean|void|fun|fn|class|interface|struct|trait|[A-Z]\w*(?:<[\w, ]+>)?)\s+([A-Za-z_]\w*)/g)].map(m=>m[1]).filter(n=>!['mut','implements','for'].includes(n)))]
 function suggest(){const area=$('#qsText'),a=area.selectionStart,part=/[A-Za-z_]*$/.exec(area.value.slice(0,a))[0],dot=/\b(?:cat|friend)\.[A-Za-z_]*$/.test(area.value.slice(0,a)),link=l.world>6&&!dot&&/[\w)\]}]\??\.\s*[A-Za-z_]*$/.test(area.value.slice(0,a)),list=(link?[...([8,11].includes(l.world)?mine().filter(n=>new RegExp('(fun|fn|void|int|boolean) '+n+'\\(').test(text)):[]),...after[lang()][0].slice(0,l.world===9?1:99),...([9,10,13].includes(l.world)?after[lang()][1]:[]),...(l.world>11&&l.need?.includes('team')?teamwork[lang()]:[])]:[...(l.code&&!dot&&part?mine():[]),...l.allow.map(n=>nameIn(n,lang()))]).filter(n=>n.toLowerCase().startsWith(part.toLowerCase())&&n!==part);return {part,list,a,dot}}
 function words(){const w=suggest();$('#qsWords').innerHTML=w.list.slice(0,14).map(n=>'<button class="outline" data-w="'+n+'">'+n+'</button>').join('')+(w.part?'':shapes().map((t,i)=>'<button class="outline qsShape" data-s="'+i+'">'+esc(l.world>11&&t.length>76?t.replace(/\s+/g,' ').slice(0,72)+' …':t.split('\n').length>4?t.split('\n')[0]+' … }':t.replace(/\{\s*\}/,'{ }').replace(/\s+/g,' '))+'</button>').join(''))}
 function put(w,name){
  const area=$('#qsText'),own=api[Object.keys(api).find(n=>nameIn(n,lang())===name)],tail=!own?'':'()'+(own[0]==='do'&&lang()!=='kotlin'?';':'');area.focus()
  if(!own){area.setRangeText(name,w.a-w.part.length,w.a,'end');return area.oninput()}
  area.setRangeText((w.dot?'':'cat.')+name+tail,w.a-w.part.length,w.a,'end')
  if(own[3]){const at=area.selectionStart-tail.length+1;area.setSelectionRange(at,at)}
  area.oninput()
 }
 // A shape enters on its own line, with the indentation of the line where the cursor is.
 function shapeIn(t){const area=$('#qsText'),a=area.selectionStart,row=area.value.slice(0,a).split('\n').at(-1),pad=/^\s*/.exec(row)[0];area.focus();area.setRangeText((row.trim()?'\n'+pad:'')+t.replaceAll('\n','\n'+pad),a,area.selectionEnd,'end');area.oninput()}
 function paint(){
  const v=rec?.events[pos],now=rec?.problem&&pos===rec.events.length-1&&rec.problem.line||v?.line||0
  const row=(t,i)=>'<span class="'+(i+1===now?'now':'')+'">'+(colour(t,lang())||' ')+'</span>'
  if($('#qsView'))$('#qsView').innerHTML='<pre>'+(text?text.split('\n').map(row).join('\n'):'<i class="c">'+T('// Your blocks become code here','// Aquí tus bloques se vuelven código')+'</i>')+'</pre>'
  if($('#qsInk')){$('#qsInk').innerHTML=text.split('\n').map(row).join('\n')+'\n';const n=Math.max(6,text.split('\n').length);$('#qsText').style.height=$('#qsInk').style.height=(n*24+20)+'px';$('#qsGutter').innerHTML=text.split('\n').map((_,i)=>'<button data-line="'+(i+1)+'" class="'+(breaks.has(i+1)?'stop':'')+(i+1===now?' now':'')+'" aria-label="'+T('Pause at line ','Pausar en la línea ')+(i+1)+'" aria-pressed="'+breaks.has(i+1)+'">'+(i+1)+'</button>').join('')}
  if(editor)editor.mark(now?lines[now-1]:null)
  $('#qsTime').max=rec?rec.events.length:0;$('#qsTime').value=pos+1;$('#qsTime').disabled=!rec?.events.length;$('#qsCount').textContent=rec?pos+1+' / '+rec.events.length:''
  const act=v?.k==='act'?v.name:'idle',ended=rec&&pos===rec.events.length-1
  b.draw(world(),{pose:ended&&rec.problem?'sad':ended&&rec.ok?'win':act,who:v?.who,ms:playing?pace(v)*.85:160,mark:spot})
  $('#qsNow').innerHTML=v?(v.task===undefined?'':'<b class="qsWho">'+turn(v.task)+'</b>')+tell(v):b.where(world())
  watch(v)
 }
 const pace=v=>(v?.k==='act'?430:210)/s.speed
 const turn=id=>{const n=rec.events.find(q=>q.k==='task'&&q.value===id)?.name;return id?T('Task ','Tarea ')+esc(n||id):T('Main program','Programa principal')},who=v=>(v.who||'cat')+'.'
 const together={task:v=>T('Opens task ','Abre la tarea ')+'<b>'+esc(v.name||v.value)+'</b>',lock:v=>(v.value?T('Takes the lock ','Toma el candado '):T('Lets go of the lock ','Suelta el candado '))+'<code>'+esc(v.name)+'</code>',join:v=>'<code>'+esc(v.name)+'</code> '+T('has finished','ya terminó')+(v.value===undefined?'':T(' and answers ',' y responde ')+'<b>'+esc(v.value)+'</b>'),get:v=>T('Reads ','Lee ')+'<code>'+esc(v.name)+'</code>: <b>'+esc(v.value)+'</b>',mail:v=>T('Sends ','Envía ')+'<b>'+esc(v.value)+'</b> '+T('through ','por ')+'<code>'+esc(v.name)+'</code>',take:v=>T('Receives ','Recibe ')+'<b>'+esc(v.value)+'</b> '+T('from ','de ')+'<code>'+esc(v.name)+'</code>'}
 const tell=v=>together[v.k]?together[v.k](v):v.k==='lam'?'λ '+T('receives','recibe')+' <b>'+esc(v.args.join(', '))+'</b> → <b class="'+esc(v.value)+'">'+esc(v.value)+'</b>':v.bad&&v.k==='ask'?'<code>'+who(v)+nameIn(v.name,lang())+'()</code>':v.k==='fn'?T('Enters ','Entra en ')+'<code>'+esc(v.name)+'('+v.args.join(', ')+')</code>':v.k==='back'?(v.value===undefined?T('Leaves ','Sale de ')+'<code>'+esc(v.name)+'</code>':'<code>'+esc(v.name)+'</code> '+T('answers','responde')+' <b>'+esc(v.value)+'</b>'):v.k==='ask'?'<code>'+who(v)+nameIn(v.name,lang())+'()</code> → <b class="'+v.value+'">'+v.value+'</b>':v.k==='act'?'<code>'+who(v)+nameIn(v.name,lang())+'('+(v.arg??'')+')</code>':v.k==='print'?T('Prints: ','Imprime: ')+esc(v.text):v.k==='set'?'<code>'+esc(v.name)+' = '+esc(v.value)+'</code>':v.k==='if'?(v.value?T('The condition is true: enter the block.','La condición es verdadera: entra al bloque.'):T('The condition is false: skip the block.','La condición es falsa: salta el bloque.')):v.value?(v.count?T('Lap '+v.count+' of '+v.of+'.','Vuelta '+v.count+' de '+v.of+'.'):T('Another lap.','Otra vuelta.')):T('The loop ends.','El ciclo termina.')
 function watch(v){
  const vars=Object.entries(v?.vars||{}),out=(rec?.events.slice(0,pos+1)||[]).filter(q=>q.k==='print').map(q=>q.text),st=world().state,bag=[st.key&&T('key','llave'),st.parcel&&T('parcel','paquete')].filter(Boolean)
  const inside=[];for(const q of (rec?.events.slice(0,pos+1)||[]).filter(q=>q.task===v?.task))q.k==='fn'?inside.push(q.name):q.k==='back'&&inside.pop()
  $('#qsWatch').innerHTML=(inside.length?'<p class="qsInside">'+T('Inside ','Dentro de ')+'<code>'+inside.map(esc).join(' › ')+'</code>. '+(inside.at(-1).includes('.')?T('It sees its own variables and the data of the object.','Ve sus propias variables y los datos del objeto.'):T('Only its own variables are visible.','Solo se ven sus propias variables.'))+'</p>':'')+'<dl class="qsVars"><dt>'+T('Actions','Acciones')+'</dt><dd>'+(v?.actions||0)+(l.budget?' / '+l.budget:'')+'</dd>'+(l.places[at].time?'<dt>'+T('Time','Tiempo')+'</dt><dd>'+(v?.time||0)+' / '+l.places[at].time+'</dd>':'')+(l.looks?'<dt>'+T('Looks at the list','Miradas a la lista')+'</dt><dd>'+(v?.looks||0)+' / '+l.looks+'</dd>':'')+'<dt>'+T('Bag','Bolsa')+'</dt><dd>'+(bag.join(', ')||T('empty','vacía'))+'</dd>'+vars.map(([k,q])=>'<dt><code>'+esc(k)+'</code></dt><dd>'+esc(q)+'</dd>').join('')+'</dl>'+(out.length?'<pre class="qsConsole">'+esc(out.slice(-12).join('\n'))+'</pre>':'')
 }
 function start(){ // reads the program and runs it once in memory. The page then shows that run.
  let t
  try{t=parse(text,lang());const no=missing(l,t);if(no?.why==='ban'){const n=nameIn(no.name,lang());throw Object.assign(Error(),{line:text.split('\n').findIndex(r=>r.includes(n))+1,text:n+' is not available on this level.|'+n+' no está disponible en este nivel.'})}}
  catch(err){if(!err.text){if(err instanceof RangeError)err=Object.assign(err,{line:1,text:'This program has too many brackets inside each other.|Este programa tiene demasiados paréntesis unos dentro de otros.'});else throw err}
   $('#qsOut').innerHTML='<div class="qsBad"><b>'+T('I can’t read line ','No puedo leer la línea ')+err.line+'</b><pre>'+esc(text.split('\n')[err.line-1]||'')+'</pre><p>'+e(err.text)+'</p></div>';beep(160,160);return false}
  if(!t.length){$('#qsOut').innerHTML='<div class="qsBad"><p>'+T('The program is empty. Add the first instruction.','El programa está vacío. Agrega la primera instrucción.')+'</p></div>';return false}
  parsed=t;lines=editor?print(tree,lang()).at:[]
  rec=record(l.places[at],t,lang(),{budget:l.budget,looks:l.looks,order});pos=-1;judged=false;$('#qsOut').innerHTML='';return true
 }
 function advance(){
  if(!rec&&!start())return false
  if(pos>=rec.events.length-1){judge();return false}
  pos++;const v=rec.events[pos];paint()
  if(v.k==='act')beep(v.bad?150:{moveForward:330,jump:520,eat:600,drink:660,pickUp:560,openDoor:440,pull:400,sneak:220,greet:740,play:480}[v.name]||300)
  if(pos===rec.events.length-1)judge()
  return pos<rec.events.length-1
 }
 function roll(){
  if(!playing)return
  // An endless program shows its first laps and then goes straight to the verdict.
  if(rec?.problem?.why==='loop'&&pos>120)pos=Math.max(pos,rec.events.length-2)
  const more=advance(),v=rec?.events[pos]
  if(!more){halt();return}
  const line=rec.events[pos+1]?.line
  if(breaks.has(line)&&line!==v.line){halt();$('#qsNow').innerHTML+=' · '+T('Paused before line ','En pausa antes de la línea ')+line;return}
  timer=setTimeout(roll,pace(v))
 }
 function run(){
  if(playing)return halt()
  if(!rec||pos>=rec.events.length-1){rec=null;if(!start())return}
  playing=true;$('#qsRun').innerHTML='❚❚ '+T('Pause','Pausa');roll()
 }
 // ---- the verdict
 // The villain laughs at a mistake and falls when the program works.
 function react(won){
  if(!rival)return ''
  const box=$('.qsScene');box.classList.remove('won','lost');void box.offsetWidth;box.classList.add(won?'won':'lost');$('.qsTaunt span').textContent=tr(rival.say[won?2:1])
  return '<p class="qsRival"><img src="'+rival.src+'" alt=""><span><b>'+e(rival.name)+':</b> '+e(rival.say[won?2:1])+'</span></p>'
 }
 function why(p){
  const row=text.split('\n')[p.line-1]?.trim(),where=row?T('line ','la línea ')+p.line+' ('+row+')':T('the end','el final')
  const smart=l.world>1&&(p.why==='wall'||p.why==='wet')
  return '<p>'+esc(tr(problems[p.why]||p.text).replace('{line}',where).replace('{heard}',rec.world.state.heard))+'</p><p>'+esc(b.where(rec.world))+'. '+(rec.events.findLast(q=>q.k==='ask')?T('Last answer: ','Última respuesta: ')+'<code>'+who(rec.events.findLast(q=>q.k==='ask'))+nameIn(rec.events.findLast(q=>q.k==='ask').name,lang())+'() = '+rec.events.findLast(q=>q.k==='ask').value+'</code>.':'')+'</p><p><b>'+heroName()+':</b> '+e((advice[p.why]||advice.other)[smart?1:0]||advice.other[0])+'</p>'
 }
 function judge(){
  if(judged)return;judged=true
  const result=trial(l,parsed,lang()),got=stars(l,result),first=R.attempt(s,l,result,got,hints,Date.now()),r=s.levels[l.id]
  save()
  globalThis.saga?.react?.(result.ok?'win':'retry')
  if(!result.ok){
   beep(170,220);const here=!rec.ok,rule=/^(blocks|nofn|ban|need-.*)$/.test(result.problem.why)&&result.problem.why
   $('#qsOut').innerHTML='<div class="qsMiss"><b>'+esc(mentor.voice(hero(),'retry'))+'</b>'+react(false)+(here?why(rec.problem):rule?'<p>'+e(problems[rule])+(rule==='blocks'?' '+result.blocks+' / '+l.most+'.':'')+'</p>':result.order&&result.at===at?'<p>'+T('It works when the tasks take turns like this, but not in another order. The program depends on who goes first.','Funciona cuando las tareas se turnan así, pero no en otro orden. El programa depende de quién va primero.')+'</p><button class="primary" id="qsSee">'+T('See that order','Ver ese orden')+' →</button>':'<p>'+T('It works on this map, but not on map '+(result.at+1)+'. The program assumed something that is not always true.','Funciona en este mapa, pero no en el mapa '+(result.at+1)+'. El programa supuso algo que no siempre es cierto.')+'</p><button class="primary" id="qsSee">'+T('See map '+(result.at+1),'Ver el mapa '+(result.at+1))+' →</button>')+
   (r.t>=3&&!r.s?'<p class="qsRow">'+T('Stuck? The lesson explains this idea.','¿Atascado? La lección explica esta idea.')+' <button class="outline" data-lesson="'+(l.world>6?lesson(l):l.world===6?'l:1':l.world===5?'n:state':l.world>1&&l.concepts.some(c=>['and','or','not'].includes(c))?'n:truth':'n:flow')+'">'+T('Open the lesson','Abrir la lección')+'</button> '+T('Your program stays saved here.','Tu programa queda guardado aquí.')+'</p>':'')+'</div>'
   $('#qsOut').scrollIntoView({block:'nearest'})
   if($('#qsSee'))$('#qsSee').onclick=()=>{at=result.at;order=result.order||0;maps();rec=null;run()}
   return
  }
  [523,659,784].forEach((f,i)=>setTimeout(()=>beep(f,160),i*120))
  $('.qsTop .qsStars').outerHTML=starRow(r)
  const next=l.garden?garden.levels()[l.n]:levelsOf(l.world)[l.n],nextWorld=!l.garden&&!next&&worlds[l.world]&&R.world(s,l.world+1,know).open,proof=l.band===5?proofs[l.world-1][l.n-96]:null
  const row=(ok,a,bad)=>'<li class="'+(ok?'ok':'')+'">'+(ok?'★':'☆')+' '+a+(ok?'':' '+bad)+'</li>'
  $('#qsOut').innerHTML='<div class="qsWin"><b>'+esc(mentor.voice(hero(),'win'))+'</b>'+react(true)+'<ul>'+row(true,T('It works'+(l.places.length>1?' on all '+l.places.length+' maps':''),'Funciona'+(l.places.length>1?' en los '+l.places.length+' mapas':'')),'')+
   row(got.efficient,T('No wasted actions','Sin acciones de sobra'),'· '+result.actions+' → '+l.par.actions)+row(got.clear,T('Nothing said twice','Nada dicho dos veces'),'· '+result.blocks+' → '+l.par.blocks+' '+T('instructions','instrucciones'))+'</ul><p><b>'+T('Why it works. ','Por qué funciona. ')+'</b>'+e(families[l.family][3])+'</p>'+
   (saved?'':'<p>'+T('It could not be saved on this device.','No se pudo guardar en este dispositivo.')+'</p>')+(proof?'<div id="qsProof"></div>':'')+(l.world===13?'<div class="qsTell"><label for="qsTold"><b>'+T('In your own words: why does it work on every map?','Con tus palabras: ¿por qué funciona en todos los mapas?')+'</b></label><textarea id="qsTold" maxlength="600">'+esc(s.said[l.id])+'</textarea><button class="outline" id="qsTellGo">'+T('Save and compare','Guardar y comparar')+'</button><div id="qsModel" role="status"></div></div>':'')+
   '<details><summary>'+T('Compare with another solution','Comparar con otra solución')+'</summary><pre>'+colour(print(l.ref,lang()).text,lang())+'</pre><p>'+compare(result)+'</p></details><p class="qsRow">'+(next&&(l.garden||R.open(s,next,know))?link(next.id,T('Next level','Siguiente nivel')+' →','primary'):nextWorld?link(l.world+1,T('Next world','Siguiente mundo')+' →','primary'):link(back(l),l.garden?T('Back to the garden','Volver al jardín'):T('Back to the world','Volver al mundo'),'primary'))+'</p></div>'
  if(proof)reason(proof,r)
  // Nobody grades this text: the learner compares it with the reasons of each stage.
  if($('#qsTellGo'))$('#qsTellGo').onclick=()=>{const t=$('#qsTold').value.trim();if(t.length<20){$('#qsModel').textContent=T('Write at least one full sentence first.','Escribe primero al menos una frase completa.');return}s.said[l.id]=t;save();$('#qsModel').innerHTML='<p>'+T('One way to say it. Which of these reasons are in yours?','Una forma de decirlo. ¿Cuáles de estas razones están en la tuya?')+'</p><ul>'+l.notes.map(([k,v])=>reasons[k+':'+v]).filter(Boolean).map(t=>'<li>'+e(t)+'</li>').join('')+'</ul>'}
  $('#qsOut .primary')?.focus({preventScroll:true});$('#qsOut').scrollIntoView({block:'nearest'})
 }
 const compare=r=>r.blocks===l.par.blocks&&r.actions===l.par.actions?T('Yours has the same size and the same cost. If they look different, both are right: keep the one you would understand in a month.','La tuya tiene el mismo tamaño y el mismo costo. Si se ven distintas, ambas son correctas: quédate con la que entenderías dentro de un mes.'):r.blocks>l.par.blocks?T('This one is shorter. Look for lines of yours that appear in both branches or that a loop could say once.','Esta es más corta. Busca líneas tuyas que aparezcan en las dos ramas o que un ciclo pueda decir una vez.'):r.blocks<l.par.blocks?T('Yours is shorter than this one. Shorter is good while it is still easy to read.','La tuya es más corta que esta. Más corta es mejor mientras siga siendo fácil de leer.'):T('Same size, but this one takes fewer actions.','Mismo tamaño, pero esta usa menos acciones.')
 function reason(q,r){
  const order=[1,2,3].sort((p,k)=>(p*7+l.n)%5-(k*7+l.n)%5),box=$('#qsProof')
  box.innerHTML='<p><b>'+T('Explain it: ','Explícalo: ')+e(q[0])+'</b></p>'+order.map(i=>'<button class="outline" data-a="'+i+'">'+e(q[i])+'</button>').join('')+'<p id="qsProofSay" role="status">'+(r.p?'✓ '+T('You explained this before.','Ya explicaste esto antes.'):'')+'</p>'
  box.onclick=ev=>{const k=ev.target.closest('button');if(!k)return;if(k.dataset.a==='1'){r.p=1;save();box.querySelectorAll('button').forEach(z=>z.disabled=true);k.classList.add('ok');$('#qsProofSay').textContent='✓ '+T('That is the reason.','Esa es la razón.')}else{k.disabled=true;$('#qsProofSay').textContent=T('Not that one. Think about what your program does when the map changes or a line moves.','Esa no. Piensa en qué hace tu programa cuando cambia el mapa o se mueve una línea.')}}
 }
 // ---- five layers of help. The whole answer only when it is asked for.
 function help(){
  const all=print(l.ref,lang()).text.split('\n'),part=Math.max(1,Math.ceil(all.length/2)),f=families[l.family]
  const list=['<p>'+e(f[2])+'</p>','<p>'+(l.start&&l.world===12?T('The mistake is not on the road. Run it step by step and watch which task goes first and which one waits.','El error no está en el camino. Ejecútalo paso a paso y mira qué tarea va primero y cuál espera.'):l.start?T('Look at the marked square. Up to there the program does what it should.','Mira la casilla marcada. Hasta ahí el programa hace lo que debe.'):T('Look at the marked square. The first step that is not walking happens there.','Mira la casilla marcada. Ahí ocurre el primer paso que no es caminar.'))+'</p>','<p>'+T('One plan in plain words:','Un plan en palabras sencillas:')+'</p><pre>'+esc(plan(l.ref,s.lang,es()))+'</pre>','<p>'+T('The beginning of one solution:','El comienzo de una solución:')+'</p><pre>'+colour(all.slice(0,part).join('\n'),lang())+'\n…</pre>','<p>'+T('One full solution:','Una solución completa:')+'</p><pre>'+colour(all.join('\n'),lang())+'</pre><p>'+e(f[3])+'</p>']
  $('#qsHints').innerHTML=list.slice(0,hints).map((h,i)=>'<div class="qsHelp"><small>'+(i+1)+' / 5</small>'+h+'</div>').join('')
  $('#qsHint').textContent=[T('Give me an idea','Dame una idea'),T('Show me where to look','Muéstrame dónde mirar'),T('Show me a plan','Muéstrame un plan'),T('Show me the beginning','Muéstrame el comienzo'),T('Show me the whole solution','Muéstrame la solución completa')][hints]||T('No more hints','No hay más pistas');$('#qsHint').disabled=hints>4
  spot=hints>1&&!(l.start&&l.world===12)?focus(l,at):null
 }
 $('#qsHint').onclick=()=>{hints++;help();paint()}
 $('#qsRun').onclick=run
 $('#qsStep').onclick=()=>{halt();if(rec&&pos>=rec.events.length-1)return;advance()}
 $('#qsBack').onclick=()=>{halt();if(rec&&pos>=0){pos--;paint()}}
 $('#qsAgain').onclick=()=>{halt();rec=null;pos=-1;$('#qsOut').innerHTML='';paint()}
 $('#qsSpeed').onchange=ev=>{s.speed=+ev.target.value;save()}
 $('#qsTime').oninput=ev=>{halt();pos=+ev.target.value-1;paint()}
 $('#qsMaps').onclick=ev=>{if(ev.target.id==='gdNew'){l=garden.another(l,1e6+Math.floor(Math.random()*1e9));at=l.places.length-1;halt();rec=null;pos=-1;$('#qsOut').innerHTML='';maps();help();paint();return}const k=ev.target.closest('[data-map]');if(k){at=+k.dataset.map;halt();rec=null;pos=-1;order=0;maps();help();paint()}}
 $('#qsSound').onclick=ev=>{s.sound=!s.sound;save();ev.currentTarget.setAttribute('aria-pressed',s.sound);ev.currentTarget.textContent=(s.sound?'🔊 ':'🔇 ')+T('Sound','Sonido');beep(440)}
 $('#qs').addEventListener('click',ev=>{
  const m=ev.target.closest('[data-mode]'),i=ev.target.closest('[data-idea]')
  if(i){halt();return teach(i.dataset.idea,()=>i.focus())}
  if(!m||l.code||m.dataset.mode===s.mode)return
  if(s.mode==='code'){let t=null;try{t=toBlocks(parse(text,lang()))}catch{}if(!t&&text.trim()){$('#qsOut').innerHTML='<div class="qsBad"><p>'+T('This code can’t be shown as blocks: it has a mistake or uses variables. It stays here as code.','Este código no se puede mostrar en bloques: tiene un error o usa variables. Sigue aquí como código.')+'</p></div>';return}tree=t||[];text=print(tree,lang()).text}
  halt();rec=null;pos=-1;s.mode=m.dataset.mode;keep();edit()
 })
 $('#qsLang').onchange=ev=>{
  let t=null,code=null;try{const now=parse(text,lang());t=l.code?null:toBlocks(now);if(!t&&now.length){code=print(now,ev.target.value).text;parse(code,ev.target.value)}}catch{code=null}
  s.lang=ev.target.value;halt();rec=null;pos=-1;breaks.clear()
  // What cannot be said the same way in the other language waits in its own draft.
  if(t){tree=t;text=print(tree,lang()).text}else text=code??drafts[lang()]??(l.start?print(fresh(),lang()).text:'')
  $('.qsMission').innerHTML=missionText()
  keep();help();edit()
 }
 view={stop(){clearTimeout(timer);playing=false;b.stop()},state:()=>({at,hints}),restore(k){at=k.at;hints=k.hints;maps();help();paint()}}
 maps();help();edit()
 if(l.concept&&!s.seen[l.concept])teach(l.concept,()=>$('#qsEdit button,#qsText')?.focus({preventScroll:true}))
}
