import { forwardRef } from 'react'
import CatAvatar from './CatAvatar'
import { getCrime, getEnding, getPersonality, statMeta } from '../game/engine'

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
  const ending = getEnding(game.endingId)
  const crime = getCrime(game.crimeId)
  const persona = getPersonality(game.cat.personality)
  const date = new Date(game.finishedAt || Date.now()).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  const titleLines = wrap(ending.title.toUpperCase(), 22)
  const sentenceLines = wrap(ending.sentence, 44)
  const chargeLines = wrap(`for ${crime.charge}.`, 52).slice(0, 3)
  const serif = 'Fraunces, Georgia, serif'
  const sans = 'Nunito, Arial, sans-serif'
  const mood = ending.good ? 'happy' : ending.id === 'mistrial' || ending.id === 'legend' ? 'smug' : 'sad'

  return (
    <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 880" className="verdict-card" role="img" aria-label={`Verdict: ${ending.title}`}>
      <rect width="600" height="880" rx="24" fill="#2a141b" />
      <rect x="18" y="18" width="564" height="844" rx="16" fill="#f6ecda" />
      <rect x="32" y="32" width="536" height="816" rx="10" fill="none" stroke="#b8862f" strokeWidth="2" strokeDasharray="6 6" />
      <text x="300" y="84" textAnchor="middle" fontFamily={serif} fontSize="16" letterSpacing="5" fill="#7a1d30">THE HONOURABLE COURT OF CATS</text>
      <text x="300" y="112" textAnchor="middle" fontFamily={sans} fontSize="14" fill="#6b5a4c">Case {game.caseNo} · {date}</text>
      <path d="M150 128 H450" stroke="#b8862f" strokeWidth="2" />
      <circle cx="300" cy="248" r="104" fill={ending.good ? '#ffe7a8' : '#f1d9cf'} />
      <CatAvatar cat={game.cat} mood={mood} size={200} x={200} y={142} animated={false} />
      <text x="300" y="384" textAnchor="middle" fontFamily={serif} fontSize="30" fontWeight="900" fill="#2a141b">{game.cat.name}</text>
      <text x="300" y="410" textAnchor="middle" fontFamily={sans} fontSize="15" fill="#6b5a4c">{persona.icon} {persona.name}, charged</text>
      {chargeLines.map((l, i) => (
        <text key={i} x="300" y={434 + i * 20} textAnchor="middle" fontFamily={sans} fontSize="14" fontStyle="italic" fill="#6b5a4c">{l}</text>
      ))}
      <rect x="60" y="500" width="480" height={56 + titleLines.length * 36} rx="12" fill={ending.good ? '#2f6b4f' : '#7a1d30'} />
      <text x="300" y="530" textAnchor="middle" fontFamily={sans} fontSize="13" letterSpacing="4" fill="#f6ecda" opacity="0.85">THE VERDICT {ending.icon}</text>
      {titleLines.map((l, i) => (
        <text key={i} x="300" y={566 + i * 36} textAnchor="middle" fontFamily={serif} fontSize="30" fontWeight="900" fill="#fff6e4">{l}</text>
      ))}
      {sentenceLines.map((l, i) => (
        <text key={i} x="300" y={604 + titleLines.length * 36 + i * 22} textAnchor="middle" fontFamily={sans} fontSize="16" fill="#2a141b">{l}</text>
      ))}
      {Object.entries(statMeta).map(([k, m], i) => {
        const x = 70 + i * 120
        const y = 752
        return (
          <g key={k}>
            <text x={x + 50} y={y} textAnchor="middle" fontFamily={sans} fontSize="12" fontWeight="700" fill="#6b5a4c">{m.short.toUpperCase()}</text>
            <rect x={x} y={y + 10} width="100" height="10" rx="5" fill="#e4d4ba" />
            <rect x={x} y={y + 10} width={Math.max(4, game.stats[k])} height="10" rx="5" fill={m.color} />
            <text x={x + 50} y={y + 42} textAnchor="middle" fontFamily={serif} fontSize="20" fontWeight="700" fill="#2a141b">{game.stats[k]}</text>
          </g>
        )
      })}
      <text x="300" y="836" textAnchor="middle" fontFamily={sans} fontSize="13" fill="#6b5a4c">Overthought {game.overthinks}× · Galaxy-brain answers: {game.galaxyUsed} · Signed, Judge Barkington 🐾</text>
    </svg>
  )
})

export default VerdictCard

export async function downloadSvgAsPng(svg, filename) {
  const xml = new XMLSerializer().serializeToString(svg)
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
