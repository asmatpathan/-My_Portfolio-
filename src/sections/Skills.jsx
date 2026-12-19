import { useEffect, useRef, useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import { skills } from '../data/skills'

export default function Skills() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  // Fill the bars once, when the section scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold: 0.25 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="section section--alt" ref={ref}>
      <div className="container">
        <SectionTitle title="Skills" subtitle="Languages and tools I use most." />
        <div className="grid skills__grid">
          {skills.map(({ name, level }) => (
            <div className="card" key={name}>
              <div className="skill__head"><span>{name}</span><span>{level}%</span></div>
              <div className="skill__bar" role="progressbar" aria-valuenow={level} aria-valuemin="0" aria-valuemax="100" aria-label={name}>
                <div className="skill__fill" style={{ width: visible ? `${level}%` : 0 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
