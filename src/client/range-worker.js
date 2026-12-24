// The training computer: a complete Linux machine emulated inside this worker. It is a separate thread without page, storage
// or account, and after loading it loses its network functions. The machine itself has no network card and no disk.
import {V86} from './range-vm.js'
let vm,line='',tty=[]
const say=(type,data)=>postMessage({type,...data})
const remove=k=>{try{Object.defineProperty(self,k,{value:undefined,configurable:false,writable:false})}catch{}}
for(const k of ['error','unhandledrejection'])self.addEventListener(k,e=>say('broken',{why:String(e.reason?.message||e.message||k)}))
self.onmessage=async({data:m})=>{
 if(m.type==='start'){
  // The emulated machine cannot call these, but the emulator does not need them either. It makes one clock thread at the start, so Worker goes last.
  for(const k of ['fetch','XMLHttpRequest','WebSocket','EventSource','WebTransport','indexedDB','caches','BroadcastChannel','importScripts'])remove(k)
  try{
   vm=new V86({wasm_fn:async env=>(await WebAssembly.instantiate(m.cpu,env)).instance.exports,memory_size:m.memory,vga_memory_size:1<<20,initial_state:{buffer:m.state},autostart:true,uart1:true,disable_keyboard:true,disable_mouse:true,disable_speaker:true,net_device:{type:'none'}})
   vm.add_listener('serial0-output-byte',b=>{tty.push(b);if(tty.length===1)setTimeout(()=>{const t=new Uint8Array(tty);tty=[];say('tty',{t})},8)})
   vm.add_listener('serial1-output-byte',b=>{if(b===10){say('agent',{line:line.replace(/\r/g,'')});line=''}else line+=String.fromCharCode(b)})
   vm.add_listener('emulator-ready',()=>{remove('Worker');say('ready')})
  }catch(e){say('broken',{why:String(e?.message||e)})}
 }
 else if(!vm)return
 else if(m.type==='tty')vm.serial_send_bytes(0,m.t)
 else if(m.type==='agent')vm.serial_send_bytes(1,m.t)
 else if(m.type==='pause')vm.stop()
 else if(m.type==='go')vm.run()
}
