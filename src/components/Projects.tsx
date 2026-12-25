import { Link } from 'react-router-dom'
import { projects } from '../data'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Reveal><h2>Projects</h2></Reveal>
        <ul className="cards">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 100}>
                <Link to={`/projects/${p.slug}`} className="card">
                  <div className="card-top">{String(i + 1).padStart(2, '0')}</div>
                  <div className="card-body">
                    <h3>{p.title}</h3>
                    <p>{p.tagline}</p>
                    <ul className="tags">
                      {p.stack.map((s) => <li key={s}>{s}</li>)}
                    </ul>
                    <span className="card-cta">View project</span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}