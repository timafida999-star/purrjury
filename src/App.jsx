import { useEffect } from 'react'
import { NavLink, Route, Routes, useLocation, Link } from 'react-router-dom'
import { useGame } from './game/store'
import Home from './pages/Home'
import Create from './pages/Create'
import Trial from './pages/Trial'
import Verdict from './pages/Verdict'
import Archive from './pages/Archive'
import HowTo from './pages/HowTo'
import NotFound from './pages/NotFound'

function Header() {
  const { state, dispatch } = useGame()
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
        <NavLink to="/" end>Home</NavLink>
        <NavLink to={inTrial ? '/trial' : '/new'}>{inTrial ? 'Resume' : 'New case'}</NavLink>
        <NavLink to="/archive">Archive</NavLink>
        <NavLink to="/how">How to play</NavLink>
      </nav>
      <button className="mute" onClick={() => dispatch({ type: 'TOGGLE_MUTE' })} aria-label={state.muted ? 'Unmute sounds' : 'Mute sounds'}>
        {state.muted ? '🔇' : '🔊'}
      </button>
    </header>
  )
}

export default function App() {
  const { pathname } = useLocation()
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
      <footer className="footer">Purrjury · No cats were harmed. Several mugs were.</footer>
    </div>
  )
}
