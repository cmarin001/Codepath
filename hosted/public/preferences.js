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
