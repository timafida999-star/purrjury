import { Link } from 'react-router-dom'
import CatAvatar from '../components/CatAvatar'

export default function NotFound() {
  return (
    <div className="notfound">
      <CatAvatar cat={{ name: 'Suspect', coat: 'black', pattern: 'tuxedo', eyes: 'amber', accessory: 'monocle' }} mood="smug" size={200} />
      <h1>404</h1>
      <p>This case file was knocked off the table. Nobody saw who did it.</p>
      <Link to="/" className="btn btn-gold">Back to the courthouse</Link>
    </div>
  )
}
