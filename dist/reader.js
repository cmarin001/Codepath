// Local imports and annotations stay in this browser. Account namespaces are separate from server progress.
globalThis.libraryView=(()=>{
 const t=(en,es)=>preferences.values.language==='es'?es:en
 const account=globalThis.readerAccount
 const books=new Map(), marks=new Map()
 let pendingDownload
 let db,lib,panel,doc,key,ref,printed,zoom=1,serial=0,searchId=0,renderId=0,observe,pen=false
 let translator,translating=false,translateId=0
 const translated=new Map()
 const el=id=>panel?.querySelector('#br'+id)
 const status=msg=>{if(el('Status'))el('Status').textContent=msg}
 const failure=()=>status(t('Storage unavailable. Changes last only in this tab.','Sin almacenamiento. Los cambios duran solo en esta pestaña.'))
 const ready=(async()=>{
   if(!account)return
   try{
     db=await new Promise((ok,no)=>{
       const r=indexedDB.open('cp-books-'+account,1)
       r.onupgradeneeded=()=>{for(const name of ['files','notes'])r.result.createObjectStore(name)}
       r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)
     })
     for(const [name,map] of [['files',books],['notes',marks]]){
       await new Promise((ok,no)=>{
         const r=db.transaction(name).objectStore(name).openCursor()
         r.onsuccess=()=>{const c=r.result;if(!c)return ok();map.set(c.key,c.value);c.continue()}
         r.onerror=no
       })
     }
   }catch{db=null}
 })()
 function save(k,file=false){
   if(!db||k==='demo')return
   try{
     const tx=db.transaction(['files','notes'],'readwrite')
     tx.onabort=()=>{db=null;failure()}
     if(file)tx.objectStore('files').put(books.get(k),k)
     tx.objectStore('notes').put(marks.get(k),k)
   }catch{db=null;failure()}
 }
 const blank=()=>({page:1,pins:[],notes:{},ink:{},links:{}})
 const privacy=()=>db?t('Saved in this browser for your account. No PDF uploads.','Guardado en este navegador para tu cuenta. No se suben archivos PDF.'):t('Session only. Sign in and allow browser storage to keep your copies.','Solo esta sesión. Inicia sesión y permite almacenamiento local para conservar tus copias.')
 const options=(current)=>Object.keys(shelf).sort((a,b)=>shelf[a][0].localeCompare(shelf[b][0])).map(k=>`<option value="${k}" ${k===current?'selected':''}>${esc(shelf[k][0])}</option>`).join('')
 const button=(act,label)=>`<button type="button" data-br="${act}">${label}</button>`
 async function refresh(){
   await ready
   const host=document.getElementById('personalShelf')
   if(!host)return
   host.innerHTML=`<h3>${t('My PDFs','Mis PDF')}</h3><small>${privacy()}</small>
   <div class="brRow"><select aria-label="${t('Book title','Título')}" id="brChoice">${options('K')}</select>
   ${button('choose',t('Open or add PDF','Abrir o añadir PDF'))}
   ${button('demo',t('Try a sample','Probar con un ejemplo'))}</div>
   <details><summary>${t('Match several PDFs by filename','Vincular varios PDF por nombre')}</summary><input type="file" multiple accept=".pdf" id="brBatch"></details>
   <small id="brBatchStatus" role="status"></small>
   <div class="brRow">${[...books.keys()].filter(k=>shelf[k]).map(k=>button('resume-'+k,esc(shelf[k][0])+' · '+marks.get(k).page)).join('')}</div>`
   host.querySelector('#brBatch').onchange=async e=>{
     let count=0
     const files=Array.from(e.target.files)
     for(const f of files){
       const name=f.name.toLowerCase().replace(/[^a-z0-9]+/g,' ')
       const matches=Object.keys(shelf).filter(k=>name.includes(shelf[k][3])&&!name.includes('solutions guide'))
       const k=matches[0]
       if(matches.length!==1||books.has(k))continue
       try{
         const pdf=await load(f);await pdf.destroy()
         if(books.has(k))continue
         books.set(k,f);marks.set(k,blank());save(k,true);count++
       }catch{}
     }
     await refresh()
     const info=document.getElementById('brBatchStatus')
     if(info)info.textContent=count+' / '+files.length+t(' added. Select unmatched titles individually.',' añadidos. Elige los títulos restantes uno a uno.')
   }
 }
 function close(){
   pendingDownload?.abort();pendingDownload=null
   ++serial;++searchId;++renderId;++translateId;translating=false;translated.clear();observe?.disconnect()
   doc?.destroy();doc=null
   panel?.remove();panel=null;document.body.classList.remove('brActive')
   zoom=1;pen=false
 }
 function mount(){
   const parent=document.querySelector('dialog[open]')||document.body
   panel=document.createElement('aside');panel.id='bookReader';panel.translate=false
   panel.setAttribute('aria-label',t('Book reader','Lector de libros'))
   parent.append(panel);document.body.classList.add('brActive')
   if(parent!==document.body)parent.addEventListener('close',()=>{if(panel?.parentNode===parent)close()},{once:true})
 }
 async function downloadBook(url,signal){
   const response=await fetch(url,{signal,credentials:'omit',referrerPolicy:'no-referrer'})
   if(!response.ok)throw Error('PDF HTTP '+response.status)
   const blob=await response.blob()
   if(await blob.slice(0,5).text()!=='%PDF-')throw Error('Invalid PDF')
   return blob
 }
 async function load(file){
   lib??=await import('./pdf-engine.js')
   lib.GlobalWorkerOptions.workerSrc=new URL('pdf-worker.js',document.baseURI).href
   return lib.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,enableXfa:false,useSystemFonts:true}).promise
 }
 function findSection(outline,section,term){
   const rows=[]
   function walk(nodes){for(const node of nodes||[]){if(node.dest)rows.push(node);walk(node.items)}}
   walk(outline)
   const number=section.match(/^§([0-9.]+)/)?.[1]
   const hit=number&&rows.find(row=>row.title.trim().split(/\s+/)[0].replace(/\.$/,'')===number)
   const chapter=section.match(/^Ch\. (\d+)\b/)?.[1]
   const chapterHit=chapter&&rows.find(row=>new RegExp('^(?:chapter\\s+)?'+chapter+'(?:[.:]?\\s|$)','i').test(row.title.trim()))
   return hit?.dest||chapterHit?.dest||rows.find(row=>row.title.trim().toLowerCase()===term.toLowerCase())?.dest
 }
 async function open(k,i='',pageLabel='',at,file){
   await ready
   close();mount()
   key=k;ref=i;printed=pageLabel
   const id=serial,lesson=ref!==''?readings[ref]:null
   const related=lesson&&lesson[1]!==k
   const term=related?companionBooks[i]?.[k]||'':lesson?.[3]||''
   const title=k==='demo'?t('Kotlin practice sheet','Práctica de Kotlin'):shelf[k][0]
   panel.innerHTML=`<header class="brRow"><strong>${esc(title)}</strong>${button('close','✕ '+t('Close','Cerrar'))}</header>
   <div id="brStatus" role="status"></div><div id="brTools"></div><div id="brScroll"><div id="brPaper"></div><div id="brText" lang="es" hidden></div></div><div id="brFoot"></div>`
   el('Tools').innerHTML=`<p>${privacy()}</p><label>${t('Select your copy of this book','Elige tu ejemplar de este libro')}<input type="file" accept="application/pdf,.pdf"></label>`
   el('Tools').querySelector('input').onchange=e=>{const f=e.target.files[0];if(f)open(k,i,pageLabel,1,f)}
   let source=file||books.get(k)
   const url=hostedURL(k)
   if(!source&&!url)return
   if(!source){
     status(t('Loading from GitHub…','Cargando desde GitHub…'))
     const fallback=document.createElement('a')
     fallback.href=url
     fallback.target='_blank'
     fallback.rel='noopener noreferrer'
     fallback.textContent=t('Open PDF on GitHub','Abrir PDF en GitHub')
     el('Tools').append(fallback)
   }
   if(source)status(t('Opening PDF…','Abriendo PDF…'))
   try{
     if(!source){
       pendingDownload=new AbortController()
       source=await downloadBook(url,pendingDownload.signal)
       if(id!==serial)return
       pendingDownload=null
     }
     const pdf=await load(source)
     if(id!==serial){pdf.destroy();return}
     doc=pdf
     books.set(k,source)
     if(file||!marks.has(k))marks.set(k,blank())
     if(file&&k!=='demo')save(k,true)
     const m=marks.get(k)
     const link=lesson?'r'+ref:printed?'p'+printed:''
     const locationLabel=related?term:lesson?(preferences.values.language==='es'?spanish.translate(lesson[2]):lesson[2]):printed?t('Printed page ','Página impresa ')+printed:''
     el('Tools').innerHTML=`<div class="brRow">
     ${button('prev','‹')}<input id="brPage" aria-label="${t('Page','Página')}" type="number" min="1" max="${doc.numPages}"> / ${doc.numPages}${button('next','›')}
     ${button('out','−')}${button('in','+')}${button('pin','☆')}${button('pen',t('Highlight','Resaltar'))}${button('undo','↶')}${k==='demo'&&preferences.values.language==='es'?'':button('translate',t('Translate','Traducir'))}</div>
     ${link?`<div class="brRow"><small>${esc(locationLabel)}</small>${button('link',t('Set section start','Fijar inicio de sección'))}</div>`:''}
     <div class="brRow"><input type="search" id="brQuery" aria-label="${t('Search text','Buscar texto')}" placeholder="${t('Search text','Buscar texto')}">
     ${button('find',t('Find','Buscar'))}${button('all',t('All books','Todos los libros'))}</div><div id="brResults"></div>`
     el('Query').value=term
     el('Page').onchange=()=>go(Number(el('Page').value))
     el('Query').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();search(false)}}
     el('Foot').innerHTML=`<details><summary>${t('Notes, bookmarks & study help','Notas, marcadores y ayuda')}</summary>
     <textarea id="brNote" rows="2" maxlength="6000" placeholder="${t('Your note for this page','Tu nota para esta página')}"></textarea>
     <div id="brPins" class="brRow"></div><div class="brRow">${button('help',t('Ask my companion','Preguntar a mi compañero'))}
     ${k==='demo'?'':button('remove',t('Remove PDF','Eliminar PDF'))}</div><p id="brHint"></p><small>${k==='demo'?t('Practice document only','Documento de práctica'):privacy()}</small></details>`
     el('Note').oninput=()=>{m.notes[m.page]=el('Note').value;save(k);pins()}
     let start=at||m.links[link]||m.page
     if(lesson&&!at&&!m.links[link]){
       const outline=await pdf.getOutline().catch(()=>null)
       if(id!==serial)return
       const dest=findSection(outline,related?'':lesson[2],term)
       if(dest)try{
         const target=typeof dest==='string'?await pdf.getDestination(dest):dest
         const idx=Number.isInteger(target[0])?target[0]:await pdf.getPageIndex(target[0])
         if(idx>=0&&idx<pdf.numPages)start=idx+1
       }catch{}
       if(id!==serial)return
     }
     if(printed&&!at&&!m.links[link]){
       const labels=await pdf.getPageLabels().catch(()=>null)
       if(id!==serial)return
       const idx=labels?.indexOf(String(printed))??-1
       if(idx>=0)start=idx+1
     }
     status(link&&!m.links[link]?t('Check your edition. Find the section, then set its start.','Verifica tu edición. Busca la sección y fija su inicio.'):t('PDF page','Página del PDF'))
     go(start)
     let width=el('Scroll').clientWidth
     observe=new ResizeObserver(()=>{if(id===serial&&width!==el('Scroll').clientWidth){width=el('Scroll').clientWidth;paint()}})
     observe.observe(el('Scroll'));refresh()
   }catch{if(id===serial)status(url&&!file
     ?t('PDF unavailable. Try GitHub or select a local copy.','PDF no disponible. Prueba GitHub o selecciona una copia local.')
     :t('Cannot open this PDF. Choose an unlocked PDF and try again.','No se pudo abrir. Elige un PDF sin contraseña e inténtalo de nuevo.'))}
 }
 function pins(){
   const m=marks.get(key)
   el('Pins').innerHTML=[...new Set([...m.pins,...Object.keys(m.notes).filter(n=>m.notes[n]).map(Number),...Object.keys(m.ink).filter(n=>m.ink[n].length).map(Number)])].sort((a,b)=>a-b).map(n=>button('page-'+n,(m.pins.includes(n)?'★ ':'')+n+(m.notes[n]?' ✎':'')+(m.ink[n]?.length?' ▰':''))).join('')
 }
 function go(n){
   const m=marks.get(key)
   m.page=Math.min(doc.numPages,Math.max(1,Math.floor(n)||1))
   el('Page').value=m.page;el('Note').value=m.notes[m.page]||''
   el('Hint').textContent=''
   panel.querySelector('[data-br=pin]').textContent=m.pins.includes(m.page)?'★':'☆'
   save(key);pins();paint();refresh()
   if(translating)translatePage()
 }
 // Group PDF.js text into paragraphs and code blocks. All-monospace lines count as code.
 // shortcut: a sentence line made only of inline code splits off as code, upgrade if books show it often
 function textBlocks({items,styles}){
   const lines=[],blocks=[],bullet=/^\s*([•■●▪‣–-]|\d+[.)])\s/
   for(const {str,transform,width,height:size,fontName} of items){
     if(!str)continue
     const [,,,,x,y]=transform,mono=styles[fontName]?.fontFamily==='monospace',line=lines.at(-1)
     const same=line&&Math.abs(y-line.y)<line.size/2
     if(!str.trim()){if(same)line.text+=' ';continue}
     if(same&&x>=line.x&&(x-line.right<2*size||(line.code&&mono))){
       line.text+=str;line.code&&=mono;line.right=x+width;line.size=Math.max(line.size,size)
     }else lines.push({text:str,x,y,size,code:mono,right:x+width,char:width/str.length})
   }
   let last
   for(const line of lines){
     const drop=last&&last.y-line.y,block=blocks.at(-1)
     const joins=last&&line.code===last.code&&drop>0&&(line.code?drop<3*line.size
       :drop<1.4*line.size&&Math.abs(line.size-last.size)<.15*line.size&&!bullet.test(line.text)&&(line.x-last.x<.8*line.size||bullet.test(last.text)))
     if(joins)block.push(line);else blocks.push([line])
     last=line
   }
   return blocks.map(block=>{
     if(!block[0].code)return {code:false,text:block.map(l=>l.text.trim()).join('\n').replace(/([a-z])-\n(?=[a-z])/g,'$1').replace(/\s+/g,' ')}
     const left=Math.min(...block.map(l=>l.x))
     return {code:true,text:block.map(l=>' '.repeat(Math.round((l.x-left)/l.char)||0)+l.text.trimEnd()).join('\n')}
   })
 }
 // Book text stays on this device: the browser downloads a language pack and translates locally.
 async function translatePage(){
   const id=++translateId,box=el('Text'),n=marks.get(key).page
   box.hidden=!translating;box.replaceChildren()
   panel.querySelector('[data-br=translate]')?.setAttribute('aria-pressed',String(translating))
   if(!translating)return status('')
   const show=({code,text})=>{const p=document.createElement(code?'pre':'p');p.textContent=text;box.append(p)}
   if(translated.has(n)){translated.get(n).forEach(show);return status('')}
   status(t('Preparing the Spanish translator. The first time can take a few minutes.','Preparando el traductor. La primera vez puede tardar unos minutos.'))
   try{
     // Create before any other await: the first download needs the click that led here.
     translator??=Translator.create({sourceLanguage:'en',targetLanguage:'es',monitor:m=>m.addEventListener('downloadprogress',e=>{
       if(translating)status(t('Downloading Spanish… ','Descargando español… ')+Math.round(e.loaded*100)+'%')
     })})
     const engine=await translator
     if(id!==translateId)return
     const page=await doc.getPage(n),blocks=textBlocks(await page.getTextContent())
     if(id!==translateId)return
     if(!blocks.length)return status(t('No text on this page. Scanned pages cannot be translated.','Esta página no tiene texto. Las páginas escaneadas no se pueden traducir.'))
     status(t('Translating…','Traduciendo…'))
     const done=[]
     for(const block of blocks){
       const row=block.code?block:{code:false,text:await engine.translate(block.text)}
       if(id!==translateId)return
       done.push(row);show(row)
     }
     translated.set(n,done);status('')
   }catch{
     translator=null
     if(id!==translateId)return
     translating=false;box.hidden=!box.childElementCount
     panel.querySelector('[data-br=translate]').setAttribute('aria-pressed','false')
     status(t('Translation failed. Press Translate to try again.','No se pudo traducir. Pulsa Traducir para reintentar.'))
   }
 }
 async function paint(){
   const id=++renderId,m=marks.get(key),paper=el('Paper'),box=el('Scroll')
   paper.replaceChildren();box.scrollTop=box.scrollLeft=0
   try{
     const page=await doc.getPage(m.page)
     if(renderId!==id)return
     const scale=Math.max(.1,(box.clientWidth-20)/page.getViewport({scale:1}).width)*zoom
     const viewport=page.getViewport({scale}),c=document.createElement('canvas')
     const ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(10000000/(viewport.width*viewport.height)))
     c.width=viewport.width*ratio;c.height=viewport.height*ratio
     paper.style.width=viewport.width+'px';paper.append(c)
     await page.render({canvasContext:c.getContext('2d'),viewport,transform:[ratio,0,0,ratio,0,0]}).promise
     if(id!==renderId)return
     for(const r of m.ink[m.page]||[])rect(r)
     page.cleanup()
   }catch{if(id===renderId)status(t('Could not render this page.','No se pudo mostrar esta página.'))}
 }
 function rect([x,y,w,h]){
   const b=document.createElement('i')
   Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'})
   el('Paper').append(b);return b
 }
 function highlight(e){
   if(!pen||!e.target.closest('#brPaper')||!doc)return
   e.preventDefault()
   const paper=el('Paper'),box=paper.getBoundingClientRect(),m=marks.get(key)
   const point=e=>[100*(e.clientX-box.left)/box.width,100*(e.clientY-box.top)/box.height].map(x=>Math.max(0,Math.min(100,x)))
   const [x,y]=point(e),preview=rect([x,y,0,0])
   paper.setPointerCapture(e.pointerId)
   const area=e=>{const [a,b]=point(e);return [Math.min(x,a),Math.min(y,b),Math.abs(x-a),Math.abs(y-b)]}
   paper.onpointermove=e=>{const [a,b,w,h]=area(e);preview.style.cssText='left:'+a+'%;top:'+b+'%;width:'+w+'%;height:'+h+'%'}
   paper.onpointercancel=()=>{preview.remove();paper.onpointermove=paper.onpointerup=null}
   paper.onpointerup=e=>{
     const r=area(e);paper.onpointercancel()
     if(r[2]>.4&&r[3]>.15){(m.ink[m.page]??=[]).push(r);rect(r);save(key);pins()}
   }
 }
 async function search(all){
   const q=el('Query').value.trim().toLowerCase()
   if(!q)return el('Query').focus()
   const id=++searchId,out=el('Results');out.replaceChildren()
   let hits=0
   for(const [k,file] of (all?[...books]:[[key,books.get(key)]])){
     const other=k!==key
     let pdf
     try{
       pdf=other?await load(file):doc
       for(let n=1;n<=pdf.numPages&&hits<50;n++){
         if(id!==searchId)return
         if(n%5===1)status(t('Searching… ','Buscando… ')+n+' / '+pdf.numPages)
         const page=await pdf.getPage(n),content=await page.getTextContent()
         if(id!==searchId)return
         const line=content.items.map(it=>it.str).join(' ').replace(/\s+/g,' ')
         const index=line.toLowerCase().indexOf(q)
         if(index>=0){
           hits++
           const b=document.createElement('button');b.type='button'
           b.textContent=(shelf[k]?.[0]||'Kotlin')+' · '+n+' · '+line.slice(Math.max(0,index-20),index+60)
           b.onclick=()=>{if(k!==key)open(k,'','',n);else{++searchId;out.replaceChildren();go(n);status('')}}
           out.append(b)
         }
         if(other||n!==marks.get(k).page)page.cleanup()
       }
     }catch{if(id!==searchId)return}
     finally{if(other)pdf?.destroy()}
     if(hits>=50)break
   }
   if(id===searchId)status(hits?hits+t(' matching pages',' páginas encontradas')+(hits===50?' (max.)':''):t('No matches. Scanned pages may lack searchable text.','Sin resultados. Las páginas escaneadas pueden carecer de texto.'))
 }
 // Original two-page worksheet for trying the reader without a book.
 function example(){
   const bytes=atob(t('JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUiAvRjMgNCAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL0Jhc2VGb250IC9IZWx2ZXRpY2EgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YxIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKMyAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYS1Cb2xkIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMiAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjQgMCBvYmoKPDwKL0Jhc2VGb250IC9Db3VyaWVyIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMyAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjUgMCBvYmoKPDwKL0NvbnRlbnRzIDEwIDAgUiAvTWVkaWFCb3ggWyAwIDAgMzgwIDQ5MCBdIC9QYXJlbnQgOSAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKNiAwIG9iago8PAovQ29udGVudHMgMTEgMCBSIC9NZWRpYUJveCBbIDAgMCAzODAgNDkwIF0gL1BhcmVudCA5IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgOSAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMDAwMTAxMDAwMDAwKzAwJzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMDAwMTAxMDAwMDAwKzAwJzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKHVudGl0bGVkKSAvVHJhcHBlZCAvRmFsc2UKPj4KZW5kb2JqCjkgMCBvYmoKPDwKL0NvdW50IDIgL0tpZHMgWyA1IDAgUiA2IDAgUiBdIC9UeXBlIC9QYWdlcwo+PgplbmRvYmoKMTAgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggNDcyCj4+CnN0cmVhbQpHYXNha2JBUDBOJkE3bGpqcDJxOElSLyJRV11tQGIncFRna290aSJ0Ii8tJm4kYDRQZGhtRitBPiNEOS1pXzheLFNeIjtAN1BtUD1oJDFCdCh1PlEpJCtrbDs+ZjRpQFs+Xi5uaSVkRC1nRCxXJyNwQ0tlRVM4Y1I/YUxFQUwsTDovJT0wdSlnWmU8cF1hJ08qPTw/WEtwQCpiOE5LTkdCXjtDRmFLNCVCaGFdS2xQM0dZXW8mV0xYaV9xLigmblpjQjNyJDUlVlBfLCwkKWxFNlFVNjZyTVxXS0pdO0M6YEtYc15OazkjLl1eUF0hdTNOP2VKJTtoZkIuL1xHQEMjYlleS2RSS3FjPCUhUFduLUZeKkFIXSxGLnVCKj5HcmYhMWphXjNEQkhCNy4rTkNZZ2wrJTsmJ006MzlwbkFDS21eKCc+cjtkXjI1Ol8lKE9HV0IuWiJDcT9rJjM6XCtqYydMcTZGMnIzZzJpUz9oQWgsTzdHNGFrRzVebiNycTxsT2dbTCpGamBOTyduWDdZRXM6LFlobltjKF5DKk9hWVBhRVE6RyF1O1VPNExHJXAqO2wuYzRbSmAxYyZKWGtwZ1lGPmA5LiojJCVLI21CcjJPUz8iRX4+ZW5kc3RyZWFtCmVuZG9iagoxMSAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCA0ODcKPj4Kc3RyZWFtCkdhc2FrYj4sci8mQTdsamsjY3BgbktUa1o2PC9SXC5NLVInYC5eaHU5Rz9KaFcoRHBEcFQsQjYnaVpHcC0oL1JtQiVLKlZhQ3BLVlk/S2w0aTpLSyg4PTI9QWJyKl4uKDVEP3EhXFZBOlohT10mLTZZY047ZD8xVk1NbjhZMjA+RytabCEoMz84JW80anFiPSFfc1FtPmdiMGM9XlFsblNSITRwOy5NKXJOMyMuX18wOS1mSztcOURgZDVHOl5wX0M2NmdYbFRLY11qJEchXEk+cyZzNlpSUVRVVSdIckc8SGskMV5DSjxgQz0hYEY/YyVIb0EqSitIVzc0QWxSNS5NTjAoMGZfZlRlPTUwVStxL2AiSyItXl08RDhZMGFPIlM9Q0EnUHRBLkBwRSM4RypaRkM5Rj0hQiNRRF9dXDE8R2RYXjBTUl5wXSkoc2krY01hOiEhRE8+VTpNVW9hbCJycVQuIkt1Mjw7Jjg3YFkrWFxsYy9cRV5QaWcoamxFbi1GSC9LVz9MMzBIIWg8Xyk5W2ElOk5vZ20wTk0qbiZnU1I+TlNaVmFLKVNwJyc0bzNrQiVZSHFsYlBDWkxLOWRSY2JeKWRRYGNvKko/VEZfRFo6QG9dSVYkLkUhPyg1M0szWWc/fj5lbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCAxMgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwNjEgMDAwMDAgbiAKMDAwMDAwMDExMiAwMDAwMCBuIAowMDAwMDAwMjE5IDAwMDAwIG4gCjAwMDAwMDAzMzEgMDAwMDAgbiAKMDAwMDAwMDQzNiAwMDAwMCBuIAowMDAwMDAwNjMwIDAwMDAwIG4gCjAwMDAwMDA4MjQgMDAwMDAgbiAKMDAwMDAwMDg5MiAwMDAwMCBuIAowMDAwMDAxMTUzIDAwMDAwIG4gCjAwMDAwMDEyMTggMDAwMDAgbiAKMDAwMDAwMTc4MSAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzwxYzE3ODE5OGZiZGZhNTFiMjU5OTVkODlkNDEwMjA0Mz48MWMxNzgxOThmYmRmYTUxYjI1OTk1ZDg5ZDQxMDIwNDM+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAob3BlbnNvdXJjZSkKCi9JbmZvIDggMCBSCi9Sb290IDcgMCBSCi9TaXplIDEyCj4+CnN0YXJ0eHJlZgoyMzU5CiUlRU9GCg==','JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUiAvRjMgNCAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL0Jhc2VGb250IC9IZWx2ZXRpY2EgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YxIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKMyAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYS1Cb2xkIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMiAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjQgMCBvYmoKPDwKL0Jhc2VGb250IC9Db3VyaWVyIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMyAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjUgMCBvYmoKPDwKL0NvbnRlbnRzIDEwIDAgUiAvTWVkaWFCb3ggWyAwIDAgMzgwIDQ5MCBdIC9QYXJlbnQgOSAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKNiAwIG9iago8PAovQ29udGVudHMgMTEgMCBSIC9NZWRpYUJveCBbIDAgMCAzODAgNDkwIF0gL1BhcmVudCA5IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgOSAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMDAwMTAxMDAwMDAwKzAwJzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMDAwMTAxMDAwMDAwKzAwJzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKHVudGl0bGVkKSAvVHJhcHBlZCAvRmFsc2UKPj4KZW5kb2JqCjkgMCBvYmoKPDwKL0NvdW50IDIgL0tpZHMgWyA1IDAgUiA2IDAgUiBdIC9UeXBlIC9QYWdlcwo+PgplbmRvYmoKMTAgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggNDg2Cj4+CnN0cmVhbQpHYXNha2I+LHIvJkE3bGprIidpPGxXOThrJkU2T2lVN3JlK1IjPnFsIk0mNVwnLiFSS1sxZjlkTU0vKWtQTF0kREIlSSlvZyozKTolOiEib1hwJ0szST42KlJfcDEhQ04vb2M2KSc9XmskVk47XytWSUxoZyFNMyMzXnAkQWJudFZgUEtVcXFtLD9hVkpDWitpRzctTElddVUwKD06QVRwQCMoOj0xYVsydFE5ITlQKVFUaS5gajozX0RXVCVObDpwWl9KUE8xS0pzNj1QVktBLCNAKjIjWEE9Z04iTSxEMDUtPG1QUzRHdWJwUTVlM3NuXD1bW1RmYzUyRF1dRTQjWVxqJCRJdSRNVV1fcCc1U09fOEZIMFghLlxzMnFaV0hpX0EyRzRZaFwvZnRQO0lqVFltST9YUFw7JCtpPCVqVD00TG1cTSxVQEYqQmNyVFxhQy0+XUAqbT0vXjwwcGw5XzlbW0FsU29TRmUvRzJTQnQqKlppak07VSdLOls7cDVERUE/ajBYSWw7PlRKISNqakheOW48dTkhcmhoMkdkWmVGImA7WipQcGg4YS1STyZtMmZGPVU4MS86MjJqMWBqLFQuTlM0L1FIXz1QaFgobXA3Qi0nWT5GbGorSlVJUi4oVVMpfj5lbmRzdHJlYW0KZW5kb2JqCjExIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDUwMAo+PgpzdHJlYW0KR2FzYWtiPixyLyZBN2xqanAyciNyITVsVjpyVDE4IlFDU20+OyU9R2dFPio6Qm5GOlxaWlxaODptJXNzQjxwNlo/MTEwKFVGam5zWGFnZTNqKGVaPUBISixpQ1JCSEIlLShJazAmbjIoLzZHTi4mMGRyIi9yKTlATWE6M1RrV0ZLI2lTYTpzQ0BaSWFERiFNSSpkPFwtcnE2Qm0+RkBVLEglUypxJEgwZSw6NSo5JGJJclZbOD5PKlUhP11tcilxXSZnNkwvZkohYEtHKCRFVFdDNzcqVEY+azItY2t0QyttUldEY1UqXDJmITdBUCR0KXBxNyJzNXA7TkdiYyw0PEBlXTRCPGlAUlcmXzczLG9INFo2dWVqNzppVy8oN2YjOyFbVWV0UzdjKU1rW1FtLUssUlsqPS81UlE+ZDgsQTZKPTYkJm8rXFstKlRJUiVvRFtvXEdBKzszPk0/KGU/MGFDOjhIS2EkNj1rWCZCZTVEQmhVSjdsQDxzV1NWaGAjbVVqTTElcE4kLmxRL0VBOkBQaD4vQ009OEVkdGtSS3MmIV5tSShhTEsjLSx0J2ZjInF0Pj4laTtDcUpqLFJ1OEslKE85YVZwTSpSLSIjPm45LztpVi4pWFdzQ0Y0W291ZUo6Z1QzU2s+THFaP2I/W1Infj5lbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCAxMgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwNjEgMDAwMDAgbiAKMDAwMDAwMDExMiAwMDAwMCBuIAowMDAwMDAwMjE5IDAwMDAwIG4gCjAwMDAwMDAzMzEgMDAwMDAgbiAKMDAwMDAwMDQzNiAwMDAwMCBuIAowMDAwMDAwNjMwIDAwMDAwIG4gCjAwMDAwMDA4MjQgMDAwMDAgbiAKMDAwMDAwMDg5MiAwMDAwMCBuIAowMDAwMDAxMTUzIDAwMDAwIG4gCjAwMDAwMDEyMTggMDAwMDAgbiAKMDAwMDAwMTc5NSAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzwxYzE3ODE5OGZiZGZhNTFiMjU5OTVkODlkNDEwMjA0Mz48MWMxNzgxOThmYmRmYTUxYjI1OTk1ZDg5ZDQxMDIwNDM+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAob3BlbnNvdXJjZSkKCi9JbmZvIDggMCBSCi9Sb290IDcgMCBSCi9TaXplIDEyCj4+CnN0YXJ0eHJlZgoyMzg2CiUlRU9GCg=='))
   return new Blob([Uint8Array.from(bytes,c=>c.charCodeAt(0))],{type:'application/pdf'})
 }
 function handle(e){
   const entry=e.target.closest('[data-book]')
   if(entry&&shelf[entry.dataset.book]){open(entry.dataset.book,entry.dataset.reading??'',entry.dataset.print);return}
   const a=e.target.closest('[data-br]')?.dataset.br
   if(!a)return
   if(a==='choose')return open(document.getElementById('brChoice').value)
   if(a==='demo')return open('demo','','',undefined,books.has('demo')?undefined:example())
   if(a.startsWith('resume-'))return open(a.slice(7))
   if(a==='close')return close()
   if(!doc)return
   const m=marks.get(key),n=m.page
   if(a.startsWith('page-'))return go(+a.slice(5))
   if(a==='prev'||a==='next')return go(n+(a==='next'?1:-1))
   if(a==='out'||a==='in'){zoom=Math.max(.5,Math.min(3,zoom+(a==='in'?.25:-.25)));return paint()}
   if(a==='pin'){m.pins=m.pins.includes(n)?m.pins.filter(p=>p!==n):[...m.pins,n];return go(n)}
   if(a==='link'){m.links[ref!==''?'r'+ref:'p'+printed]=n;save(key);status(t('Section saved at page ','Sección guardada en la página ')+n)}
   if(a==='find'||a==='all')return search(a==='all')
   if(a==='pen'){
     pen=!pen;panel.classList.toggle('brPen',pen)
     e.target.setAttribute('aria-pressed',String(pen))
     status(pen?t('Drag across a passage. Tap Highlight again to scroll.','Arrastra sobre el texto. Pulsa Resaltar de nuevo para desplazarte.'):'')
   }
   if(a==='translate'){
     if(!('Translator' in globalThis))return status(t('This browser cannot translate. Use a recent Chrome on a computer.','Este navegador no puede traducir. Usa un Chrome reciente en un computador.'))
     translating=!translating
     return translatePage()
   }
   if(a==='undo'){m.ink[n]?.pop();save(key);pins();paint()}
   if(a==='help'){
     const h=ranked.player().hero??4
     const explain=ref!==''?guide.explanation(Number(ref)):null
     const prompt=ref!==''?readings[ref][4]:null
     el('Hint').textContent=['Ember','Moss','Vesper','Nova','Mango','Limón'][h]+' · '+(explain?explain.map(line=>preferences.values.language==='es'?spanish.translate(line):line).join(' ')+' ':'')+(prompt?(preferences.values.language==='es'?spanish.translate(prompt):prompt):t('Pick one rule on this page. Which input would break it? Write a prediction in your notes, then test it in the IDE.','Elige una regla de esta página. ¿Qué entrada podría romperla? Anota tu predicción y compruébala en el editor.'))
   }
   if(a==='remove'&&confirm(t('Remove this local PDF and its annotations?','¿Eliminar este PDF local y sus anotaciones?'))){
     if(db){const tx=db.transaction(['files','notes'],'readwrite');for(const s of ['files','notes'])tx.objectStore(s).delete(key);tx.onabort=()=>alert(t('Removal failed','No se pudo eliminar'))}
     books.delete(key);marks.delete(key);close();refresh()
   }
 }
 if(typeof document!=='undefined'){
   document.addEventListener('click',handle)
   document.addEventListener('pointerdown',highlight)
   document.addEventListener('keydown',e=>{if(panel&&e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}},true)
   window.addEventListener('hashchange',close)
   document.getElementById('language')?.addEventListener('change',()=>{
     close();books.delete('demo');marks.delete('demo');queueMicrotask(refresh)
   })
 }
 return {refresh,open,close}
})()
