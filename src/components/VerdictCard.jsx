import { forwardRef } from 'react'
import CatAvatar from './CatAvatar'
import { getCrime, getEnding, getPersonality, statColors } from '../game/engine'
import { useGame } from '../game/store'
import { fill, formatDate } from '../i18n'
import bangersLatin from '@fontsource/bangers/files/bangers-latin-400-normal.woff2?url'
import rubikLatin from '@fontsource/rubik/files/rubik-latin-900-normal.woff2?url'
import rubikCyr from '@fontsource/rubik/files/rubik-cyrillic-900-normal.woff2?url'
import rubikCyrExt from '@fontsource/rubik/files/rubik-cyrillic-ext-900-normal.woff2?url'
import nunitoLatin from '@fontsource/nunito/files/nunito-latin-800-normal.woff2?url'
import nunitoCyr from '@fontsource/nunito/files/nunito-cyrillic-800-normal.woff2?url'
import nunitoCyrExt from '@fontsource/nunito/files/nunito-cyrillic-ext-800-normal.woff2?url'

const LATIN = 'U+0000-024F, U+2000-206F, U+20AC, U+2122'
const CYR = 'U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116'
const CYR_EXT = 'U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F'
const exportFonts = [
  ['Bangers', bangersLatin, LATIN],
  ['Rubik', rubikLatin, LATIN],
  ['Rubik', rubikCyr, CYR],
  ['Rubik', rubikCyrExt, CYR_EXT],
  ['Nunito', nunitoLatin, LATIN],
  ['Nunito', nunitoCyr, CYR],
  ['Nunito', nunitoCyrExt, CYR_EXT],
]
let fontCss = null

async function toDataUrl(url) {
  const blob = await (await fetch(url)).blob()
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.readAsDataURL(blob)
  })
}

async function embeddedFonts() {
  if (fontCss !== null) return fontCss
  try {
    const faces = await Promise.all(
      exportFonts.map(async ([family, url, range]) => `@font-face{font-family:'${family}';src:url(${await toDataUrl(url)}) format('woff2');font-weight:100 900;unicode-range:${range};}`),
    )
    fontCss = faces.join('')
  } catch {
    fontCss = ''
  }
  return fontCss
}

function wrap(text, max) {
  const words = text.split(' ')
  const lines = []
  let line = ''
  words.forEach((w) => {
    if ((line + ' ' + w).trim().length > max) {
      lines.push(line.trim())
      line = w
    } else {
      line = `${line} ${w}`
    }
  })
  if (line.trim()) lines.push(line.trim())
  return lines
}

const VerdictCard = forwardRef(function VerdictCard({ game }, ref) {
  const { L } = useGame()
  const u = L.ui
  const ending = getEnding(game.endingId, L)
  const crime = getCrime(game.crimeId, L)
  const persona = getPersonality(game.cat.personality, L)
  const date = formatDate(game.finishedAt || Date.now(), L, true)
  const titleLines = wrap(ending.title.toUpperCase(), 22)
  const sentenceLines = wrap(ending.sentence, 44)
  const chargeLines = wrap(fill(u.accusedOf, { charge: crime.charge }), 52).slice(0, 3)
  const serif = 'Bangers, Rubik, Impact, sans-serif'
  const sans = 'Nunito, Arial, sans-serif'
  const mood = ending.good ? 'happy' : ending.id === 'mistrial' || ending.id === 'legend' ? 'smug' : 'sad'

  return (
    <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 880" className="verdict-card" role="img" aria-label={ending.title}>
      <defs>
        <pattern id="card-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="2.4" fill="#15121e" opacity="0.12" />
        </pattern>
      </defs>
      <rect width="600" height="880" rx="24" fill="#ffd23f" />
      <rect width="600" height="880" rx="24" fill="url(#card-dots)" />
      <rect x="30" y="30" width="552" height="832" rx="14" fill="#15121e" />
      <rect x="18" y="18" width="552" height="832" rx="14" fill="#fffaf0" stroke="#15121e" strokeWidth="5" />
      <text x="300" y="84" textAnchor="middle" fontFamily={serif} fontSize="24" letterSpacing="2" fill="#ff4f5e" stroke="#15121e" strokeWidth="1">{u.courtName}</text>
      <text x="300" y="112" textAnchor="middle" fontFamily={sans} fontSize="14" fill="#4a4358">{fill(u.caseOn, { caseNo: game.caseNo, date })}</text>
      <path d="M150 128 H450" stroke="#15121e" strokeWidth="4" strokeLinecap="round" />
      <circle cx="300" cy="248" r="104" fill={ending.good ? '#7fe3ff' : '#ff8fb8'} stroke="#15121e" strokeWidth="5" />
      <CatAvatar cat={game.cat} mood={mood} size={200} x={200} y={142} animated={false} />
      <text x="300" y="384" textAnchor="middle" fontFamily={serif} fontSize="36" fill="#15121e">{game.cat.name}</text>
      <text x="300" y="410" textAnchor="middle" fontFamily={sans} fontSize="15" fill="#4a4358">{persona.icon} {persona.name}</text>
      {chargeLines.map((l, i) => (
        <text key={i} x="300" y={434 + i * 20} textAnchor="middle" fontFamily={sans} fontSize="14" fontStyle="italic" fill="#4a4358">{l}</text>
      ))}
      <rect x="68" y="508" width="480" height={56 + titleLines.length * 36} rx="12" fill="#15121e" />
      <rect x="60" y="500" width="480" height={56 + titleLines.length * 36} rx="12" fill={ending.good ? '#2ec27e' : '#ff4f5e'} stroke="#15121e" strokeWidth="5" />
      <text x="300" y="530" textAnchor="middle" fontFamily={sans} fontSize="13" fontWeight="900" letterSpacing="4" fill="#15121e">{u.verdictLabel} {ending.icon}</text>
      {titleLines.map((l, i) => (
        <text key={i} x="300" y={566 + i * 36} textAnchor="middle" fontFamily={serif} fontSize="34" fill="#ffffff" stroke="#15121e" strokeWidth="1.5">{l}</text>
      ))}
      {sentenceLines.map((l, i) => (
        <text key={i} x="300" y={604 + titleLines.length * 36 + i * 22} textAnchor="middle" fontFamily={sans} fontSize="16" fontWeight="700" fill="#15121e">{l}</text>
      ))}
      {Object.entries(statColors).map(([k, m], i) => {
        const x = 70 + i * 120
        const y = 752
        return (
          <g key={k}>
            <text x={x + 50} y={y} textAnchor="middle" fontFamily={sans} fontSize="12" fontWeight="700" fill="#4a4358">{L.stats[k][1].toUpperCase()}</text>
            <rect x={x} y={y + 10} width="100" height="12" rx="6" fill="#fffaf0" stroke="#15121e" strokeWidth="2.5" />
            <rect x={x} y={y + 10} width={Math.max(6, game.stats[k])} height="12" rx="6" fill={m.color} stroke="#15121e" strokeWidth="2.5" />
            <text x={x + 50} y={y + 42} textAnchor="middle" fontFamily={serif} fontSize="24" fill="#15121e">{game.stats[k]}</text>
          </g>
        )
      })}
      <text x="300" y="836" textAnchor="middle" fontFamily={sans} fontSize="13" fill="#4a4358">{fill(u.cardFooter, { n: game.overthinks, g: game.galaxyUsed, judge: L.speakers.judge })}</text>
    </svg>
  )
})

export default VerdictCard

export async function downloadSvgAsPng(svg, filename) {
  const clone = svg.cloneNode(true)
  const css = await embeddedFonts()
  if (css) {
    const style = document.createElementNS('http://www.w3.org/2000/svg', 'style')
    style.textContent = css
    clone.insertBefore(style, clone.firstChild)
  }
  const xml = new XMLSerializer().serializeToString(clone)
  const url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }))
  const img = new Image()
  await new Promise((resolve, reject) => {
    img.onload = resolve
    img.onerror = reject
    img.src = url
  })
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 1760
  const ctx = canvas.getContext('2d')
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  URL.revokeObjectURL(url)
  const link = document.createElement('a')
  link.download = filename
  link.href = canvas.toDataURL('image/png')
  link.click()
}
