import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle title="Projects" subtitle="Selected work you can open and try." />
        <div className="grid projects__grid">
          {projects.map((p) => (
            <article className="card project" key={p.title}>
              <img src={p.image} alt={`${p.title} preview`} loading="lazy" />
              <div className="project__body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="project__links">
                  <Button href={p.demo} size="sm" icon={<ExternalLink size={16} />}>Live demo</Button>
                  <Button href={p.github} size="sm" variant="outline" icon={<FaGithub size={16} />}>GitHub</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
