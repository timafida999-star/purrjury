import CatAvatar from './CatAvatar'
import { Judge, Pigeon } from './Characters'

const spots = {
  judge: [400, 140, 90],
  prosecutor: [296, 300, 60],
  witness: [500, 282, 52],
  jury: [140, 244, 120],
  narrator: [400, 220, 0],
  cat: [652, 230, 90],
}

function TwistProp({ id }) {
  if (id === 'laser') return <circle className="laser" cx="560" cy="120" r="7" fill="#ff2d3d" />
  if (id === 'box') {
    return (
      <g className="pop-in">
        <path d="M410 350 L470 350 L470 396 L410 396 Z" fill="#c58b52" stroke="#8a5a2c" strokeWidth="2" />
        <path d="M410 350 L398 336 L458 336 L470 350 M470 350 L484 338" fill="#d9a066" stroke="#8a5a2c" strokeWidth="2" />
        <path d="M420 372 H460" stroke="#8a5a2c" strokeWidth="2" />
      </g>
    )
  }
  if (id === 'tuna') {
    return (
      <g className="pop-in">
        <ellipse cx="440" cy="392" rx="26" ry="8" fill="#aeb6c2" />
        <rect x="414" y="372" width="52" height="20" fill="#cfd6df" />
        <ellipse cx="440" cy="372" rx="26" ry="8" fill="#e9b07a" />
        <path className="smell" d="M430 360 q6 -10 0 -20 q-6 -10 0 -20 M450 360 q6 -10 0 -20 q-6 -10 0 -20" stroke="#f2d49b" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    )
  }
  if (id === 'cucumber') {
    return (
      <g className="pop-in">
        <rect x="728" y="362" width="66" height="20" rx="10" fill="#4f9b4a" stroke="#2e6b2c" strokeWidth="2" />
        <path d="M740 368 h4 M756 374 h4 M772 368 h4" stroke="#8fd18a" strokeWidth="2" strokeLinecap="round" />
      </g>
    )
  }
  if (id === 'bird') {
    return (
      <g transform="translate(700 150)">
        <g className="pop-in">
        <ellipse cx="0" cy="0" rx="12" ry="9" fill="#a8774a" />
        <circle cx="9" cy="-7" r="6" fill="#8a5f38" />
        <path d="M14 -7 L19 -6 L14 -4 Z" fill="#e3a23b" />
        <circle cx="10" cy="-8" r="1.4" fill="#1b1216" />
        </g>
      </g>
    )
  }
  return null
}

export default function Courtroom({ cat, catMood, judgeMood, sympathy, speaker, stage, twistId, witness, thinking }) {
  const juryMood = sympathy >= 65 ? 'happy' : sympathy <= 35 ? 'angry' : 'neutral'
  const spot = spots[speaker] || spots.narrator
  return (
    <svg className="courtroom" viewBox="0 0 800 420" role="img" aria-label="The courtroom">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b2a32" />
          <stop offset="1" stopColor="#3a1b22" />
        </linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a4a2e" />
          <stop offset="1" stopColor="#4f2d1c" />
        </linearGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffcf8a" />
          <stop offset="1" stopColor="#f08a6a" />
        </linearGradient>
        <radialGradient id="spot">
          <stop offset="0" stopColor="#ffe9b0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffe9b0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="420" fill="url(#wall)" />
      <g opacity="0.12" stroke="#f4e9d8">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={`M${i * 52} 0 V250`} strokeWidth="1" />
        ))}
      </g>
      <path d="M650 160 V70 A50 50 0 0 1 750 70 V160 Z" fill="url(#sky)" stroke="#d4a24c" strokeWidth="5" />
      <path d="M700 20 V160 M650 100 H750" stroke="#d4a24c" strokeWidth="3" />
      <rect x="640" y="158" width="120" height="10" rx="3" fill="#a8743f" />
      <g transform="translate(400 46)" opacity="0.9">
        <circle r="26" fill="#d4a24c" />
        <path d="M0 -14 V14 M-14 -6 H14 M-14 -6 L-20 6 H-8 Z M14 -6 L8 6 H20 Z" stroke="#3a1b22" strokeWidth="2.4" fill="none" strokeLinejoin="round" />
        <circle cx="0" cy="-16" r="3" fill="#3a1b22" />
      </g>
      <rect x="0" y="250" width="800" height="170" fill="url(#wood)" />
      <g stroke="#3a2014" strokeWidth="2" fill="none" opacity="0.6">
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={i * 100 + 12} y="266" width="76" height="90" rx="4" />
        ))}
      </g>
      <rect x="0" y="388" width="800" height="32" fill="#2c180f" />
      {spot[2] > 0 && <ellipse className="spotlight" cx={spot[0]} cy={spot[1]} rx={spot[2] * 1.3} ry={spot[2]} fill="url(#spot)" />}
      <rect x="350" y="72" width="100" height="120" rx="14" fill="#7a1d30" stroke="#d4a24c" strokeWidth="3" />
      <Judge x={400} y={146} mood={judgeMood} />
      <rect x="282" y="186" width="236" height="96" rx="6" fill="url(#wood)" stroke="#d4a24c" strokeWidth="3" />
      <rect x="300" y="202" width="200" height="12" fill="#d4a24c" opacity="0.5" />
      <g transform="translate(470 178) rotate(-20)">
        <rect x="-4" y="-2" width="8" height="26" rx="3" fill="#6b3a1f" />
        <rect x="-16" y="-12" width="32" height="14" rx="5" fill="#8a4c26" stroke="#4a2814" strokeWidth="1.5" />
      </g>
      <text x="400" y="252" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize="18" fontWeight="700" fill="#f4e9d8" opacity="0.85">
        THE HONOURABLE COURT OF CATS
      </text>
      <g>
        {Array.from({ length: 6 }, (_, i) => (
          <Pigeon key={i} x={48 + i * 37} y={232} scale={0.78} mood={juryMood} delay={i * 0.17} flip={i % 2 === 1} />
        ))}
      </g>
      <rect x="18" y="246" width="238" height="64" rx="6" fill="#5b3420" stroke="#d4a24c" strokeWidth="2.5" />
      <text x="137" y="284" textAnchor="middle" fontFamily="Nunito, sans-serif" fontSize="15" fontWeight="800" fill="#f4e9d8" opacity="0.8">
        JURY
      </text>
      <Pigeon x={296} y={302} scale={1.25} tie mood={sympathy >= 65 ? 'angry' : 'neutral'} />
      <path d="M262 326 H330 L322 392 H270 Z" fill="#5b3420" stroke="#d4a24c" strokeWidth="2.5" />
      {stage === 2 && (
        <g className="pop-in">
          <text x="500" y="300" textAnchor="middle" fontSize="44">
            {witness}
          </text>
          <path d="M468 306 H532 L528 384 H472 Z" fill="#5b3420" stroke="#d4a24c" strokeWidth="2.5" />
        </g>
      )}
      {stage === 3 && <TwistProp id={twistId} />}
      <CatAvatar cat={cat} mood={catMood} x={578} y={148} size={150} />
      <rect x="560" y="290" width="186" height="98" rx="6" fill="url(#wood)" stroke="#d4a24c" strokeWidth="3" />
      <text x="653" y="345" textAnchor="middle" fontFamily="Nunito, sans-serif" fontSize="14" fontWeight="800" fill="#f4e9d8" opacity="0.8">
        DEFENDANT
      </text>
      {thinking && (
        <g className="think">
          <circle cx="600" cy="150" r="6" fill="#efe6ff" />
          <circle cx="586" cy="130" r="9" fill="#efe6ff" />
          <path d="M520 112 q-14 -30 18 -36 q10 -24 38 -12 q26 -12 34 14 q26 6 12 32 q-6 18 -36 12 q-20 14 -40 0 q-28 6 -26 -10 Z" fill="#efe6ff" stroke="#9b7bff" strokeWidth="2.5" />
          <text x="566" y="104" textAnchor="middle" fontSize="28">
            🌀
          </text>
        </g>
      )}
    </svg>
  )
}
