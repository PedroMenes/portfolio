// No-flash theme bootstrap. Loaded synchronously in <head> before any paint.
// Mirrors src/lib/theme.ts: stored choice wins, otherwise follow the OS.
;(function () {
  var t = null
  try {
    t = localStorage.getItem('theme')
  } catch {}
  if (t !== 'light' && t !== 'dark') {
    t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  var r = document.documentElement
  r.setAttribute('data-theme', t)
  r.style.colorScheme = t
})()
