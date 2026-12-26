// The short lessons live in packs (hosted/public/see-p-*.js) that load when one is opened. The roadmap only needs their names,
// so this writes them to visuals-list.js. With --check it only says if that file is old.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
const dir=new URL('../hosted/public/',import.meta.url),out=new URL('visuals-list.js',dir),packs=[]
for(const file of readdirSync(dir).filter(f=>/^see-p-\w+\.js$/.test(f))){
 const {about,default:lessons}=await import(new URL(file,dir))
 packs.push({order:about.order,file,name:about.name,lessons:Object.entries(lessons).map(([id,l])=>[id,Math.max(3,Math.round(l.scenes.length*1.5)),l.title,l.line,l.topics])})
}
packs.sort((a,b)=>a.order-b.order)
const text='// Written by scripts/lessons.mjs from the packs of short lessons. Do not edit: run npm run sync:site.\nconst visualPacks=[\n'+packs.map(({file,name,lessons})=>`{file:${JSON.stringify(file)},name:${JSON.stringify(name)},lessons:[\n${lessons.map(l=>JSON.stringify(l)).join(',\n')}\n]}`).join(',\n')+'\n]\n'
let old='';try{old=readFileSync(out,'utf8').replaceAll('\r\n','\n')}catch{}
if(process.argv.includes('--check')){if(old!==text)throw Error('Run npm run sync:site to refresh visuals-list.js')}else if(old!==text)writeFileSync(out,text)
console.log((process.argv.includes('--check')?'Verified ':'Listed ')+packs.reduce((n,p)=>n+p.lessons.length,0)+' short lessons in '+packs.length+' packs')
