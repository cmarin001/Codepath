// The learner's record in The Fractured Timeline. Pure rules, no page. It is stored per account under codepath-rift-v1.
import {id} from './rift-worlds.js'
export const blank=()=>({v:1,film:false,levels:{},notes:{}})
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x),name=/^w\d{1,2}-\d{3}$/
export const noteLimit=1500
export function clean(s){
 if(!obj(s))return blank()
 const levels={},notes={}
 for(const [k,r] of Object.entries(obj(s.levels)?s.levels:{}))if(name.test(k)&&obj(r))levels[k]={...r,s:(+r.s||0)&7,t:+r.t||0,h:Math.min(5,Math.max(0,+r.h||0))}
 for(const [k,t] of Object.entries(obj(s.notes)?s.notes:{}))if(name.test(k)&&typeof t==='string'&&t)notes[k]=t.slice(0,noteLimit)
 return {...s,v:1,film:!!s.film,levels,notes}
}
const solved=(s,w,a,b)=>{let k=0;for(let n=a;n<=b;n++)if(s.levels[id(w,n)]?.s&1)k++;return k}
export const count=(s,w)=>solved(s,w,1,100)
// A chapter opens when eight of the ten levels of each chapter before it are solved, so one hard level never closes the road.
export const missing=(s,w,band)=>{for(let b=0;b<band;b++){const need=8-solved(s,w,b*10+1,b*10+10);if(need>0)return need}return 0}
export const open=(s,l)=>!missing(s,l.world,l.band)||!!(s.levels[l.id]?.s&1)
export const next=(s,levels)=>levels.find(l=>open(s,l)&&!(s.levels[l.id]?.s&1))
// Star 1: solved. Star 2: without reading the worked solution. Star 4: without any hint. A repeated level can win the stars that were missing.
export function record(s,l,hints,now){
 const r=s.levels[l.id]??={s:0,t:0,h:0},first=!(r.s&1);r.t++;r.h=Math.max(r.h,hints);r.s|=1|(hints<5?2:0)|(hints<1?4:0);r.d??=now;return first
}
export const marks=r=>[1,2,4].filter(b=>r?.s&b).length
// Mastery needs evidence: solved without the worked solution.
export const proven=(s,i)=>!!(s.levels[i]?.s&2)
export const titles=[['Light keeper|Guardián de la luz',['Rebuild'],8],['Investigator|Investigador',['Investigate'],15],['Shield|Escudo',['Defend'],12],['Honest auditor|Auditor honesto',['Audit'],12],['Surgeon of incidents|Cirujano de incidentes',['Contain'],6],['Flag finder|Buscador de banderas',['Flag','Puzzle'],9],['Heart of the watchtower|Corazón de la torre',['Boss'],5]]
export const honours=(s,levels)=>titles.map(([name,modes,need])=>{const n=levels.filter(l=>modes.includes(l.mode)&&proven(s,l.id)).length;return {name,n:Math.min(n,need),need,done:n>=need}})
