import ArrowButton from '../../components/ArrowButton/ArrowButton'
import SocialLinks from '../../components/SocialLinks/SocialLink'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__panel">
        <p className="footer__title">Let's bring your<br />ideas to life</p>
        <ArrowButton label="Reach Out" href="#contact" />

        <div className="footer__columns">
          <nav aria-label="Footer">
            <a href="#top">Home</a>
            <a href="#about">About me</a>
            <a href="#work">My work</a>
            <a href="#stack">Tech stack</a>
          </nav>
          <ul>
            {projects.map((p) => <li key={p.id}>{p.title}</li>)}
          </ul>
          <SocialLinks className="footer__socials" />
        </div>

        <p className="footer__legal">© {new Date().getFullYear()} {profile.brand}. All rights reserved.</p>
      </div>
    </footer>
  )
}
