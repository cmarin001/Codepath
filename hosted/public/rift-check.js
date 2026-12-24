// Judges every kind of level. Pure: no page and no machine. A laboratory is judged from what its own checks answered.
export const plain=t=>String(t??'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^["'`“”]+|["'`“”.]+$/g,'').replace(/\s+/g,' ')
const same=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x))
// The script that asks the machine about each goal. One line per goal: number, exit code, and the value when it is counted there.
export const probe=l=>l.data.do.map(([,c],i)=>typeof c!=='string'?'':c.startsWith('n:')?'echo "'+i+' 0 $('+c.slice(2)+')"':'( '+c+'\n) >/dev/null 2>&1; echo "'+i+' $?"').filter(Boolean).join('\n')
export const asks=l=>l.data.do.map(([,c])=>typeof c!=='string'||c.startsWith('n:'))
export function lab(l,answers,out=''){
 const got={};for(const s of out.split('\n')){const m=/^(\d+) (\d+)(?: (.*))?$/.exec(s.trim());if(m)got[m[1]]={ok:m[2]==='0',value:m[3]}}
 const items=l.data.do.map(([,c],i)=>{const a=plain(answers[i]);if(typeof c!=='string')return !!a&&c.some(x=>plain(x)===a);if(c.startsWith('n:'))return !!a&&a===plain(got[i]?.value);return !!got[i]?.ok})
 return {items,pass:items.every(Boolean)}
}
export const sort=(l,put)=>{const items=l.data.cards.map(([,b],i)=>put[i]===b);return {items,pass:items.every(Boolean),ready:l.data.cards.every((_,i)=>put[i]!==undefined)}}
export function pick(d,on){const ok=d.ok||[],missing=d.need.filter(i=>!on.includes(i)),extra=on.filter(i=>!d.need.includes(i)&&!ok.includes(i));return {missing,extra,pass:!missing.length&&!extra.length,ready:on.length>0}}
export const order=(l,list)=>{const items=list.map((v,i)=>v===i);return {items,pass:items.every(Boolean),ready:true}}
export function plan(l,on){
 const d=l.data,cost=on.reduce((n,i)=>n+d.controls[i][1],0),clamp=n=>Math.max(1,Math.min(5,n))
 const left=d.risks.map(([,p,i],r)=>{for(const c of on){const [a,b]=d.controls[c][2][r]||[0,0];p+=a;i+=b}return clamp(p)*clamp(i)}),harm=on.filter(i=>d.controls[i][3])
 return {cost,left,harm,pass:cost<=d.budget&&left.every(x=>x<=d.cap)&&!harm.length,ready:on.length>0}
}
// A drawing has stages: mark places on it, or give each card a place.
export function map(stage,a){
 if(stage.need)return pick(stage,a)
 const items=stage.cards.map(([,ok],i)=>ok.includes(a[i]));return {items,pass:items.every(Boolean),ready:stage.cards.every((_,i)=>a[i]!==undefined)}
}
export const shuffle=(n,seed)=>{let s=seed*2654435761>>>0;const a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){s=(s*1664525+1013904223)>>>0;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a.every((x,i)=>x===i)?a.reverse():a}
