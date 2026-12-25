import { skills } from '../data'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="section band">
      <div className="wrap">
        <Reveal>
          <h2>About me</h2>
          <p className="about-text">
            I graduated in Software Engineering from Topfaith University with a Second Class
            Upper. I build mobile apps with Flutter and web apps with React, and I pick up new
            tools quickly.
          </p>
        </Reveal>
        <div className="skill-grid">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={i * 100}>
              <div className="skill">
                <h3>{s.group}</h3>
                <ul className="chips">
                  {s.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}