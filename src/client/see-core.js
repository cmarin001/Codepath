// The rules of the visual lessons. No page, no storage and no drawing, so every rule can be tested on its own.
//
// A lesson (schema 1) is data plus two pure functions:
//   id, v:1, truth:'real'|'model', note           what the learner is really looking at
//   goals, needs, sources                         needs are roadmap units such as 'l:0'
//   controls:[{id,type,label,…}], start:{…}       the inputs and their first values
//   build(inputs) → {frames, code?, lang?} or {error}, may be a promise. Every frame is complete: it never depends on the one before.
//   draw(frame, {narrow,t,prev,hands}) → {w,h,alt,items:[{id,x,y,svg,z?,from?,info?,label?,live?,grip?,tap?,ms?,lost?}]}
//   hands (optional): {say, then:'play'|'end', tap(id,inputs,frame), drop(id,overId,inputs,frame)}, both give new inputs or nothing.
//     A piece with grip can be dragged, one with tap can be pressed, and one with live breathes. The form gives the same power to the keyboard.
//   steps:{context,picture,predict,watch,explain,explore,challenge,reflect}
// Text is always 'English|Español'.
export const phases=[['context','Why it matters|Por qué importa'],['picture','Picture it|Imagínalo'],['predict','Predict|Predice'],['watch','Watch|Observa'],['explain','Understand|Entiende'],['explore','Experiment|Experimenta'],['challenge','Challenge|Reto'],['reflect','Reflect|Reflexiona']]
export const rates=[.5,1,2,4]

// The playhead only knows numbers. The page asks it where it is and draws that frame.
export function playhead(){
 const p={at:0,count:1,playing:false,rate:1,stop:null,
  get last(){return p.count-1},
  load(count,at=0){p.count=Math.max(1,count);p.playing=false;p.seek(at)},
  seek(n){p.at=Math.max(0,Math.min(p.last,Math.round(n)||0));p.playing=false;p.stop=null},
  next(){p.seek(p.at+1)},back(){p.seek(p.at-1)},
  play(){if(p.last<1)return;if(p.at===p.last)p.at=0;p.playing=true},
  pause(){p.playing=false},
  // One beat of the clock. It stops by itself on the last frame.
  tick(){if(!p.playing)return false;p.at=Math.min(p.last,p.at+1);if(p.at===p.last||p.at===p.stop){p.playing=false;p.stop=null}return true}}
 return p
}

// What the learner typed, made safe. Returns {value} or {error}.
export function clean(c,raw){
 const say=text=>({error:text})
 if(c.type==='number'){const n=Math.round(Number(raw));return String(raw).trim()===''||!Number.isFinite(n)?say('Write a whole number.|Escribe un número entero.'):n<c.min||n>c.max?say(`Use a number from ${c.min} to ${c.max}.|Usa un número de ${c.min} a ${c.max}.`):{value:n}}
 if(c.type==='list'){
  const list=String(raw).split(',').map(x=>x.trim()).filter(Boolean)
  if(!list.every(x=>/^-?\d+$/.test(x)))return say('Write whole numbers separated by commas.|Escribe números enteros separados por comas.')
  if(list.length<c.least||list.length>c.most)return say(`Use between ${c.least} and ${c.most} numbers.|Usa entre ${c.least} y ${c.most} números.`)
  const value=list.map(Number);return value.some(n=>n<c.min||n>c.max)?say(`Use numbers from ${c.min} to ${c.max}.|Usa números de ${c.min} a ${c.max}.`):{value}
 }
 if(c.type==='select')return c.options.some(([v])=>v===raw)?{value:raw}:say('Choose one of the options.|Elige una de las opciones.')
 if(c.type==='text'){const value=String(raw).trim();return new RegExp(c.pattern).test(value)?{value}:say(c.say)}
 return {value:String(raw)}
}

// A lesson counts when the prediction was answered and the challenge was solved. Watching alone is not evidence.
export const blank=()=>({at:'context',level:0})
export const ready=r=>!!(r.predict?.ok&&r.challenge)
export const evidence=(r={},now=Date.now())=>({passed:!!r.passed,recalled:r.level>=2,due:!!r.passed&&r.due<=now,weak:!!r.weak})
export function finish(r,recall,now=Date.now()){
 if(r.passed||!ready(r))return false
 r.passed=now;recall(r,true,now);return true
}

// Problems in a lesson file. The tests ask that this list is empty.
export function flaws(l){
 const out=[],two=(s,where)=>{if(typeof s!=='string'||s.split('|').length!==2||s.split('|').some(x=>!x.trim()))out.push(where+' needs both languages: '+s)}
 if(l.v!==1)out.push('unknown schema version')
 if(!['real','model'].includes(l.truth))out.push('says neither real nor model')
 two(l.note,'note');for(const k of ['goals','sources'])if(!l[k]?.length)out.push('no '+k)
 for(const g of l.goals)two(g,'goal')
 for(const c of l.controls){two(c.label,c.id);if(!(c.id in l.start))out.push(c.id+' has no first value');else if(clean(c,Array.isArray(l.start[c.id])?l.start[c.id].join(','):l.start[c.id]).error)out.push(c.id+' starts with a value that it refuses')}
 for(const [k] of phases)if(!l.steps[k])out.push('no phase '+k)
 for(const k of ['context','picture','watch','explain','explore'])for(const x of l.steps[k].text)two(x,k)
 for(const m of l.steps.explore.missions)two(m.say,'mission')
 for(const k of ['costs','mistakes','real'])for(const x of l.steps.reflect[k])two(x,k)
 if(l.steps.challenge.hints.length<2)out.push('fewer than two hints')
 for(const h of [l.steps.challenge.say,...l.steps.challenge.hints])two(h,'challenge')
 if(l.hands)two(l.hands.say,'hands')
 return out
}
