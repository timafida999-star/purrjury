import { statMeta } from '../game/engine'

export default function StatBars({ stats, deltas, deltaKey }) {
  return (
    <div className="stats">
      {Object.entries(statMeta).map(([k, m]) => {
        const v = stats[k]
        const d = deltas?.[k]
        const danger = (k === 'p' && v <= 20) || (k === 'c' && v >= 80)
        return (
          <div key={k} className={`stat ${danger ? 'stat-danger' : ''}`}>
            <div className="stat-top">
              <span>
                {m.icon} {m.short}
              </span>
              <b>{v}</b>
              {d ? (
                <em key={`${deltaKey}-${k}`} className={`delta ${d > 0 ? 'up' : 'down'}`}>
                  {d > 0 ? `+${d}` : d}
                </em>
              ) : null}
            </div>
            <div className="bar">
              <i style={{ width: `${v}%`, background: m.color }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
