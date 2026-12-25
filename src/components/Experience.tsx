import { certifications, education, internships } from '../data'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <Reveal><h2>Education and experience</h2></Reveal>

        <Reveal from="left">
          <div className="edu">
            <div>
              <p className="edu-school">{education.school} · {education.date}</p>
              <h3>{education.course}</h3>
            </div>
            <p className="edu-result">{education.result}</p>
          </div>
        </Reveal>

        <ol className="timeline">
          {internships.map((i, n) => (
            <li key={i.place}>
              <Reveal delay={n * 100} from="right">
                <p className="timeline-date">{i.period}</p>
                <h3>{i.place}</h3>
                <p className="muted">{i.role}, {i.city}</p>
                <p>{i.note}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <h3 className="sub">Certification</h3>
          <ul className="certs">
            {certifications.map((c) => (
              <li key={c.title}>
                <a href={c.link} target="_blank" rel="noreferrer">{c.title}</a>
                <span className="muted"> · {c.issuer}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}