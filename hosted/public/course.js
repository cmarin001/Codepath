// Kotlin reference expressions and independent JS expectations for bounded inputs.
const course=(()=>{
const rules={
 mul:['x * y',(x,y)=>x*y],add:['x + y',(x,y)=>x+y],sub:['x - y',(x,y)=>x-y],
 min:['if (x < y) x else y',Math.min],max:['if (x > y) x else y',Math.max],
 fee:['if (x > y) 0 else 5',(x,y)=>x>y?0:5],
 fallback:['if (x == 0) y else x',(x,y)=>x||y],
 div:['x / y',(x,y)=>Math.floor(x/y)],mod:['x % y',(x,y)=>x%y],
 gap:['if (y > x) y - x else 0',(x,y)=>Math.max(0,y-x)],
 tri:['y + x * (x + 1) / 2',(x,y)=>y+x*(x+1)/2],
 grid:['x * 8 + y',(x,y)=>x*8+y],under:['if (x < y) -1 else x - y',(x,y)=>x<y?-1:x-y],
 left:['if (x > y) x - y else 0',(x,y)=>Math.max(0,x-y)],
 windows:['if (x < y) 0 else x - y + 1',(x,y)=>Math.max(0,x-y+1)],
 child:['if (2 * x + 1 < y) 2 * x + 1 else -1',(x,y)=>2*x+1<y?2*x+1:-1],
 pairs:['x * (x - 1) / 2 + y',(x,y)=>y+x*(x-1)/2],
 eq:['if (x == y) 1 else 0',(x,y)=>+(x===y)],
 reject:['if (x < y) x else x - y',(x,y)=>x<y?x:x-y],
 first:['x',x=>x],ge:['if (x >= y) 1 else 0',(x,y)=>+(x>=y)],
 reward:['if (x > y) (x - y) * 2 else 0',(x,y)=>2*Math.max(0,x-y)],
 distinct:['if (x == y) 1 else 2',(x,y)=>new Set([x,y]).size],
 pad:['(y - x % y) % y',(x,y)=>Math.ceil(x/y)*y-x],
 ceil:['(x + y - 1) / y',(x,y)=>Math.ceil(x/y)],inc:['x + 1',x=>x+1],
 outer:['if (x == 0) y else x * y',(x,y)=>Math.max(1,x)*y],
 http:['if (x == y) 200 else 404',(x,y)=>x===y?200:404],
 valid:['if (x < y) 400 else 200',(x,y)=>x<y?400:200],
 conflict:['if (x == y) 200 else 409',(x,y)=>x===y?200:409],
 utf:['x + 2 * y',(x,y)=>x+y*2],be:['256 * x + y',(x,y)=>256*x+y],le:['x + 256 * y',(x,y)=>x+256*y],
 overflow:['if (248 + x + y > 255) -1 else 248 + x + y',(x,y)=>x+y>7?-1:248+x+y],
 one:['if (x + y > 0) 1 else 0',(x,y)=>+(x+y>0)],
 exact:['if (x % y == 0) x / y else -1',(x,y)=>x%y?-1:x/y],
 level:['if (x <= y) 1 else 2',(x,y)=>x>y?2:1],
 both:['if (x >= y && x >= 3) 1 else 0',(x,y)=>+(x>=Math.max(y,3))],
 paid:['if (x + y > 0) 1 else 0',(x,y)=>+(x+y>0)]
}
const stages=[
 ['Repair a result','Fix the incorrect adjustment in the starter. Print the result of one pair.','Trace the value before the final addition.'],
 ['Implement the rule','Implement evaluate(x, y) for one input pair. Print its result.','Translate the contract into a Kotlin expression. Try equal inputs.'],
 ['Check a prediction','Read x, y and a proposed result. Print 1 if the proposed result is correct, 0 otherwise.','Compare the prediction to the computed result.'],
 ['Combine two cases','Read two independent pairs. Print the sum of the two results.','Call the same rule twice and keep both results.'],
 ['Measure change','Read two independent pairs. Print the absolute difference between their results.','Subtract the smaller result from the larger one.'],
 ['Count matches','Print how many pairs produce the target result.','Increment the counter only on equality.'],
 ['Locate the last match','Print the last zero-based index producing the target or −1 if none matches.','Keep updating the index on every match.'],
 ['Audit a batch','Print the sum of all results including any error codes. Return 0 for no rows.','Treat this as a numeric audit. Include negative codes.'],
 ['Find the peak','Print the largest result or 0 for no rows. A negative peak is valid.','Initialize the maximum from the first real result.'],
 ['Longest matching run','Print the longest consecutive run of results equal to the target. Return 0 for no matches.','Reset the current run on a miss. Keep the best length separately.']
]
const pairs=[
 [0,1,'A regional store needs a receipt writer and payment client that always match.'],
 [7,11,'A wrapper must block a statement read before it reaches storage.'],
 [12,13,'A dispatcher needs to persist an action and run it later.'],
 [6,5,'A fixed client expects cents but a legacy interface accepts whole units.'],
 [19,20,'A client chooses one of several shipping algorithms on each request.'],
 [18,16,'Several independent form controls need a central coordinator to set a button state.'],
 [3,17,'An editor must restore its earlier state without exposing its internal representation.'],
 [21,22,'Several new reports must traverse a stable family of ledger entry types.']
]
const catalog=subjectData.map((topics,m)=>Array.from({length:100},(_,i)=>{
 const isPattern=m===6, duel=isPattern&&i>=92?pairs[i-92]:null
 const t=duel?duel[1]:isPattern?i%23:i%10
 const stage=duel?9:isPattern?[0,1,4,8][Math.floor(i/23)]:Math.floor(i/10)
 const topic=isPattern?patternCards[t]:topics[t]
 const level=i<20?'Basic':i<50?'Intermediate':i<80?'Advanced':'Expert'
 return {m,i,t,stage,topic,duel,level,key:m+'-'+i,title:(duel?'Design decision '+(i-91):topic.name)+' · '+stages[stage][0]}
}))
const targets=[5,6,9]
function fixtures(e,extra=false){
 const op=rules[e.topic.rule][1],s=e.stage
 const values=[[4,2],[0,3],[3,3],[1,5],[7,1],[2,4],[5,2],[1,1],[3,1],[6,7],[7,7],[0,1],[2,3]]
 if(['one','paid'].includes(e.topic.rule))values[1]=[0,0]
 const sets=extra?[[4],[5,6,7,8],[9,10,11],[12,12,0,12],[7,3,4,4,4],[2,1,2,1,2,2]]:[[0,1,2,2,3],[],[1,0,0],[2,2,1,2]]
 return sets.map((ids,j)=>{
   const a=values[extra?j+4:j],b=values[extra?j+7:3-j]
   const first=op(...a),second=op(...b)
   const rows=ids.map(id=>values[id]),scores=rows.map(row=>op(...row))
   const target=j===2?9999:(scores[extra&&j%2===1?1:0]??first)
   const guess=first+((j+(extra?e.t:0))%2)
   let run=0,best=0
   for(const v of scores){run=v===target?run+1:0;best=Math.max(best,run)}
   const answer=[first,first,+(first===guess),first+second,Math.abs(first-second),scores.filter(v=>v===target).length,scores.lastIndexOf(target),scores.reduce((a,v)=>a+v,0),scores.length?Math.max(...scores):0,best][s]
   const input=s<2?a:s===2?[...a,guess]:s<5?[...a,...b]:[rows.length,...(targets.includes(s)?[target]:[]),...rows.flat()]
   return [input.join('\n'),String(answer)]
 })
}
function code(e,solved=false){
 const s=e.stage
 const expr=rules[e.topic.rule][0]
 const read='readln().toInt()'
 const pair='evaluate('+read+', '+read+')'
 const setup=s===6?'var answer = -1':'var answer = 0'
 const update={5:'if (v == target) answer++',6:'if (v == target) answer = i',7:'answer += v',8:'if (i == 0 || v > answer) answer = v',9:'if (v == target) run++ else run = 0\n        if (run > answer) answer = run'}
 const logic=s<2?'println('+pair+')':s===2?'val actual = '+pair+'\n    val guess = '+read+'\n    '+(solved?'println(if (actual == guess) 1 else 0)':'println(-99) // TODO: compare'):
 s<5?'val a = '+pair+'\n    val b = '+pair+'\n    '+(solved?(s===3?'println(a + b)':'println(if (a > b) a - b else b - a)'):'println(-99) // TODO: combine'):
 'val n = '+read+'\n    '+(targets.includes(s)?'val target = '+read+'\n    ':'')+(solved?setup:'var answer = -99 // TODO: initialize')+(s===9?'\n    var run = 0':'')+'\n    for (i in 0 until n) {\n        val v = '+pair+'\n        '+(solved?update[s]:'// TODO: update')+'\n    }\n    println(answer)'
 const expression=solved?expr:s===0?['('+expr+') + y','('+expr+') - 1','('+expr+') * 2 + 1','('+expr+') + x'][e.t%4]+' // repair':s===1||s>=7?'-99 // TODO: implement the rule':expr
 return 'fun evaluate(x: Int, y: Int): Int = '+expression+'\n\nfun main() {\n    '+logic+'\n}'
}
const key=(globalThis.accountPrefix||'')+'codepath-modules-v1'
function load(){try{return JSON.parse((globalThis.progressStore||localStorage).getItem(key)||'{}')||{}}catch{return {}}}
let progress=load(),stored=true
const record=e=>progress[e.key]||{}
const count=m=>catalog[m].filter(e=>record(e).passed).length
const due=e=>record(e).due<=Date.now()
function status(m){
 const n=count(m)
 return n===100?'Sharper · 100/100':n>=50?'Approved · '+n+'/100':n+'/50 to approve'
}
function mark(e,pass){
 if(stored)progress={...progress,...load()}
 const r=record(e),now=Date.now()
 const level=pass?(r.passed&&!due(e)&&!r.retry?r.level:Math.min(5,(r.level||0)+1)):0
 progress[e.key]={passed:!!r.passed||pass,retry:!pass,tries:(r.tries||0)+1,level,
   due:pass?(level===r.level&&!due(e)?r.due:now+[0,1,3,7,14,30][level]*86400000):now}
 progress.last=e.key
 try{(globalThis.progressStore||localStorage).setItem(key,JSON.stringify(progress));stored=true}catch{stored=false}
}
function recommend(m,skip=-1){
 const list=catalog[m].filter(e=>e.i!==skip)
 return list.find(e=>record(e).retry)||list.find(due)||list.find(e=>!record(e).passed)||list.sort((a,b)=>record(a).due-record(b).due)[0]
}
function readingFor(e){
 const p=e.topic
 if(e.m===6)return 'Design Patterns: Elements of Reusable Object-Oriented Software · Ch. '+(p.page<139?3:p.page<221?4:5)+' · '+p.name+' · p. '+p.page
 const [_,b,chapter]=readings[p.ref]
 return shelf[b][0]+' · '+(chapter.startsWith('§')?'Ch. '+chapter.split('.')[0].slice(1)+' · ':'')+chapter
}
const deeper=[
 ['K','2 · Functions, variables and control flow'],
 ['K','6 · Working with collections and types'],
 ['K','4 · Classes, objects and interfaces'],
 ['K','5 · Collection operations and lambdas'],
 ['C','3 · Builders and jobs, then Ch. 5 for async'],
 ['J','2 · Thread safety, then Ch. 8 for pools'],
 null,
 ['L','4 · Filtering, Ch. 8 · Grouping, Ch. 10 · Joins'],
 ['S','3 · Web development, pp. 75–131, Ch. 4 · SQL access, pp. 133–182, Ch. 8 · Testing, pp. 343–379'],
 ['M','4–6 · Streams and collectors'],
 ['R','4 · Ownership, Ch. 6 · Matches, Ch. 9 · Errors'],
 ['B','5 · Representing data in memory']
]
function readMore(e){
 const p=e.topic
 const extra=e.m===6?(p.url?'<a target="_blank" rel="noopener" href="'+p.url+'">Refactoring.Guru · '+p.name+'</a>':'Interpreter is an additional GoF pattern. Use the print reference above.')+
 '<p>Page numbers follow the original Addison-Wesley printing, ISBN 9780201633610. Search the pattern name in another edition.</p>':
 '<p>'+esc(shelf[deeper[e.m][0]][0])+' · Ch. '+deeper[e.m][1]+'</p><p>Related core lesson · '+esc(lessons[p.ref].title)+'</p><details><summary>Book notes and local PDF</summary>'+reading(p.ref,true)+'</details>'
 return '<details class="cpRead"><summary>Read more · '+esc(readingFor(e))+'</summary>'+extra+'</details>'
}
function relations(p){
 const {shape,labels,explanation,question}=p.map
 const line=shape==='chain',reverse=shape==='merge'
 const nodes=line?[[82,58],[267,58],[452,58]]:[[267,40],[129,143],[405,143]]
 const edges=line?[[156,58,190,58],[341,58,375,58]]:[[243,65,129,115],[291,65,405,115]]
 const paths=edges.map(([a,b,c,d])=>`<path d="M${reverse?c:a} ${reverse?d:b} L${reverse?a:c} ${reverse?b:d}" stroke="currentColor" stroke-width="2" marker-end="url(#cpTip)"/>`).join('')
 const boxes=nodes.map(([x,y],j)=>`<g transform="translate(${x},${y})"><rect x="-74" y="-23" width="148" height="46" rx="10" fill="currentColor" fill-opacity=".07" stroke="currentColor"/><text text-anchor="middle" fill="currentColor" y="5" font-size="15" font-weight="600">${esc(labels[j])}</text></g>`).join('')
 return `<div class="cpMap"><svg role="img" aria-label="${esc(labels.join(', '))}" viewBox="0 0 534 ${line?115:185}"><defs><marker id="cpTip" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="currentColor"/></marker></defs>${paths}${boxes}</svg></div><p>${esc(explanation)}</p><p><b>Think about it</b> · ${esc(question)}</p>`
}
function diagram(p){
 return `<figure class="cpFlow"><figcaption>Follow the implementation</figcaption>${relations(p)}<div class="cpNodes">${p.steps.map((s,i)=>`<button class="cpNode" data-hop="${i}" aria-pressed="${!i}"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="3" y="3" width="42" height="42" rx="12" fill="currentColor" fill-opacity=".08"/>${['<circle cx="24" cy="17" r="5"/><path d="M14 34q0-16 20 0"/>','<path d="M12 14h24v8H12zM12 27h24v8H12zM16 18h3m-3 13h3"/>','<circle cx="24" cy="24" r="13"/><path d="m17 24 5 5 10-11"/>'][i]}</svg><span>${i+1} · ${esc(s)}</span></button>`).join('')}</div>
 <div class="cpFrame" aria-live="polite">${esc(p.where)}</div><button class="outline" id="cpStep">Next step</button></figure>`
}
const approaches=`Compare the result of the rule with what the starter prints. If the intermediate value is right, inspect the extra arithmetic before changing the rule. A zero input can hide a stray addition.|Compara el resultado de la regla con lo que imprime el código inicial. Si el valor intermedio es correcto, revisa la aritmética adicional antes de modificar la regla. Un cero puede ocultar una suma innecesaria.
Label each input with its role in the rule. Work through one ordinary case, then try equal inputs and a zero first value. These cases often expose a reversed comparison or an unintended default.|Identifica la función de cada entrada. Resuelve un caso normal, luego prueba valores iguales y un primer valor de cero. Así puedes detectar una comparación invertida o un valor predeterminado accidental.
Compute the pair before looking at the prediction. The third number is a claim to verify. The output reports whether the claim holds, even when the computed value itself is zero.|Calcula el resultado del par antes de mirar la predicción. El tercer número es una afirmación que debes verificar. La salida indica si se cumple, incluso cuando el resultado del par vale cero.
Keep the two pairs separate until each has produced its own result. Combining raw inputs first can change which branch runs. Check by swapping the complete pairs. The sum should stay the same.|Mantén separados los pares hasta obtener ambos resultados. Combinar las entradas antes puede cambiar la rama elegida. Intercambia los pares completos. La suma debería mantenerse.
Measure the distance between the two results on a number line. Swapping them changes the direction of subtraction but leaves the distance unchanged. Equal results must give zero.|Mide la distancia entre ambos resultados en una recta numérica. Intercambiarlos invierte la resta pero conserva la distancia. Dos resultados iguales deben dar cero.
Track how many results have matched so far. A miss leaves the count unchanged. Two consecutive matches contribute twice, even if their inputs are identical.|Lleva la cuenta de los resultados que coinciden hasta ahora. Un fallo no cambia el contador. Dos coincidencias consecutivas cuentan dos veces, aunque sus entradas sean idénticas.
Keep the position of the most recent match. Start at −1 so a match in position zero is distinguishable from no match. A later miss must preserve the last matching position.|Guarda la posición de la coincidencia más reciente. Empieza en −1 para distinguir una coincidencia en cero de la ausencia de coincidencias. Un fallo posterior conserva la última posición válida.
After each row the running total should equal the sum of all results seen so far. Count repeats and include negative codes. An empty batch leaves the starting total unchanged.|Tras cada fila, el acumulado debe ser la suma de todos los resultados vistos. Incluye repeticiones y códigos negativos. Un lote vacío conserva el total inicial.
Use the first actual result as the initial maximum. Starting at zero would make an all-negative batch appear to contain zero. Only the empty batch needs a separate default.|Usa el primer resultado real como máximo inicial. Empezar en cero haría parecer que un lote de negativos contiene un cero. Solo el lote vacío necesita un valor predeterminado.
Track two lengths. A miss ends the current streak, but the longest streak survives. Update the record on each match so a streak ending at the final row counts too.|Guarda dos longitudes. Un fallo termina la racha actual, pero se conserva la más larga. Actualiza el récord con cada acierto para contar también una racha que termine en la última fila.`.split('\n').map(row=>row.split('|'))
if(typeof spanish!=='undefined'){
 for(const [en,es] of [...approaches,['Trace the sample','Sigue el ejemplo'],['Pair result','Resultado del par'],['State after this pair','Estado tras este par'],['Prediction','Predicción'],['Current / best','Actual / mejor'],['Target value','Valor objetivo']])spanish.register(en,es)
}
function sampleTrace(e){
 const [input]=fixtures(e)[0],nums=input.split('\n').map(Number),stage=e.stage
 const n=stage>=5?nums.shift():stage>=3?2:1
 const target=targets.includes(stage)?nums.shift():null
 const values=[],rows=[]
 let state=stage===6?-1:0,run=0
 for(let i=0;i<n;i++){
   const x=nums.shift(),y=nums.shift(),v=rules[e.topic.rule][1](x,y)
   values.push(v)
   switch(stage){
    case 2:state=Number(v===nums[0]);break
    case 3:case 7:state+=v;break
    case 4:state=Math.abs(values[0]-v);break
    case 5:if(v===target)state++;break
    case 6:if(v===target)state=i;break
    case 8:state=i?Math.max(state,v):v;break
    case 9:run=v===target?run+1:0;state=Math.max(run,state);break
    default:state=v
   }
   const step=stage===9?run+' / '+state:stage===4&&!i?'…':state
   rows.push('<tr><td>'+i+'</td><td>'+x+'</td><td>'+y+'</td><td>'+v+'</td>'+(stage>=2?'<td>'+step+'</td>':'')+'</tr>')
 }
 return {state,html:'<div class="study"><h3>Trace the sample</h3><p>'+approaches[stage][0]+'</p>'+
 (target!==null?'<b>Target value</b> · '+target:stage===2?'<b>Prediction</b> · '+nums[0]:'')+
 '<div style="overflow-x:auto"><table style="width:100%"><thead><tr><th>#</th><th>x</th><th>y</th><th>Pair result</th>'+(stage>=2?'<th>'+(stage===9?'Current / best':'State after this pair')+'</th>':'')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div></div>'}
}
function explainSample(e){
 const input=fixtures(e)[0][0].split('\n').map(Number)
 const op=rules[e.topic.rule][1],s=e.stage
 if(s<2)return 'The first two numbers form one pair. Only the result of that pair is printed.'
 if(s===2)return 'The third input is the prediction. Compare it with the computed value '+op(...input.slice(0,2))+'.'
 if(s<5)return 'The two results are '+op(...input.slice(0,2))+' and '+op(...input.slice(2))+'. '+(s===3?'Add these two values.':'Measure the gap between them in either order.')
 const n=input.shift(),target=targets.includes(s)?input.shift():null
 const values=Array.from({length:n},(_,i)=>op(input[i*2],input[i*2+1]))
 return 'The '+n+' results in input order are ['+values.join(', ')+']. '+(target===null?(s===7?'Add all values, including repeated ones.':'Take the largest value in this sequence.'):'The target is '+target+'. Matching indices are ['+values.flatMap((v,i)=>v===target?[i]:[]).join(', ')+'].')
}
function describe(e){
 const p=e.topic,core=e.m!==6

 const why=core?lessons[p.ref].reflect:p.caution
 return `<article class="card pad cpStory"><div class="eyebrow">${core?'Concept guide':p.category+' pattern'}</div><h2>${esc(p.name)}</h2>
 <h3>Where to use it</h3><p>${esc(p.where)}</p><h3>How it works and why</h3><p>${esc(p.why)}</p>
 ${core?'':diagram(p)}
 <h3>${core?['Kotlin','Kotlin','Kotlin','Kotlin','Kotlin','JVM','Kotlin','SQL','Spring Boot · Kotlin','Java','Rust','Rust'][e.m]+' excerpt':'Kotlin implementation'}</h3>
 <pre translate="no"><code>${esc(p.code)}</code></pre>
 ${core?'':'<p>Run as its own Kotlin file · Expected output <code>'+p.output+'</code></p>'}
 <div class="worked"><b>${core?'Check your understanding':'When to reconsider'}</b><p>${esc(why)}</p></div>
 ${readMore(e)}</article>`
}
function quiz(e){
 const list=e.m===6?patternCards:subjectData[e.m]
 const fields=['where','why','code','task','why','where','task','code','why','where']
 const field=e.duel?'name':e.m===6&&e.stage===8?'caution':fields[e.stage]
 const question=e.duel?e.duel[2]:'Which '+({caution:'trade-off',where:'use case',why:'explanation',code:'code excerpt',task:'model contract'})[field]+' belongs with '+e.topic.name+' in this lesson?'
 const ids=[e.t,...(e.duel?[e.duel[0]]:[])]
 for(let j=1;j<=list.length&&ids.length<4;j++){
   const k=(e.t+e.stage+j)%list.length
   if(!ids.some(i=>list[i][field]===list[k][field]))ids.push(k)
 }
 const pos=(e.i*7+e.m+Math.floor(e.i/4))%ids.length
 ids.splice(pos,0,ids.shift())
 return {question,options:ids.map(i=>({text:list[i][field],id:i})),field}
}
function overview(m){
 const n=count(m),rec=recommend(m)
 return `<div class="cpStrip"><div><b>${status(m)}</b><p>50 distinct passes approve this module. Complete all 100 to earn Sharper.</p></div><div class="flex wraptext"><button class="primary" onclick="course.list(${m})">100 exercises</button><button class="outline" onclick="course.open(${m},${rec.i})">${n===100?'Review':'Continue'} #${rec.i+1}</button></div></div>`
}
function summary(review=false){
 const approved=catalog.filter((_,m)=>count(m)>=50).length
 const filtered=catalog.map((a,m)=>[m,a.filter(due)]).filter(([_,a])=>!review||a.length)
 return `<section class="card pad cpSummary"><h2>${review?'Module reviews':'Module approval'} · ${review?filtered.reduce((s,a)=>s+a[1].length,0)+' due':approved+' / 12'}</h2>
 <p>Each module requires 50 distinct exercise passes. Core lessons and separate coding drills are practice.</p>
 <div class="cpIndex">${filtered.map(([m,a])=>`<button onclick="course.list(${m},'${review?'Due':'All'}')"><span>${modules[m]}</span><small>${review?a.length+' due':status(m)}</small></button>`).join('')}</div></section>`
}
function route(m,i){
 liveIDE.stop();campaign.clean();stopTrace()
 page=9
 history.replaceState(null,'','#module-'+(m+1)+(i===undefined?'':'-'+(i+1)))
 document.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('active',!j))
 scrollTo(0,0)
}
let prior={},selected={}
function list(m,choice){
 route(m)
 const rec=recommend(m)
 main.innerHTML=`<section class="cpPage"><button class="purple" onclick="openSet.add(${m});go(0)">Back to curriculum</button>
 <h1>${modules[m]}</h1><div class="card pad"><div class="flex between wraptext"><b>${status(m)}</b><button class="primary" onclick="course.open(${m},${rec.i})">${record(rec).retry?'Retry':due(rec)?'Review':count(m)===100?'Practice':'Continue'} #${rec.i+1}</button></div>
 <div class="cpMeter"><progress value="${count(m)}" max="100"></progress></div><div class="flex between"><small>Start</small><small>50 · Approved</small><small>100 · Sharper</small></div>
 <p>Pass the concept check and the code tests in each exercise. Retries and reviews count once. You can choose any level.</p></div>
 ${m===6?`<details open class="card pad cpAtlas"><summary>Pattern atlas · 23 implementations</summary><p>Choose a pattern for the diagram, Kotlin code and print reference. Exercises 93–100 compare similar patterns.</p>${['Creational','Structural','Behavioral'].map(c=>'<h3>'+c+'</h3><div class="cpChips">'+patternCards.map((p,j)=>p.category===c?'<button class="outline" onclick="course.open(6,'+j+')">'+p.name+'</button>':'').join('')+'</div>').join('')}</details>`:''}
 <div class="cpTools"><label>Show <select id="cpFilter">${['All','Basic','Intermediate','Advanced','Expert','Unfinished','Passed','Retry','Due'].map(f=>'<option value="'+f+'">'+f+'</option>').join('')}</select></label><input type="search" id="cpQuery" placeholder="Find a topic or number" aria-label="Find a topic or number"></div><div id="cpRows"></div></section>`
 const f=$('#cpFilter'),q=$('#cpQuery')
 f.value=choice||prior[m]||'All';q.value=choice?'':selected[m]||''
 function draw(){
   prior[m]=f.value;selected[m]=q.value
   const match=e=>(f.value==='All'||f.value===e.level||({Unfinished:!record(e).passed,Passed:record(e).passed,Retry:record(e).retry,Due:due(e)})[f.value])&&((e.i+1)+' '+e.title+' '+e.topic.name+' '+localeText(e.title)).toLowerCase().includes(q.value.trim().toLowerCase())
   const rows=catalog[m].filter(match)
   $('#cpRows').innerHTML=rows.map((e,j)=>(j===0||rows[j-1].level!==e.level?'<h2>'+e.level+'</h2>':'')+`<button class="card cpRow" onclick="course.open(${m},${e.i})"><b>#${e.i+1}</b><span>${esc(e.title)}</span><small>${record(e).retry?'Retry':due(e)?'Review due':record(e).passed?'✓ Passed':(8+e.stage*3)+' min'}</small></button>`).join('')||'<p>No exercises match this filter.</p>'
 }
 f.onchange=q.oninput=draw;draw()
}
function open(m,i){
 const e=catalog[m]?.[i]
 if(!e)return
 route(m,i)
 const {topic:p,stage:s}=e,q=quiz(e),visible=fixtures(e),r=record(e)
 const spec=s<2?'Read x, then y.':s===2?'Read x, then y, then the prediction.':s<5?'Read x₁, y₁, x₂, y₂ in that order.':'Read n (0–12), '+(targets.includes(s)?'then the target, ':'')+'then n pairs of x and y.'
 const wrong=e.duel?patternCards[e.duel[0]]:null
 const sample=visible[0]
 main.innerHTML=`<section class="cpPage"><div class="flex between wraptext"><button class="purple" onclick="course.list(${m})">All 100 exercises</button><b id="cpStatus">${status(m)}</b></div>
 ${ranked.banner("m"+e.key)}<p class="eyebrow">${modules[m]} · #${i+1} / 100 · ${e.level} · ${8+s*3} min</p>
 <h1>${esc(e.title)}</h1><p id="cpAttempts">${r.passed?'✓ Passed · ':''}${r.tries||0} attempts</p>
 ${e.duel?'<p class="card pad">'+esc(e.duel[2])+' Compare '+wrong.name+' and '+p.name+'.</p>':''}
 ${m===6?'<button type="button" class="purple localfile" data-book="GoF" data-print="'+p.page+'">'+(preferences.values.language==='es'?'Leer en el libro':'Read in book')+'</button>':pdfLink(readings[p.ref][1],p.ref)}
 ${describe(e)}
 ${wrong?'<details class="card pad"><summary>Compare with '+wrong.name+'</summary><p>'+esc(wrong.why)+'</p><p>'+esc(wrong.caution)+'</p></details>':''}
 <section class="card pad cpQuiz"><h2>1 · Concept check</h2><p>${esc(q.question)}</p>
 ${q.options.map(o=>'<label><input type="radio" name="cpChoice" value="'+o.id+'"><span>'+esc(o.text)+'</span></label>').join('')}</section>
 <article class="card pad cpStory"><h2>2 · Coding challenge</h2>
 <p><b>Rule</b> · ${esc(p.task)}</p><p><b>Goal</b> · ${stages[s][1]}</p>
 <p>${spec} Use one integer per line. Inputs satisfy 0 ≤ x ≤ 7 and ${['one','paid'].includes(p.rule)?0:1} ≤ y ≤ 7. Print one integer.</p>
 <div class="worked"><b>Example</b><p>For x = 4 and y = 2, the rule returns ${rules[p.rule][1](4,2)}. For x = 0 and y = 3 it returns ${rules[p.rule][1](0,3)}.</p>
 <p>Sample input in order · <code>${sample[0].split('\n').join(' → ')}</code><br>${esc(explainSample(e))}<br>Expected output · <code>${sample[1]}</code></p></div>
 ${sampleTrace(e).html}
 <details><summary>Show hint</summary><p>${stages[s][2]}</p></details>
 <p class="small">This editor runs a simplified Kotlin model of the behavior. Use the relevant language toolchain for the full implementation above.</p></article>
 <div id="cpIDE"></div>
 <section class="card pad"><button class="primary" id="cpGrade">Submit both parts</button><div id="cpResult" role="status"></div></section>
 <div class="flex between wraptext"><button class="outline" onclick="course.list(${m})">Module overview</button>${i<99?'<button class="outline" onclick="course.open('+m+','+(i+1)+')">Next exercise</button>':''}</div></section>`
 if(p.steps){
   let hop=0
   const buttons=Array.from(document.querySelectorAll('[data-hop]'))
   function step(j){
     hop=j
     buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(j===k)))
     $('.cpFrame').textContent=[p.where,p.why,'In main(), '+p.code.split('println(').at(-1).split('\n')[0].slice(0,-1)+' returns '+p.output+'.'][j]
     $('#cpStep').textContent=j===2?'Replay':'Next step'
   }
   buttons.forEach((b,k)=>b.onclick=()=>step(k))
   $('#cpStep').onclick=()=>step((hop+1)%3)
 }
 liveIDE.show($('#cpIDE'),['course-'+e.key,code(e),visible])
 $('#cpGrade').onclick=()=>{
   const choice=$('input[name="cpChoice"]:checked'),box=$('#cpResult')
   if(!choice){box.textContent='Answer the concept check above, then submit both parts.';$('.cpQuiz').scrollIntoView();$('.cpQuiz input').focus();return}
   const concept=Number(choice.value)===e.t
   const cases=liveIDE.check($('#ideCode').value,visible.concat(fixtures(e,true))),fail=cases.find(c=>!c.pass)
   globalThis.saga?.react?.(concept&&!fail?'win':'retry')
   const before=count(m)
   mark(e,concept&&!fail)
   globalThis.mentor?.evidence(m,e.topic.name,concept,!!fail)
   const after=count(m),rec=recommend(m,i)
   $('#cpStatus').textContent=status(m)
   $('#cpAttempts').textContent=(record(e).passed?'✓ Passed · ':'')+record(e).tries+' '+(record(e).tries===1?'attempt':'attempts')
   box.innerHTML=`<h3>${concept&&!fail?'Passed':'Try again'} · ${cases.filter(c=>c.pass).length} / ${cases.length} code checks</h3>
    ${concept?'<p>Concept check passed.</p>':'<p>Revisit the concept. '+esc(p.why)+'</p>'}
    ${fail?'<p>Input <code>'+esc(fail.input.split('\n').join(', '))+'</code> · Expected '+esc(fail.expected)+' · Got '+esc(fail.actual)+'</p><p>'+stages[s][2]+'</p>':''}
    ${after!==before&&[50,100].includes(after)?'<h2>'+status(m)+'</h2>':''}
    <p>${after} ${after===1?'distinct pass':'distinct passes'} · ${after<50?(50-after)+' more for approval':after<100?(100-after)+' more for Sharper':'All 100 complete'}</p>
    ${stored?'':'<p>Browser storage unavailable. This result lasts only until reload.</p>'}
    ${concept&&!fail?ranked.award('m'+e.key):ranked.defeat('m'+e.key)}
    ${concept&&!fail?'<button class="primary" onclick="course.open('+m+','+rec.i+')">Recommended · #'+(rec.i+1)+' '+esc(rec.title)+'</button>':''}`
   box.scrollIntoView({block:'nearest'})
 }
}
return {sampleTrace,hasPass:id=>!!progress[id]?.passed,explainSample,list,open,overview,summary,status,count,catalog,fixtures,code,quiz,mark,describe,readingFor}
})()
