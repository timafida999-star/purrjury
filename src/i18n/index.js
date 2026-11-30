import en from './en'
import ru from './ru'
import kk from './kk'

export const locales = { en, ru, kk }
export const localeList = [en, ru, kk]

export function detectLang() {
  if (typeof navigator === 'undefined') return 'en'
  const l = (navigator.language || 'en').toLowerCase()
  if (l.startsWith('kk')) return 'kk'
  if (l.startsWith('ru')) return 'ru'
  return 'en'
}

export function formatDate(ts, L, long = false) {
  const d = new Date(ts)
  const pad = (n) => String(n).padStart(2, '0')
  if (L.months) return long ? `${d.getDate()} ${L.months[d.getMonth()]} ${d.getFullYear()}` : `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`
  try {
    return d.toLocaleDateString(L.dateLocale, long ? { day: 'numeric', month: 'long', year: 'numeric' } : undefined)
  } catch {
    return d.toLocaleDateString()
  }
}

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s)

export function fill(template, vars = {}) {
  const out = template.replace(/\{(\w+)\}/g, (m, key) => {
    if (key in vars) return vars[key]
    const lower = key.charAt(0).toLowerCase() + key.slice(1)
    if (lower !== key && lower in vars) return cap(String(vars[lower]))
    return m
  })
  return cap(out)
}
