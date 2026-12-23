// Judges a program: it runs in every place of the level, and the result decides. The reference program is never compared by text.
import {api,execute,parse,print,size} from './quest-lang.js'
import {changes,some} from './quest-types.js'
import {build} from './quest-world.js'

// A program with several tasks is tried in this many orders: all together, the newest first, the main program first, a little each, and by chance. The chance is always the same.
export const turns=8
const crowded=tree=>some(tree,n=>n.k==='team')
// One full run. Returns every event with a picture of the world after it, so the page can move back and forth.
export function record(place,tree,lang='kotlin',{budget=0,looks=0,keep=true,order=0}={}){
 const world=Object.assign(build(place),{turns:order}),events=[];let actions=0,problem=null,bad=''
 const snap=()=>keep?world.copy():null
 const first=snap()
 try{
  for(const e of execute(tree,world,lang)){
   if(e.k==='act')actions++;if(e.bad)bad=e.bad
   if(keep)events.push({...e,...(looks?{looks:world.looks||0}:{}),...(place.time?{time:world.time}:{}),world:e.k==='act'?snap():events.at(-1)?.world||first,actions})
   if(looks&&world.looks>looks){problem={why:'looks',line:e.line};break}
   if(budget&&actions>budget){problem={why:'budget',line:e.line};break}
  }
 }catch(e){if(!e.text)throw e;problem={why:e.text==='world'?bad:e.text==='loop'?'loop':e.text==='deep'?'deep':e.why||'math',line:e.line,text:e.text}}
 if(!problem&&looks&&world.looks>looks)problem={why:'looks',line:0}
 if(!problem&&world.left().length)problem={why:'left-'+world.left()[0],line:0}
 if(!problem&&place.time&&world.time>place.time)problem={why:'slow',line:0}
 return {ok:!problem,problem,actions,events,first,world,order}
}
const known=(t,type,any)=>t.some(x=>(x.k==='face'||any&&x.k==='class')&&x.name===String(type).split(':').pop())
// What a level asks for besides the result, when the result alone could be reached without the idea it teaches.
const asked={
 class:t=>t.some(c=>c.k==='class'&&c.fields.length&&some(t,n=>n.k==='new'&&n.name===c.name))&&some(t,n=>n.k==='send'&&n.of.k!=='me'),
 face:t=>t.some(f=>f.k==='face'&&t.filter(c=>c.k==='class'&&c.of===f.name).length>1)&&some(t,n=>n.k==='send'&&n.of.k!=='me'),
 lam:t=>some(t,n=>n.k==='lam'),
 // A function that comes back to itself, alone or through another one, and that the program really uses.
 recur:t=>{const fns=Object.fromEntries(t.filter(s=>s.k==='fn').map(f=>[f.name,f])),from=x=>{const seen=new Set,go=y=>some(y,n=>{if(n.k==='run'&&fns[n.name]&&!seen.has(n.name)){seen.add(n.name);go(fns[n.name].body)}});go(x);return seen};return [...from(t.filter(s=>s.k!=='fn'))].some(n=>from(fns[n].body).has(n))},
 // The shape of a pattern: who keeps, wraps, creates or answers objects known only by their interface.
 keeps:t=>t.some(c=>c.k==='class'&&c.fields.some(f=>known(t,f.type))),
 wrap:t=>t.some(c=>c.k==='class'&&c.of&&c.fields.some(f=>known(t,f.type,true))),
 makes:t=>t.some(f=>f.k==='fn'&&known(t,f.ret)&&some(t,n=>n.k==='run'&&n.name===f.name)),
 turns:t=>t.some(c=>c.k==='class'&&c.of&&c.body.some(m=>known(t,m.ret)&&some(t,n=>n.k==='send'&&n.name===m.name))),
 // Tasks that run together and what they use to agree.
 team:t=>some(t,n=>n.k==='task'&&(n.give||n.body.length)),lock:t=>some(t,n=>n.k==='guard'&&n.body.length),mail:t=>some(t,n=>n.k==='share'&&n.op==='take'),count:t=>some(t,n=>n.k==='task'&&some(n.body,m=>m.k==='share'&&m.op!=='send'&&m.op!=='take')),
 // Nothing changes after it is created.
 pure:t=>{const steps=new Set();some(t,n=>{if(n.k==='for')steps.add(n.step)});return !some(t,n=>n.k==='set'&&!steps.has(n)||n.k==='setf'||n.k==='do'&&changes.includes(n.op))}
}
// What a level leaves out: some instructions, or a program without a function of its own.
export function missing(level,tree){
 const text=JSON.stringify(tree),used=level.ban?.find(n=>text.includes('"name":"'+n+'"'))
 if(used)return {why:'ban',name:used}
 const need=level.need?.find(n=>!asked[n](tree));if(need)return {why:'need-'+need}
 const fns=level.fn?tree.filter(s=>s.k==='fn'&&(level.fn==='any'||s.ret!=='nothing')):null
 return fns&&!fns.some(f=>text.includes('"k":"run","name":"'+f.name+'"'))?{why:'nofn'}:null
}
// A path found by the solver, written as a program. The guard hears the number that is right on that map.
export const route=(place,path)=>{let i=0;return path.map(step=>{const name=step.replace('friend.','');return {k:'call',name,...(name===step?{}:{who:'friend'}),...(api[name][3]?{arg:{k:'num',v:place.say[i++]}}:{})}})}
export function trial(level,tree,lang='kotlin'){
 // Learner trees carry line numbers. Trees from the generator do not need them.
 const blocks=size(tree),lacks=missing(level,tree);let actions=0
 if(lacks)return {ok:false,problem:{...lacks,line:0},blocks,at:0}
 if(level.most&&blocks>level.most)return {ok:false,problem:{why:'blocks',line:0},blocks,at:0}
 const orders=crowded(tree)?turns:1
 for(const [at,place] of level.places.entries())for(let order=0;order<orders;order++){
  const r=record(place,tree,lang,{budget:level.budget,looks:level.looks,keep:false,order});if(!order)actions+=r.actions
  if(!r.ok)return {ok:false,at,problem:r.problem,blocks,actions,...(order?{order}:{})}
 }
 return {ok:true,blocks,actions}
}
// Three separate marks: it works, it takes no wasted steps, and it says things once.
export function stars(level,result){return {works:result.ok,efficient:result.ok&&result.actions<=level.par.actions,clear:result.ok&&result.blocks<=level.par.blocks}}
export const read=(code,lang)=>parse(code,lang)
export const reference=(level,lang)=>print(level.ref,lang).text
