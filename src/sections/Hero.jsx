import { Download, Mail } from 'lucide-react'
import Button from '../components/Button'
import SocialLinks from '../components/SocialLinks'
import { personalInfo as p } from '../data/personalInfo'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div>
          <p className="hero__greeting">{p.heroIntro}</p>
          <h1>{p.name}</h1>
          <p className="hero__title">{p.title}</p>
          <p className="hero__text">{p.heroDescription}</p>
          <div className="hero__actions">
            <Button href={p.resumeFile} download icon={<Download size={18} />}>Download CV</Button>
            <Button href="#contact" variant="outline" icon={<Mail size={18} />}>Contact me</Button>
          </div>
          <SocialLinks />
        </div>
        <div className="hero__photo"><img src={p.profileImage} alt={`Portrait of ${p.name}`} /></div>
      </div>
    </section>
  )
}
