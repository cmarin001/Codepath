const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const source=fs.readFileSync(__dirname+'/../public/realm.js','utf8')
const code=source.slice(source.indexOf('const mangoPiano='),source.indexOf('function createStudyPal'))+';mangoPiano'
const piano=vm.runInNewContext(code)
const rate=24000
const buffers=new Map(),ctx={sampleRate:rate,createBuffer(ch,len){const data=Array.from({length:ch},()=>new Float32Array(len));return {getChannelData:i=>data[i]}}}
assert.equal(new Set(piano.titles).size,4)
// Piano notes and backing tracks have separate jobs, but share one clock.
const channels=Object.keys(piano.channels)
const bassLines=[
 [40,35,33,35,40,35,33,35,37,35,33,33,37,35,33,37,39],
 [45,45,45,45,45,45,42,40,38],
 [42,40,38,37,35,31,40,40,45,43,42,41,40,40],
 [45,43,41,40,45,43,41,40,45,43,41,40,45,43,41,40]
]
const chorusLines=[
 [40,35,37,35,45,37,39,40,35,37,35,45,37,39,45],
 [45,44,42,35,37,38,40,40,45,44,42,35,37,38,40,40,45,40,40,45],
 [45,42,38,37,35,40,40,45,37,38,41,40,40,38,38,45],
 [41,43,40,45,41,43,40,45,41,43,40,45,41,43,40,45]
]
for(let i=0;i<4;i++){
 const pool=new Set([0,.4,.9].map(x=>piano.choose(i,()=>x)))
 assert(!pool.has(i)&&pool.size===3)
 const {events,sections,beat,duration}=piano.arrange(i)
 const section=name=>sections.find(s=>s.en===name)?.time
 const verse=section('Verse'),chorus=section('Chorus'),end=section('Trumpet break')??duration
 assert(verse<chorus&&end-chorus>=16*beat-.001&&duration>30)
 const position=e=>(e.time-events[0].time)/beat
 const notes=Array.from(events)
 assert(notes.every((e,k)=>e.d>0&&e.time+e.d<duration&&(!k||e.time>=notes[k-1].time)))
 assert(notes.every(e=>e.track==='piano'?[0,1].includes(e.hand):e.hand===undefined))
 for(const track of channels){
   assert(notes.some(e=>e.track===track&&e.time>=chorus&&e.v>0),track)
 }
 const left=notes.filter(e=>e.hand===0&&e.n<=45&&Math.abs(position(e)-Math.round(position(e)))<.001)
 const opening=left.filter(e=>i===3?e.time>=verse&&e.time<chorus:e.time<(i===0?chorus:verse))
 assert.deepEqual(opening.map(e=>e.n),bassLines[i])
 assert.deepEqual(left.filter(e=>e.time>=chorus&&e.time<end).map(e=>e.n),chorusLines[i])
 if(i===0){
   for(const [b,keys] of [[30,[37,57,61,64,73]],[31,[39,59,63,66,75]],[32,[40,59,64,68,76]]]){
     const attack=notes.filter(e=>e.track==='piano'&&Math.abs(position(e)-b)<.2)
     assert.deepEqual(attack.map(e=>e.n).sort((a,b)=>a-b),keys)
   }
 }
 if(i===3){
   assert(Math.abs(120/beat-148.2)<.001)
   assert(Math.abs(end-chorus-32*beat)<.001)
   for(const voice of ['electric','fingerBass','horns'])assert(notes.some(e=>e.voice===voice))
   for(const drum of ['shaker','rim','conga','cymbal'])assert(notes.some(e=>e.track==='drums'&&e.n===drum))
   const riff=[57,60,55,57,60,55,55,57,60,55,57]
   for(let pass=0;pass<3;pass++){
     const bar=notes.filter(e=>Math.floor((position(e)+.001)/8)===pass)
     const lead=bar.filter(e=>e.hand===1)
     assert.deepEqual(lead.map(e=>e.n),riff)
     assert.deepEqual(lead.map(e=>Math.round((position(e)-pass*8)*4)),[0,2,4,6,9,11,13,15,19,22,24])
     if(!pass)assert.equal(bar.length,lead.length)
     else{
       const bass=bar.filter(e=>e.track==='bass')
       assert.deepEqual(bass.filter(e=>e.n!==44).map(e=>e.n),riff.map(n=>n-12))
       assert.equal(bass.filter(e=>e.n===44).length,3)
     }
   }
   const Am=[60,64,69],G=[59,62,67],F=[60,65,69],Em=[64,67,71],E=[59,64,68]
   const refrain=[[57,60,65],G,E,Am]
   const changes=[Am,G,F,Em,Am,G,F,Em,Am,G,F,Em,Am,G,F,E,...refrain,...refrain,...refrain,...refrain]
   const guitar=notes.filter(e=>e.track==='guitar'&&e.time>=verse&&e.time<end)
   changes.forEach((keys,index)=>{
     for(const offset of [.5,1.5]){
       const hits=guitar.filter(e=>e.d<.3*beat&&Math.abs(position(e)-(24+index*2+offset))<.08)
       assert.deepEqual(hits.map(e=>e.n),keys.slice().reverse())
     }
   })
   assert.deepEqual(guitar.filter(e=>e.d>.3*beat).map(e=>e.n),[60,62,64,60])
   assert(notes.some(e=>e.track==='brass'&&e.time>=end))
 }
 const mix=new Float32Array(Math.ceil(duration*rate))
 for(const {track,voice,time,n,v,d} of events){
   const key=voice+':'+n
   if(!buffers.has(key))buffers.set(key,piano.sample(ctx,voice,n))
   const sound=buffers.get(key).getChannelData(0),offset=Math.round(time*rate)
   const gain=.26*v*piano.channels[track][2]/100,release=piano.release(track)
   for(let j=0;j<sound.length&&offset+j<mix.length;j++){
     mix[offset+j]+=gain*sound[j]*Math.exp(-Math.max(0,j/rate-d)/release)
   }
 }
 let peak=0,power=0
 for(let j=Math.floor(chorus*rate);j<mix.length;j++)power+=mix[j]**2
 for(const value of mix)peak=Math.max(peak,Math.abs(value))
 const rms=Math.sqrt(power/(mix.length-chorus*rate))
 assert(peak<1&&rms>.015)
 console.log(piano.titles[i],duration.toFixed(1),'seconds, peak',peak.toFixed(3),'chorus RMS',rms.toFixed(3))
}
// Advance the audio clock through a whole song and inspect the actual gain routes.
{
 let pump,frame,heading={},time=0,stopped=0,started=[],stored=new Map()
 const param=()=>({value:0,setValueAtTime(v){this.value=v},setTargetAtTime(v){this.value=v},cancelScheduledValues(){},linearRampToValueAtTime(){}})
 const node=()=>({connect(to){this.to=to}})
 const audio={
   ...ctx,get currentTime(){return time},
   createGain:()=>({...node(),gain:param()}),
   createStereoPanner:()=>({...node(),pan:param()}),
   createDynamicsCompressor:()=>({...node(),threshold:param(),ratio:param()}),
   createDelay:()=>({...node(),delayTime:param()}),createBiquadFilter:()=>({...node(),frequency:param()}),
   createBufferSource:()=>({...node(),start(t){started.push([t,this.to.to])},stop(t){if(t<time+.1)stopped++}})
 }
 const mock={
   AudioContext:class{constructor(){return audio}},
   localStorage:{getItem:k=>stored.get(k)??null,setItem:(k,v)=>stored.set(k,v)},
   setInterval(fn){pump=fn;return 1},clearInterval(){pump=null},
   requestAnimationFrame(fn){frame=fn;return 1},cancelAnimationFrame(){frame=null},
   document:{documentElement:{lang:'es'}}
 }
 const app=vm.runInNewContext(code,mock)
 const piece={style:{},animate(){}}
 const root={querySelector:()=>heading,querySelectorAll:()=>Array(22).fill(piece)}
 const player=app.player(root),{events,sections}=app.arrange(3)
 const {duration}=player.play(3)
 assert(started.length>0&&started.length<events.length)
 player.level('bass',0)
 const chorus=sections.find(s=>s.es==='Coro')
 for(;time<duration;time+=.15){
   pump()
   if(time>=chorus.time&&time<chorus.time+.15){frame();assert.match(heading.textContent,/Coro/)}
 }
 assert.equal(started.length,events.length)
 const routes=new Map()
 started.forEach(([t,bus],i)=>{
   const e=events[i]
   assert.equal(t,e.time)
   if(routes.has(e.track))assert.equal(bus,routes.get(e.track))
   routes.set(e.track,bus)
 })
 assert.equal(new Set(routes.values()).size,5)
 assert(routes.get('guitar').to.pan.value<0&&routes.get('brass').to.pan.value>0)
 assert.equal(routes.get('guitar').to.to,routes.get('piano').to)
 assert.equal(routes.get('bass').gain.value,0)
 assert(routes.get('piano').gain.value>0)
 player.level('bass',42)
 assert.equal(routes.get('bass').gain.value,.42)
 assert.equal(app.player(root).levels.bass,42)
 player.stop()
 assert(!pump&&!frame&&stopped>0)
}
