// The city at dusk: what changes when a system has thousands of machines. Five models share the board of the yard (crew, in era-yard.js).
// They are models: the same choices always give the same answer, and every rule is written here and shown to the learner.
//  tail   A page asks many drawers at once and waits for the slowest one.
//  stamp  Several people edit the same note without seeing each other. What does the label of each version let the store know?
//  rumor  Thousands of machines watch each other: who falls, who only sneezed, and how the news travels.
//  river  Events arrive late. When is an account closed, and what is done with the ones that come after?
//  shelf  A store that writes on disk: how many times each datum is written again, and how many files are opened to find it.
import {crew,both,nice,span,table} from './era-yard.js'
const flag=v=>v?'Yes|Sí':'No'
const secs=v=>v+' s'
export const picks={
parts:['Into how many drawers is the work divided?|¿En cuántos cajones se divide el trabajo?',String],
twin:['When is the same question asked of a second machine?|¿Cuándo se hace la misma pregunta a una segunda máquina?',v=>v===0?'Never|Nunca':v==='all'?'Always, from the start|Siempre, desde el principio':both('If the first has not answered in '+v+' ms','Si la primera no respondió en '+v+' ms')],
other:['Which machine receives the second question?|¿Qué máquina recibe la segunda pregunta?',v=>v?'Another one, with the same data|Otra, con los mismos datos':'The same one|La misma'],
until:['How long does the page wait?|¿Cuánto espera la página?',v=>v?both(v+' ms, and shows what it has',v+' ms, y muestra lo que tenga'):'Until everything arrives|Hasta que llegue todo'],
label:['What does each version carry written on it?|¿Qué lleva escrito cada versión?',table({wall:'The time of the clock|La hora del reloj',count:'One number that grows|Un número que crece',each:'One number for each writer|Un número por cada persona que escribe'})],
tune:['Are the clocks corrected?|¿Se corrigen los relojes?',flag],
join:['If two versions did not know each other…|Si dos versiones no se conocían…',table({last:'The one with the latest time wins|Gana la de la hora más tardía',ask:'Both are kept and a person decides|Se guardan las dos y decide una persona',sum:'The lists are added together|Se suman las listas',tomb:'They are added, remembering what was erased|Se suman, recordando lo que se borró'})],
net:['Who watches whom?|¿Quién vigila a quién?',table({all:'Each one watches all the others|Cada una vigila a todas las demás',one:'One boss watches everybody|Una jefa vigila a todas',few:'Each one asks another at random, and passes on the news|Cada una pregunta a otra al azar, y pasa las noticias'})],
each:['How often does it ask?|¿Cada cuánto pregunta?',secs],
tell:['To how many does it tell each piece of news, each round?|¿A cuántas cuenta cada noticia, en cada ronda?',String],
doubt:['How long is a silent machine only suspected?|¿Cuánto tiempo una máquina callada es solo sospechosa?',v=>v?secs(v):'It is declared dead at once|Se declara muerta enseguida'],
ask:['Before suspecting, does it ask others to try?|Antes de sospechar, ¿pide a otras que prueben?',v=>v?both('Yes, '+v+' of them','Sí, a '+v):'No'],
by:['By which time is each event counted?|¿Con qué hora se cuenta cada evento?',table({come:'The time when it arrived|La hora en que llegó',own:'The time when it happened|La hora en que ocurrió'})],
win:['How long is each account?|¿Cuánto dura cada cuenta?',span],
hold:['How long does it wait before closing it?|¿Cuánto espera antes de cerrarla?',v=>v?span(v):'Nothing|Nada'],
late:['What about the ones that arrive after closing?|¿Y las que llegan después de cerrar?',table({drop:'They are thrown away|Se tiran',fix:'The account is corrected|Se corrige la cuenta'})],
once:['Does it remember which ones it has counted?|¿Recuerda cuáles ya contó?',flag],
kind:['How does it keep the data on disk?|¿Cómo guarda los datos en el disco?',table({page:'In ordered pages, changed in place|En páginas ordenadas, que se cambian en su sitio',level:'In files, with one ordered file per level|En archivos, con uno solo ordenado por nivel',tier:'In files that pile up before being joined|En archivos que se apilan antes de unirse'})],
grow:['How many times larger is each level?|¿Cuántas veces más grande es cada nivel?',v=>'× '+v],
bits:['Notes in memory about what each file has|Notas en memoria sobre lo que tiene cada archivo',v=>v?both(v+' bits per key',v+' bits por clave'):'None|Ninguna'],
mem:['Memory for what has just been written|Memoria para lo recién escrito',v=>v+' GB']}
const first={tail:{parts:100,twin:0,other:1,until:0},stamp:{label:'wall',tune:0,join:'last'},rumor:{net:'few',each:1,tell:3,doubt:5,ask:0},river:{by:'own',win:5,hold:0,late:'drop',once:1},shelf:{kind:'level',grow:10,bits:10,mem:1}}

// ---- tail. scene: base and work (ms), hic (ms of a hiccup), p (share of questions that find one), busy (how full the machines are)
function tail(s,a){
 const n=a.parts,fast=s.base+s.work/n,slow=fast+s.hic,always=a.twin==='all'||a.twin&&a.twin<=fast
 // A second question is more work, and fuller machines hiccup more.
 const more=!a.twin?0:always?1:s.p,room=1-s.busy*(1+more),p=room<=0?1:Math.min(1,s.p*(1-s.busy)/room)
 const saved=(a.twin==='all'?0:a.twin)+fast,helps=a.twin&&a.other&&saved<slow,left=helps?p*p:p,mid=helps&&a.twin!=='all'?p-left:0
 const ways=[[fast,1-left-mid],[saved,mid],[slow,left]],cut=t=>a.until?Math.min(t,a.until):t
 // The page is as slow as its slowest drawer.
 const at=q=>{let sum=0;for(const [t,x] of ways){sum+=x;if(sum**n>=q-1e-12)return cut(t)}return cut(slow)}
 return {fast,p,left,got:{usual:at(.5),worst:at(.99),pages:(1-(1-left)**n)*100,more:more*100,miss:a.until?ways.reduce((m,[t,x])=>m+(t>a.until?x:0),0)*100:0}}}

// ---- stamp. scene: who [names], off {person: minutes that the clock is wrong}, acts [{who, what, at (minute), saw [indexes], kill (index of what it erases)}], text (it is prose: it cannot be added)
export function family(acts){const all=[];acts.forEach((x,i)=>all.push(new Set([i,...(x.saw||[]).flatMap(j=>[...all[j]])])));return all}
function stamp(s,a){
 const acts=s.acts,known=family(acts),count=[],each=[]
 acts.forEach((x,i)=>{count.push(1+Math.max(0,...(x.saw||[]).map(j=>count[j])));each.push(s.who.map((_,w)=>[...known[i]].filter(j=>acts[j].who===w).length))})
 const clock=acts.map(x=>x.at+(a.tune?0:s.off?.[x.who]||0)),mark=a.label==='count'?count:clock
 const best=list=>list.reduce((b,i)=>mark[i]>mark[b]||mark[i]===mark[b]&&(acts[i].who>acts[b].who||acts[i].who===acts[b].who&&i>b)?i:b)
 const heads=acts.map((_,i)=>i).filter(i=>!acts.some((_,j)=>j!==i&&known[j].has(i)))
 const one=a.label!=='each'||a.join==='last'&&heads.length>1,win=one?best(a.label==='each'?heads:acts.map((_,i)=>i)):null,kept=one?known[win]:new Set(acts.keys())
 const ghosts=a.label==='each'&&a.join==='sum'?acts.filter((x,i)=>x.kill!==undefined&&heads.some(h=>known[h].has(x.kill)&&!known[h].has(i))).length:0
 return {kept,win,heads,marks:acts.map((_,i)=>a.label==='each'?'['+each[i].join(', ')+']':a.label==='count'?String(count[i]):clock[i]),got:{lost:acts.length-kept.size,back:one?acts.filter((_,i)=>i!==win&&known[i].has(win)).length:0,ask:a.label==='each'&&a.join==='ask'?heads.length-1:0,ghost:ghosts,mix:s.text&&a.label==='each'&&['sum','tomb'].includes(a.join)?heads.length-1:0,weight:a.label==='each'?s.who.length:1}}}

// ---- rumor. scene: n machines, loss (share of messages that get lost), pause [seconds, times a day] (a healthy machine falls silent)
function rumor(s,a){
 const {n,loss}=s,[gap,times]=s.pause||[0,0],few=a.net==='few',rounds=few?Math.ceil(Math.log(n)/Math.log(1+a.tell*(1-loss))-1e-9):0
 // Asking at random, a dead machine waits 1 ÷ (1 − 1/e) = 1.58 rounds until somebody chooses it.
 const know=a.each*(few?1.58:1)+a.doubt+rounds*a.each,tries=(1+a.ask)*(1+Math.floor(a.doubt/a.each)),asks=(a.net==='all'?n*(n-1):n)*86400/a.each
 const wrong=asks*loss**tries+(gap>a.doubt?times:0)
 return {rounds,got:{know,busy:(few?2*a.tell:a.net==='one'?2*n:2*(n-1))/a.each,wrong:+wrong.toFixed(1),alone:a.net==='one'?1:0}}}

// ---- river. scene: rate (events a minute), late [[share, minutes of delay]], twice (share that arrives repeated)
function river(s,a){
 const own=a.by==='own',most=Math.max(...s.late.map(x=>x[1]))
 // The moments of an account are spread evenly: an event with delay d leaves its account with probability d ÷ length.
 const rows=s.late.map(([share,d])=>({share,d,out:own?0:Math.min(1,d/a.win),gone:own?Math.min(1,Math.max(0,(d-a.hold)/a.win)):0}))
 const sum=k=>rows.reduce((n,r)=>n+r.share*r[k],0)*100,fix=own&&a.late==='fix',room=own?a.win+(fix?Math.max(a.hold,most):a.hold):a.win
 return {rows,fix,got:{astray:+sum('out').toFixed(2),gone:fix?0:+sum('gone').toFixed(2),again:fix?rows.filter(r=>r.gone>0).length:0,twice:a.once?0:(s.twice||0)*100,wait:a.win+(own?a.hold:0),notes:s.rate*room*(a.once?2:1)/1000}}}

// ---- shelf. scene: gb of data, rate (MB written a second), row (bytes), keys (millions)
function shelf(s,a){
 const page=a.kind==='page',levels=page?0:Math.max(1,Math.ceil(Math.log(s.gb/a.mem)/Math.log(a.grow)-1e-9)),files=page?1:a.kind==='level'?levels:levels*a.grow
 const again=page?16384/s.row:a.kind==='level'?levels*a.grow:levels,fool=page?0:.6185**a.bits
 return {levels,files,again,fool,got:{push:s.rate*again,look:1+(files-1)*fool,none:page?1:files*fool,walk:files,disk:s.gb*({page:1.5,level:1.1,tier:2})[a.kind],ram:a.mem+(page?0:s.keys*a.bits/8000)}}}

const engines={tail,stamp,rumor,river,shelf}
const ms=x=>nice(x)+' ms'
const goal={
usual:g=>both('Half of the pages are ready in '+ms(g)+' or less','La mitad de las páginas está lista en '+ms(g)+' o menos'),
worst:g=>both('99 of every 100 pages are ready in '+ms(g)+' or less','99 de cada 100 páginas están listas en '+ms(g)+' o menos'),
pages:g=>both('At most '+g+'% of the pages meet a hiccup that nobody covers','Como máximo el '+g+' % de las páginas sufre un hipo que nadie cubre'),
more:g=>both('At most '+g+'% more questions','Como máximo un '+g+' % más de preguntas'),
miss:g=>g?both('At most '+g+'% of the pieces are missing from the page','Falta como máximo el '+g+' % de las piezas de la página'):'No piece is missing from the page|No falta ninguna pieza en la página',
lost:()=>'Nothing that somebody did is lost|No se pierde nada de lo que alguien hizo',
back:()=>'No old version beats a newer one that had already seen it|Ninguna versión vieja gana a una más nueva que ya la había visto',
ask:g=>g?both('People are asked to decide at most '+g+(g===1?' time':' times'),'Se pide a la gente que decida como máximo '+g+(g===1?' vez':' veces')):'Nobody is asked to decide|No se pide a nadie que decida',
ghost:()=>'What was erased does not come back|Lo que se borró no vuelve',
mix:()=>'No text appears that nobody wrote|No aparece ningún texto que nadie escribió',
weight:g=>both('Each version carries at most '+g+(g===1?' number':' numbers'),'Cada versión lleva como máximo '+g+(g===1?' número':' números')),
know:g=>both('Everybody knows of a fall in '+g+' s or less','Todas se enteran de una caída en '+g+' s o menos'),
busy:g=>both('No machine handles more than '+nice(g)+' messages a second','Ninguna máquina atiende más de '+nice(g)+' mensajes por segundo'),
wrong:g=>g?both('At most '+g+' healthy machines are declared dead each day','Se declaran muertas como máximo '+g+' máquinas sanas al día'):'No healthy machine is declared dead|Ninguna máquina sana se declara muerta',
alone:()=>'The watch does not depend on one single machine|La vigilancia no depende de una sola máquina',
astray:g=>g?both('At most '+g+'% of the events fall in the account of another time','Como máximo el '+g+' % de los eventos cae en la cuenta de otra hora'):'No event falls in the account of another time|Ningún evento cae en la cuenta de otra hora',
gone:g=>g?both('At most '+g+'% of the events are thrown away','Se tira como máximo el '+g+' % de los eventos'):'No event is thrown away|No se tira ningún evento',
again:g=>g?both('Each account is corrected at most '+g+(g===1?' time':' times'),'Cada cuenta se corrige como máximo '+g+(g===1?' vez':' veces')):'A published account does not change|Una cuenta publicada no cambia',
twice:()=>'Nothing is counted twice|Nada se cuenta dos veces',
wait:g=>both('Each account is published '+span(g)+' after it begins, or sooner','Cada cuenta se publica '+span(g)+' después de empezar, o antes'),
notes:g=>both('It keeps at most '+nice(g)+' thousand notes in memory','Guarda en memoria como máximo '+nice(g)+' mil notas'),
push:g=>both('The disk writes at most '+nice(g)+' MB a second','El disco escribe como máximo '+nice(g)+' MB por segundo'),
look:g=>both('Finding a key opens at most '+nice(g)+' files on average','Encontrar una clave abre como máximo '+nice(g)+' archivos de media'),
none:g=>both('Knowing that a key does not exist opens at most '+nice(g)+' files on average','Saber que una clave no existe abre como máximo '+nice(g)+' archivos de media'),
walk:g=>both('Reading a range opens at most '+nice(g)+' files','Leer un tramo abre como máximo '+nice(g)+' archivos'),
disk:g=>both('It takes up at most '+nice(g)+' GB of disk','Ocupa como máximo '+nice(g)+' GB de disco'),
ram:g=>both('It uses at most '+nice(g)+' GB of memory','Usa como máximo '+nice(g)+' GB de memoria')}
const unit={usual:' ms',worst:' ms',pages:' %',more:' %',miss:' %',know:' s',busy:' /s',push:' MB/s',disk:' GB',ram:' GB',twice:' %',astray:' %',gone:' %',wrong:''}

// The rules of each model, in the words of the learner. They must say what the functions above do.
export const rules={
tail:['The time of a drawer = a fixed part + the work ÷ the number of drawers. Some questions find a hiccup and take longer.|El tiempo de un cajón = una parte fija + el trabajo ÷ el número de cajones. Algunas preguntas encuentran un hipo y tardan más.','The page is ready when the last drawer answers.|La página está lista cuando responde el último cajón.','With a second machine, the first answer wins. Both hiccup at once very rarely: the shares are multiplied.|Con una segunda máquina, gana la primera respuesta. Rara vez hipan las dos a la vez: las proporciones se multiplican.','The second question is extra work. If the machines were already full, all of them hiccup more.|La segunda pregunta es trabajo de más. Si las máquinas ya estaban llenas, todas hipan más.'],
stamp:['A version knows all the ones that its writer had seen.|Una versión conoce todas las que había visto quien la escribió.','With one single time or number, the store keeps the highest one and throws the rest away.|Con una sola hora o un solo número, el almacén se queda con el más alto y tira lo demás.','The number that grows is one more than the highest one seen. That is why a version always beats the ones that it knew.|El número que crece es uno más que el más alto que se vio. Por eso una versión siempre gana a las que conocía.','With one number for each writer you can see if one version knew the other, or if neither knew.|Con un número por persona se ve si una versión conocía a la otra, o si ninguna conocía.','Adding lists returns what one side had erased, unless the erasing is remembered.|Sumar listas devuelve lo que un lado había borrado, salvo que se recuerde el borrado.'],
rumor:['A machine is suspected when it does not answer. If the doubt passes without a sign of life, it is declared dead.|Una máquina es sospechosa cuando no responde. Si pasa la duda sin señales de vida, se declara muerta.','Asking at random, somebody chooses the fallen one after 1.58 rounds on average.|Preguntando al azar, alguien elige a la caída tras 1.58 rondas de media.','In each round, whoever knows a piece of news tells it to some others. It is multiplied until it reaches everybody. The last ones, in reality, may take a few rounds more.|En cada ronda, quien sabe una noticia la cuenta a algunas más. Se multiplica hasta llegar a todas. Las últimas, en la realidad, pueden tardar algunas rondas más.','A healthy machine is declared dead if all the attempts get lost, or if it pauses for longer than the doubt.|Una máquina sana se declara muerta si se pierden todos los intentos, o si hace una pausa más larga que la duda.'],
river:['An event has two times: when it happened and when it arrived.|Un evento tiene dos horas: cuando ocurrió y cuando llegó.','If you count by arrival, the late ones fall in another account.|Si cuentas por la llegada, los tardíos caen en otra cuenta.','If you count by the time when it happened, the account closes after waiting. What arrives later is thrown away, or corrects it.|Si cuentas por la hora en que ocurrió, la cuenta se cierra tras esperar. Lo que llega después se tira, o la corrige.','Until an account can no longer change, its notes stay in memory. Remembering which ones were counted doubles them.|Mientras una cuenta pueda cambiar, sus notas siguen en memoria. Recordar cuáles se contaron las duplica.'],
shelf:['Pages: changing one row writes its whole page of 16 KB. Finding it opens one.|Páginas: cambiar una fila escribe su página entera de 16 KB. Encontrarla abre una.','Files: everything new is written together, and later the files are joined in larger and larger levels.|Archivos: lo nuevo se escribe junto, y después los archivos se unen en niveles cada vez más grandes.','With one ordered file per level, each level rewrites a datum as many times as it is larger. If they pile up, only once, but there are more files to look at.|Con un archivo ordenado por nivel, cada nivel reescribe un dato tantas veces como sea más grande. Si se apilan, solo una, pero hay más archivos que mirar.','The notes in memory (a Bloom filter) say “it is not here” and avoid opening a file. They are wrong 0.6185^bits of the time, and they are no use for a range.|Las notas en memoria (un filtro de Bloom) dicen «aquí no está» y evitan abrir un archivo. Se equivocan 0.6185^bits de las veces, y no sirven para un tramo.','On disk: pages leave gaps (× 1.5), levels almost none (× 1.1), and piles need room to be joined (× 2). They are teaching values.|En disco: las páginas dejan huecos (× 1.5), los niveles casi ninguno (× 1.1) y las pilas necesitan sitio para unirse (× 2). Son valores para enseñar.']}

// ---- what the board tells before and after
const pct=x=>+(x*100).toFixed(x<.001?3:2)
const facts=({T,e,note,S})=>({
 tail:()=>note(T('The page','La página'),[T('The whole work, in one single drawer: ','Todo el trabajo, en un solo cajón: ')+nice(S.work)+' ms',T('Fixed part of each question: ','Parte fija de cada pregunta: ')+S.base+' ms',T('A hiccup adds ','Un hipo añade ')+S.hic+T(' ms, and is found by ',' ms, y lo encuentra el ')+pct(S.p)+T('% of the questions',' % de las preguntas'),T('The machines are ','Las máquinas están al ')+S.busy*100+T('% busy',' % ocupadas')]),
 stamp:()=>note(T('What happened to the note','Lo que pasó con la nota'),[...S.acts.map((x,i)=>'<b>'+(i+1)+'</b> · '+T('minute ','minuto ')+x.at+' · '+e(S.who[x.who])+': '+e(x.what)+' <small>'+(x.saw?.length?T('had seen version ','había visto la versión ')+x.saw.map(j=>j+1).join(', '):T('had seen nothing','no había visto nada'))+'</small>'),...Object.entries(S.off||{}).map(([w,m])=>'⏱ '+T('The clock of ','El reloj de ')+e(S.who[w])+(m>0?T(' is fast by ',' adelanta '):T(' is slow by ',' atrasa '))+Math.abs(m)+' min')]),
 rumor:()=>note(T('The machines','Las máquinas'),[nice(S.n)+T(' machines',' máquinas'),T('Messages that get lost: ','Mensajes que se pierden: ')+pct(S.loss)+' %',...(S.pause?[S.pause[1]+T(' times a day, a healthy machine falls silent for ',' veces al día, una máquina sana se queda callada ')+S.pause[0]+' s']:[])]),
 river:()=>note(T('The events','Los eventos'),[nice(S.rate)+T(' a minute',' por minuto'),...S.late.map(([share,d])=>pct(share)+T('% arrive ',' % llega ')+(d?span(d)+T(' late',' tarde'):T('at once','enseguida'))),...(S.twice?[pct(S.twice)+T('% arrive twice',' % llega dos veces')]:[])]),
 shelf:()=>note(T('The store','El almacén'),[nice(S.gb)+T(' GB of data, ',' GB de datos, ')+nice(S.keys)+T(' million keys',' millones de claves'),T('New data: ','Datos nuevos: ')+S.rate+' MB/s',T('Each row: ','Cada fila: ')+S.row+' bytes'])})
const show=({T,e,li,S})=>({
 tail:r=>'<ul class="erDrill">'+li('',T('A drawer without hiccups answers in ','Un cajón sin hipo responde en ')+'<b>'+ms(r.fast)+'</b>')+li('',T('Half of the pages: ','La mitad de las páginas: ')+'<b>'+ms(r.got.usual)+'</b>')+li(r.got.worst>r.got.usual*2?'bad':'',T('The slowest one in a hundred: ','La más lenta de cada cien: ')+'<b>'+ms(r.got.worst)+'</b>')+li(r.got.pages>5?'bad':'',T('Pages with a hiccup that nobody covers: ','Páginas con un hipo que nadie cubre: ')+'<b>'+nice(r.got.pages)+' %</b>')+(r.p>S.p*1.2?li('bad',T('With so many questions, the hiccups went from ','Con tantas preguntas, los hipos pasaron del ')+pct(S.p)+T('% to ',' % al ')+pct(r.p)+' %'):'')+(r.got.miss?li('',T('Pieces that were left out: ','Piezas que quedaron fuera: ')+'<b>'+nice(r.got.miss)+' %</b>'):'')+'</ul>',
 stamp:r=>'<ul class="erDrill">'+S.acts.map((x,i)=>li(r.kept.has(i)?'':'bad','<b>'+(i+1)+'</b> · '+e(S.who[x.who])+': '+e(x.what)+'<br><small>'+T('Label: ','Etiqueta: ')+r.marks[i]+'</small> '+(r.kept.has(i)?i===r.win?T('· this version wins','· gana esta versión'):T('· kept','· se conserva'):'· <b>'+T('lost, and nobody is told','se pierde, y nadie lo sabe')+'</b>'))).join('')+(r.got.ask?li('',T('Two or more versions did not know each other: a person has to choose.','Dos o más versiones no se conocían: una persona tiene que elegir.')):'')+(r.got.mix?li('bad',T('Two texts were added together, and the result was written by nobody.','Se sumaron dos textos, y el resultado no lo escribió nadie.')):'')+(r.got.ghost?li('bad',T('Something that was erased has come back.','Volvió algo que se había borrado.')):'')+'</ul>',
 rumor:r=>'<ul class="erDrill">'+li('',T('Everybody knows after ','Todas lo saben tras ')+'<b>'+nice(r.got.know)+' s</b>'+(r.rounds?' · '+T('the news needs ','la noticia necesita ')+r.rounds+T(' rounds',' rondas'):''))+li('',T('The busiest machine handles ','La máquina más ocupada atiende ')+'<b>'+nice(r.got.busy)+'</b>'+T(' messages a second',' mensajes por segundo'))+li(r.got.wrong>=1?'bad':'',T('Healthy machines declared dead: ','Máquinas sanas declaradas muertas: ')+'<b>'+nice(r.got.wrong)+'</b>'+T(' a day',' al día'))+(r.got.alone?li('bad',T('If the boss falls, nobody watches.','Si cae la jefa, nadie vigila.')):'')+'</ul>',
 river:r=>'<ul class="erDrill">'+r.rows.map(x=>{const bad=x.out>0||x.gone>0&&!r.fix;return li(bad?'bad':'','<b>'+pct(x.share)+' %</b> · '+(x.d?T('delay of ','retraso de ')+span(x.d):T('without delay','sin retraso'))+'<br>'+(x.out?pct(x.out)+T('% of them fall in another account',' % de ellos cae en otra cuenta'):x.gone?pct(x.gone)+(r.fix?T('% of them correct the account',' % de ellos corrige la cuenta'):T('% of them are thrown away',' % de ellos se tira')):T('In their account','En su cuenta')))}).join('')+(r.got.twice?li('bad',T('Counted twice: ','Contados dos veces: ')+'<b>'+nice(r.got.twice)+' %</b>'):'')+li('',T('Published in ','Publicado en ')+'<b>'+span(r.got.wait)+'</b> · '+T('notes in memory: ','notas en memoria: ')+nice(r.got.notes)+T(' thousand',' mil'))+'</ul>',
 shelf:r=>'<ul class="erDrill">'+li(r.again>=50?'bad':'',T('Each datum is written ','Cada dato se escribe ')+'<b>'+nice(r.again)+'</b>'+T(' times: the disk receives ',' veces: el disco recibe ')+nice(r.got.push)+' MB/s')+li('',r.levels?r.levels+T(r.levels===1?' level, ':' levels, ',r.levels===1?' nivel, ':' niveles, ')+r.files+T(' files to look at',' archivos que mirar'):T('One tree of pages. One page to look at','Un árbol de páginas. Una página que mirar'))+li('',T('To find a key: ','Para encontrar una clave: ')+'<b>'+nice(r.got.look)+'</b> · '+T('to know that it does not exist: ','para saber que no existe: ')+'<b>'+nice(r.got.none)+'</b>')+li('',T('Disk: ','Disco: ')+nice(r.got.disk)+' GB · '+T('memory: ','memoria: ')+nice(r.got.ram)+' GB')+'</ul>'})
export const {tidy,choices,verdict,goalText,gotText,goals,words,say,clue,board:city}=crew({picks,first,engines,goal,unit,faults:{lost:['lost','perdidas'],ghost:['came back','volvieron'],back:['newer ones lost','más nuevas perdidas'],mix:['mixed','mezcladas'],ask:['to decide','por decidir']},silent:['alone'],times:['wait'],rules,facts,show,go:'Light the city|Encender la ciudad'})
