// Plays the real infrastructure laboratories of Designing the New Era on the machine, all at the same time.   node range/real.mjs [id]
import {check,files} from './play.mjs'
import {labs,level} from '../hosted/public/era-real.js'
const f=files(),list=labs.filter(l=>!process.argv[2]||l.id===process.argv[2]);let bad=0
await Promise.all(list.map(async l=>{const t=Date.now();let r;try{r=await check(level(l),f)}catch(e){r=[String(e.stack||e)]}bad+=r.length;console.log(l.id+' '+(r.length?'✗ '+r.join('\n   '):'ok')+' '+(Date.now()-t)+' ms')}))
console.log(list.length+' laboratories, '+bad+' problems');process.exit(bad?1:0)
