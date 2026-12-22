const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const source=fs.readFileSync(__dirname+'/../public/realm.js','utf8')
const piano=vm.runInNewContext(source.slice(source.indexOf('const mangoPiano='),source.indexOf('function createStudyPal'))+';mangoPiano')
const rate=44100
const buffers=new Map(),ctx={sampleRate:rate,createBuffer(ch,len){const data=Array.from({length:ch},()=>new Float32Array(len));return {getChannelData:i=>data[i]}}}
assert.equal(new Set(piano.titles).size,4)
for(let i=0;i<4;i++){
 const pool=new Set([0,.4,.9].map(x=>piano.choose(i,()=>x)))
 assert(!pool.has(i)&&pool.size===3)
 const events=piano.score(i)
 assert(events.length>70&&events.some(e=>e.hand===0)&&events.some(e=>e.hand===1))
 assert(events.at(-1).time>24&&events.at(-1).time<29)
 const mix=new Float32Array(30*rate)
 for(const {time,n,v,d} of events){
   if(!buffers.has(n))buffers.set(n,piano.keyBuffer(ctx,n))
   const sound=buffers.get(n).getChannelData(0)
   const offset=Math.round(time*rate)
   for(let j=0;j<sound.length&&offset+j<mix.length;j++){
     mix[offset+j]+=.26*v*sound[j]*Math.exp(-Math.max(0,j/rate-d)/.095)
   }
 }
 const peak=mix.reduce((m,x)=>Math.max(m,Math.abs(x)),0)
 const rms=Math.sqrt(mix.reduce((s,x)=>s+x*x,0)/mix.length)
 assert(peak<1&&rms>.015)
 console.log(piano.titles[i],events.length,'notes, peak',peak.toFixed(3),'RMS',rms.toFixed(3))
}
