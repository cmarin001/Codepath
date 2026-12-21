const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const source = ['data.js','traces.js'].map(file =>
  fs.readFileSync(path.join(__dirname, '..', 'dist', file), 'utf8')
).join('\n')
const { lessons, trace, examples } = vm.runInNewContext(source + '\n;({lessons, trace, examples})')
assert.equal(lessons.length, 34)
for (const {i} of lessons) {
  for (const input of examples[i] || ['']) {
    for (const mode of [0, 1]) {
      const {code, steps} = trace(i, input, '3', mode)
      assert.ok(steps.length && steps.every(s => code[s.line - 1] && s.why), 'Lesson ' + i)
    }
  }
}
let seed = 57
for (let j = 0; j < 500; j++) {
  const a = Array.from({length:j % 17}, () => (seed = seed * 16807 % 2147483647) % 20 - 10).sort((a,b) => a-b)
  const k = j % 27 - 13
  const result = i => trace(i, a.join(','), String(k)).steps.at(-1).vars.result
  assert.equal(result(7), a.filter(n => n < k).length)
  assert.equal(result(8), a.some((n,i) => a.slice(i+1).includes(k-n)))
}
for (const [input, expected] of [['([])',true],['',true],['([)]',false],[']',false]]) {
  assert.equal(trace(6,input).steps.at(-1).vars.result, expected)
}
for (const mode of [0,1]) {
  assert.equal(trace(18,'','',mode).steps.at(-1).vars.count, mode+1)
  assert.equal(trace(15,'','',mode).steps.at(-1).ms, 200+100*mode)
}
console.log('Passed all 34 walkthroughs, 1,000 search checks, bracket and concurrency cases.')
