import { personalInfo } from '../data/personalInfo'
import { navLinks } from './Navbar'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <a href="#home" className="logo">{personalInfo.logo}<span>.</span></a>
          <nav className="footer__links" aria-label="Footer">
            {navLinks.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <SocialLinks />
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
