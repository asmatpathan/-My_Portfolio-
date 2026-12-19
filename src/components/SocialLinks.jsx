import { FaGithub, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import { personalInfo } from '../data/personalInfo'

// Reused by Hero, Contact and Footer.
export default function SocialLinks() {
  const { github, linkedin, twitter } = personalInfo.socials
  const items = [
    { href: github, label: 'GitHub', Icon: FaGithub },
    { href: linkedin, label: 'LinkedIn', Icon: FaLinkedinIn },
    { href: twitter, label: 'Twitter', Icon: FaTwitter },
  ]
  return (
    <div className="socials">
      {items.map(({ href, label, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={18} /></a>
      ))}
    </div>
  )
}
