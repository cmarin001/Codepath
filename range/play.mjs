// Plays laboratories on the real machine, without a browser. For each one: the start is not solved, the written solution passes,
// and every tempting wrong answer fails.   node range/play.mjs <world> [first] [last]   or   node range/play.mjs <world> all [processes]
import {V86} from '../hosted/public/range-vm.js'
import {readFileSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {image} from '../hosted/public/range.js'
import {probe,lab,asks,plain} from '../hosted/public/rift-check.js'
import {load} from '../hosted/public/rift-worlds.js'
const site=fileURLToPath(new URL('../hosted/public/',import.meta.url))
export const files=()=>({cpu:readFileSync(site+'range-cpu.bin'),state:new Uint8Array(Buffer.concat(Array.from({length:image.parts},(_,i)=>readFileSync(site+'range-state-'+(i+1)+'.bin'))))})
export async function start({cpu,state}){
 let line='',n=0,screen='';const wait={}
 const vm=new V86({wasm_fn:async e=>(await WebAssembly.instantiate(cpu,e)).instance.exports,memory_size:image.memory,vga_memory_size:1<<20,initial_state:{buffer:state.slice().buffer},autostart:true,uart1:true,disable_keyboard:true,disable_mouse:true,disable_speaker:true,net_device:{type:'none'}})
 vm.add_listener('serial0-output-byte',c=>screen+=String.fromCharCode(c))
 vm.add_listener('serial1-output-byte',c=>{if(c!==10)return void(line+=String.fromCharCode(c));const [id,code,out]=line.replace('\r','').split(' ');line='';wait[id]?.({code:+code,out:Buffer.from(out||'','base64').toString()});delete wait[id]})
 await new Promise(ok=>vm.add_listener('emulator-ready',ok))
 return {run:s=>new Promise((ok,no)=>{const id=String(++n),t=setTimeout(()=>no(Error('slow')),60_000);wait[id]=r=>{clearTimeout(t);ok(r)};vm.serial_send_bytes(1,Buffer.from(id+' '+Buffer.from(s).toString('base64')+'\n'))}),type:s=>vm.serial_send_bytes(0,Buffer.from(s)),screen:()=>screen,stop:async()=>{await vm.stop();await vm.destroy()}}
}
const quote=s=>"'"+s.replaceAll("'","'\\''")+"'"
// The learner's user, with the same surroundings as the terminal.
export const typed=s=>'cd /home/cadet; setpriv --reuid 1000 --regid 1000 --init-groups env -i HOME=/home/cadet USER=cadet LANG=C.UTF-8 GIT_PAGER=cat PATH=/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin bash -c '+quote(s)
export async function check(l,f){
 const bad=[],right=l.data.do.map(([,c])=>typeof c==='string'?'':c[0]),one=async script=>{
  const m=await start(f);try{const s=await m.run(l.data.set);if(s.code)bad.push('preparation ends with '+s.code+': '+s.out.slice(-300));const p0=await m.run(probe(l)),r=script===null?{out:''}:await m.run(typed(script)),p=await m.run(probe(l));const known=right.map((a,i)=>a||(p.out.match(new RegExp('^'+i+' 0 (.+)$','m'))||[])[1]||'');return {before:lab(l,known,p0.out),after:lab(l,known,p.out),out:r.out,known,raw:p.out}}finally{await m.stop()}
 }
 const states=l.data.do.map(([,c])=>typeof c==='string'&&!c.startsWith('n:')),a=await one(l.data.sol)
 if(states.some(Boolean)&&a.before.pass&&!asks(l).some(Boolean))bad.push('it begins solved')
 if(!a.after.pass)bad.push('the solution fails: '+a.after.items.map(Number)+' | '+a.out.slice(-500))
 asks(l).forEach((q,i)=>{if(q&&!l.data.think?.includes(i)){const seen=plain(a.out),c=l.data.do[i][1],ok=typeof c==='string'?[a.known[i]]:c;if(!ok.some(x=>seen.includes(plain(x))))bad.push('answer '+(i+1)+' ('+ok[0]+') is not visible in the solution')}})
 for(const [i,s] of (l.data.bad||[]).entries())if((await one(s)).after.pass)bad.push('wrong answer '+(i+1)+' passes')
 return bad
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const [w,a,b]=process.argv.slice(2),list=(await load(+w)).filter(l=>l.kind==='lab')
 if(a==='all'){
  let good=0;const k=+b||10,t=Date.now(),out=await Promise.all(Array.from({length:k},(_,i)=>new Promise(ok=>{const p=spawn(process.execPath,[process.argv[1],w,'part',i+'/'+k],{stdio:['ignore','pipe','inherit']});let s='';p.stdout.on('data',d=>s+=d);p.on('close',c=>{process.stdout.write(s.replace(/^.* ok \d+ ms\n/gm,''));good+=(s.match(/ ok \d+ ms$/gm)||[]).length;ok(c??1)})})))
  console.log(good+' of '+list.length+' laboratories pass on the real machine, '+list.reduce((n,l)=>n+(l.data.bad||[]).length,0)+' wrong answers refused, '+Math.round((Date.now()-t)/1000)+' s');process.exit(good===list.length?Math.max(...out):1)
 }
 const part=a==='part'?b.split('/').map(Number):null,f=files();let fail=0
 for(const l of part?list.filter((l,i)=>i%part[1]===part[0]):list.filter(l=>l.n>=(+a||1)&&l.n<=(+b||+a||100))){const t=Date.now();let r;try{r=await check(l,f)}catch(e){r=[String(e.stack||e)]}console.log(l.id+' '+(r.length?'✗ '+r.join('\n   '):'ok')+' '+(Date.now()-t)+' ms');fail||=r.length}
 process.exit(fail?1:0)
}
