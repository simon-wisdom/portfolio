const items = [
  'Flutter', 'React', 'Python', 'Dart', 'JavaScript', 'TypeScript',
  'MySQL', 'SQLite', 'Figma', 'Git', 'GitHub',
]

export default function Marquee() {
  const list = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <ul className="marquee-track">
        {list.map((t, i) => <li key={i}>{t}</li>)}
      </ul>
    </div>
  )
}