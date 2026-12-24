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
if(learnerTag){
  globalThis.accountPrefix='learner:'+learnerTag.content+':'
  const es=preferences.values.language==='es'
  const checkAccount=async()=>{
    try{
      const res=await fetch('/auth/account',{cache:'no-store'})
      if(res.status===401 || (res.ok && (await res.text())!==learnerTag.content)) location.reload()
    }catch{}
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
