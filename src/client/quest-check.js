// Judges a program: it runs in every place of the level, and the result decides. The reference program is never compared by text.
import {execute,parse,print,size} from './quest-lang.js'
import {build} from './quest-world.js'

// One full run. Returns every event with a picture of the world after it, so the page can move back and forth.
export function record(place,tree,lang='kotlin',{budget=0,keep=true}={}){
 const world=build(place),events=[];let actions=0,problem=null,bad=''
 const snap=()=>keep?world.copy():null
 const first=snap()
 try{
  for(const e of execute(tree,world,lang)){
   if(e.k==='act'){actions++;bad=e.bad}
   if(keep)events.push({...e,world:e.k==='act'?snap():events.at(-1)?.world||first,actions})
   if(budget&&actions>budget){problem={why:'budget',line:e.line};break}
  }
 }catch(e){if(!e.text)throw e;problem={why:e.text==='world'?bad:e.text==='loop'?'loop':'math',line:e.line,text:e.text}}
 if(!problem&&world.left().length)problem={why:'left-'+world.left()[0],line:0}
 return {ok:!problem,problem,actions,events,first,world}
}
export function trial(level,tree,lang='kotlin'){
 // Learner trees carry line numbers. Trees from the generator do not need them.
 const blocks=size(tree);let actions=0
 if(level.most&&blocks>level.most)return {ok:false,problem:{why:'blocks',line:0},blocks,at:0}
 for(const [at,place] of level.places.entries()){
  const r=record(place,tree,lang,{budget:level.budget,keep:false});actions+=r.actions
  if(!r.ok)return {ok:false,at,problem:r.problem,blocks,actions}
 }
 return {ok:true,blocks,actions}
}
// Three separate marks: it works, it takes no wasted steps, and it says things once.
export function stars(level,result){return {works:result.ok,efficient:result.ok&&result.actions<=level.par.actions,clear:result.ok&&result.blocks<=level.par.blocks}}
export const read=(code,lang)=>parse(code,lang)
export const reference=(level,lang)=>print(level.ref,lang).text
