// Families of world 12: tasks that run at the same time.
// A rule has the program in Kotlin, the same answer worked out apart in JavaScript, and its sentence as English|Español.
import {carve,shape,side} from './quest-draw.js'
import {other,pick4} from './quest-later.js'
import {code,fine,nums,phrases,repair} from './quest-data.js'
import {once,quiz,some,up} from './quest-algo.js'

const add=l=>l.reduce((a,b)=>a+b,0),top=l=>Math.max(...l),low=l=>Math.min(...l),even=n=>n%2===0
const team=(...t)=>`runBlocking(Dispatchers.Default) {\n${t.filter(Boolean).join('\n')}\n}`,launch=t=>`launch {\n${t}\n}`,held=(lock,t)=>`${lock}.withLock {\n${t}\n}`
const T=(en,es)=>en+'|'+es,half=(t,i)=>t.split('|')[i],join2=(a,b)=>[0,1].map(i=>half(a,i)+' '+half(b,i)).join('|')

// ---------- what one task can work out about a list: from and to say which stretch
const loop=(start,body,back='t')=>`var t = ${start}\nfor (i in from until to) {\nval n = list[i]\n${body}\n}\nreturn ${back}`
const jobs={
 total:[loop('0','t += n'),add,'adds up its numbers|suma sus números','+'],
 largest:[loop('list[from]','if (n > t) {\nt = n\n}'),top,'finds its largest number|busca su número mayor','max'],
 smallest:[loop('list[from]','if (n < t) {\nt = n\n}'),low,'finds its smallest number|busca su número menor','min'],
 evens:[loop('0','if (n % 2 == 0) {\nt += 1\n}'),l=>l.filter(even).length,'counts its even numbers|cuenta sus números pares','+'],
 highs:[loop('0','if (n > 5) {\nt += 1\n}'),l=>l.filter(n=>n>5).length,'counts its numbers greater than 5|cuenta sus números mayores que 5','+'],
 odds:[loop('0','if (n % 2 == 1) {\nt += n\n}'),l=>add(l.filter(n=>!even(n))),'adds up its odd numbers|suma sus números impares','+'],
 doubles:[loop('0','t += n * 2'),l=>add(l)*2,'doubles each of its numbers and adds up the results|duplica cada uno de sus números y suma los resultados','+'],
 units:[loop('0','t += n % 10'),l=>add(l.map(n=>n%10)),'adds up the last digits of its numbers|suma las últimas cifras de sus números','+']
}
const whole=k=>`fun ${k}(list: List<Int>): Int {\n${jobs[k][0].replace('for (i in from until to) {\nval n = list[i]','for (n in list) {').replace('list[from]','list[0]')}\n}`,part=k=>`fun ${k}(list: List<Int>, from: Int, to: Int): Int {\n${jobs[k][0]}\n}`
const bigger=(a,b,op)=>`val x = ${a}\nval y = ${b}\nif (x ${op} y) {\nsay(x)\n} else {\nsay(y)\n}`
const joins={
 plus:['say(a.await() + b.await())',(a,b)=>[a+b],'Tell the guard the sum of both answers.|Dile al guardia la suma de las dos respuestas.'],
 each:['say(a.await())\nsay(b.await())',(a,b)=>[a,b],'Tell the guard both answers, the one of the first board first.|Dile al guardia las dos respuestas, primero la del primer tablero.'],
 best:[bigger('a.await()','b.await()','>'),(a,b)=>[Math.max(a,b)],'Tell the guard the larger of the two answers.|Dile al guardia la mayor de las dos respuestas.'],
 gap:['val x = a.await()\nval y = b.await()\nif (x > y) {\nsay(x - y)\n} else {\nsay(y - x)\n}',(a,b)=>[Math.abs(a-b)],'Tell the guard how far apart the two answers are.|Dile al guardia cuánto se diferencian las dos respuestas.']
}
// One board for each task.
const parts={}
for(const k in jobs)for(const j in joins)parts[k+'-'+j]={two:1,clock:1,top:whole(k),end:team(`val a = async { ${k}(others) }`,`val b = async { ${k}(numbers) }`,joins[j][0]),gen:g=>({l:nums(g,4,7,30),o:nums(g,4,7,30)}),f:(l,_,o)=>joins[j][1](jobs[k][1](o),jobs[k][1](l)),need:['team'],about:['await','team'],
 t:join2(T('Each board gets its own task. The task','Cada tablero tiene su propia tarea. La tarea')+'',[0,1].map(i=>half(jobs[k][2],i)+'. '+half(joins[j][2],i)).join('|'))}
// One long board shared out in equal pieces.
const split={}
for(const k in jobs)for(const n of [2,3]){
 const names='abc'.slice(0,n).split(''),cut=i=>i===0?'0':i===n?'numbers.size':n===2?'cut':i===1?'cut':'cut * 2',op=jobs[k][3]
 split[k+n]={clock:1,top:part(k),end:[`val cut = numbers.size / ${n}`,team(...names.map((c,i)=>`val ${c} = async { ${k}(numbers, ${cut(i)}, ${cut(i+1)}) }`),op==='+'?`say(${names.map(c=>c+'.await()').join(' + ')})`:[`var best = a.await()`,...names.slice(1).map(c=>`val ${c}2 = ${c}.await()\nif (${c}2 ${op==='max'?'>':'<'} best) {\nbest = ${c}2\n}`),'say(best)'].join('\n'))].join('\n'),
  gen:g=>({l:nums(g,8,12,30)}),f:l=>[jobs[k][1](l)],need:['team'],about:['speed','await'],
  t:[0,1].map(i=>[`Share the board out among ${n} tasks, in ${n} equal stretches. The last one takes what is left over. Each task `,`Reparte el tablero entre ${n} tareas, en ${n} tramos iguales. La última toma lo que sobre. Cada tarea `][i]+half(jobs[k][2],i)+[op==='+'?'. Tell the guard the total.':`. Tell the guard the ${op==='max'?'largest':'smallest'} of all.`,op==='+'?'. Dile al guardia el total.':`. Dile al guardia el ${op==='max'?'mayor':'menor'} de todos.`][i]).join('|')}
}

// ---------- one task for each number, and something they all touch
const crowd=(body,before='val total = AtomicInteger(0)',after='say(total.get())')=>[before,team(`for (n in numbers) {\n${launch(body)}\n}`),after].join('\n')
const plus=(e,test)=>test?`if (${test}) {\ntotal.addAndGet(${e})\n}`:`total.addAndGet(${e})`
const tally={
 sum:{end:crowd(plus('n')),f:l=>[add(l)],t:'Open a task for each number of the board. All of them add their number to one shared counter. Tell the guard the total.|Abre una tarea por cada número del tablero. Todas suman su número a un mismo contador compartido. Dile al guardia el total.'},
 evens:{end:crowd(plus(1,'n % 2 == 0')),f:l=>[l.filter(even).length],t:'Open a task for each number. Each one looks whether its number is even. Tell the guard how many are.|Abre una tarea por cada número. Cada una mira si su número es par. Dile al guardia cuántos lo son.'},
 highs:{end:crowd(plus('n','n > 5')),f:l=>[add(l.filter(n=>n>5))],t:'Open a task for each number. Only the numbers greater than 5 add themselves to the counter. Tell the guard the total.|Abre una tarea por cada número. Solo los mayores que 5 se suman al contador. Dile al guardia el total.'},
 doubles:{end:crowd(plus('n * 2')),f:l=>[add(l)*2],t:'Open a task for each number. Each one doubles its number and adds it to the counter. Tell the guard the total.|Abre una tarea por cada número. Cada una duplica su número y lo suma al contador. Dile al guardia el total.'},
 squares:{end:crowd(plus('n * n')),f:l=>[add(l.map(n=>n*n))],t:'Open a task for each number. Each one multiplies its number by itself and adds the result to the counter. Tell the guard the total.|Abre una tarea por cada número. Cada una multiplica su número por sí mismo y suma el resultado al contador. Dile al guardia el total.'},
 same:{x:1,end:crowd(plus(1,'n == x')),gen:g=>({l:nums(g,4,6,4),x:g.int(1,4)}),f:(l,x)=>[l.filter(n=>n===x).length],t:'Open a task for each number of the board. How many are equal to the one on the sign?|Abre una tarea por cada número del tablero. ¿Cuántos son iguales al del letrero?'},
 under:{x:1,end:crowd(plus('x - n','n < x')),gen:g=>({l:nums(g,4,6,12),x:g.int(5,10)}),f:(l,x)=>[add(l.map(n=>Math.max(0,x-n)))],t:'Every number should reach the one on the sign. Open a task for each number, and let it add what it is missing. Tell the guard how much is missing in total.|Cada número debería llegar al del letrero. Abre una tarea por cada número y que sume lo que le falta. Dile al guardia cuánto falta en total.'},
 both:{end:crowd('if (n % 2 == 0) {\nevens.addAndGet(1)\n} else {\nodds.addAndGet(1)\n}','val evens = AtomicInteger(0)\nval odds = AtomicInteger(0)','say(evens.get())\nsay(odds.get())'),f:l=>[l.filter(even).length,l.filter(n=>!even(n)).length],t:'Open a task for each number and keep two shared counters. Tell the guard how many numbers are even, and then how many are odd.|Abre una tarea por cada número y usa dos contadores compartidos. Dile al guardia cuántos números son pares y luego cuántos impares.'},
 spend:{x:1,end:crowd('left.addAndGet(0 - n)','val left = AtomicInteger(x)','say(left.get())'),gen:g=>({l:nums(g,3,6),x:g.int(60,90)}),f:(l,x)=>[x-add(l)],t:'The sign says how many coins the purse has. Each number of the board is a payment, and each payment is a task of its own. How many coins are left?|El letrero dice cuántas monedas tiene la bolsa. Cada número del tablero es un pago, y cada pago es una tarea. ¿Cuántas monedas quedan?'},
 mixed:{end:crowd('if (n > 5) {\ntotal.addAndGet(n)\n} else {\ntotal.addAndGet(1)\n}'),f:l=>[add(l.map(n=>n>5?n:1))],t:'Open a task for each number. A number greater than 5 is worth itself, and any other is worth 1. Tell the guard how much they are worth together.|Abre una tarea por cada número. Un número mayor que 5 vale lo que dice, y cualquier otro vale 1. Dile al guardia cuánto valen juntos.'}
}
for(const r of Object.values(tally))Object.assign(r,{gen:r.gen||(g=>({l:nums(g,4,6)})),need:['team','count'],about:['atomic','team']})
const door='val door = Mutex()\n',guard=(body,before,after)=>({end:crowd(held('door',body),door+before,after),loose:crowd(body,before,after)})
const watch={
 most:{...guard('if (best.get() < n) {\nbest.set(n)\n}','val best = AtomicInteger(0)','say(best.get())'),f:l=>[top(l)],t:'Open a task for each number. Each one compares its number with the best so far and, if it is larger, writes it down. Tell the guard the largest.|Abre una tarea por cada número. Cada una compara su número con el mejor hasta ahora y, si es mayor, lo anota. Dile al guardia el mayor.'},
 least:{...guard('if (n < best.get()) {\nbest.set(n)\n}','val best = AtomicInteger(99)','say(best.get())'),f:l=>[low(l)],t:'Open a task for each number. Each one compares its number with the smallest so far and, if it is smaller, writes it down. Tell the guard the smallest.|Abre una tarea por cada número. Cada una compara su número con el menor hasta ahora y, si es más pequeño, lo anota. Dile al guardia el menor.'},
 seats:{x:1,...guard('if (free.get() > 0) {\nfree.set(free.get() - 1)\n} else {\naway.addAndGet(1)\n}','val free = AtomicInteger(x)\nval away = AtomicInteger(0)','say(free.get())\nsay(away.get())'),gen:g=>({l:nums(g,3,6),x:g.int(2,7)}),f:(l,x)=>[Math.max(0,x-l.length),Math.max(0,l.length-x)],t:'The sign says how many seats are free. Each number of the board is a person with a task of their own: take a seat if there is one, or leave. Tell the guard how many seats are left, and how many people left without one.|El letrero dice cuántos asientos hay libres. Cada número del tablero es una persona con su propia tarea: toma un asiento si hay, o se va. Dile al guardia cuántos asientos quedan y cuántas personas se fueron sin uno.'},
 wheel:{...guard('spot.set((spot.get() + n) % 10)','val spot = AtomicInteger(0)','say(spot.get())'),f:l=>[add(l)%10],t:'A wheel has places from 0 to 9 and starts at 0. Each number of the board is a push that moves it that many places, and after 9 comes 0 again. Open a task for each push. In which place does the wheel stop?|Una rueda tiene lugares del 0 al 9 y empieza en 0. Cada número del tablero es un empujón que la mueve esos lugares, y después del 9 viene otra vez el 0. Abre una tarea por cada empujón. ¿En qué lugar se detiene la rueda?'},
 lamp:{...guard('if (n > 4) {\non.set(1 - on.get())\npresses.set(presses.get() + 1)\n}','val on = AtomicInteger(0)\nval presses = AtomicInteger(0)','say(presses.get())\nsay(on.get())'),f:l=>[l.filter(n=>n>4).length,l.filter(n=>n>4).length%2],t:'The lamp starts off. Each number greater than 4 presses its button once, and each press turns it on or off. Open a task for each number. Tell the guard how many times it was pressed, and then 1 if the lamp ends up on or 0 if it is off.|La lámpara empieza apagada. Cada número mayor que 4 presiona su botón una vez, y cada vez se prende o se apaga. Abre una tarea por cada número. Dile al guardia cuántas veces se presionó, y luego 1 si la lámpara termina prendida o 0 si está apagada.'},
 second:{...guard('if (n > first.get()) {\nsecond.set(first.get())\nfirst.set(n)\n} else if (n > second.get()) {\nsecond.set(n)\n}','val first = AtomicInteger(0)\nval second = AtomicInteger(0)','say(second.get())'),gen:g=>({l:some(g,g.int(4,6),30)}),f:l=>[up(l).at(-2)],t:'Open a task for each number and keep the two largest so far. Tell the guard the second largest. No number is repeated.|Abre una tarea por cada número y conserva los dos mayores hasta ahora. Dile al guardia el segundo mayor. Ningún número se repite.'},
 range:{...guard('if (n < small.get()) {\nsmall.set(n)\n}\nif (n > large.get()) {\nlarge.set(n)\n}','val small = AtomicInteger(99)\nval large = AtomicInteger(0)','say(large.get() - small.get())'),gen:g=>({l:nums(g,4,6,30)}),f:l=>[top(l)-low(l)],t:'Open a task for each number and keep the smallest and the largest so far. Tell the guard the difference between them.|Abre una tarea por cada número y conserva el menor y el mayor hasta ahora. Dile al guardia la diferencia entre los dos.'},
 packs:{...guard('loose.addAndGet(1)\nif (loose.get() == 3) {\nloose.set(0)\npacks.addAndGet(1)\n}','val loose = AtomicInteger(0)\nval packs = AtomicInteger(0)','say(packs.get())\nsay(loose.get())'),gen:g=>({l:nums(g,3,8)}),f:l=>[Math.floor(l.length/3),l.length%3],t:'Each number of the board is a letter, and each letter arrives in a task of its own. As soon as three are together, they make a pack. Tell the guard how many packs there are and how many letters are left loose.|Cada número del tablero es una carta, y cada carta llega en su propia tarea. Apenas se juntan tres, forman un paquete. Dile al guardia cuántos paquetes hay y cuántas cartas quedan sueltas.'},
 grow:{...guard('if (n % 2 == 0) {\nsize.set(size.get() * 2)\n}','val size = AtomicInteger(1)','say(size.get())'),f:l=>[2**l.filter(even).length],t:'A plant measures 1. Each even number of the board is a day of rain that doubles its size. Open a task for each number. How much does the plant measure at the end?|Una planta mide 1. Cada número par del tablero es un día de lluvia que duplica su tamaño. Abre una tarea por cada número. ¿Cuánto mide la planta al final?'}
}
for(const r of Object.values(watch))Object.assign(r,{gen:r.gen||(g=>({l:nums(g,4,6)})),need:['team','lock'],about:['lock','atomic']})
// Coins move between two chests, each with its own lock. Both tasks take the locks in the same order.
const move=(a,b,take='n',put='n')=>`one.withLock {\ntwo.withLock {\n${a}.addAndGet(0 - ${take})\n${b}.addAndGet(${put})\n}\n}`
const chests=(there,back,after='say(left.get())\nsay(right.get())')=>`val left = AtomicInteger(50)\nval right = AtomicInteger(50)\nval one = Mutex()\nval two = Mutex()\n${team(launch(`for (n in others) {\n${there}\n}`),launch(`for (n in numbers) {\n${back}\n}`))}\n${after}`
const swap={
 plain:{end:chests(move('left','right'),move('right','left')),f:(l,_,o)=>[50-add(o)+add(l),50+add(o)-add(l)],t:'Two chests start with 50 coins each. The first board says how many coins go from the left chest to the right one, trip by trip. The second board says the trips the other way. Each board is one task. Tell the guard what is left in the left chest and in the right one.|Dos cofres empiezan con 50 monedas cada uno. El primer tablero dice cuántas monedas van del cofre izquierdo al derecho, viaje por viaje. El segundo dice los viajes en sentido contrario. Cada tablero es una tarea. Dile al guardia cuánto queda en el izquierdo y cuánto en el derecho.'},
 fee:{end:chests(move('left','right','n','(n - 1)'),move('right','left','n','(n - 1)')),f:(l,_,o)=>[50-add(o)+add(l)-l.length,50+add(o)-add(l)-o.length],t:'Two chests start with 50 coins each. The first board has the trips from left to right and the second the trips from right to left. On every trip one coin is lost on the way. Each board is one task. Tell the guard what is left in the left chest and in the right one.|Dos cofres empiezan con 50 monedas cada uno. El primer tablero tiene los viajes de izquierda a derecha y el segundo los de derecha a izquierda. En cada viaje se pierde una moneda por el camino. Cada tablero es una tarea. Dile al guardia cuánto queda en el izquierdo y cuánto en el derecho.'},
 gift:{end:chests(move('left','right','n','n * 2'),move('right','left','1','n')),f:(l,_,o)=>[50-add(o)+add(l),50+2*add(o)-l.length],t:'Two chests start with 50 coins each. For each number of the first board, that many coins leave the left chest and double arrive at the right one. For each number of the second, one coin leaves the right chest and that number arrives at the left one. Each board is one task. Tell the guard what is left in the left chest and in the right one.|Dos cofres empiezan con 50 monedas cada uno. Por cada número del primer tablero salen esas monedas del cofre izquierdo y llega el doble al derecho. Por cada número del segundo sale una moneda del derecho y llega ese número al izquierdo. Cada tablero es una tarea. Dile al guardia cuánto queda en el izquierdo y cuánto en el derecho.'}
}
for(const r of Object.values(swap))Object.assign(r,{two:1,gen:g=>({l:nums(g,2,4),o:nums(g,2,4)}),need:['team','lock'],about:['deadlock','lock']})

// ---------- a queue: tasks send and the main program receives
const mail='val mail = Channel<Int>(Channel.UNLIMITED)\n',sends=(list,what='n',test='')=>launch(`for (n in ${list}) {\n${test?`if (${test}) {\nmail.send(${what})\n}`:`mail.send(${what})`}\n}`),all='repeat(others.size + numbers.size) {'
const post={
 total:{two:1,end:mail+'var t = 0\n'+team(sends('others'),sends('numbers'),all+'\nt += mail.receive()\n}')+'\nsay(t)',f:(l,_,o)=>[add(l)+add(o)],t:'Each board has a task that sends its numbers through one queue. The main program receives them and adds them up, in whatever order they come. Tell the guard the total.|Cada tablero tiene una tarea que envía sus números por una misma cola. El programa principal los recibe y los suma, lleguen en el orden que lleguen. Dile al guardia el total.'},
 best:{two:1,end:mail+'var best = 0\n'+team(sends('others'),sends('numbers'),all+'\nval n = mail.receive()\nif (n > best) {\nbest = n\n}\n}')+'\nsay(best)',f:(l,_,o)=>[top([...l,...o])],t:'Each board has a task that sends its numbers through one queue. The main program receives them all and keeps the largest. Tell it to the guard.|Cada tablero tiene una tarea que envía sus números por una misma cola. El programa principal los recibe todos y conserva el mayor. Díselo al guardia.'},
 kinds:{two:1,end:mail+'val seen = mutableSetOf<Int>()\n'+team(sends('others'),sends('numbers'),all+'\nseen.add(mail.receive())\n}')+'\nsay(seen.size)',gen:g=>({l:nums(g,3,5,6),o:nums(g,3,5,6)}),f:(l,_,o)=>[new Set([...l,...o]).size],t:'Each board has a task that sends its numbers through one queue. The main program receives them. How many different numbers arrive, counting both boards together?|Cada tablero tiene una tarea que envía sus números por una misma cola. El programa principal los recibe. ¿Cuántos números distintos llegan, contando los dos tableros juntos?'},
 double:{end:mail+team(sends('numbers','n * 2'),'repeat(numbers.size) {\nsay(mail.receive())\n}'),f:l=>l.map(n=>n*2),t:'One task doubles the numbers of the board and sends them, one by one. The main program tells each one to the guard as it arrives. One sender alone keeps the order.|Una tarea duplica los números del tablero y los envía uno por uno. El programa principal le dice cada uno al guardia a medida que llega. Un solo remitente conserva el orden.'},
 close:{end:mail+team(launch('for (n in numbers) {\nif (n % 2 == 0) {\nmail.send(n)\n}\n}\nmail.send(0)'),'var n = mail.receive()\nwhile (n != 0) {\nsay(n)\nn = mail.receive()\n}'),gen:g=>({l:nums(g,4,7)}),f:l=>l.filter(even),t:'One task sends only the even numbers of the board. Nobody knows beforehand how many there are, so at the end it sends a 0, which means “no more”. The main program tells each number to the guard until the 0 arrives.|Una tarea envía solo los números pares del tablero. Nadie sabe de antemano cuántos son, así que al final envía un 0, que significa «no hay más». El programa principal le dice cada número al guardia hasta que llega el 0.'},
 closes:{two:1,end:mail+'var t = 0\nvar open = 2\n'+team(...['others','numbers'].map(l=>launch(`for (n in ${l}) {\nif (n > 5) {\nmail.send(n)\n}\n}\nmail.send(0)`)),'while (open > 0) {\nval n = mail.receive()\nif (n == 0) {\nopen -= 1\n}\nt += n\n}')+'\nsay(t)',f:(l,_,o)=>[add([...l,...o].filter(n=>n>5))],t:'Each board has a task that sends only its numbers greater than 5 and then a 0, which means “I am done”. The main program keeps receiving until both tasks are done. Tell the guard the total.|Cada tablero tiene una tarea que envía solo sus números mayores que 5 y luego un 0, que significa «terminé». El programa principal sigue recibiendo hasta que las dos tareas terminen. Dile al guardia el total.'},
 squares:{end:mail+'var t = 0\n'+team(`for (n in numbers) {\n${launch('mail.send(n * n)')}\n}`,'repeat(numbers.size) {\nt += mail.receive()\n}')+'\nsay(t)',f:l=>[add(l.map(n=>n*n))],t:'Open a task for each number of the board. Each one multiplies its number by itself and sends the result through the queue. The main program adds up what arrives. Tell the guard the total.|Abre una tarea por cada número del tablero. Cada una multiplica su número por sí mismo y envía el resultado por la cola. El programa principal suma lo que llega. Dile al guardia el total.'},
 first:{x:1,end:mail+team(launch('for (n in numbers) {\nmail.send(n)\n}\nmail.send(99)'),'var n = mail.receive()\nwhile (n <= x) {\nn = mail.receive()\n}\nsay(n)'),gen:g=>({l:nums(g,4,7),x:g.int(4,8)}),f:(l,x)=>[l.find(n=>n>x)||99],t:'One task sends the numbers of the board in order, and at the end a 99. The main program receives until one is greater than the number of the sign, and tells that one to the guard.|Una tarea envía los números del tablero en orden, y al final un 99. El programa principal recibe hasta que uno sea mayor que el número del letrero, y le dice ese al guardia.'}
}
for(const r of Object.values(post))Object.assign(r,{gen:r.gen||(g=>({l:nums(g,3,5),o:nums(g,3,5)})),need:['team','mail'],about:['mail','team']})
// The same desk as in world 10. Here the work also has a clock or a version without its lock, which has to fail.
const desk=(family,table)=>(g,p)=>{const key=g.pick(p.from),r=table[key],raw=quiz(family,{[key]:r})(g,{...p,from:[key]});return raw&&{...raw,need:r.need,clock:r.clock,wrong:r.loose?[t=>unlocked(t)]:[],slack:6}}

// ---------- two animals on the same board
const forms={ // the body of a walk and a road for it
 plain:['W.moveForward()',g=>'F'.repeat(g.int(2,6))],
 puddle:['if (W.isPuddleAhead()) {\nW.jump()\n} else {\nW.moveForward()\n}',g=>'F'+Array.from({length:g.int(1,3)},()=>g.pick(['F','J','J'])).join('')],
 food:['W.moveForward()\nif (W.isOnFood()) {\nW.eat()\n}',g=>Array.from({length:g.int(2,5)},()=>g.pick(['F','FE'])).join('')],
 corner:['if (W.isPathClear()) {\nW.moveForward()\n} else {\nW.S()\n}',(g,s)=>'F'.repeat(g.int(1,4))+(s+'F'.repeat(g.int(1,3))).repeat(g.int(1,2))],
 snake:['if (W.isPathClear()) {\nW.moveForward()\n} else if (W.isPathClearLeft()) {\nW.turnLeft()\n} else {\nW.turnRight()\n}',g=>{let r='F'.repeat(g.int(1,3)),s=side(g);for(let i=0;i<g.int(1,3);i++){r+=s+'F'.repeat(g.int(1,3));s=g.chance(.7)?other(s):s}return r}]
}
const gait=(who,kind,until,s)=>`while (${until[0]==='+'?who+'.'+until.slice(1):'!'+who+'.'+until}()) {\n${forms[kind][0].replaceAll('W.',who+'.').replace('S()',s==='L'?'turnLeft()':'turnRight()')}\n}`
// Draws both roads, one under the other. Their levers belong to the same gate: first the ones of friend.
export function pair(a,b,{da=1,db=1,nums,numsb,say}={}){
 const A=carve([a],{d:da,nums,say}),B=carve([b],{d:db,nums:numsb});if(!A||!B)return null
 const w=Math.max(A.rows[0].length,B.rows[0].length),off=A.rows.length-1,rows=[...A.rows,...B.rows.slice(1)].map(r=>r.padEnd(w,'#'));if(rows.length>10)return null
 const order=(B.order||'')+(A.order||''),signs={...A.signs,...Object.fromEntries(Object.entries(B.signs||{}).map(([k,v])=>{const [x,y]=k.split(',');return [x+','+(+y+off),v]}))}
 return {rows,x:A.x,y:A.y,d:da,friend:{x:B.x,y:B.y+off,d:db},...(order?{order}:{}),...(say?{say}:{}),...(Object.keys(signs).length?{signs}:{})}
}
export {forms,gait}
export const shapeOf=roads=>shape(roads.slice(0,2))
const alone=(who,t)=>t.split(' ').map(c=>`${who}.${c}()`).join('\n')
// Four boards that fit. Each one tries the four directions for both animals.
const boards=(g,make)=>{const da=g.int(0,3),db=g.int(0,3),roads=[],places=pick4(g,()=>{const [a,b,o]=make();const q=pair(a,b,{da,db,...o});if(q)roads.push(a+'/'+b);return q},()=>true);return places&&{places,routes:[],sig:shapeOf(roads)}}
const tell={ // what cat makes of the number that friend found
 same:['n',n=>n,'exactly the number that friend finds|exactamente el número que friend encuentra'],twice:['n * 2',n=>n*2,'double the number that friend finds|el doble del número que friend encuentra'],
 plus:['n + 7',n=>n+7,'the number that friend finds plus 7|el número que friend encuentra más 7'],square:['n * n',n=>n*n,'the number that friend finds multiplied by itself|el número que friend encuentra multiplicado por sí mismo'],
 rest:['30 - n',n=>30-n,'how much the number that friend finds needs to reach 30|cuánto le falta al número que friend encuentra para llegar a 30'],half:['n / 2',n=>Math.floor(n/2),'half of the number that friend finds, without decimals|la mitad del número que friend encuentra, sin decimales'],
 last:['n % 10',n=>n%10,'the last digit of the number that friend finds|la última cifra del número que friend encuentra']
}
const gather={ // friend finds a whole board and sends it number by number, with a 0 at the end
 total:['var t = 0','t += n','t',add,'the sum of the numbers that friend finds|la suma de los números que friend encuentra'],
 most:['var t = 0','if (n > t) {\nt = n\n}','t',top,'the largest number that friend finds|el mayor de los números que friend encuentra'],
 count:['var t = 0','t += 1','t',l=>l.length,'how many numbers friend finds|cuántos números encuentra friend'],
 evens:['var t = 0','if (n % 2 == 0) {\nt += 1\n}','t',l=>l.filter(even).length,'how many of the numbers that friend finds are even|cuántos de los números que friend encuentra son pares']
}
const listen=k=>`${gather[k][0]}\nvar n = mail.receive()\nwhile (n != 0) {\n${gather[k][1]}\nn = mail.receive()\n}`,report='val found = friend.readList()\nfor (n in found) {\nmail.send(n)\n}\nmail.send(0)'
const heroes={
 // Each one has a road and a fountain. One after the other is too slow.
 stroll(g,p){
  const [k1,k2]=g.pick(p.from).split('-'),s1=side(g),s2=side(g),q=boards(g,()=>[forms[k1][1](g,s1)+'FW',forms[k2][1](g,s2)+'FW'])
  return q&&{...q,tree:code(team(launch(gait('friend',k2,'hasReachedWater',s2)+'\nfriend.drink()'),gait('cat',k1,'hasReachedWater',s1),'cat.drink()')),notes:[['duo',''],['roadcat',k1],['roadpal',k2]],about:['team'],core:k1+k2,need:['team'],clock:1,slack:3}
 },
 // friend opens the gate. cat waits for that task at the food.
 handoff(g,p){
  const [k1,k2]=g.pick(p.from).split('-'),two=p.two,s=side(g),q=boards(g,()=>[forms[k1][1](g,s)+'FE'+(two?'Fb':'')+'GF'+'F'.repeat(g.int(1,2))+'W',forms[k2][1](g,s)+'Fa'])
  return q&&{...q,tree:code(team('val job = '+launch(gait('friend',k2,'+isPathClear',s)+'\nfriend.pull()'),gait('cat',k1,'isOnFood',s),'cat.eat()'+(two?'\ncat.moveForward()':''),'job.join()'+(two?'\ncat.pull()':''),gait('cat','plain','hasReachedWater'),'cat.drink()')),notes:[['duo',''],['waits',two?'two':'one'],['roadcat',k1],['roadpal',k2]],about:['join','team'],core:'handoff'+k1+k2+!!two,need:['team'],wrong:[t=>without(t,n=>n.k==='await')],clock:p.clock,slack:3}
 },
 // friend opens the gate and goes on. A message is enough: nobody has to wait until friend finishes.
 signal(g,p){
  const [k1,k2]=g.pick(p.from).split('-'),s=side(g),t=side(g),q=boards(g,()=>[forms[k1][1](g,s)+'FEGF'+'F'.repeat(g.int(1,2))+'W','F'.repeat(g.int(1,3))+'a'+t+forms[k2][1](g,t)+'F'.repeat(g.int(1,2))+'W'])
  return q&&{...q,tree:code(mail,team(launch(gait('friend','plain','+isPathClear')+`\nfriend.pull()\nmail.send(1)\nfriend.${t==='L'?'turnLeft':'turnRight'}()\n`+gait('friend',k2,'hasReachedWater',t)+'\nfriend.drink()'),gait('cat',k1,'isOnFood',s),'cat.eat()\nmail.receive()',gait('cat','plain','hasReachedWater'),'cat.drink()')),notes:[['duo',''],['signal',''],['roadcat',k1],['roadpal',k2],[t==='L'?'palleft':'palright','']],about:['mail','join'],core:'signal'+k1+k2,need:['team','mail'],wrong:[t=>without(t,n=>n.k==='share'&&n.op==='take'),late],clock:2,slack:3}
 },
 // friend finds the number and cat knows what to do with it.
 courier(g,p){
  const [r,k1,k2]=g.pick(p.from).split('-'),many=!!gather[r],s=side(g),q=boards(g,()=>{const l=many?nums(g,3,5):[g.int(2,29)],out=many?gather[r][3](l):tell[r][1](l[0]);return [forms[k1][1](g,s)+'FYGF'+'F'.repeat(g.int(1,2))+'W',forms[k2][1](g,s)+'F'+(many?'M':'N'),{numsb:[many?l:l[0]],say:[out]}]})
  if(!q||new Set(q.places.map(x=>x.say[0])).size<3||q.places.some(x=>x.say[0]>999))return null
  return {...q,tree:code(mail,team(launch(gait('friend',k2,'+isPathClear',s)+'\n'+(many?report:'mail.send(friend.readSign())')),gait('cat',k1,'isAtGuard',s),many?listen(r):'val n = mail.receive()',`say(${many?gather[r][2]:tell[r][0]})`,gait('cat','plain','hasReachedWater'),'cat.drink()')),notes:[['duo',''],[many?'courier2':'courier',''],['tells',r],['roadcat',k1],['roadpal',k2]],about:['mail','team'],core:'courier'+r,need:['team','mail'],clock:1,slack:5}
 },
 // The two roads cross on a bridge where only one fits.
 crossing(g,p){
  const [k1,k2]=g.pick(p.from).split('-'),flip=g.chance(.5),back=g.chance(.5),road=k=>k==='puddle'?'F'+g.pick(['~.','.~.','~..']):g.pick(['.','..','...'])
  const places=pick4(g,()=>{
   const a=road(k1).replace('F','.'),b=k1===k2&&g.chance(.6)?a:road(k2).replace('F','.'),m=g.int(1,2),n=g.int(1,2),w=a.length+3+m,h=b.length+3+n;if(w>9||h>8||flip&&(h>9||w>8))return null
   let rows=Array.from({length:h+2},()=>Array(w+2).fill('#'));[...'.'+a.slice(1)+'f=.'+'.'.repeat(m-1)+'W'].forEach((c,i)=>rows[b.length+2][i+1]=c);[...'.'+b.slice(1)+'f'].forEach((c,i)=>rows[i+1][a.length+2]=c);[...'.'.repeat(n)+'W'].forEach((c,i)=>rows[b.length+3+i][a.length+2]=c)
   let x=1,y=b.length+2,fx=a.length+2,fy=1,d=1,fd=2
   if(back){rows=rows.map(r=>r.reverse());x=w+1-x;fx=w+1-fx;d=3}
   if(flip){rows=rows[0].map((_,i)=>rows.map(r=>r[i]));[x,y,fx,fy]=[y,x,fy,fx];d=d===1?2:0;fd=1}
   return {rows:rows.map(r=>r.join('')),x,y,d,friend:{x:fx,y:fy,d:fd}}
  },()=>true)
  const walk=(who,k)=>gait(who,k,'isOnFood')+`\n${who}.eat()\n`+held('narrow',alone(who,'moveForward moveForward'))+'\n'+gait(who,'plain','hasReachedWater')+`\n${who}.drink()`
  return places&&{places,routes:[],sig:'crossing'+k1+k2+flip+back,tree:code('val narrow = Mutex()',team(launch(walk('friend',k2)),walk('cat',k1))),notes:[['duo',''],['crossing',''],['roadcat',k1],['roadpal',k2]],about:['lock','team'],core:'crossing'+k1+k2,need:['team','lock'],wrong:[t=>unlocked(t)],clock:1,slack:3}
 },
 // Everything together: a task that calculates, one that walks and reports, and a main program that joins the answers.
 mission(g,p){
  const [k,r,k1,k2]=g.pick(p.from).split('-'),s=side(g),f=jobs[k][1],q=boards(g,()=>{const l=nums(g,3,5),o=nums(g,3,5),t=gather[r][3](o);return ['M'+forms[k1][1](g,s)+'FYGF'+'F'.repeat(g.int(1,2))+'W',forms[k2][1](g,s)+'FM',{nums:[l],numsb:[o],say:[f(l),t,f(l)+t]}]})
  if(!q||new Set(q.places.map(x=>x.say[2])).size<3)return null
  return {...q,tree:code(whole(k),mail,'val numbers = cat.readList()',team(`val a = async { ${k}(numbers) }`,launch(gait('friend',k2,'+isPathClear',s)+'\n'+report),gait('cat',k1,'isAtGuard',s),listen(r),`val mine = a.await()\nsay(mine)\nsay(${gather[r][2]})\nsay(mine + ${gather[r][2]})`,gait('cat','plain','hasReachedWater'),'cat.drink()')),notes:[['duo',''],['mission',''],['works',k],['tells2',r],['roadcat',k1],['roadpal',k2]],about:['mail','await','team'],core:'mission'+k+r,need:['team','mail'],clock:1,fn:'value',slack:8}
 }
}
// ---------- the same program with one care less. It must fail, or the level would not teach that care.
const copy=t=>JSON.parse(JSON.stringify(t)),each=(t,f)=>{for(let i=0;i<t.length;i++){for(const k of ['then','else','body'])if(t[i][k])each(t[i][k],f);f(t,i)}return t}
const without=(t,test)=>each(copy(t),(l,i)=>{if(test(l[i]))l.splice(i,1)}),unlocked=t=>each(copy(t),(l,i)=>{if(l[i].k==='guard')l.splice(i,1,...l[i].body)})
const late=t=>each(copy(t),(l,i)=>{if(l[i].k==='share'&&l[i].op==='send'&&!l.moved){l.moved=1;l.push(...l.splice(i,1))}})
export const squads={errands:desk('errands',parts),slices:desk('slices',split),tallies:desk('tallies',tally),locks:desk('locks',watch),chests:desk('chests',swap),mailbox:desk('mailbox',post),...heroes}
const learn=(family,table,f=r=>r.t)=>{for(const k in table)phrases[family+':'+k]=f(table[k],k)}
learn('errands',parts);learn('slices',split);learn('tallies',tally);learn('locks',watch);learn('chests',swap);learn('mailbox',post)
for(const [who,en,es] of [['roadcat','cat','cat'],['roadpal','friend','friend']])for(const [k,a,b] of [['plain','a straight road','un camino recto'],['puddle','a road with puddles','un camino con charcos'],['food','food on the way: eat all of it','comida en el camino: cómela toda'],['corner','a road that always bends to the same side','un camino que dobla siempre hacia el mismo lado'],['snake','a road with bends to both sides','un camino con curvas hacia los dos lados']])phrases[who+':'+k]=T(`${en} has ${a}.`,`${es} tiene ${b}.`)
for(const [k,r] of [...Object.entries(tell).map(([k,r])=>[k,r[2]]),...Object.entries(gather).map(([k,r])=>[k,r[4]])]){phrases['tells:'+k]=T(`cat tells the guard ${half(r,0)}.`,`cat le dice al guardia ${half(r,1)}.`);phrases['tells2:'+k]=T(`Second, ${half(r,0)}. Third, the sum of both.`,`Segundo, ${half(r,1)}. Tercero, la suma de los dos.`)}
for(const k in jobs)phrases['works:'+k]=T(`cat starts on a board. A task ${half(jobs[k][2],0)} while cat walks. That is the first number for the guard.`,`cat empieza sobre un tablero. Una tarea ${half(jobs[k][2],1)} mientras cat camina. Ese es el primer número para el guardia.`)
phrases['waits:one']='friend opens the gate with a lever at the end of its road. cat eats, waits there until that task ends, and goes on.|friend abre la reja con una palanca al final de su camino. cat come, espera ahí hasta que esa tarea termine, y sigue.'
phrases['waits:two']='The gate needs two levers, first the one of friend and then the one of cat, which is one step after the food. If cat goes first, the gate jams.|La reja necesita dos palancas, primero la de friend y luego la de cat, que está un paso después de la comida. Si cat va primero, la reja se traba.'
const S=squads,cross=(a,b)=>a.flatMap(x=>b.map(y=>x+'-'+y))
export const plan12=[
 [['stroll',1,{from:['plain-plain']},'team'],['stroll',4,once('plain-puddle','puddle-plain','food-plain','plain-corner')],['errands',1,{from:['total-plus']},'await'],['errands',3,once('largest-each','evens-plus','smallest-each')],['tallies',1,{from:['sum']},'atomic'],['tallies',4,once('evens','highs','doubles','mixed')],['handoff',1,{from:['plain-plain']},'join'],['handoff',2,once('plain-food','puddle-plain')],['mailbox',1,{from:['double']},'mail'],['mailbox',2,once('total','best')]],
 [['errands',5,once('odds-plus','highs-best','total-gap','doubles-each','units-plus')],['tallies',4,once('squares','same','under','both')],['mailbox',4,once('kinds','close','squares','first')],['stroll',4,once('corner-puddle','food-corner','snake-plain','puddle-food')],['handoff',3,once('corner-plain','snake-food','corner-food')]],
 [['locks',1,{from:['most']},'lock'],['locks',5,once('least','seats','wheel','lamp','range')],['courier',5,once('same-plain-plain','twice-puddle-plain','plus-corner-food','rest-plain-food','half-snake-plain')],['signal',4,once('plain-plain','puddle-plain','plain-puddle','corner-food')],['crossing',5,{from:cross(['plain','puddle'],['plain','puddle'])}]],
 [['debug',11,repair([g=>S.tallies(g,{from:['sum','evens','highs','squares','both','spend']}),g=>S.handoff(g,{from:['plain-plain','puddle-food','corner-plain']}),g=>S.locks(g,{from:['most','least','seats','wheel','lamp','grow']}),g=>S.errands(g,{from:['total-plus','odds-each','evens-best']}),g=>S.signal(g,{from:['plain-plain','puddle-corner']}),g=>S.crossing(g,{from:['plain-plain','puddle-plain']})],['getset','unlock','nojoin','serial','early','late'])],['chests',1,{from:['plain']},'deadlock'],['chests',2,once('fee','gift')],['locks',3,once('second','packs','grow')],['courier',3,once('total-plain-food','most-puddle-plain','evens-corner-plain')]],
 [['slices',1,{from:['total2']},'speed'],['slices',7,once('largest2','evens2','smallest3','total3','odds2','highs3','units3')],['debug',4,repair([g=>S.chests(g,{from:['plain','fee','gift']}),g=>S.slices(g,{from:['total3','evens3','largest3']})],['lockorder','serial'])],['stroll',3,once('snake-snake','corner-snake','snake-food')]],
 [['mission',5,once('total-total-plain-plain','evens-most-puddle-food','largest-count-corner-plain','odds-total-snake-plain','total-evens-snake-food')]]
]
