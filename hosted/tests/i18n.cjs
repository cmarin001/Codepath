const vm = require('node:vm')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const code = name => fs.readFileSync(__dirname+'/../public/'+name+'.js','utf8')
const store = new Map()
const root = {dataset:{}}
const system = {matches:true,addEventListener(_,fn){this.change = fn}}
const context = {
  localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},
  document:{documentElement:root},location:{hash:''},matchMedia:()=>system
}
const boot = () => vm.runInNewContext(code('preferences')+'\n;preferences',{...context})
const prefs = boot()
assert.equal(root.lang,'en')
assert.equal(root.dataset.theme,'dark')
system.matches=false
system.change()
assert.equal(root.dataset.theme,'light')
prefs.set('theme','dark')
prefs.set('language','es')
assert.equal(boot().values.language,'es')
assert.equal(root.dataset.theme,'dark')
prefs.set('theme','???')
assert.equal(root.dataset.theme,'light')
const logic = code('i18n').split(';(() =>')[0]
const {lessons, terminalLab, missions, localeText, dateLabel} = vm.runInNewContext(
  ['data','missions','terminal','es'].map(code).join('\n;\n')+logic+
  '\n;({lessons, terminalLab, missions, localeText, dateLabel})',{...context,preferences:prefs})
for(const [list,fields] of [[lessons,['title','task','skill','q','drill','reflect','hint']],
  [terminalLab.lessons,['name','goal','hint','why']], [missions,['title','topic']]]) {
  for(const item of list) for(const key of fields) {
    const original=item[key]
    assert.notEqual(localeText(original),original,original)
    assert.equal(localeText(original,'en'),original)
  }
}
assert.equal(localeText('  Progress '),'  Progreso ')
assert.equal(localeText('3 of 34 exercises'),'3 de 34 ejercicios')
assert.equal(localeText('✓ 7. Measure failures'),'✓ 7. Cuenta los fallos')
assert.equal(localeText('grep ERROR /var/log/api.log'),'grep ERROR /var/log/api.log')
assert.equal(localeText('Unknown label'),'Unknown label')
assert.equal(localeText('2 · Next · Binary search'),'2 · Siguiente · Búsqueda binaria')
assert.notEqual(dateLabel(1700000000000,false),'Nov 14, 2023')
console.log('Theme, persistence, language fallback and exercise catalog checks passed.')

// Exercise every generated title and prompt, including challenge variants.
const {course,guide,drills,readings,guilds,spanish}=vm.runInNewContext(
 ['es','data','reading','topics','patterns','course','drills','guide','ranked','realm'].map(code).join('\n;')+
 '\n;({course,guide,drills,readings,guilds,spanish})',{...context,esc:String})
function translated(text){
 const result=spanish.translate(text)
 assert.notEqual(result,text,text)
 assert.doesNotMatch(result,/\b(?:the|which|use case|ordered branches|how it works|revisit|check your|when to|results in input|then|for approval|to approve)\b/i,text)
}
for(const group of course.catalog){
 for(const e of group){
   const q=course.quiz(e)
   for(const s of [e.title,e.topic.where,e.topic.why,e.topic.task,q.question,course.explainSample(e)])translated(s)
   if(q.field!=='code')for(const o of q.options)translated(o.text)
   assert.doesNotMatch(spanish.translate(course.readingFor(e)),/\bCh\.|, then | and §/)
 }
}
for(const d of drills.items)translated(d.title)
for(const row of readings)translated(row[4])
for(const lab of guilds.labs)lab.slice(0,5).forEach(translated)
for(let i=0;i<12;i++)for(const [,text] of guide.moduleIntro(i).matchAll(/<p>([^<]+)<\/p>/g))translated(text)
for(let i=0;i<34;i++)for(const [,text] of guide.lesson(i).matchAll(/<p>([^<]+)<\/p>/g))translated(text)
assert.equal(spanish.translate('Continue #23'),'Continuar #23')
assert.equal(spanish.translate('Resume #0012'),'Continuar #0012')
assert.equal(spanish.translate('Type inference · Implement the rule'),'Inferencia de tipos · Implementa la regla')
assert.equal(spanish.translate('Check save status above before switching devices.'),'Verifica arriba que se haya guardado el progreso antes de cambiar de dispositivo.')
assert.equal(spanish.accountSource('Invitado · Progreso local'),'Guest · Progress stays in this browser')
assert.equal(spanish.translate('The stream stores a record with sequence 8.'),'El flujo guarda un registro con la secuencia 8.')
assert.equal(spanish.translate('getUser(42)'),'getUser(42)')
console.log('Checked both catalogs, all topic quizzes, examples, study notes, career trials and reading goals.')

// Switch languages on the same nodes. Keep user-entered data and program output intact.
const element=(id,account=false)=>({id,nodeType:1,childNodes:[],matches:()=>false,closest:s=>account&&s==='#cpAccount',hasAttribute:()=>false,setAttribute(){},options:[{},{},{}]})
const controls={language:element('language'),theme:element('theme'),scenery:element('scenery')}
const body=element('body')
const textNode=(data,account=false)=>({data,nodeType:3,isConnected:true,parentElement:element('p',account)})
const status=textNode('Invitado · Progreso local',true),heading=textNode('Your first program')
body.childNodes.push(status,heading)
let observe
vm.runInNewContext(code('es')+'\n;'+code('i18n'),{preferences:prefs,Node:{TEXT_NODE:3,ELEMENT_NODE:1},
 document:{getElementById:id=>controls[id],body},MutationObserver:class{constructor(cb){observe=cb}observe(){}}})
assert.equal(heading.data,'Tu primer programa')
for(const language of ['en','es','en']){
 controls.language.value=language
 controls.language.onchange()
 assert.equal(heading.data,language==='es'?'Tu primer programa':'Your first program')
 assert.equal(status.data,language==='es'?'Invitado · Progreso local':'Guest · Progress stays in this browser')
 if(language==='es'){
  const more=textNode('Continue #3')
  observe([{addedNodes:[more]}])
  assert.equal(more.data,'Continuar #3')
 }
}
