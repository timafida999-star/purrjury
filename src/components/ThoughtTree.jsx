import { useEffect, useMemo, useRef, useState } from 'react'
import { buildStage, getEnding, thoughtText } from '../game/engine'
import { tagColors } from '../game/content'
import { useGame } from '../game/store'
import CatAvatar from './CatAvatar'

const W = 360
const TRUNK = 180
const BLOCK = 210
const TOP = 110
const LEAF_SLOTS = [
  [116, 34],
  [62, 64],
  [108, 98],
  [46, 128],
  [96, 158],
  [252, 168],
]
const THOUGHT_SLOTS = [
  [246, 30],
  [296, 70],
  [326, 118],
]

const short = (t, n = 18) => {
  const clean = t.replace(/["*]/g, '')
  return clean.length > n ? `${clean.slice(0, n - 1).replace(/[\s.,]+$/, "")}…` : clean
}

function buildTree(game, L) {
  const u = L.ui
  const nodes = []
  const links = []
  let lastY = 50
  const stagesShown = game.history.length

  for (let i = 0; i < stagesShown; i++) {
    const stage = buildStage(game, L, i)
    const rec = game.history[i]
    const y = TOP + i * BLOCK
    links.push({ id: `tr${i}`, d: `M${TRUNK} ${lastY} L${TRUNK} ${y}`, kind: 'trunk' })
    nodes.push({ id: `e${i}`, kind: 'event', x: TRUNK, y, r: 14, label: `${['I', 'II', 'III', 'IV', 'V'][i]}`, title: `${L.stages[i]} — ${stage.speakerName}`, text: stage.text })

    const pending = !rec.chosen
    const leaves = stage.options.filter((o) => o.key !== rec.chosen)
    leaves.forEach((o, k) => {
      const slot = o.key === 'galaxy' ? LEAF_SLOTS[5] : LEAF_SLOTS[k % 5]
      const lx = slot[0]
      const ly = y + slot[1]
      const cx = o.key === 'galaxy' ? (TRUNK + lx) / 2 : lx + 34
      links.push({ id: `l${i}${o.key}`, d: `M${TRUNK} ${y} Q${cx} ${y + 4} ${lx} ${ly}`, kind: pending ? 'pending' : 'leaf', color: tagColors[o.tag] })
      nodes.push({
        id: `o${i}${o.key}`,
        kind: pending ? 'pending' : 'leaf',
        x: lx,
        y: ly,
        r: o.key === 'galaxy' ? 9 : 7,
        color: tagColors[o.tag],
        star: o.key === 'galaxy',
        title: `${pending ? u.possible : u.notTaken} · ${L.tags[o.tag]}`,
        text: o.text,
      })
    })

    rec.thoughts.forEach((t, k) => {
      const [tx, ty] = THOUGHT_SLOTS[k]
      const [px, py] = k === 0 ? [TRUNK, y] : [THOUGHT_SLOTS[k - 1][0], y + THOUGHT_SLOTS[k - 1][1]]
      links.push({ id: `lt${i}${k}`, d: `M${px} ${py} Q${(px + tx) / 2 + 18} ${(py + y + ty) / 2 - 16} ${tx} ${y + ty}`, kind: 'thought' })
      nodes.push({ id: `t${i}${k}`, kind: 'thought', x: tx, y: y + ty, r: 11, label: String(k + 1), title: u.overthought.replace('{n}', k + 1), text: thoughtText(t, game, L) })
    })

    if (rec.chosen) {
      const opt = stage.options.find((o) => o.key === rec.chosen)
      const cy = y + 110
      links.push({ id: `tc${i}`, d: `M${TRUNK} ${y} L${TRUNK} ${cy}`, kind: 'trunk' })
      nodes.push({
        id: `c${i}`,
        kind: 'chosen',
        x: TRUNK,
        y: cy,
        r: 12,
        color: tagColors[opt.tag],
        star: opt.key === 'galaxy',
        caption: short(opt.text),
        title: `${u.chosen} · ${L.tags[opt.tag]}${rec.inCharacter ? ` · ${u.inCharShort}` : ''}`,
        text: `${opt.text}\n\n${opt.reply.name}: ${opt.reply.text}`,
      })
      lastY = cy
    } else {
      lastY = y
    }
  }

  let height = lastY + 70
  if (game.phase === 'done' && game.endingId) {
    const ending = getEnding(game.endingId, L)
    const vy = lastY + 90
    links.push({ id: 'tv', d: `M${TRUNK} ${lastY} L${TRUNK} ${vy}`, kind: 'trunk' })
    nodes.push({ id: 'verdict', kind: 'verdict', x: TRUNK, y: vy, r: 22, label: ending.icon, title: u.verdictNode, text: `${ending.title}. ${ending.sentence}` })
    height = vy + 70
  }
  return { nodes, links, height }
}

export default function ThoughtTree({ game, autoScroll = true }) {
  const { L } = useGame()
  const { nodes, links, height } = useMemo(() => buildTree(game, L), [game, L])
  const [selected, setSelected] = useState(null)
  const scroller = useRef(null)
  const active = nodes.find((n) => n.id === selected)

  useEffect(() => {
    if (autoScroll && scroller.current) {
      scroller.current.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
    }
  }, [nodes.length, autoScroll])

  return (
    <div className="tree">
      <div className="tree-head">
        <h3>{L.ui.treeTitle}</h3>
        <div className="tree-legend">
          <span><i className="lg lg-chosen" />{L.ui.legendChosen}</span>
          <span><i className="lg lg-leaf" />{L.ui.legendLeaf}</span>
          <span><i className="lg lg-thought" />{L.ui.legendThought}</span>
        </div>
      </div>
      <div className="tree-scroll" ref={scroller}>
        <svg viewBox={`0 0 ${W} ${height}`} width="100%" style={{ minHeight: height * 0.6 }}>
          <defs>
            <radialGradient id="tree-glow">
              <stop offset="0" stopColor="#ffd23f" stopOpacity="0.6" />
              <stop offset="1" stopColor="#ffd23f" stopOpacity="0" />
            </radialGradient>
          </defs>
          {links.map((l) => (
            <path key={l.id} d={l.d} className={`link link-${l.kind}`} stroke={l.kind === 'leaf' || l.kind === 'pending' ? l.color : undefined} />
          ))}
          <g>
            <circle cx={TRUNK} cy={50} r="30" fill="#15121e" stroke="#ffd23f" strokeWidth="3" />
            <CatAvatar cat={game.cat} mood="neutral" size={50} x={TRUNK - 25} y={24} animated={false} />
          </g>
          {nodes.map((n) => (
            <g
              key={n.id}
              className={`node node-${n.kind} ${selected === n.id ? 'node-selected' : ''}`}
              transform={`translate(${n.x} ${n.y})`}
              onClick={() => setSelected(n.id === selected ? null : n.id)}
              tabIndex={0}
              role="button"
              aria-label={n.title}
              onKeyDown={(e) => e.key === 'Enter' && setSelected(n.id)}
            >
              <g className="node-inner">
                {(n.kind === 'chosen' || n.kind === 'verdict') && <circle r={n.r * 2} fill="url(#tree-glow)" />}
                {n.star ? (
                  <path d={`M0 ${-n.r * 1.3} L${n.r * 0.4} ${-n.r * 0.4} L${n.r * 1.3} ${-n.r * 0.3} L${n.r * 0.6} ${n.r * 0.3} L${n.r * 0.8} ${n.r * 1.2} L0 ${n.r * 0.7} L${-n.r * 0.8} ${n.r * 1.2} L${-n.r * 0.6} ${n.r * 0.3} L${-n.r * 1.3} ${-n.r * 0.3} L${-n.r * 0.4} ${-n.r * 0.4} Z`} fill="#9b7bff" stroke="#efe6ff" strokeWidth="1.5" />
                ) : (
                  <circle r={n.r} fill={n.kind === 'event' ? '#15121e' : n.kind === 'thought' ? '#efe6ff' : n.kind === 'verdict' ? '#ffd23f' : n.color} stroke={n.kind === 'chosen' ? '#ffd23f' : n.kind === 'event' ? '#ffd23f' : n.kind === 'thought' ? '#9b7bff' : '#15121e'} strokeWidth={n.kind === 'chosen' ? 3.5 : 2} />
                )}
                {n.label && (
                  <text textAnchor="middle" dy={n.kind === 'verdict' ? 7 : 4} fontSize={n.kind === 'verdict' ? 20 : n.kind === 'event' ? 10 : 11} fontWeight="800" fill={n.kind === 'thought' ? '#5b3fc9' : '#f4e9d8'}>
                    {n.label}
                  </text>
                )}
              </g>
              {n.caption && (
                <text x={n.r + 8} y="4" fontSize="10.5" className="node-caption">
                  {n.caption}
                </text>
              )}
              {n.kind === 'event' && (
                <text x={-n.r - 8} y="4" textAnchor="end" fontSize="11" className="node-caption node-stage">
                  {n.title.split(' — ')[0]}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
      <div className={`tree-detail ${active ? 'open' : ''}`}>
        {active ? (
          <>
            <strong>{active.title}</strong>
            <p>{active.text}</p>
          </>
        ) : (
          <p className="muted">{L.ui.treeHint}</p>
        )}
      </div>
    </div>
  )
}
