import SectionTitle from '../components/SectionTitle'
import { personalInfo } from '../data/personalInfo'

export default function About() {
  const { about } = personalInfo
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <SectionTitle title="About me" />
        <div className="about__grid">
          <div>
            <p>{about.intro}</p>
            <div className="stats">
              {about.stats.map((s) => (
                <div className="stat" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
              ))}
            </div>
          </div>
          <div>
            <div className="about__block"><h3>Background</h3><p>{about.background}</p></div>
            <div className="about__block"><h3>Career goals</h3><p>{about.goals}</p></div>
            <div className="about__block"><h3>Education</h3><p>{personalInfo.education[0].title}, {personalInfo.education[0].place}</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}
