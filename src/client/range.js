// The laboratory service. It knows machines, not missions: start one, talk to it, look inside it, throw it away.
// Nothing here depends on the rest of the site. How it is built and what isolates it: range/README.md.
export const image={version:'bff4552a3ade',memory:192<<20,parts:3,bytes:26594982}
export const limits={command:40_000,session:60*60_000,output:60_000}
const here=n=>new URL(n,import.meta.url).href
const b64=s=>btoa(Array.from(new TextEncoder().encode(s),b=>String.fromCharCode(b)).join(''))
const unb64=s=>new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)))
let kept=null
// The files come once: from the browser's own storage when it has them, from the site when it does not.
async function files(progress){
 if(kept)return kept
 const names=['range-cpu.bin',...Array.from({length:image.parts},(_,i)=>'range-state-'+(i+1)+'.bin')],room='codepath-range-'+image.version
 let box=null;try{box=await caches.open(room);for(const k of await caches.keys())if(k.startsWith('codepath-range-')&&k!==room)await caches.delete(k)}catch{}
 let got=0
 const get=async n=>{
  let r=await box?.match(here(n)).catch(()=>null)
  if(!r){r=await fetch(here(n));if(!r.ok)throw Error('download '+r.status)}
  const old=r.headers.get('x-range-kept'),all=[],reader=r.body.getReader()
  for(;;){const {done,value}=await reader.read();if(done)break;all.push(value);got+=value.length;progress?.(Math.min(1,got/image.bytes))}
  const b=new Uint8Array(await new Blob(all).arrayBuffer());if(!old)box?.put(here(n),new Response(b,{headers:{'x-range-kept':'1'}})).catch(()=>{});return b
 }
 const [cpu,...rest]=await Promise.all(names.map(get)),state=new Uint8Array(rest.reduce((n,p)=>n+p.length,0));let at=0
 for(const p of rest){state.set(p,at);at+=p.length}
 return kept={cpu,state}
}
// One disposable computer. Every start is the same clean picture, so nothing survives from the one before.
export async function machine({progress,tty=()=>{},ended=()=>{},now=()=>performance.now()}={}){
 const f=await files(progress),worker=new Worker(here('range-worker.js'),{type:'module'}),waiting=new Map()
 let n=0,alive=true,paused=false,left=limits.session,since=now(),clock
 const post=m=>{if(alive)worker.postMessage(m)}
 const stop=why=>{if(!alive)return;alive=false;clearTimeout(clock);document.removeEventListener('visibilitychange',watch);worker.terminate();for(const w of waiting.values()){clearTimeout(w.timer);w.no(Error('stopped'))}waiting.clear();ended(why||'stopped')}
 const arm=()=>{clearTimeout(clock);since=now();clock=setTimeout(()=>stop('time'),left)}
 const pause=v=>{if(v===paused||!alive)return;paused=v;if(v){left-=now()-since;clearTimeout(clock)}else arm();post({type:v?'pause':'go'})}
 // A hidden tab spends no processor and no session time.
 const watch=()=>pause(document.hidden)
 try{
  await new Promise((ok,no)=>{
   const slow=setTimeout(()=>no(Error('slow')),60_000)
   worker.onerror=e=>no(Error(e.message||'worker'))
   worker.onmessage=({data:m})=>{
    if(m.type==='ready'){clearTimeout(slow);ok()}
    else if(m.type==='broken')no(Error(m.why))
    else if(m.type==='tty')tty(m.t)
    else if(m.type==='agent'){const [id,code,out='']=m.line.split(' '),w=waiting.get(id);if(w){waiting.delete(id);clearTimeout(w.timer);w.ok({code:+code,out:unb64(out)})}}
   }
   post({type:'start',cpu:f.cpu,state:f.state.slice().buffer,memory:image.memory})
  })
 }catch(e){stop('broken');throw e}
 document.addEventListener('visibilitychange',watch);arm()
 return {
  type:t=>post({type:'tty',t:new TextEncoder().encode(t)}),
  // Runs a script as the administrator of the training computer, on a line the learner does not see.
  run:script=>new Promise((ok,no)=>{if(!alive)return no(Error('stopped'));const id=String(++n);waiting.set(id,{ok,no,timer:setTimeout(()=>{waiting.delete(id);no(Error('slow'))},limits.command+20_000)});post({type:'agent',t:new TextEncoder().encode(id+' '+b64(script)+'\n')})}),
  size:(cols,rows)=>{if(alive&&cols>1&&rows>1)return post({type:'agent',t:new TextEncoder().encode('0 '+b64('stty -F /dev/ttyS0 cols '+(cols|0)+' rows '+(rows|0))+'\n')})},
  stop:()=>stop('stopped'),alive:()=>alive,left:()=>left-(paused?0:now()-since)
 }
}
