// Set the scheme before the stylesheet loads, including on deep links.
const preferences = (() => {
  const root = document.documentElement
  const system = matchMedia('(prefers-color-scheme: dark)')
  const choices = { language: ['en','es'], theme: ['system','light','dark'], scenery: ['living','still'] }
  const values = {}
  function set(key, requested, save = true) {
    const options = choices[key]
    values[key] = options.includes(requested) ? requested : options[0]
    if (save) {
      try { localStorage.setItem('codepath-' + key, values[key]) } catch {}
    }
    root.lang = values.language || 'en'
    root.dataset.scenery = values.scenery || 'living'
    root.dataset.theme = values.theme === 'system' ? (system.matches ? 'dark' : 'light') : values.theme || 'light'
  }
  for (const key of Object.keys(choices)) {
    let value
    try { value = localStorage.getItem('codepath-' + key) } catch {}
    set(key, value, false)
  }
  // A deep link starts in the colours of its realm. frame.js keeps them right afterwards.
  root.dataset.realm = /^#era/.test(location.hash) ? 'era' : /^#rift/.test(location.hash) ? 'rift' : /^#(archive|case-|reading)/.test(location.hash) ? 'archive' : 'kingdom'
  system.addEventListener('change', () => set('theme', values.theme, false))
  return {values, set}
})()

const learnerTag=document.querySelector?.('meta[name="learner"]')
// Sessions end after some hours. A browser that used an account asks for it again, so nobody mistakes the guest page for lost progress.
try{
  if(learnerTag)localStorage.setItem('cp-signed','1')
  else if(localStorage.getItem('cp-signed')&&location.protocol.startsWith('http'))location.replace('/login'+location.hash)
}catch{}
if(learnerTag){
  globalThis.accountPrefix='learner:'+learnerTag.content+':'
  const es=preferences.values.language==='es'
  const checkAccount=async()=>{
    try{
      const res=await fetch('/auth/account',{cache:'no-store'})
      if(res.status===401 || (res.ok && (await res.text())!==learnerTag.content)) location.reload()
    }catch{}
  }
  // The signed-in person: a button with their picture and name, which opens their profile.
  globalThis.accountBadge=async place=>{
    const res=await fetch('/auth/profile',{cache:'no-store'}).catch(()=>null)
    if(!res?.ok)return
    let me=await res.json()
    const T=(en,spa)=>preferences.values.language==='es'?spa:en
    const pets={mango:'Mango',limon:'Limón',nova:'Nova',ember:'Ember',moss:'Moss',vesper:'Vesper'}
    const make=(tag,props={},...inside)=>{const el=Object.assign(document.createElement(tag),props);el.append(...inside);return el}
    const face=avatar=>{
      const img=make('img',{className:'cpFace',alt:'',referrerPolicy:'no-referrer'}),pet=()=>{img.onerror=null;img.src='pet-mango.webp'}
      if(avatar!=='google')img.src='pet-'+avatar+'.webp'
      else if(me.picture){img.onerror=pet;img.src=me.picture}
      else pet()
      return img
    }
    const button=make('button',{className:'cpMe',type:'button'})
    const draw=()=>{button.replaceChildren(face(me.avatar),make('span',{textContent:me.name}));button.setAttribute('aria-label',T('Your profile: ','Tu perfil: ')+me.name)}
    button.setAttribute('translate','no')
    button.onclick=()=>{
      const box=make('dialog',{className:'cpProfile'}),said=make('span',{role:'status'}),faces=make('div',{className:'cpFaces'})
      box.setAttribute('translate','no');box.setAttribute('aria-labelledby','cpWho')
      for(const [id,name] of [...(me.picture?[['google',T('Google photo','Foto de Google')]]:[]),...Object.entries(pets)])
        faces.append(make('label',{},make('input',{type:'radio',name:'avatar',value:id,checked:id===me.avatar||id==='mango'&&me.avatar==='google'&&!me.picture}),face(id),make('span',{textContent:name})))
      const field=make('input',{name:'name',value:me.name,required:true,maxLength:40,autocomplete:'nickname'}),save=make('button',{className:'primary',textContent:T('Save','Guardar')})
      const form=make('form',{},make('h2',{id:'cpWho',textContent:T('Your profile','Tu perfil')}),
        make('p',{textContent:me.email+' · '+T('Learning here since ','Aprendiendo aquí desde ')+new Date(me.joined).toLocaleDateString(T('en','es'),{dateStyle:'long'})}),
        make('fieldset',{},make('legend',{textContent:T('Picture','Imagen')}),faces),
        make('label',{className:'cpName'},T('Name','Nombre'),field),
        make('div',{className:'cpDo'},save,make('button',{type:'button',className:'outline',textContent:T('Close','Cerrar'),onclick:()=>box.close()}),said))
      form.onsubmit=async event=>{
        event.preventDefault();save.disabled=true
        const sent={name:field.value,avatar:new FormData(form).get('avatar')}
        const answer=await fetch('/auth/profile',{method:'PUT',headers:{'Content-Type':'application/json','X-Learner':learnerTag.content},body:JSON.stringify(sent)}).catch(()=>null)
        save.disabled=false
        if(answer?.ok){me=await answer.json();draw();box.close()}
        else if(answer?.status===401)location.reload()
        else said.textContent=answer?.status===400?T('Write a name of 1 to 40 letters.','Escribe un nombre de 1 a 40 letras.'):T('It was not saved. Try again.','No se guardó. Inténtalo otra vez.')
      }
      box.onclose=()=>{box.remove();button.focus()}
      box.append(form);document.body.append(box);box.showModal()
    }
    draw();place.replaceWith(button)
  }
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkAccount()})
  setInterval(()=>{if(!document.hidden)checkAccount()},60000)
  const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('codepath-auth'):null
  if(channel)channel.onmessage=()=>location.reload()
  document.addEventListener('DOMContentLoaded',()=>{
    const form=document.createElement('form')
    form.action='/auth/logout'
    form.method='post'
    form.setAttribute('translate','no')
    const button=document.createElement('button')
    button.textContent=es?'Cerrar sesión':'Sign out'
    form.append(button)
    document.getElementById('language').addEventListener('change',()=>{button.textContent=preferences.values.language==='es'?'Cerrar sesión':'Sign out'})
    form.onsubmit=async event=>{
      event.preventDefault()
      if(globalThis.saveProgress&&!await globalThis.saveProgress()&&!confirm('Leave with changes still pending?'))return
      try{localStorage.removeItem('cp-signed')}catch{}
      if(!channel){form.submit();return}
      try{
        const response=await fetch('/auth/logout',{method:'POST',redirect:'manual'})
        if(response.type!=='opaqueredirect')throw Error()
        channel.postMessage('logout')
        location.replace('/')
      }catch{form.submit()}
    }
    document.getElementById('preferences').append(form)
  })
}
