// English is the source locale. Unknown strings fall back to the original.
function localeText(text, language = preferences.values.language) {
  if (language !== 'es') return text
  return text.replace(/^(\s*)([\s\S]*?)(\s*)$/, (_,left,body,right) =>
    left + spanish.translate(body) + right)
}

function dateLabel(t, clock) {
  return new Intl.DateTimeFormat(preferences.values.language === 'es' ? 'es-CO' : 'en-US', {
    month:'short', day:'numeric', ...(clock ? {hour:'numeric',minute:'2-digit'} : {year:'numeric'})
  }).format(+t)
}
function localizedDate(t, clock = false) {
  return '<time data-ms="'+Number(t)+'" data-clock="'+clock+'">'+dateLabel(t,clock)+'</time>'
}

;(() => {
  const language = document.getElementById('language')
  const theme = document.getElementById('theme')
  const scenery = document.getElementById('scenery')
  const source = new WeakMap()
  const skip = 'code,pre,script,style,[translate=no],#listing,#memory,#cells,#tlog,#tcwd,.tkeys,.tsteps article code,#mbody,.mc'
  // Keep the original strings on each node. Switching language never rebuilds
  // the active form, playback state, drag board or terminal session.
  function localize(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.data.trim() || !node.parentElement || node.parentElement.closest(skip)) return
      const original = source.get(node) ?? (node.parentElement.closest('#cpAccount') ? spanish.accountSource(node.data) : node.data)
      const value = localeText(original)
      if (original !== value) source.set(node, original)
      if (value !== node.data) node.data = value
      return
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches(skip)) return
    if (node.matches('time[data-ms]')) {
      const label = dateLabel(node.dataset.ms, node.dataset.clock === 'true')
      if (node.textContent !== label) node.textContent = label
      return
    }
    for (const key of ['aria-label','placeholder','label','title']) {
      if (!node.hasAttribute(key)) continue
      let attrs = source.get(node)
      if (!attrs) source.set(node, attrs = {})
      attrs[key] ??= node.getAttribute(key)
      const value = localeText(attrs[key])
      if (node.getAttribute(key) !== value) node.setAttribute(key, value)
    }
    if (!node.matches('textarea,svg:not(.cpMap svg)')) for (const child of node.childNodes) localize(child)
  }
  function refresh() {
    const es = preferences.values.language === 'es'
    for (const option of language.options) option.lang = es ? 'es' : 'en'
    language.options[0].textContent = es ? 'Inglés' : 'English'
    language.options[1].textContent = es ? 'Español' : 'Spanish'
    theme.title = es ? 'Tema' : 'Theme'
    scenery.title = es ? 'Paisaje' : 'Scenery'
    language.title = es ? 'Idioma' : 'Language'
    for (const control of [theme, language, scenery]) {
      control.setAttribute('aria-label', control.title)
      control.value = preferences.values[control.id]
    }
    ;[...theme.options].forEach((o,i) => {
      o.textContent = (es ? ['Sistema','Claro','Oscuro'] : ['System','Light','Dark'])[i]
    })
    ;[...scenery.options].forEach((o,i) => {
      o.textContent = (es ? ['Paisaje vivo','Paisaje quieto'] : ['Living scenery','Still scenery'])[i]
    })
    document.title = es ? 'Codepath · Práctica de programación' : 'Codepath · Programming practice'
    localize(document.body)
    if (typeof render === 'function' && document.querySelector && document.querySelector('main .mc')) render()
  }
  language.onchange = () => { preferences.set('language', language.value); refresh() }
  theme.onchange = () => preferences.set('theme', theme.value)
  scenery.onchange = () => preferences.set('scenery', scenery.value)
  refresh()
  new MutationObserver(changes => {
    if (preferences.values.language !== 'es') return
    for (const change of changes) {
      for (const node of change.addedNodes) {
        if (node.isConnected && !node.parentElement?.closest(skip)) localize(node)
      }
    }
  }).observe(document.body, {childList:true, subtree:true})
})()
