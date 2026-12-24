// Starts the image that build.sh made, waits until the machine is ready and keeps its picture for the site.
// node range/snapshot.mjs <folder with vmlinuz, root.cpio, seabios.bin, vgabios.bin>
import {V86} from '../hosted/public/range-vm.js'
import {readFileSync,writeFileSync,readdirSync,unlinkSync} from 'node:fs'
import {zstdCompressSync,constants as z} from 'node:zlib'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
const from=process.argv[2],site=fileURLToPath(new URL('../hosted/public/',import.meta.url)),f=n=>({buffer:new Uint8Array(readFileSync(from+'/'+n)).buffer}),cpu=readFileSync(site+'range-cpu.bin'),MB=192
const vm=new V86({wasm_fn:async e=>(await WebAssembly.instantiate(cpu,e)).instance.exports,memory_size:MB<<20,vga_memory_size:1<<20,bios:f('seabios.bin'),vga_bios:f('vgabios.bin'),bzimage:f('vmlinuz'),initrd:f('root.cpio'),cmdline:'console=ttyS0 quiet loglevel=1 tsc=reliable mitigations=off random.trust_cpu=on rdinit=/init',autostart:true,uart1:true,disable_keyboard:true,disable_mouse:true,disable_speaker:true,net_device:{type:'none'}})
let screen='',line='';const wait={}
vm.add_listener('serial0-output-byte',c=>screen+=String.fromCharCode(c))
vm.add_listener('serial1-output-byte',c=>{const s=String.fromCharCode(c);if(s!=='\n')return void(line+=s);const [id,code,out]=line.replace('\r','').split(' ');line='';wait[id]?.({code:+code,out:Buffer.from(out||'','base64').toString()})})
setTimeout(()=>{console.error('The machine did not start.\n'+screen.slice(0,1500));process.exit(1)},110_000).unref()
let n=0;const run=s=>new Promise(ok=>{const id=String(++n);wait[id]=ok;vm.serial_send_bytes(1,Buffer.from(id+' '+Buffer.from(s).toString('base64')+'\n'))})
await new Promise(ok=>wait.READY=ok)
// Warm the programs that every mission uses, and fill the free memory with zeros so that the picture is small.
await run('net warm 10.7.0.200; ip netns del warm; ip link del lab0; sed -i "/ warm$/d" /etc/hosts; id cadet; su cadet -c true; ls -l /; true')
await run('echo 3 >/proc/sys/vm/drop_caches; mkdir /run/z; mount -t tmpfs -o size=95% tmpfs /run/z; head -c $(( $(awk "/MemAvailable/{print \\$2}" /proc/meminfo)*1024 - 9000000 )) /dev/zero > /run/z/z; umount /run/z; rmdir /run/z')
await new Promise(ok=>setTimeout(ok,1500));await vm.stop();await new Promise(ok=>setTimeout(ok,200))
const state=new Uint8Array(await vm.save_state()),small=zstdCompressSync(state,{params:{[z.ZSTD_c_compressionLevel]:+process.env.LEVEL||19,[z.ZSTD_c_windowLog]:26,[z.ZSTD_c_nbWorkers]:6}}),part=9<<20
for(const d of [site,site+'../../src/client/',site+'../../dist/'])for(const n of readdirSync(d))if(/^range-state-\d+\.bin$/.test(n))unlinkSync(d+n)
let parts=0;for(let i=0;i<small.length;i+=part)writeFileSync(site+'range-state-'+(++parts)+'.bin',small.subarray(i,i+part))
const js=site+'range.js',version=createHash('sha256').update(small).update(cpu).digest('hex').slice(0,12)
writeFileSync(js,readFileSync(js,'utf8').replace(/export const image=\{.*\}/,"export const image={version:'"+version+"',memory:"+MB+"<<20,parts:"+parts+",bytes:"+(small.length+cpu.length)+"}"))
console.log('Picture '+version+': '+(state.length/1e6).toFixed(0)+' MB, '+(small.length/1e6).toFixed(1)+' MB compressed in '+parts+' parts');process.exit(0)
