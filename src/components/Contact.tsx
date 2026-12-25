import { profile } from '../data'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <Reveal>
          <h2>Let's work together</h2>
          <p>Open to junior roles and new projects. Email is the fastest way to reach me.</p>
          <a className="big-link" href={`mailto:${profile.email}`}>{profile.email}</a>
          <p className="social">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}