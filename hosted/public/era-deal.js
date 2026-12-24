// The dealer: how a rule shares requests or data among several doors. A door is a server, a partition or a store.
// It is a model: the rows are invented from a short description, always the same ones, and every number is counted on them.
// A column of a scene is one of these:
//  {name,list:[['Lima|Lima',5,2],…]}   named values with their share, and (optional) how much work each row brings
//  {name,many:300,skew:1}              many keys; with skew 1 the first is asked twice as much as the second, three times the third…
//  {name,time:30}                      time goes on: the first rows are day 1 and the last ones the last day
//  {name,of:'day',div:7}               calculated from another column (the week of the day)
//  {name,of:'user',many:5}             each user always has the same one
export const hows={
turns:['Taking turns|Por turnos','One for each door, in a circle. It does not look at anything.|Una para cada puerta, en círculo. No mira nada.'],
weigh:['Turns, more for the strong|Turnos, más para las fuertes','A door that is twice as strong gets two turns.|Una puerta el doble de fuerte recibe dos turnos.'],
chance:['By chance|Al azar','Each request goes to any door.|Cada petición va a cualquier puerta.'],
two:['The quieter of two|La más tranquila de dos','Looks at two doors by chance and chooses the one with less work.|Mira dos puertas al azar y elige la que tiene menos trabajo.'],
least:['The one with least work|La que tiene menos trabajo','Looks at all the doors and chooses the quietest.|Mira todas las puertas y elige la más tranquila.'],
range:['In order, by ranges|En orden, por tramos','The first keys live behind door 1, the last ones behind the last door.|Las primeras claves viven tras la puerta 1; las últimas, tras la última.'],
hash:['Mix and divide (hash mod n)|Mezclar y dividir (hash mod n)','Turns the key into a number without order. The remainder of the division says the door.|Convierte la clave en un número sin orden. El resto de la división dice la puerta.'],
ring:['Mix on a ring (consistent hash)|Mezclar en un anillo (hash consistente)','Keys and doors live on a circle. Each key goes to the next door.|Las claves y las puertas viven en un círculo. Cada clave va a la puerta siguiente.'],
table:['A list of keys|Una lista de claves','A small list says behind which door each key lives. The heavy ones are placed first.|Una lista pequeña dice tras qué puerta vive cada clave. Las pesadas se colocan primero.']}
export const keyed=how=>['range','hash','ring','table'].includes(how)
export function hash(text){let h=2166136261;for(const c of String(text)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);h^=h>>>16;return h>>>0}
const part=text=>hash(text)/4294967296
const memo=new WeakMap()
export function rows(scene){
 if(memo.has(scene))return memo.get(scene)
 const n=scene.rows||3000,cols=Object.entries(scene.cols),pick={}
 for(const [k,c] of cols){const p=c.list?c.list.map(v=>v[1]):c.many&&!c.of?Array.from({length:c.many},(_,i)=>(i+1)**-(c.skew||0)):null;if(p){const all=p.reduce((a,b)=>a+b,0);let s=0;pick[k]=p.map(x=>s+=x/all)}}
 const find=(k,x)=>{let a=0,b=pick[k].length-1;while(a<b){const m=a+b>>1;if(pick[k][m]>x)b=m;else a=m+1}return a}
 const list=Array.from({length:n},(_,i)=>{const r={i};let w=1
  for(const [k,c] of cols){r[k]=c.time?Math.floor(i*c.time/n):c.div?Math.floor(r[c.of]/c.div):c.of?hash(k+r[c.of])%c.many:find(k,part(k+i));if(c.list?.[r[k]][2])w*=c.list[r[k]][2]}
  r.w=scene.fresh&&i<n*(1-scene.fresh)?0:w;return r})
 memo.set(scene,list);return list
}
const keyOf=(r,a)=>a.by.split('+').map(k=>r[k]).join('.')+(a.salt>1?'#'+r.i%a.salt:'')
const order=(x,y)=>{const a=x.split(/[.#]/).map(Number),b=y.split(/[.#]/).map(Number);for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];return 0}
const least=(load,power,among)=>among.reduce((a,b)=>load[b]/power[b]<load[a]/power[a]-1e-9?b:a)
// The door of every row. With 'grow', one more door opens (or the last one closes), and each rule does what it does in real life.
function place(scene,a,doors,from){
 const list=rows(scene),power=Array.from({length:doors},(_,i)=>scene.power?.[i]||1),load=power.map(()=>0),all=[...load.keys()],put=(d,r)=>{load[d]+=r.w;return d}
 if(a.how==='turns')return list.map(r=>r.i%doors)
 if(a.how==='weigh'){const now=power.map(()=>0),sum=power.reduce((x,y)=>x+y,0);return list.map(()=>{power.forEach((p,i)=>now[i]+=p);const d=now.indexOf(Math.max(...now));now[d]-=sum;return d})}
 if(a.how==='chance')return list.map(r=>hash('c'+r.i)%doors)
 if(a.how==='two')return list.map(r=>{const x=hash('a'+r.i)%doors,y=(x+1+hash('b'+r.i)%(doors-1||1))%doors;return put(least(load,power,[x,y]),r)})
 if(a.how==='least')return list.map(r=>put(least(load,power,all),r))
 const keys=list.map(r=>keyOf(r,a)),weight=new Map();keys.forEach((k,i)=>weight.set(k,(weight.get(k)||0)+list[i].w+1e-6))
 const names=[...weight.keys()].sort(order),home=new Map()
 if(a.how==='hash')for(const k of names)home.set(k,hash(k)%doors)
 if(a.how==='ring'){const points=all.flatMap(d=>Array.from({length:120},(_,j)=>[hash('door'+d+'/'+j),d])).sort((x,y)=>x[0]-y[0]);for(const k of names){const h=hash(k);let x=0,y=points.length;while(x<y){const m=x+y>>1;if(points[m][0]>=h)y=m;else x=m+1}home.set(k,points[x%points.length][1])}}
 if(from&&(a.how==='range'||a.how==='table')){// These two are moved by hand: only what is needed changes its door.
  const at=new Map();keys.forEach((k,i)=>at.set(k,from[i]));const size=[];for(const [k,d] of at)size[d]=(size[d]||0)+weight.get(k)
  if(doors<size.length){const last=doors;for(const k of names)home.set(k,at.get(k)===last?a.how==='range'?last-1:-1:at.get(k));if(a.how==='table'){size.length=doors;for(const k of [...names].filter(k=>home.get(k)<0).sort((x,y)=>weight.get(y)-weight.get(x))){const d=least(size,power,all);size[d]+=weight.get(k);home.set(k,d)}}}
  else{const fair=size.reduce((x,y)=>x+y,0)/doors,to=doors-1;for(const k of names)home.set(k,at.get(k));let got=0
   if(a.how==='range'){const full=size.indexOf(Math.max(...size)),mine=names.filter(k=>at.get(k)===full);for(let i=mine.length-1;i>0&&got+weight.get(mine[i])/2<size[full]/2;i--){got+=weight.get(mine[i]);home.set(mine[i],to)}}
   else for(const k of [...names].sort((x,y)=>weight.get(y)-weight.get(x))){const d=at.get(k),w=weight.get(k);if(size[d]-w>=fair*.97&&got+w<=fair*1.03){size[d]-=w;got+=w;home.set(k,to)}}}
 }else if(a.how==='range')names.forEach((k,i)=>home.set(k,Math.floor(i*doors/names.length)))
 else if(a.how==='table'){for(const k of [...names].sort((x,y)=>weight.get(y)-weight.get(x)||order(x,y))){const d=least(load,power,all);load[d]+=weight.get(k);home.set(k,d)}}
 return keys.map(k=>home.get(k))
}
// What a rule achieves: the load and the data behind each door, the doors that a question visits, and what moves when a door opens or closes.
export function deal(scene,choice){
 const a=tidy(scene,choice),list=rows(scene),at=place(scene,a,a.doors),total=list.reduce((s,r)=>s+r.w,0)||1
 const doors=Array.from({length:a.doors},(_,i)=>({load:0,gb:0,limit:(scene.power?.[i]||1)*(scene.bear||0),top:new Map()}))
 list.forEach((r,i)=>{const d=doors[at[i]];d.load+=r.w/total*scene.rps;d.gb+=(scene.gb||0)/list.length;const k=keyed(a.how)?keyOf(r,{...a,salt:1}):'';if(k)d.top.set(k,(d.top.get(k)||0)+r.w/total*scene.rps)})
 for(const d of doors){const [k,v]=[...d.top].reduce((x,y)=>y[1]>x[1]?y:x,['',0]);d.first=k;d.share=v;delete d.top}
 const asks=(scene.asks||[]).map(q=>{const seen=new Map();list.forEach((r,i)=>{const k=q.col.split('+').map(c=>r[c]).join('.');if(!seen.has(k))seen.set(k,new Set());seen.get(k).add(at[i])});return {...q,got:Math.max(...[...seen.values()].map(s=>s.size))}})
 const next=a.doors+(scene.grow||1),after=next>0?place(scene,a,next,at):at,move=after.filter((d,i)=>d!==at[i]).length/list.length*100
 return {choice:a,doors,asks,move}
}
export function tidy(scene,c={}){
 const one=(list,v)=>list.includes(v)?v:list[0],how=one(scene.how,c?.how);return {how,by:keyed(how)?one(scene.by||['i'],c?.by):null,doors:one(scene.doors,+c?.doors),salt:keyed(how)&&scene.salt?one(scene.salt,+c?.salt):1}
}
export function verdict(scene,choice){
 const r=deal(scene,choice),g=scene.goals||{},items=[]
 if(scene.bear){const d=r.doors.reduce((x,y)=>y.load/y.limit>x.load/x.limit?y:x);items.push({kind:'bear',ok:d.load<=d.limit+1e-9,goal:scene.power?0:scene.bear,got:Math.round(d.load)})}
 if(scene.disk){const m=Math.max(...r.doors.map(d=>d.gb));items.push({kind:'disk',ok:m<=scene.disk,goal:scene.disk,got:Math.round(m)})}
 r.asks.forEach((q,i)=>{if(q.max)items.push({kind:'visit',ok:q.got<=q.max,goal:q.max,got:q.got,on:i})})
 if(g.move!==undefined)items.push({kind:'move',ok:r.move<=g.move,goal:g.move,got:Math.round(r.move)})
 if(g.doors)items.push({kind:'doors',ok:r.choice.doors<=g.doors,goal:g.doors,got:r.choice.doors})
 return {...r,items,pass:items.every(i=>i.ok)}
}
export const choices=scene=>[...new Map(scene.how.flatMap(how=>(scene.by||['i']).flatMap(by=>scene.doors.flatMap(doors=>(scene.salt||[1]).map(salt=>tidy(scene,{how,by,doors,salt}))))).map(c=>[JSON.stringify(c),c])).values()]
export const nameOf=(scene,by,tr)=>by.split('+').map(k=>tr(scene.cols[k].name)).join(' + ')
const valueOf=(scene,by,v,tr)=>by.split('+').map((k,i)=>{const c=scene.cols[k],x=v.split('.')[i];return c.list?tr(c.list[x][0]):tr(c.name)+' '+(+x+1)}).join(', ')
export const say=(scene,c,tr)=>[tr(hows[c.how][0]),c.by&&nameOf(scene,c.by,tr),c.doors+' '+tr('doors|puertas'),c.salt>1&&tr('each key in |cada clave en ')+c.salt+tr(' parts| partes')].filter(Boolean).join(' · ')

// The board: the choices, and then one bar for each door.
export function dealing(box,scene,o){
 const {T,tr,esc}=o,e=s=>esc(tr(s)),num=x=>Math.round(x).toLocaleString('en-US');let pick=tidy(scene,scene.start),told=null
 const group=(k,title,list)=>list.length<2?'':'<fieldset class="erNote erGuards"><legend>'+title+'</legend>'+list.map(([v,t,small])=>'<label><input type="radio" name="d-'+k+'" data-pick="'+k+'" value="'+v+'" '+(String(pick[k])===String(v)?'checked':'')+'> <span>'+esc(t)+(small?'<br><small>'+esc(small)+'</small>':'')+'</span></label>').join('')+'</fieldset>'
 function draw(focus){
  const r=told,top=r?Math.max(...r.doors.map(d=>Math.max(d.load,d.limit)))*1.05:1,sum=r?r.doors.reduce((s,d)=>s+d.load,0):0
  box.innerHTML='<div class="erDeal"><div>'+group('how',T('The rule','La regla'),scene.how.map(h=>[h,tr(hows[h][0]),tr(hows[h][1])]))+'</div><div>'+
  (keyed(pick.how)?group('by',T('The key: deal by…','La clave: repartir por…'),(scene.by||[]).map(b=>[b,nameOf(scene,b,tr)]))+group('salt',T('Cut each key in parts','Cortar cada clave en partes'),(scene.salt||[]).map(n=>[n,n===1?T('No, whole','No, entera'):n+' '+T('parts','partes')])):'')+
  group('doors',T('Doors','Puertas'),scene.doors.map(n=>[n,String(n)]))+'<p class="erRow"><button class="primary" data-deal>'+T('Deal','Repartir')+'</button></p></div></div>'+
  '<p class="erSmall">'+num(scene.rps)+' '+T('requests a second arrive','peticiones llegan cada segundo')+(scene.gb?' · '+num(scene.gb)+' GB':'')+(scene.power?' · '+T('door strength: ','fuerza de las puertas: ')+scene.power.join(', '):'')+'</p>'+
  (r?'<div class="erNote"><b>'+esc(say(scene,r.choice,tr))+'</b><ol class="erBars">'+r.doors.map((d,i)=>'<li class="'+(d.limit&&d.load>d.limit+1e-9||scene.disk&&d.gb>scene.disk?'bad':'')+'"><b>'+T('Door ','Puerta ')+(i+1)+'</b><span class="erBar"><i style="width:'+(d.load/top*100).toFixed(1)+'%"></i><i class="one" style="width:'+(d.share/top*100).toFixed(1)+'%"></i>'+(d.limit?'<em style="left:'+(d.limit/top*100).toFixed(1)+'%"></em>':'')+'</span><small>'+num(d.load)+' /s'+(scene.gb?' · '+num(d.gb)+' GB':'')+(d.share>sum*.08?' · '+T('biggest: ','la mayor: ')+esc(valueOf(scene,r.choice.by,d.first,tr))+' ('+num(d.share)+' /s)':'')+'</small></li>').join('')+'</ol>'+
   (scene.bear?'<p class="erSmall">'+T('The white line is what a door can bear.','La línea blanca es lo que aguanta una puerta.')+(keyed(r.choice.how)?' '+T('The bright part is its biggest key.','La parte clara es su clave más grande.'):'')+'</p>':'')+
   (r.asks.length?'<ul>'+r.asks.map(q=>'<li>'+e(q.name)+': <b>'+q.got+'</b> '+(q.got===1?T('door visited','puerta visitada'):T('doors visited','puertas visitadas'))+'</li>').join('')+'</ul>':'')+
   (scene.goals?.move!==undefined?'<p>'+(scene.grow<0?T('If the last door closes, this part changes its place: ','Si se cierra la última puerta, cambia de lugar esta parte: '):T('If one more door opens, this part changes its place: ','Si se abre una puerta más, cambia de lugar esta parte: '))+'<b>'+Math.round(r.move)+' %</b></p>':'')+'</div>':'')
  if(focus)box.querySelector(focus)?.focus({preventScroll:true})
 }
 box.onchange=ev=>{const k=ev.target.dataset?.pick;if(!k)return;pick=tidy(scene,{...pick,[k]:ev.target.value});told=null;draw('[data-pick="'+k+'"]:checked')}
 box.onclick=ev=>{if(!ev.target.closest('[data-deal]'))return;told=deal(scene,pick);draw('[data-deal]');o.judge?.({...pick})}
 draw()
}
