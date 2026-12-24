// Runs the example of every tool card on the training computer and shows what it answers.   node range/tools.mjs
import {files,start,typed} from './play.mjs'
import {tools} from '../hosted/public/rift-tools.js'
const m=await start(files());let bad=0;await m.run('sudo_ok')
for(const t of Object.values(tools)){
 if(['nano','less'].includes(t.name))continue// They need a real terminal.
 const r=await m.run(typed(t.example)),fail=!r.out.trim()||/not found|invalid|usage:|syntax error|unrecognized/i.test(r.out);bad+=fail
 console.log((fail?'✗ ':'ok ')+t.name+(process.argv[2]||fail?'\n'+r.out.replace(/^/gm,'    ').slice(0,700):''))
}
process.exit(bad?1:0)
