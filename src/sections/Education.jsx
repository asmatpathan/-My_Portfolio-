import SectionTitle from '../components/SectionTitle'
import { personalInfo } from '../data/personalInfo'

function Timeline({ title, items }) {
  return (
    <div className="edu__col">
      <h3>{title}</h3>
      <ul className="timeline">
        {items.map((i) => (
          <li key={i.title}>
            <time>{i.year}</time>
            <h4>{i.title}</h4>
            <p className="place">{i.place}</p>
            {i.text && <p className="text">{i.text}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Education() {
  const { education, certifications, experience } = personalInfo
  return (
    <section id="education" className="section section--alt">
      <div className="container">
        <SectionTitle title="Education & experience" />
        <div className="grid edu__grid">
          <Timeline title="Education" items={education} />
          <Timeline title="Certifications" items={certifications} />
          <Timeline title="Experience" items={experience} />
        </div>
      </div>
    </section>
  )
}
