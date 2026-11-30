import { Link } from 'react-router-dom'
import { useGame } from '../game/store'
import CatAvatar from '../components/CatAvatar'

export default function NotFound() {
  const { L } = useGame()
  return (
    <div className="notfound">
      <CatAvatar cat={{ name: 'Suspect', coat: 'black', pattern: 'tuxedo', eyes: 'amber', accessory: 'monocle' }} mood="smug" size={200} />
      <h1>404</h1>
      <p>{L.ui.notFound}</p>
      <Link to="/" className="btn btn-gold">{L.ui.backHome}</Link>
    </div>
  )
}
