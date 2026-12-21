const vm = require('node:vm')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const code = name => fs.readFileSync(__dirname+'/../public/'+name+'.js','utf8')
const store = new Map()
const root = {dataset:{}}
const system = {matches:true,addEventListener(_,fn){this.change = fn}}
const context = {
  localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},
  document:{documentElement:root},matchMedia:()=>system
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
