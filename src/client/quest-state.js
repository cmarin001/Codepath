// The learner's record in the adventure: what is open, what is solved and what needs review. Pure rules, no page.
import {bands,playable,worlds} from './quest-levels.js'
export const blank=()=>({lang:'kotlin',mode:'both',hero:null,sound:false,speed:1,seen:{},levels:{},code:{},concepts:{},said:{}})
export const clean=s=>s&&typeof s==='object'&&s.levels?{...blank(),...s}:blank()
export const id=(world,n)=>`w${world}-${String(n).padStart(3,'0')}`
const solved=(s,world,from=1,to=100)=>{let k=0;for(let n=from;n<=to;n++)if(s.levels[id(world,n)]?.s)k++;return k}
export const count=solved
export const pass=40
// know(unit) says whether the learner passed that roadmap lesson, such as n:truth or l:0. Reading it is not enough: the lesson has its own checks.
export function world(s,n,know){
 if(n>playable)return {open:false,built:false,need:[]}
 const need=worlds[n-1].needs.filter(l=>!know(l)),before=n>1?Math.max(0,pass-solved(s,worlds[n-1].after||n-1)):0
 return {open:!need.length&&!before,built:true,need,before}
}
export const range=band=>{const from=bands.slice(0,band).reduce((a,b)=>a+b,0)+1;return [from,from+bands[band]-1]}
export const bandOf=n=>bands.findIndex((_,b)=>n<=range(b)[1])
// The next group opens with four of every five levels solved, so nobody is stuck on one of them.
export function band(s,n,b){if(!b)return 0;const [from,to]=range(b-1);return Math.max(0,Math.ceil((to-from+1)*.8)-solved(s,n,from,to))+(b>1?band(s,n,b-1):0)}
export const open=(s,l,know)=>world(s,l.world,know).open&&!band(s,l.world,l.band)
export function attempt(s,level,result,stars,hints,now){
 const r=s.levels[level.id]??={s:0,t:0,h:0},first=!r.s
 r.t++;r.h=Math.max(r.h,hints)
 if(result.ok){
  r.s|=1|(stars.efficient?2:0)|(stars.clear?4:0);r.d??=now
  r.a=Math.min(r.a??1e9,result.actions);r.b=Math.min(r.b??1e9,result.blocks)
 }
 for(const c of level.concepts){
  const k=s.concepts[c]??={good:0,misses:0,review:false}
  if(!result.ok){if(++k.misses>=3)k.review=true}
  else if(first){if(hints<4){k.good++;k.misses=0;if(r.t<=3)k.review=false}else k.review=true}
 }
 return first&&result.ok
}
export const marks=r=>r?[1,2,4].filter(b=>r.s&b).length:0
// Shown by doing it: five different levels without the solution, and nothing waiting for review.
export const mastered=(s,c)=>(s.concepts[c]?.good||0)>=5&&!s.concepts[c].review
