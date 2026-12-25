import { Link } from 'react-router-dom'
import { profile } from '../data'

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link to="/" className="brand">{profile.shortName}</Link>
        <nav aria-label="Main">
          <Link to="/#projects">Projects</Link>
          <Link to="/#experience">Experience</Link>
          <Link to="/#about">About</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  )
}