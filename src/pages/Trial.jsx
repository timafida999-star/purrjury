import { useCallback, useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useGame } from '../game/store'
import Courtroom from '../components/Courtroom'
import ThoughtTree from '../components/ThoughtTree'
import Typewriter from '../components/Typewriter'
import StatBars from '../components/StatBars'
import Stamp from '../components/Stamp'
import { tagColors } from '../game/content'
import { buildStage, currentLine, getCrime, getPersonality, MAX_THOUGHTS, moodFor, nextThoughtId, STAGE_COUNT, thoughtText } from '../game/engine'
import { stopSpeech } from '../game/speech'
import { fill } from '../i18n'

const stampTone = { logic: 'blue', drama: 'pink', chaos: 'red', lazy: 'grey', cute: 'pink', brain: 'purple' }

export default function Trial() {
  const { state, dispatch, play, say, L } = useGame()
  const u = L.ui
  const navigate = useNavigate()
  const [tab, setTab] = useState('court')
  const [doneKey, setDoneKey] = useState(null)
  const g = state.game
  const lineKey = g ? `${g.id}-${g.stage}-${g.phase}-${state.lang}` : 'none'
  const finishLine = useCallback(() => setDoneKey(lineKey), [lineKey])
  const line = currentLine(g, L)
  const lineText = line?.text
  const lineSpeaker = line?.speaker

  useEffect(() => {
    if (!lineText) return
    say(lineText, lineSpeaker)
    return () => stopSpeech()
  }, [lineKey, lineText, lineSpeaker, say])

  if (!g) return <Navigate to="/new" replace />
  if (g.phase === 'done') return <Navigate to="/verdict" replace />

  const stage = buildStage(g, L)
  const rec = g.history[g.stage]
  const crime = getCrime(g.crimeId, L)
  const persona = getPersonality(g.cat.personality, L)
  const lineDone = doneKey === lineKey
  const judgeMood = g.stats.p <= 30 ? 'angry' : g.stats.p >= 70 ? 'pleased' : 'neutral'
  const thinking = g.phase === 'prompt' && rec.thoughts.length > 0
  const isLast = g.forced || g.stage >= STAGE_COUNT - 1
  const deltas = g.phase === 'reply' ? (g.interrupted ? g.thoughtDeltas : rec.deltas) : g.thoughtDeltas
  const deltaKey = `${g.stage}-${g.phase}-${rec.thoughts.length}`
  const chosenTag = rec.chosen === 'galaxy' ? 'brain' : rec.chosen
  const stamp =
    g.phase === 'reply'
      ? g.interrupted
        ? { text: L.stamps.order, tone: 'red', key: `i${g.stage}` }
        : { text: L.stamps[chosenTag], tone: stampTone[chosenTag], key: `c${g.stage}` }
      : rec.thoughts.length
        ? { text: L.stamps.think, tone: 'purple', key: `t${g.stage}${rec.thoughts.length}` }
        : null
  const shake = g.phase === 'reply' && (chosenTag === 'chaos' || g.interrupted)

  const choose = (key, tag) => {
    dispatch({ type: 'CHOOSE', key })
    play(tag === 'cute' || tag === 'drama' ? 'meow' : tag === 'brain' ? 'thought' : 'select')
  }

  const overthink = () => {
    dispatch({ type: 'OVERTHINK', text: nextThoughtId(g, L) })
    play('thought')
  }

  const next = () => {
    play('gavel')
    dispatch({ type: 'NEXT', lang: state.lang })
    if (isLast) navigate('/verdict')
  }

  const abandon = () => {
    if (window.confirm(u.abandonConfirm)) {
      dispatch({ type: 'ABANDON' })
      navigate('/')
    }
  }

  return (
    <div className="trial">
      <div className="trial-top">
        <div>
          <span className="kicker">
            {u.caseLabel} {g.caseNo} · {crime.icon} {crime.title}
          </span>
          <h2>
            {fill(u.versus, { name: g.cat.name })} <small>{persona.icon} {persona.name}</small>
          </h2>
        </div>
        <ol className="progress" aria-label={u.progress}>
          {L.stages.map((t, i) => (
            <li key={t} className={i < g.stage ? 'done' : i === g.stage ? 'now' : ''}>
              <span>{i + 1}</span>
              <em>{t}</em>
            </li>
          ))}
        </ol>
      </div>

      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'court'} className={tab === 'court' ? 'active' : ''} onClick={() => setTab('court')}>{u.tabCourt}</button>
        <button role="tab" aria-selected={tab === 'tree'} className={tab === 'tree' ? 'active' : ''} onClick={() => setTab('tree')}>{u.tabTree}</button>
      </div>

      <div className="trial-grid">
        <section className={`court-col ${tab === 'court' ? 'show' : ''}`}>
          <div className={`scene ${shake ? 'shake' : ''}`} key={shake ? `s${g.stage}` : 'scene'}>
            {stamp && <Stamp key={stamp.key} text={stamp.text} tone={stamp.tone} />}
            <Courtroom
              cat={g.cat}
              catMood={moodFor(g)}
              judgeMood={judgeMood}
              sympathy={g.stats.s}
              speaker={line.speaker}
              stage={g.stage}
              twistId={g.twistId}
              witness={crime.emoji}
              thinking={thinking}
              labels={u}
            />
          </div>

          <StatBars stats={g.stats} deltas={deltas} deltaKey={deltaKey} />

          <div className={`dialogue speaker-${line.speaker}`}>
            <div className="nameplate">{line.name}</div>
            <Typewriter key={lineKey} text={line.text} onDone={finishLine} />
          </div>

          {rec.thoughts.length > 0 && g.phase === 'prompt' && (
            <div className="spiral">
              {rec.thoughts.map((t, i) => (
                <div key={t} className="thought" style={{ marginLeft: `${i * 18}px` }}>
                  <span>💭</span> {thoughtText(t, g, L)}
                </div>
              ))}
            </div>
          )}

          {g.phase === 'prompt' && lineDone && (
            <div className="choices">
              {stage.options.map((o) => (
                <button key={o.key} className={`choice ${o.key === 'galaxy' ? 'choice-galaxy' : ''}`} onClick={() => choose(o.key, o.tag)} style={{ '--tag': tagColors[o.tag] }}>
                  <span className="choice-tag">
                    {L.tags[o.tag]}
                    {o.tag === persona.tag && ' ★'}
                  </span>
                  <span className="choice-text">{o.text}</span>
                </button>
              ))}
              <button className="overthink" onClick={overthink} disabled={rec.thoughts.length >= MAX_THOUGHTS}>
                {rec.thoughts.length >= MAX_THOUGHTS ? (
                  u.galaxyUnlocked
                ) : (
                  <>
                    {u.overthink} ({rec.thoughts.length}/{MAX_THOUGHTS}) <small>{u.overthinkCost}</small>
                  </>
                )}
              </button>
            </div>
          )}

          {g.phase === 'reply' && lineDone && (
            <div className="reply-actions">
              {rec.inCharacter && !g.interrupted && <p className="in-character">{fill(u.inCharacter, { persona: persona.name })}</p>}
              {g.forced && <p className="forced">{u.forced}</p>}
              <button className="btn btn-gold" onClick={next}>
                {isLast ? u.toVerdict : fill(u.continueTo, { stage: L.stages[g.stage + 1] })}
              </button>
            </div>
          )}

          <button className="link-btn" onClick={abandon}>{u.abandon}</button>
        </section>

        <aside className={`tree-col ${tab === 'tree' ? 'show' : ''}`}>
          <ThoughtTree game={g} />
        </aside>
      </div>
    </div>
  )
}
