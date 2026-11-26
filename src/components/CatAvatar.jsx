import { useId } from 'react'
import { coats, eyeColors } from '../game/content'

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16)
  const mix = (v) => Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)
  const r = mix((n >> 16) & 255)
  const g = mix((n >> 8) & 255)
  const b = mix(n & 255)
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
}

function Eyes({ mood, color }) {
  const pts = [83, 117]
  if (mood === 'sleepy') {
    return pts.map((x) => <path key={x} d={`M${x - 9} 82 Q${x} 87 ${x + 9} 82`} stroke="#2a1a1f" strokeWidth="3" fill="none" strokeLinecap="round" />)
  }
  if (mood === 'happy') {
    return pts.map((x) => <path key={x} d={`M${x - 9} 84 Q${x} 72 ${x + 9} 84`} stroke="#2a1a1f" strokeWidth="3.4" fill="none" strokeLinecap="round" />)
  }
  return pts.map((x) => (
    <g key={x}>
      <ellipse cx={x} cy="80" rx="9.5" ry="10.5" fill={color} stroke="#2a1a1f" strokeWidth="1.5" />
      {mood === 'shock' ? (
        <circle cx={x} cy="80" r="6" fill="#1b1216" />
      ) : (
        <ellipse cx={x} cy="80" rx="2.8" ry="8.2" fill="#1b1216" />
      )}
      <circle cx={x + 3} cy="76" r="2.2" fill="#fff" />
      {mood === 'smug' && <path d={`M${x - 11} 69 H${x + 11} V79 Q${x} 74 ${x - 11} 79 Z`} fill="currentColor" />}
      {mood === 'sad' && <path d={x < 100 ? `M${x - 10} 66 L${x + 8} 70` : `M${x + 10} 66 L${x - 8} 70`} stroke="#2a1a1f" strokeWidth="2.6" strokeLinecap="round" />}
    </g>
  ))
}

function Accessory({ id }) {
  if (id === 'bowtie') {
    return (
      <g>
        <path d="M100 126 L80 116 L80 136 Z M100 126 L120 116 L120 136 Z" fill="#c8324f" stroke="#7a1d30" strokeWidth="1.5" />
        <rect x="95" y="121" width="10" height="10" rx="3" fill="#e0475f" />
      </g>
    )
  }
  if (id === 'crown') {
    return (
      <g>
        <path d="M76 46 L80 24 L90 36 L100 18 L110 36 L120 24 L124 46 Z" fill="#f2c14e" stroke="#a87a1c" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="100" cy="36" r="3.5" fill="#c8324f" />
        <circle cx="86" cy="41" r="2.4" fill="#5aa9e6" />
        <circle cx="114" cy="41" r="2.4" fill="#5fbf6a" />
      </g>
    )
  }
  if (id === 'glasses') {
    return (
      <g fill="rgba(255,255,255,0.18)" stroke="#1d1d24" strokeWidth="3">
        <circle cx="83" cy="80" r="14" />
        <circle cx="117" cy="80" r="14" />
        <path d="M97 79 Q100 76 103 79" fill="none" />
        <path d="M69 78 L58 74 M131 78 L142 74" fill="none" />
      </g>
    )
  }
  if (id === 'monocle') {
    return (
      <g>
        <circle cx="117" cy="80" r="14" fill="rgba(255,255,255,0.2)" stroke="#d4a24c" strokeWidth="3" />
        <path d="M128 90 Q134 112 124 132" stroke="#d4a24c" strokeWidth="1.6" fill="none" />
      </g>
    )
  }
  if (id === 'scarf') {
    return (
      <g>
        <rect x="64" y="114" width="72" height="16" rx="8" fill="#2bb3a3" stroke="#17766b" strokeWidth="1.5" />
        <path d="M112 124 L124 158 L110 160 L102 128 Z" fill="#2bb3a3" stroke="#17766b" strokeWidth="1.5" />
        <path d="M72 118 V128 M84 116 V130 M96 116 V130" stroke="#7fe0d4" strokeWidth="2" />
      </g>
    )
  }
  return null
}

export default function CatAvatar({ cat, mood = 'neutral', size = 200, x, y, animated = true, className = '' }) {
  const uid = useId().replace(/:/g, '')
  const coat = coats.find((c) => c.id === cat.coat)?.color || coats[0].color
  const eye = eyeColors.find((c) => c.id === cat.eyes)?.color || eyeColors[0].color
  const dark = coat === '#2f2c38'
  const stripe = dark ? shade(coat, 0.22) : shade(coat, -0.28)
  const outline = shade(coat, -0.45)
  const white = '#fbf7f0'
  const pattern = cat.pattern
  const clipId = `clip-${uid}`

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      x={x}
      y={y}
      className={`cat ${animated ? 'cat-animated' : ''} ${className}`}
      style={{ color: coat }}
      role="img"
      aria-label={`${cat.name}, the defendant`}
    >
      <defs>
        <clipPath id={clipId}>
          <ellipse cx="100" cy="146" rx="50" ry="46" />
          <circle cx="100" cy="84" r="44" />
        </clipPath>
      </defs>
      <path className="cat-tail" d="M140 170 Q190 168 178 120 Q172 98 160 104" stroke={coat} strokeWidth="15" fill="none" strokeLinecap="round" />
      <path className="cat-tail" d="M140 170 Q190 168 178 120 Q172 98 160 104" stroke={outline} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.4" />
      <ellipse cx="100" cy="146" rx="50" ry="46" fill={coat} stroke={outline} strokeWidth="2" />
      <path d="M62 50 L58 14 L92 40 Z" fill={coat} stroke={outline} strokeWidth="2" strokeLinejoin="round" />
      <path d="M138 50 L142 14 L108 40 Z" fill={coat} stroke={outline} strokeWidth="2" strokeLinejoin="round" />
      <path d="M66 44 L64 24 L84 40 Z" fill="#f2a7b8" />
      <path d="M134 44 L136 24 L116 40 Z" fill="#f2a7b8" />
      <circle cx="100" cy="84" r="44" fill={coat} stroke={outline} strokeWidth="2" />
      <g clipPath={`url(#${clipId})`}>
        {pattern === 'tabby' && (
          <g stroke={stripe} strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M100 42 V58 M88 44 L91 56 M112 44 L109 56" />
            <path d="M54 76 L68 79 M54 88 L67 88 M146 76 L132 79 M146 88 L133 88" />
            <path d="M54 130 Q66 136 64 150 M146 130 Q134 136 136 150 M58 160 Q70 162 72 176 M142 160 Q130 162 128 176" />
          </g>
        )}
        {pattern === 'tuxedo' && (
          <g fill={white}>
            <ellipse cx="100" cy="100" rx="24" ry="18" />
            <path d="M100 112 Q70 128 76 192 H124 Q130 128 100 112 Z" />
          </g>
        )}
        {pattern === 'calico' && (
          <g>
            <circle cx="66" cy="60" r="24" fill={dark ? '#e58a3a' : '#2f2c38'} />
            <circle cx="136" cy="74" r="20" fill={coat === '#e58a3a' ? '#2f2c38' : '#e58a3a'} />
            <ellipse cx="128" cy="150" rx="28" ry="22" fill={dark ? '#f4f0e8' : '#e58a3a'} />
            <ellipse cx="64" cy="172" rx="22" ry="18" fill={dark ? '#e58a3a' : '#2f2c38'} />
            <ellipse cx="100" cy="102" rx="20" ry="14" fill={white} />
          </g>
        )}
        {pattern === 'spots' && (
          <g fill={stripe}>
            <circle cx="70" cy="62" r="7" />
            <circle cx="132" cy="96" r="6" />
            <circle cx="68" cy="140" r="9" />
            <circle cx="128" cy="132" r="7" />
            <circle cx="112" cy="170" r="8" />
            <circle cx="80" cy="176" r="5" />
          </g>
        )}
      </g>
      <ellipse cx="82" cy="186" rx="15" ry="9" fill={pattern === 'tuxedo' ? white : coat} stroke={outline} strokeWidth="2" />
      <ellipse cx="118" cy="186" rx="15" ry="9" fill={pattern === 'tuxedo' ? white : coat} stroke={outline} strokeWidth="2" />
      <circle cx="74" cy="96" r="7" fill="#f2a7b8" opacity="0.45" />
      <circle cx="126" cy="96" r="7" fill="#f2a7b8" opacity="0.45" />
      <g className="cat-eyes">
        <Eyes mood={mood} color={eye} />
      </g>
      <path d="M95 93 H105 L100 99 Z" fill="#e8798f" stroke="#a84d60" strokeWidth="1" strokeLinejoin="round" />
      {mood === 'shock' ? (
        <ellipse cx="100" cy="107" rx="4.5" ry="5.5" fill="#5a2430" />
      ) : mood === 'sad' ? (
        <path d="M92 108 Q100 101 108 108" stroke="#2a1a1f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      ) : (
        <path d={mood === 'smug' || mood === 'happy' ? 'M90 101 Q95 109 100 101 Q105 109 110 101' : 'M92 102 Q96 106 100 101 Q104 106 108 102'} stroke="#2a1a1f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      )}
      {mood === 'sad' && <path d="M76 90 Q72 100 76 104 Q80 100 76 90 Z" fill="#7cc4f0" />}
      <g stroke={dark ? '#d9d4cc' : '#3a2a2f'} strokeWidth="1.4" strokeLinecap="round" opacity="0.75">
        <path d="M70 98 L42 92 M70 103 L42 106 M130 98 L158 92 M130 103 L158 106" />
      </g>
      {mood === 'sleepy' && (
        <text x="140" y="44" fontSize="20" fontWeight="800" fill="#9b7bff" fontFamily="Nunito, sans-serif">z</text>
      )}
      <Accessory id={cat.accessory} />
    </svg>
  )
}
