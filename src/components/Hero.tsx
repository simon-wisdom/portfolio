import { Link } from 'react-router-dom'
import { education, internships, profile, projects } from '../data'

export default function Hero() {
  const stats = [
    { value: String(projects.length), label: 'Projects online' },
    { value: String(internships.length), label: 'Internships' },
    { value: '2:1', label: education.result },
  ]

  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div>
          <p className="pill">Open to work</p>
          <h1>
            Hi, I'm <span>Simon-Wisdom</span> Ogar.
          </h1>
          <p className="hero-headline">{profile.headline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <Link className="button" to="/#projects">See my projects</Link>
            <Link className="button button-ghost" to="/#contact">Get in touch</Link>
          </div>
        </div>
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}