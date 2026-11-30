export function Judge({ x, y, mood = 'neutral' }) {
  const brow =
    mood === 'angry'
      ? ['M-26 -20 L-8 -12', 'M26 -20 L8 -12']
      : mood === 'pleased'
        ? ['M-26 -16 Q-17 -24 -8 -17', 'M26 -16 Q17 -24 8 -17']
        : ['M-25 -17 L-8 -17', 'M25 -17 L8 -17']
  const mouth = mood === 'angry' ? 'M-14 34 Q0 26 14 34' : mood === 'pleased' ? 'M-14 28 Q0 38 14 28' : 'M-12 31 H12'
  return (
    <g transform={`translate(${x} ${y})`} className={`judge judge-${mood}`}>
      <g fill="#ffffff" stroke="#15121e" strokeWidth="2.5">
        <circle cx="-44" cy="-6" r="13" />
        <circle cx="-48" cy="14" r="13" />
        <circle cx="-46" cy="34" r="12" />
        <circle cx="44" cy="-6" r="13" />
        <circle cx="48" cy="14" r="13" />
        <circle cx="46" cy="34" r="12" />
      </g>
      <ellipse cx="-38" cy="6" rx="12" ry="24" fill="#8a4b22" stroke="#15121e" strokeWidth="3" transform="rotate(14 -38 6)" />
      <ellipse cx="38" cy="6" rx="12" ry="24" fill="#8a4b22" stroke="#15121e" strokeWidth="3" transform="rotate(-14 38 6)" />
      <ellipse cx="0" cy="6" rx="40" ry="38" fill="#e0a86c" stroke="#15121e" strokeWidth="3.5" />
      <g fill="#ffffff" stroke="#15121e" strokeWidth="2.5">
        <circle cx="-28" cy="-30" r="13" />
        <circle cx="-10" cy="-38" r="14" />
        <circle cx="10" cy="-38" r="14" />
        <circle cx="28" cy="-30" r="13" />
      </g>
      <ellipse cx="0" cy="24" rx="28" ry="18" fill="#e7c9a2" />
      <ellipse cx="0" cy="12" rx="10" ry="7" fill="#2a1a1f" />
      <circle cx="-16" cy="-6" r="5" fill="#2a1a1f" />
      <circle cx="16" cy="-6" r="5" fill="#2a1a1f" />
      <circle cx="-14.5" cy="-7.5" r="1.6" fill="#fff" />
      <circle cx="17.5" cy="-7.5" r="1.6" fill="#fff" />
      <g stroke="#4a2e1c" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d={brow[0]} />
        <path d={brow[1]} />
      </g>
      <path d={mouth} stroke="#2a1a1f" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M-9 34 L-6 41 L-3 34 M3 34 L6 41 L9 34" fill="#fff" stroke="#c9b8a0" strokeWidth="0.8" />
      {mood === 'angry' && <path d="M30 -40 l6 -6 m-2 10 l9 -2 m-12 -9 l2 -9" stroke="#e0475f" strokeWidth="3" strokeLinecap="round" />}
    </g>
  )
}

export function Pigeon({ x, y, scale = 1, mood = 'neutral', tie = false, delay = 0, flip = false }) {
  const eye =
    mood === 'happy' ? (
      <path d="M8 -26 Q12 -31 16 -26" stroke="#1b1216" strokeWidth="2" fill="none" strokeLinecap="round" />
    ) : (
      <g>
        <circle cx="12" cy="-27" r="4" fill="#fff4e0" />
        <circle cx="12.5" cy="-27" r="2" fill="#1b1216" />
        {mood === 'angry' && <path d="M6 -34 L18 -30" stroke="#1b1216" strokeWidth="2" strokeLinecap="round" />}
      </g>
    )
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <g className="pigeon" style={{ animationDelay: `${delay}s` }}>
        <path d="M-22 4 L-36 14 L-20 12 Z" fill="#5f6573" />
        <ellipse cx="0" cy="0" rx="22" ry="17" fill="#a9b3c9" stroke="#15121e" strokeWidth="3" />
        <path d="M-16 -4 Q0 -12 14 -2 Q2 10 -16 6 Z" fill="#7b8190" />
        <path d="M2 -14 Q10 -4 18 -8 Q16 -18 8 -20 Z" fill="#6fae9a" />
        <path d="M4 -10 Q12 -2 18 -6" stroke="#9a6fc8" strokeWidth="3" fill="none" />
        <circle cx="10" cy="-26" r="11" fill="#8a96b3" stroke="#15121e" strokeWidth="3" />
        <path d="M20 -26 L28 -23 L20 -21 Z" fill="#ffb020" stroke="#15121e" strokeWidth="1.5" strokeLinejoin="round" />
        {eye}
        {tie && <path d="M8 -12 L4 2 L8 8 L12 2 Z" fill="#c8324f" />}
        <path d="M-4 16 V22 M4 16 V22" stroke="#d4766a" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </g>
  )
}
