// The learner's record in Designing the New Era. Pure rules, no page. It is stored per account under codepath-era-v1.
import {bands,id} from './era-levels.js'
import {clean as design} from './era-parts.js'
export const blank=()=>({v:1,levels:{},real:{},guess:{good:0,all:0},album:[]})
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)
export const albumLimit=30
export function clean(s){
 if(!obj(s))return blank()
 const levels={};for(const [k,r] of Object.entries(obj(s.levels)?s.levels:{}))if(/^w\d{1,2}-\d{3}$/.test(k)&&obj(r))levels[k]={...r,s:(+r.s||0)&7,t:+r.t||0,h:+r.h||0}
 const album=(Array.isArray(s.album)?s.album:[]).filter(obj).slice(0,albumLimit).map((a,i)=>({id:String(a.id||'a'+i).replace(/\W/g,'').slice(0,20),name:String(a.name||'').slice(0,80),from:/^w\d{1,2}-\d{3}$/.test(a.from)?a.from:'',own:obj(a.own)?numbers(a.own):null,design:design(a.design),notes:String(a.notes||'').slice(0,3000),at:+a.at||0}))
 const real={};for(const [k,v] of Object.entries(obj(s.real)?s.real:{}).slice(0,50))if(/^[a-z]{2,12}$/.test(k)&&+v>0)real[k]=+v
 return {...s,v:1,levels,real,guess:{good:+s.guess?.good||0,all:+s.guess?.all||0},album}
}
export const ownFields={read:[0,5000,50],write:[0,2000,5],job:[0,500,0],file:[0,2000,0],gb:[1,20000,10],clock:[0,6000,0],far:[5,500,40],by:[0,3,0]}
export const numbers=o=>Object.fromEntries(Object.entries(ownFields).map(([k,[a,b,d]])=>[k,Number.isFinite(+o?.[k])&&o?.[k]!==''&&o?.[k]!=null?Math.min(b,Math.max(a,+o[k])):d]))
const solved=(s,w,a,b)=>{let k=0;for(let n=a;n<=b;n++)if(s.levels[id(w,n)]?.s&1)k++;return k}
export const count=(s,w)=>solved(s,w,1,100)
// A group opens when four of every five levels of the one before are solved, so one hard level never closes the road.
export const missing=(s,w,band)=>{for(let b=1;b<=band;b++){const [x,y]=bands[b-1],need=Math.ceil((y-x+1)*.8)-solved(s,w,x,y);if(need>0)return need}return 0}
export const open=(s,l)=>!missing(s,l.world,l.band)||!!(s.levels[l.id]?.s&1)
export const next=(s,levels)=>levels.find(l=>open(s,l)&&!(s.levels[l.id]?.s&1))
export function record(s,l,stars,hints,now){
 const r=s.levels[l.id]??={s:0,t:0,h:0},first=!(r.s&1);r.t++;r.h=Math.max(r.h,hints)
 if(stars&1){r.s|=stars;r.d??=now;delete r.w}
 return first&&!!(stars&1)
}
export const marks=r=>[1,2,4].filter(b=>r?.s&b).length
// Titles are shown for what was done. They give no points and never touch the MOTIFF ranking.
export const titles=[['Builder|Constructor',['Build','Evolve'],10],['Mechanic|Mecánico',['Repair','Investigate'],10],['Storm keeper|Guardián de tormentas',['Survive','Rescue','Defend'],8],['Good steward|Buen administrador',['Optimize'],6],['Surveyor|Agrimensor',['Estimate'],8],['Listener|Buen oído',['Clarify','Divide','Order'],12],['Weaver of turns|Quien teje los turnos',['Cross'],12],['Fair hand|Mano justa',['Deal'],12],['Calm hand|Mano serena',['Drill'],12],['Keeper of the seal|Quien guarda el sello',['Seal'],12],['Steady helm|Timón firme',['Yard'],12],['Lamplighter|Quien enciende las farolas',['City'],12],['Mapmaker|Cartografía del mundo',['Globe'],12],['Festival host|Anfitrión del festival',['Boss'],5]]
export const honours=(s,levels)=>titles.map(([name,modes,need])=>{const n=levels.filter(l=>modes.includes(l.mode)&&s.levels[l.id]?.s&1).length;return {name,n:Math.min(n,need),need,done:n>=need}}).concat([{name:'Prophet: predicted what would happen|Profeta: predijo lo que pasaría',n:Math.min(s.guess.good,25),need:25,done:s.guess.good>=25}])
