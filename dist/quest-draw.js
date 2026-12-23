// Shared pencil of the level families: small trees for programs, a repeatable dice and the map drawn from a route.
// Route letters: F walk  L R turn  J jump  E food  K key  O open the door ahead  P parcel  H house  W fountain
// a b c levers  G gate ahead  T timed gate ahead  Z rest  d a door left closed  q a puddle left alone  B bridge ahead  S stone road ahead
// N sign with a number  M board with several numbers  Y guard who waits for numbers
export const call=name=>({k:'call',name}),ask=name=>({k:'ask',name}),not=a=>({k:'not',a}),bin=(op,a,b)=>({k:'bin',op,a,b})
export const when=(c,then,other=null)=>({k:'if',c,then,else:other}),during=(c,body)=>({k:'while',c,body}),times=(n,body)=>({k:'repeat',n:{k:'num',v:n},body})
export const act={F:'moveForward',L:'turnLeft',R:'turnRight',J:'jump',E:'eat',K:'pickUp',O:'openDoor',P:'pickUp',H:'drop',W:'drink',a:'pull',b:'pull',c:'pull',Z:'rest'}
export const doing=route=>[...route].filter(c=>act[c]).map(c=>call(act[c]))
export function random(text){let h=2166136261;for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619);return ()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
export const tools=r=>({int:(a,b)=>a+Math.floor(r()*(b-a+1)),pick:a=>a[Math.floor(r()*a.length)],chance:p=>r()<p,
 // A written-out shuffle. Sorting with a random comparison gives other levels in other browsers.
 mix:a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}})

// Draws one or more routes that share a start. Returns null when a route touches itself, so no shortcut appears by accident.
export function carve(routes,{d=1,back=false,bridge=true,flags,nums=[],say,open}={}){
 const cells=new Map([['0,0','.']]),links=new Set(),step=[[0,-1],[1,0],[0,1],[-1,0]]
 const signs=new Map();let wait=0,order=''
 for(const [ri,route] of routes.entries()){
  const again=ri>0;let x=0,y=0,h=d,t=0,plan=''
  const at=(n=1)=>(x+step[h][0]*n)+','+(y+step[h][1]*n),free=k=>!cells.has(k)
  for(const c of route){
   if(c==='L')h=(h+3)%4;else if(c==='R')h=(h+1)%4
   else if(c==='F'){const k=at(),old=cells.get(k);if(old===undefined)cells.set(k,'.');else if(old==='~'||!back&&!again&&!'DGT=%'.includes(old))return null;links.add([x+','+y,k].sort().join('|'));[x,y]=k.split(',').map(Number);if(old==='T')wait=t}
   else if(c==='J'){const m=at(),k=at(2);if(!(again&&cells.get(m)==='~')&&(!free(m)||!free(k)))return null;cells.set(m,'~');if(free(k))cells.set(k,'.');links.add([x+','+y,m].sort().join('|'));links.add([m,k].sort().join('|'));[x,y]=k.split(',').map(Number)}
   else if('OGTBSdq'.includes(c)){const k=at();if(!free(k)){if(again)continue;return null}cells.set(k,{O:'D',d:'D',G:'G',T:'T',B:'=',S:'%',q:'~'}[c]);links.add([x+','+y,k].sort().join('|'))}
   else if(c!=='Z'){const k=x+','+y,put={E:'f',K:'k',P:'p',H:'H',W:'W',N:'n',M:'m',Y:'Q'}[c]||c;if(cells.get(k)!=='.'&&!(again&&cells.get(k)===put))return null;cells.set(k,put);if('abc'.includes(c))plan+=c;if((c==='N'||c==='M')&&!signs.has(k))signs.set(k,nums[signs.size])}
   if(act[c])t++
  }
  order=plan||order
 }
 const xs=[...cells.keys()].map(k=>k.split(',').map(Number)),x0=Math.min(...xs.map(p=>p[0])),y0=Math.min(...xs.map(p=>p[1])),w=Math.max(...xs.map(p=>p[0]))-x0+1,h=Math.max(...xs.map(p=>p[1]))-y0+1
 if(w>9||h>8)return null
 for(const [x,y] of xs)for(const [a,b] of [[1,0],[0,1]]){const k=(x+a)+','+(y+b);if(cells.has(k)&&!links.has([x+','+y,k].sort().join('|')))return null}
 const rows=Array.from({length:h+2},()=>Array(w+2).fill('#'));for(const [k,c] of cells){const [x,y]=k.split(',').map(Number);rows[y-y0+1][x-x0+1]=c}
 return {rows:rows.map(r=>r.join('')),x:1-x0,y:1-y0,d,...(wait?{wait}:{}),...(order?{order}:{}),...(flags?{flags,bridge}:{}),...(open===undefined?{}:{bridge:open}),...(say?{say}:{}),...(signs.size?{signs:Object.fromEntries([...signs].map(([k,v])=>{const [x,y]=k.split(',');return [(x-x0+1)+','+(y-y0+1),v]}))}:{})}
}
export const mirror=s=>s.replace(/[LR]/g,c=>c==='L'?'R':'L')
// Two levels are the same exercise when only lengths, side or direction change.
export const shape=routes=>{const s=routes.map(r=>r.replace(/F+/g,'F')).join('/'),m=mirror(s);return s<m?s:m}

export const walk=(g,min=1,max=3)=>'F'.repeat(g.int(min,max)),side=g=>g.pick(['L','R'])
