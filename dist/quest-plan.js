// Says a program in plain words, for the third hint. Every kind of instruction needs its sentence here: quest.cjs reads all the levels through it.
import {api,write} from './quest-lang.js'
export function plan(tree,lang,es){
 const T=(a,b)=>es?b:a,pal=k=>k.who?k.who+': ':''
 const plainly=c=>c.k==='ask'?pal(c)+api[c.name][es?2:1]:c.k==='gear'?deeper.gear(c):c.k==='share'&&c.op==='take'?T('what arrives through ','lo que llega por ')+c.name:c.k==='await'?T('the answer of ','la respuesta de ')+c.name:c.k!=='not'&&!['&&','||'].includes(c.op)?write(c,lang):c.k==='not'?T('it is not true that ','no es cierto que ')+plainly(c.a):plainly(c.a)+(c.op==='&&'?T(' and ',' y '):T(' or ',' o '))+plainly(c.b)
 // The nodes of the later worlds, said in words. The older ones follow in outline.
 const deeper={
  team:(k,d)=>T('open a team and wait until everyone finishes','abrir un equipo y esperar a que todos terminen')+':\n'+outline(k.body,d+1),
  task:(k,d)=>T('at the same time','al mismo tiempo')+(k.name?' ('+k.name+')':'')+': '+(k.give?plainly(k.give):'\n'+outline(k.body,d+1)),
  guard:(k,d)=>T('holding the lock ','con el candado ')+k.name+':\n'+outline(k.body,d+1),
  await:k=>T('wait for ','esperar a ')+k.name,
  share:k=>({add:T('add to ','sumar a '),set:T('write in ','escribir en '),send:T('send through ','enviar por '),take:T('receive from ','recibir de ')})[k.op]+k.name+(k.arg?': '+plainly(k.arg):''),
  gear:k=>k.t==='count'?T('a shared counter that starts at ','un contador compartido que empieza en ')+plainly(k.value):k.t==='lock'?T('a lock','un candado'):T('a queue','una cola'),
  break:()=>T('leave the loop','salir del ciclo'),
  continue:()=>T('go to the next lap','pasar a la siguiente vuelta'),
  print:k=>T('show ','mostrar ')+plainly(k.value),
  each:(k,d)=>T('for each '+k.name+' of ','para cada '+k.name+' de ')+write(k.of,lang)+':\n'+outline(k.body,d+1),
  range:(k,d)=>T('count with '+k.name+' from '+write(k.from,lang)+(k.down?' down to ':k.open?' to just before ':' to ')+write(k.to,lang),'contar con '+k.name+' desde '+write(k.from,lang)+(k.down?' bajando hasta ':k.open?' hasta antes de ':' hasta ')+write(k.to,lang))+':\n'+outline(k.body,d+1),
  do:k=>write(k,lang),
  send:k=>T('ask the object: ','pedirle al objeto: ')+write(k,lang),
  setf:k=>T('change ','cambiar ')+write(k.of,lang)+'.'+k.name+': '+(k.op||'=')+' '+plainly(k.value),
  class:(k,d)=>T('class ','clase ')+k.name+(k.of?T(', which keeps the promise ',', que cumple la promesa ')+k.of:'')+(k.fields.length?T(', with its own ',', con sus propios datos: ')+k.fields.map(f=>f.name).join(', '):'')+':\n'+outline(k.body,d+1),
  face:k=>T('promise ','promesa ')+k.name+': '+k.sigs.map(m=>m.name+'('+m.params.map(p=>p.name).join(', ')+')').join(', ')
 }
 function outline(tree,d=0){return tree.map(k=>{const pad='  '.repeat(d);return pad+(deeper[k.k]?deeper[k.k](k,d):k.k==='call'?pal(k)+api[k.name][es?2:1]+(k.arg?': '+write(k.arg,lang):''):k.k==='let'?T('keep in ','guardar en ')+k.name+': '+plainly(k.value):k.k==='set'?T('change ','cambiar ')+k.name+': '+(k.op?k.name+' '+k.op+' ':'')+plainly(k.value):k.k==='run'?T('call ','llamar a ')+write(k,lang):k.k==='return'?k.value?T('answer ','responder ')+plainly(k.value):T('leave the function','salir de la función'):k.k==='fn'?T('function ','función ')+k.name+(k.params.length?' ('+k.params.map(p=>p.name).join(', ')+')':'')+':\n'+outline(k.body,d+1)+'\n':k.k==='if'?T('if ','si ')+plainly(k.c)+':\n'+outline(k.then,d+1)+(k.else?.length?'\n'+pad+T('if not:','si no:')+'\n'+outline(k.else,d+1):''):k.k==='while'?T('while ','mientras ')+plainly(k.c)+':\n'+outline(k.body,d+1):T('repeat '+write(k.n,lang)+' times:','repetir '+write(k.n,lang)+' veces:')+'\n'+outline(k.body,d+1))}).join('\n')}
 return outline(tree)
}
