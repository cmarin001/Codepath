// Renders the 3D portraits. Mango uses separate illustrations documented in mango-portraits.md.
// Needs playwright-core and Chrome. Run from the repository root: node art/pets/stills.mjs ember
import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {readFileSync,writeFileSync} from 'node:fs'
const root='hosted/public/'
const server=createServer((req,res)=>{
 const name=req.url.slice(1)
 if(!name)return res.setHeader('content-type','text/html').end('<!doctype html>')
 try{const body=readFileSync(root+name);res.setHeader('content-type',name.endsWith('.js')?'text/javascript':'application/octet-stream');res.end(body)}catch{res.writeHead(404).end()}
}).listen(0,async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']}),page=await browser.newPage()
 await page.goto('http://localhost:'+server.address().port)
 for(const who of process.argv.slice(2).filter(who=>who!=='mango'))for(const sad of [false,true]){
   const url=await page.evaluate(async([who,sad])=>(await import('/pal3d.js')).portrait(who,{},sad),[who,sad])
   writeFileSync(root+'pet-'+who+(sad?'-sad':'')+'.webp',Buffer.from(url.split(',')[1],'base64'))
 }
 await browser.close();server.close()
})
