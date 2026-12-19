import { Globe, Code2, PenTool, Wrench } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { services } from '../data/services'

// To use a new icon, import it from lucide-react and add it here.
const iconMap = { globe: Globe, code: Code2, pen: PenTool, wrench: Wrench }

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionTitle title="Services" subtitle="What I can build or fix for you." />
        <div className="grid services__grid">
          {services.map(({ icon, title, text }) => {
            const Icon = iconMap[icon] || Code2
            return (
              <article className="card service" key={title}>
                <div className="service__icon"><Icon size={24} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
