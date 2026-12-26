import {readdirSync,readFileSync,writeFileSync,mkdirSync,unlinkSync,copyFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {Script} from 'node:vm'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'

const root=fileURLToPath(new URL('../',import.meta.url))
const source=join(root,'src','client'),target=join(root,'dist')
const check=process.argv.includes('--check')

const cli=join(root,'node_modules','@tailwindcss','cli','dist','index.mjs')
const compiled=join(source,'dashboard.css')
const tw=spawnSync(process.execPath,[cli,'-i',join(root,'styles','dashboard.css'),'-o',compiled,'--minify'],{cwd:root,stdio:'inherit'})
if(tw.status) throw Error('Tailwind build failed. Run npm ci so tailwindcss and @tailwindcss/cli are installed.')
copyFileSync(compiled,join(root,'hosted','public','dashboard.css'))

const files=readdirSync(source).sort()
const read=name=>readFileSync(join(source,name),'utf8')
// Loaded on demand, so index.html does not mention them.
const lazy=[...files.filter(f=>/^see-p-\w+\.js$/.test(f)),'see-kit.js','catalog.html','font-licenses.html','catalog.js','font-display.woff2','font-signal.woff2','font-text-400.woff2','font-text-600.woff2','font-text-700.woff2','font-code.woff2','scenery.js','scenery-art.js','scenery-state.js','pdf-engine.js','pdf-worker.js','three-engine.js','pal3d.js','painting.js','guides-data.js','tutor-answers.js','tutor-tales.js','see.js','see.css','see-core.js','see-draw.js','see-memory.js','see-growth.js','see-sort.js','see-tree.js','see-path.js','see-join.js','see-once.js','see-cert.js','quest.js','era-real.js','quest-state.js','quest-levels.js','quest-later.js','quest-draw.js','quest-text.js','quest-words.js','quest-words10.js','quest-words12.js','quest-words14.js','quest-keys.js','quest-plan.js','quest-team.js','quest-trial.js','quest-data.js','quest-algo.js','quest-patterns.js','quest-types.js','quest-lang.js','quest-world.js','quest-check.js','quest-board.js','quest-blocks.js','quest-foes.js','garden-levels.js','garden-film.js','garden3d.js','garden-kit.glb','garden-intro.webp','garden-intro.mp4','era-board.js','era-check.js','era-design.js','era-lab.js','era-levels.js','era-method.js','era-parts.js','era-sim.js','era-state.js','era-talk.js','era-w1.js','era-w2.js','era-w3.js','era-w4.js','era-w5.js','era-w6.js','era-w7.js','era-w8.js','era-w9.js','era-cross.js','era-deal.js','era-drill.js','era-seal.js','era-w12.js','era-yard.js','era-w13.js','era-city.js','era-w14.js','era-globe.js','era-w15.js','era-w16.js','era-w11.js','era-w10.js','era.css','era.js','rift.js','rift.css','rift-state.js','rift-talk.js','rift-tools.js','rift-method.js','rift-road.js','rift-lab.js','rift-board.js','rift-storm.webp','rift-city.webp','rift-command.webp','rift-watch.webp','rift-mind.webp','rift-vault.webp','rift-check.js','rift-w1.js','rift-w1b.js','rift-w2.js','rift-w2b.js','rift-w2c.js','rift-w3.js','rift-worlds.js','range.js','range-term.js','range-vm.js','range-worker.js','detective.js','detective-cases.js','detective-levels.js','detective-repairs.js','detective-scenes.js','detective-db.js','detective-oracle.js','pglite.js',...files.filter(f=>/^(?:pet|world|tale)-[-\w]+\.(glb|webp)$|^(?:pglite|range)-[-\w]+\.bin$/.test(f))]
const raw=name=>readFileSync(join(source,name))
const refs=Array.from(read('index.html').matchAll(/(?:src|href)=["']?([^"' >]+)/g),m=>m[1])
if(JSON.stringify([...refs,...lazy,'index.html','learn.html','favicon.svg'].sort())!==JSON.stringify(files))
  throw Error('Check src/client/index.html for missing, duplicate or unreferenced assets')
new Script(refs.filter(f=>f.endsWith('.js')).map(read).join('\n;\n'))
if(!check)mkdirSync(target,{recursive:true})
for(const name of files){
  const output=join(target,name)
  if(check){
    if(!readFileSync(output).equals(raw(name)))throw Error('Run npm run build to refresh '+name)
  }else writeFileSync(output,raw(name))
}
for(const name of readdirSync(target)){
  if(files.includes(name))continue
  if(check||!/^[-\w]+\.(css|js|html|svg|glb|webp|bin|mp4|woff2)$/.test(name))throw Error('Unexpected output: '+name)
  unlinkSync(join(target,name))
}
console.log((check?'Verified ':'Built ')+files.length+' client files')
