import { Link, useParams } from 'react-router-dom'
import { projects } from '../data'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <div className="wrap page-missing">
        <h1>Project not found</h1>
        <p><Link to="/#projects">Back to projects</Link></p>
      </div>
    )
  }

  return (
    <article>
      <header className="project-head" style={{ background: project.color }}>
        <div className="wrap">
          <Link to="/#projects" className="back">Back to projects</Link>
          <h1>{project.title}</h1>
          <p>{project.tagline}</p>
        </div>
      </header>

      <div className="wrap project-body">
        <div className="project-text">
          {project.summary.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
        <aside className="project-side">
          <h2>Built with</h2>
          <ul className="tags">
            {project.stack.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <div className="project-links">
            {project.repo ? (
              <a className="button" href={project.repo}>View code</a>
            ) : (
              <span className="muted">Code coming soon</span>
            )}
            {project.live && (
              <a className="button button-light" href={project.live}>Open live site</a>
            )}
          </div>
        </aside>
      </div>

      {project.screenshots.length > 0 && (
        <div className="wrap shots">
          {project.screenshots.map((src, i) => (
            <img key={src} src={src} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" />
          ))}
        </div>
      )}
    </article>
  )
}