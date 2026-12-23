// Writes the level inventory and quality report of the adventure. Every number comes from running the levels, not from the plan.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {levelsOf,playable,worlds,version} from '../hosted/public/quest-levels.js'
import {bandNames} from '../hosted/public/quest-text.js'
import {route,trial} from '../hosted/public/quest-check.js'
import {solve} from '../hosted/public/quest-world.js'
import {api,print as write} from '../hosted/public/quest-lang.js'
const en=s=>s.split(/(?<!\|)\|(?!\|)/)[0],rows=[],worldRows=[]
for(let w=1;w<=playable;w++){
 const all=levelsOf(w);let copied=0,broken=0
 for(const l of all){
  const moves=l.allow.filter(a=>api[a][0]==='do'),good=trial(l,l.ref),ways=l.places.map(p=>solve(p,moves))
  if(!good.ok||ways.some(p=>!p))throw Error(l.id+' is not solvable')
  if(trial(l,[]).ok||trial(l,l.ref.slice(0,-1)).ok)throw Error(l.id+' accepts an unfinished program')
  if(w>1){if(ways.some((p,i)=>trial(l,route(l.places[i],p)).ok))throw Error(l.id+' accepts a copied route');copied++}
  if(l.start)broken++
  rows.push({id:l.id,group:en(bandNames[l.band]),kind:l.family,concepts:l.concepts,teaches:l.concept||undefined,maps:l.places.length,actions:l.par.actions,instructions:l.par.blocks,limit:l.most||undefined,energy:l.budget,repair:l.bug||undefined,minutes:l.minutes})
 }
 worldRows.push(`| ${w} | ${en(worlds[w-1].name)} | ${all.length} | ${new Set(all.map(l=>l.shape)).size} | ${new Set(all.map(l=>write(l.start||l.ref,'kotlin').text.replace(/Left|Right/g,'').replace(/\d+/g,'n'))).size} | ${all.reduce((n,l)=>n+l.places.length,0)} | ${broken} | ${w>1?copied:'not applicable'} |`)
}
const print=[[1,2,3],[4,5,6],[7,8,9],[10,11]].map(w=>createHash('sha256').update(JSON.stringify(w.map(levelsOf))).digest('hex').slice(0,16)).join(' ')
fs.writeFileSync('docs/quest-levels.json',JSON.stringify({version,fingerprint:print,levels:rows},null,0).replaceAll('},{','},\n{')+'\n')
fs.writeFileSync('docs/quest-levels.md',`# MOTIFF adventure: level report

Written by \`node scripts/quest-report.mjs\`. Fingerprints of the level definitions, for worlds 1 to 3, 4 to 6, 7 to 9 and 10 to 11: \`${print}\`.

**${rows.length} playable, validated levels in ${playable} of 13 worlds.** The goal is 1,300. Worlds ${playable+1} to 13 have a name and a theme but no levels.

| World | Name | Levels | Different exercises | Different programs | Maps | Repair levels | Copied route rejected |
|---|---|---|---|---|---|---|---|
${worldRows.join('\n')}

What each check means:

- **Different exercises.** Two levels count as the same when only the length of the roads, the side of the turns or the starting direction changes. The report compares them after removing those three things. In world 4 each maze counts as an exercise, although one program can solve several.
- **Different programs.** The same count for the reference programs, or for the broken program in repair levels, after removing numbers and sides.
- **Solvable.** A separate search explores every map without reading the reference program. The reference program must also pass on every map.
- **Copied route rejected.** The shortest route of each map, written step by step, must fail the level. In world 1 a fixed sequence is the lesson, so this does not apply.
- **Unfinished programs.** The empty program and the reference without its last instruction must fail.
- **Functions.** World 6 only accepts a program with a function that is called. World 5 leaves out the questions that would avoid the variable.
- **Collections, objects and lambdas.** World 7 gives numbers that change from map to map. World 8 only accepts a class of the learner that is created and used, and an interface with two classes where the level teaches it. World 9 refuses anything that changes after it was created, and ${levelsOf(9).filter(l=>l.need.includes('lam')).length} of its levels also require a lambda.

- **Algorithms.** ${levelsOf(10).filter(l=>l.looks).length} levels of world 10 count every look at the list and refuse a search that goes one by one. ${levelsOf(10).filter(l=>l.need?.includes('recur')).length} only accept a function that calls itself. The other levels accept any program with the right answer inside the instruction limit.
- **Patterns.** Every level of world 11 needs an interface with at least two classes. ${levelsOf(11).filter(l=>l.need.length>1).length} also check the shape of the pattern: a class that keeps or wraps another object, a function that creates them, or states that answer the next one. Whether the design is good is not measured.

The full list is in [quest-levels.json](quest-levels.json).
`)
console.log(rows.length+' levels, fingerprint '+print)
