import { useEffect } from 'react'
import { NavLink, Route, Routes, useLocation, Link } from 'react-router-dom'
import { useGame } from './game/store'
import { localeList } from './i18n'
import { canSpeak } from './game/speech'
import Home from './pages/Home'
import Create from './pages/Create'
import Trial from './pages/Trial'
import Verdict from './pages/Verdict'
import Archive from './pages/Archive'
import HowTo from './pages/HowTo'
import NotFound from './pages/NotFound'

function LangSwitch() {
  const { state, dispatch, play } = useGame()
  return (
    <div className="lang" role="group" aria-label="Language">
      {localeList.map((l) => (
        <button
          key={l.code}
          className={state.lang === l.code ? 'active' : ''}
          onClick={() => {
            play('select')
            dispatch({ type: 'SET_LANG', lang: l.code })
          }}
          title={l.label}
          aria-pressed={state.lang === l.code}
        >
          {l.short}
        </button>
      ))}
    </div>
  )
}

function Header() {
  const { state, dispatch, L } = useGame()
  const u = L.ui
  const inTrial = state.game && state.game.phase !== 'done'
  return (
    <header className="header">
      <Link to="/" className="logo">
        <span className="logo-mark">⚖️</span>
        <span>
          Purr<b>jury</b>
        </span>
      </Link>
      <nav className="nav">
        <NavLink to="/" end>{u.navHome}</NavLink>
        <NavLink to={inTrial ? '/trial' : '/new'}>{inTrial ? u.navResume : u.navNew}</NavLink>
        <NavLink to="/archive">{u.navArchive}</NavLink>
        <NavLink to="/how">{u.navHow}</NavLink>
      </nav>
      <LangSwitch />
      <button className={`mute music ${state.music ? '' : 'off'}`} onClick={() => dispatch({ type: 'TOGGLE_MUSIC' })} aria-label={state.music ? u.musicOn : u.musicOff} title={state.music ? u.musicOn : u.musicOff} aria-pressed={state.music}>
        🎵
      </button>
      {canSpeak() && (
        <button className={`mute voice ${state.voice ? '' : 'off'}`} onClick={() => dispatch({ type: 'TOGGLE_VOICE' })} aria-label={state.voice ? u.voiceOn : u.voiceOff} title={state.voice ? u.voiceOn : u.voiceOff} aria-pressed={state.voice}>
          🗣️
        </button>
      )}
      <button className="mute" onClick={() => dispatch({ type: 'TOGGLE_MUTE' })} aria-label={state.muted ? u.unmute : u.mute}>
        {state.muted ? '🔇' : '🔊'}
      </button>
    </header>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const { L } = useGame()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="app">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<Create />} />
          <Route path="/trial" element={<Trial />} />
          <Route path="/verdict" element={<Verdict />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/how" element={<HowTo />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">{L.ui.footer}</footer>
    </div>
  )
}
