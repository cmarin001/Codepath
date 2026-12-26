;(async()=>{
 const node=id=>document.getElementById(id),bar=node('cpAccount'),msg=node('cpSync')
 const hosted=!document.querySelector('meta[name="learner"]')
 const tr=(en,spa)=>preferences.values.language==='es'?spa:en
 const say=t=>msg.textContent=t
 const link=(text,href)=>{const a=document.createElement('a');a.textContent=text;a.href=href;a.target='_top';bar.append(a)}
 const action=(text,click)=>{const b=document.createElement('button');b.textContent=text;b.className='outline';b.onclick=click;bar.append(b);return b}
 const boot=async()=>{
   const scripts=[...node('cpScripts').content.querySelectorAll('script')].map(el=>el.getAttribute('src'))
   const loadScript=src=>new Promise((resolve,reject)=>{
     const el=document.createElement('script')
     el.async=false;el.onload=resolve;el.onerror=reject;el.src=src;document.body.append(el)
   })
   // The dashboard reads Masterclass synchronously on its first render.
   await Promise.all(scripts.filter(src=>src!=='app.js').map(src=>
     src==='masterclass.js'?loadScript(src).catch(()=>loadScript(src+'?retry=1')):loadScript(src)))
   if(scripts.includes('app.js')){
     if(typeof masterclass==='undefined')await loadScript('masterclass.js?retry=2')
     await loadScript('app.js')
   }
   if(typeof routeToSection==='function'&&document.querySelector('main').childElementCount===0)routeToSection()
 }
 const api='/auth/progress'
 try{
   const response=await fetch(api,{cache:'no-store'})
   if(hosted&&[401,403].includes(response.status)){
     say(response.status===401?tr('Guest · Progress stays in this browser','Invitado · Tu progreso se queda en este navegador'):tr('Guest · This account is outside the study group','Invitado · Cuenta fuera del grupo'))
     link(response.status===401?tr('Sign in with ChatGPT','Entrar con ChatGPT'):tr('Switch account','Cambiar cuenta'),(response.status===401?'/signin-with-chatgpt':'/signout-with-chatgpt')+'?return_to=%2F')
     await boot();return
   }
   if(!response.ok)throw Error()
   const profile=await response.json(),{account,email}=profile
   if(!hosted&&globalThis.accountPrefix!=='learner:'+account+':'){location.reload();return}
   globalThis.readerAccount=account
   const identity=document.createElement('b');identity.textContent=email;bar.prepend(identity);globalThis.accountBadge?.(identity)
   const prefix=globalThis.accountPrefix||'',pending='cp-pending:'+account
   let {revision,values}=profile,dirty=false,running=null,timer,blocked=false
   const status=()=>say(tr('✓ Saved to account','✓ Guardado en tu cuenta'))
   function cache(){
     try{localStorage.setItem(pending,JSON.stringify({revision,values}))}catch{}
   }
   function conflict(copy){
     blocked=true
     say(tr('Another session saved changes. Your copy is paused.','Otra sesión guardó cambios. Tu copia está en pausa.'))
     action(tr('Download my copy','Descargar mi copia'),()=>{
       const a=document.createElement('a')
       a.href=URL.createObjectURL(new Blob([JSON.stringify(copy)],{type:'application/json'}))
       a.download='codepath-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
     })
     action(tr('Load account version','Cargar versión guardada'),()=>{
       if(confirm(tr('Discard the unsynced copy in this browser?','¿Descartar los cambios locales sin sincronizar?'))){
         localStorage.removeItem(pending);dirty=false;location.reload()
       }
     })
   }
   async function flush(){
     clearTimeout(timer)
     if(running)return running
     if(blocked||!dirty)return !blocked
     running=(async()=>{
       while(dirty&&!blocked){
         const snapshot=JSON.stringify({revision,values})
         dirty=false
         try{
           const r=await fetch(api,{method:'PUT',headers:{'Content-Type':'application/json','X-Learner':account},body:snapshot})
           if(r.status===409){conflict(values);return false}
           if([401,403].includes(r.status)){location.reload();return false}
           if(!r.ok)throw Error()
           revision=(await r.json()).revision
           if(dirty)cache()
           else{
             try{if(localStorage.getItem(pending)===snapshot)localStorage.removeItem(pending)}catch{}
             status()
           }
         }catch{
           dirty=true;say(tr('Unsaved · Check connection or draft size','Sin guardar · Revisa la conexión o el tamaño'))
           timer=setTimeout(flush,15000);return false
         }
       }
       return !blocked
     })()
     try{return await running}finally{running=null}
   }
   function change(){
     if(blocked)return
     dirty=true;cache();say(tr('Saving…','Guardando…'));clearTimeout(timer);timer=setTimeout(flush,350)
   }
   status()
   let copy
   try{copy=JSON.parse(localStorage.getItem(pending))}catch{}
   if(copy){
     if(copy.revision===revision){values=copy.values;change()}
     else if(JSON.stringify(copy.values)===JSON.stringify(values))localStorage.removeItem(pending)
     else conflict(copy.values)
   }
   const meaningful=entries=>Object.entries(entries).some(([k,v])=>{
     if(k==='codepath-path-v1')return false
     try{
       const o=JSON.parse(v)
       return k==='codepath-ranked-v1'?o.hero!=null||o.training?.length||o.history?.length:Object.keys(o).length>0
     }catch{return false}
   })
   if(!copy&&!meaningful(values)&&!JSON.parse(values['codepath-path-v1']||'{}').decided){
     const previous={}
     try{
       for(const k of Object.keys(localStorage)){
         if(!k.startsWith(prefix))continue
         const name=k.slice(prefix.length)
         if(/^codepath-(history-v1|master-v1|tutor-v1|modules-v1|design-v1|read-v1|saga-v1|drills-v1|ranked-v1|live-kotlin-v1|journey-v1|detective-v1|quest-v1|era-v1|rift-v1|terminal-1|draft-[\w-]+)$/.test(name))previous[name]=localStorage.getItem(k)
       }
     }catch{}
     if(meaningful(previous)){
       if(hosted)link(tr('Sign out','Cerrar sesión'),'/signout-with-chatgpt?return_to=%2F')
       const pick=await new Promise(resolve=>{
         say(tr('Is the work saved on this browser yours? Import only your own work.','¿Es tuyo el progreso local? Importa solo tu trabajo.'))
         const importBtn=action(tr('Import my progress','Importar mi progreso'),()=>resolve(true))
         const fresh=action(tr('Start fresh','Empezar desde cero'),()=>resolve(false))
         for(const b of [importBtn,fresh])b.addEventListener('click',()=>{importBtn.remove();fresh.remove()})
       })
       if(hosted)bar.querySelector('a').remove()
       if(pick)values=previous
       values['codepath-path-v1']=JSON.stringify({beginner:profile.beginner,decided:true})
       change()
     }

   }
   const key=k=>k.slice(prefix.length)
   globalThis.progressStore={
     getItem:k=>values[key(k)]??null,
     setItem(k,v){if(values[key(k)]!==v){values[key(k)]=v;change()}},
     removeItem(k){if(key(k) in values){delete values[key(k)];change()}}
   }
   action(tr('Save now','Guardar'),flush)
   const pathKey='codepath-path-v1'
   const guided=JSON.parse(values[pathKey]||'{}').beginner??profile.beginner
   const intro=node('cpIntro')
   function toggle(on){
     intro.hidden=!on
     values[pathKey]=JSON.stringify({beginner:on,decided:true});change()
   }
   action(tr('First steps','Primeros pasos'),()=>{toggle(true);intro.scrollIntoView()})
   intro.hidden=!guided
   node('cpDismiss').onclick=()=>toggle(false)
   if(hosted)link(tr('Sign out','Cerrar sesión'),'/signout-with-chatgpt?return_to=%2F')
   if(hosted)bar.querySelector('a').onclick=async event=>{
     event.preventDefault();const href=event.currentTarget.href
     if(await flush()||confirm(tr('Leave with changes still pending?','¿Salir con cambios pendientes?')))window.top.location.href=href
   }
   globalThis.saveProgress=flush
   window.addEventListener('online',flush)
   window.addEventListener('pagehide',flush)
   window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
   document.addEventListener('visibilitychange',async()=>{
     if(document.hidden){flush();return}
     try{
       const r=await fetch(api,{cache:'no-store'})
       if([401,403].includes(r.status))return location.reload()
       if(r.ok){
         const latest=await r.json()
         if(latest.account!==account||(!dirty&&!running&&!blocked&&latest.revision>revision))location.reload()
       }
     }catch{}
   })
   await boot()
   node('cpStart').onclick=()=>practice(0)
   node('cpPredict').onclick=()=>{node('cpWhy').hidden=false}
 }catch{
   say(tr('Could not load your workspace.','No se pudo cargar tu espacio.'))
   action(tr('Retry','Reintentar'),()=>location.reload())
 }
})()
