// The laboratory on the page: a real terminal, the goals of the mission and the life of its machine.
import {machine} from './range.js'
import {asks,lab as judge,probe} from './rift-check.js'
// Preparing a mission can change groups, so the terminal logs in again. 1088 is the number of the learner's serial line.
const login='find /home/cadet/practice -type f -exec chmod 644 {} + -exec touch -d "2091-03-01 09:00" {} +; for f in /proc/[0-9]*/stat; do read -r s 2>/dev/null < $f || continue; set -- ${s##*) }; [ "$5" = 1088 ] && { p=${f#/proc/}; kill -9 ${p%/stat}; }; done; sleep 1.2; true'
const theme={background:'#0a1020',foreground:'#dfe8ff',cursor:'#ffd35c',selectionBackground:'#37569a',black:'#1a2238',brightBlack:'#8b98b8',red:'#ff8d85',green:'#83e6ae',yellow:'#ffd98a',blue:'#8fbaff',magenta:'#e3a4ff',cyan:'#86e5ff',white:'#eaf0ff'}
export function lab(box,{T,tr,esc,level=null,set='',judged=()=>{}}){
 const e=t=>esc(tr(t)),$=q=>box.querySelector(q),goals=level?level.data.do:[],typed=level?asks(level):[],pc=T('training computer','computadora de práctica')
 let vm=null,term=null,turn=0,busy=false,ready=false,answers=goals.map(()=>'')
 box.innerHTML='<div class="rfLab">'+(level?'<section class="rfGoals"><h2>'+T('Your goals','Tus metas')+'</h2><form><ol>'+goals.map(([t],i)=>'<li data-goal="'+i+'"><label'+(typed[i]?' for="rfA'+i+'"':'')+'><i aria-hidden="true">○</i> <span>'+e(t)+'</span></label>'+(typed[i]?'<input id="rfA'+i+'" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="200">':'<small>'+T('Measured on the machine','Se mide en la máquina')+'</small>')+'</li>').join('')+'</ol><button class="primary" data-check disabled>'+T('Check my work','Comprobar mi trabajo')+'</button></form><p role="status" class="rfTold"></p></section>':'')+
 '<section class="rfRoom"><div class="rfBar"><b><i class="rfLed"></i> cadet@outpost</b><span class="rfTime"></span><button data-reset hidden>↻ '+T('Start clean','Empezar de cero')+'</button><button data-stop hidden>⏻ '+T('Turn off','Apagar')+'</button></div>'+
 '<div class="rfScreen"><div class="rfTerm" role="group" aria-label="'+T('Terminal','Terminal')+'"></div><div class="rfVeil"></div></div>'+
 '<div class="rfKeys" hidden><button data-key="\t">Tab</button><button data-key="\x1b[A">↑</button><button data-key="\x1b[B">↓</button><button data-key="\x03">Ctrl+C</button><button data-read aria-pressed="false">'+T('Screen reader mode','Modo lector de pantalla')+'</button><small>'+T('F6 leaves the terminal.','F6 sale de la terminal.')+'</small></div></section></div>'
 const veil=html=>{const v=$('.rfVeil');v.hidden=!html;v.innerHTML=html||''},led=c=>{$('.rfLed').className='rfLed '+c}
 const offer=(title,text,button)=>{ready=false;led('');veil('<div><h3>'+title+'</h3><p>'+text+'</p><button class="primary" data-on>'+button+' ⏻</button></div>');for(const q of ['[data-reset]','[data-stop]','.rfKeys'])$(q).hidden=true;if(level)$('[data-check]').disabled=true}
 const first=()=>offer(T('The machine is off','La máquina está apagada'),T('It is a real Linux that runs inside this tab. It has no internet and it cannot touch your files. The first time it downloads 25 MB.','Es un Linux real que corre dentro de esta pestaña. No tiene internet y no puede tocar tus archivos. La primera vez descarga 25 MB.'),T('Turn on','Encender'))
 async function screen(){
  if(term)return
  const {Terminal}=await import('./range-term.js');if(turn<0)return
  term=new Terminal({rows:24,cols:80,fontSize:15,lineHeight:1.15,fontFamily:'ui-monospace,Consolas,Menlo,monospace',cursorBlink:!matchMedia('(prefers-reduced-motion: reduce)').matches,scrollback:3000,theme,minimumContrastRatio:4.5})
  term.open($('.rfTerm'));term.onData(t=>{if(ready)vm?.type(t)})
  term.attachCustomKeyEventHandler(ev=>{if(ev.key==='F6'){if(ev.type==='keydown'){term.blur();(level?$('.rfGoals input')||$('[data-check]'):$('[data-reset]')).focus()}ev.preventDefault();return false}return true})
  watch.observe($('.rfScreen'))
 }
 function fit(){
  if(!term)return;const cell=$('.xterm-rows')?.getBoundingClientRect(),room=$('.rfScreen').clientWidth-26;if(!cell?.width||room<100)return
  const cols=Math.max(30,Math.min(200,Math.floor(room/(cell.width/term.cols))));if(cols!==term.cols)term.resize(cols,24);vm?.size(cols,24)
 }
 let later;const watch=new ResizeObserver(()=>{clearTimeout(later);later=setTimeout(()=>{if(ready)fit()},200)})
 const clock=setInterval(()=>{if(!vm||!ready)return;const m=Math.ceil(vm.left()/60000);$('.rfTime').textContent=m<=15?T('It turns off in ','Se apaga en ')+m+' min':''},5000)
 async function on(){
  const me=++turn;vm?.stop();vm=null;ready=false;led('wait');for(const i of goals.keys())mark(i,null)
  $('[data-reset]').hidden=$('[data-stop]').hidden=$('.rfKeys').hidden=true;if(level)$('[data-check]').disabled=true
  veil('<div role="status"><h3>'+T('Waking the machine…','Despertando la máquina…')+'</h3><progress max="1" value="0"></progress></div>')
  try{
   await screen();if(me!==turn)return
   const bar=$('.rfVeil progress'),m=await machine({progress:p=>{if(me===turn)bar.value=p},tty:t=>{if(me===turn&&ready)term.write(t)},ended:why=>{if(me!==turn||why==='stopped')return;vm=null;offer(why==='time'?T('The machine rested','La máquina descansó'):T('The machine stopped','La máquina se detuvo'),T('Each session lasts one hour. Your progress is saved, but the files of this machine are gone.','Cada sesión dura una hora. Tu progreso está guardado, pero los archivos de esta máquina ya no están.'),T('Turn on again','Encender otra vez'))}})
   if(me!==turn)return m.stop();vm=m
   $('.rfVeil h3').textContent=T('Preparing your mission…','Preparando tu misión…');bar.removeAttribute('value')
   const r=await m.run(set||level?.data.set||'true');if(me!==turn)return;if(r.code)throw Error('mission '+r.code)
   await m.run(login);if(me!==turn)return
   term.reset();ready=true;fit();m.type('\n');led('on');veil('')
   $('[data-reset]').hidden=$('[data-stop]').hidden=$('.rfKeys').hidden=false;if(level)$('[data-check]').disabled=false;term.focus()
  }catch(x){
   if(me!==turn)return;console.error(x);vm?.stop();vm=null
   offer(T('The machine did not start','La máquina no arrancó'),T('Check your connection and close other heavy tabs. The machine needs about 400 MB of memory.','Revisa tu conexión y cierra otras pestañas pesadas. La máquina necesita unos 400 MB de memoria.'),T('Try again','Intentar otra vez'))
  }
 }
 const mark=(i,ok)=>{const li=$('[data-goal="'+i+'"]');li.className=ok===null?'':ok?'done':'open';li.querySelector('i').textContent=ok?'✓':ok===null?'○':'✗'},told=t=>{const p=$('.rfTold');if(p)p.textContent=t}
 async function check(){
  if(busy||!ready)return;busy=true;const m=vm,b=$('[data-check]');b.disabled=true;told(T('Looking at the machine…','Mirando la máquina…'))
  answers=goals.map((_,i)=>$('#rfA'+i)?.value||'')
  try{
   const script=probe(level),r=script?await m.run(script):{out:''};if(m!==vm)return
   const v=judge(level,answers,r.out);v.items.forEach((ok,i)=>mark(i,ok));const n=v.items.filter(Boolean).length
   told(v.pass?T('Everything is right.','Todo está bien.'):n+' / '+v.items.length+' '+T('goals reached','metas cumplidas'));judged(v)
  }catch{if(m===vm&&vm)told(T('The machine did not answer in time. A program may be using all of it: press Ctrl+C or start clean.','La máquina no respondió a tiempo. Puede que un programa la ocupe toda: pulsa Ctrl+C o empieza de cero.'))}
  finally{busy=false;b.disabled=!ready}
 }
 const off=()=>{turn++;vm?.stop();vm=null;ready=false}
 box.onclick=ev=>{
  const b=ev.target.closest('button');if(!b||!box.contains(b))return
  if('on' in b.dataset||'reset' in b.dataset)on()
  else if('stop' in b.dataset){off();first()}
  else if('read' in b.dataset){const v=!term.options.screenReaderMode;term.options.screenReaderMode=v;b.setAttribute('aria-pressed',v)}
  else if(b.dataset.key&&ready){vm.type(b.dataset.key);term.focus()}
 }
 if(level)$('form').onsubmit=ev=>{ev.preventDefault();check()}
 first()
 return {
  // Writes an example in the terminal and runs it. False when the machine is off.
  example(cmd){if(!ready)return false;vm.type('\x15'+cmd+'\n');$('.rfRoom').scrollIntoView({block:'center'});term.focus();return true},
  on,stop(){off();clearInterval(clock);watch.disconnect();clearTimeout(later);term?.dispose();turn=-1;box.onclick=null}
 }
}
