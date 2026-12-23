// Writes the level inventory and quality report of the adventure. Every number comes from running the levels, not from the plan.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {levelsOf,playable,worlds,version} from '../hosted/public/quest-levels.js'
import {bandNames} from '../hosted/public/quest-text.js'
import {trial} from '../hosted/public/quest-check.js'
import {solve} from '../hosted/public/quest-world.js'
import {api} from '../hosted/public/quest-lang.js'
const calls=p=>p.map(name=>({k:'call',name})),en=s=>s.split(/(?<!\|)\|(?!\|)/)[0],rows=[],worldRows=[]
for(let w=1;w<=playable;w++){
 const all=levelsOf(w);let copied=0,broken=0
 for(const l of all){
  const moves=l.allow.filter(a=>api[a][0]==='do'),good=trial(l,l.ref),ways=l.places.map(p=>solve(p,moves))
  if(!good.ok||ways.some(p=>!p))throw Error(l.id+' is not solvable')
  if(trial(l,[]).ok||trial(l,l.ref.slice(0,-1)).ok)throw Error(l.id+' accepts an unfinished program')
  if(w>1){if(ways.some(p=>trial(l,calls(p)).ok))throw Error(l.id+' accepts a copied route');copied++}
  if(l.start)broken++
  rows.push({id:l.id,group:en(bandNames[l.band]),kind:l.family,concepts:l.concepts,teaches:l.concept||undefined,maps:l.places.length,actions:l.par.actions,instructions:l.par.blocks,limit:l.most||undefined,energy:l.budget,repair:l.bug||undefined,minutes:l.minutes})
 }
 worldRows.push(`| ${w} | ${en(worlds[w-1].name)} | ${all.length} | ${new Set(all.map(l=>l.shape)).size} | ${all.reduce((n,l)=>n+l.places.length,0)} | ${broken} | ${w>1?copied:'not applicable'} |`)
}
const print=createHash('sha256').update(JSON.stringify(Array.from({length:playable},(_,i)=>levelsOf(i+1)))).digest('hex').slice(0,16)
fs.writeFileSync('docs/quest-levels.json',JSON.stringify({version,fingerprint:print,levels:rows},null,0).replaceAll('},{','},\n{')+'\n')
fs.writeFileSync('docs/quest-levels.md',`# MOTIFF adventure: level report

Written by \`node scripts/quest-report.mjs\`. Fingerprint of all level definitions: \`${print}\`.

**${rows.length} playable, validated levels in ${playable} of 13 worlds.** The goal is 1,300. Worlds ${playable+1} to 13 have a name and a theme but no levels.

| World | Name | Levels | Different exercises | Maps | Repair levels | Copied route rejected |
|---|---|---|---|---|---|---|
${worldRows.join('\n')}

What each check means:

- **Different exercises.** Two levels count as the same when only the length of the roads, the side of the turns or the starting direction changes. The report compares them after removing those three things.
- **Solvable.** A separate search explores every map without reading the reference program. The reference program must also pass on every map.
- **Copied route rejected.** The shortest route of each map, written step by step, must fail the level. In world 1 a fixed sequence is the lesson, so this does not apply.
- **Unfinished programs.** The empty program and the reference without its last instruction must fail.

The full list is in [quest-levels.json](quest-levels.json).
`)
console.log(rows.length+' levels, fingerprint '+print)
