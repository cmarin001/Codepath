// Compares a published site with this copy, file by file. It only reads public files.   node scripts/live.mjs https://your-site
import {readdirSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const site=process.argv[2];if(!/^https?:\/\//.test(site||'')){console.error('Give the address: node scripts/live.mjs https://your-site');process.exit(2)}
const dir=new URL('../dist/',import.meta.url),text=/\.(js|css|html|json|svg|txt|md)$/,hash=(n,b)=>createHash('sha1').update(text.test(n)?b.toString().replace(/\r/g,''):b).digest('hex')
const list=readdirSync(dir,{withFileTypes:true}).filter(f=>f.isFile()&&f.name!=='index.html'&&f.name!=='learn.html').map(f=>f.name),out={same:[],old:[],missing:[],failed:[]}
await Promise.all(Array.from({length:8},async()=>{for(let n;n=list.pop();)try{const r=await fetch(new URL(n,site.replace(/\/?$/,'/')),{signal:AbortSignal.timeout(30000)});out[r.status===404?'missing':!r.ok?'failed':hash(n,Buffer.from(await r.arrayBuffer()))===hash(n,readFileSync(new URL(n,dir)))?'same':'old'].push(n)}catch{out.failed.push(n)}}))
for(const [k,t] of [['missing','Not on the site'],['old','Different on the site'],['failed','Could not be read']])if(out[k].length)console.log(t+' ('+out[k].length+'): '+out[k].sort().join(', '))
console.log(out.same.length+' files are the same');process.exit(out.missing.length||out.old.length||out.failed.length?1:0)
