import Navbar from '../../components/Navbar/Navbar'
import ImageSlot from '../../components/ImageSlot/ImageSlot'
import SocialLinks from '../../components/SocialLinks/SocialLink'
import { profile } from '../../data/profile'
import './Hero.css'

export default function Hero() {
  const [first, second] = profile.nameLines

  return (
    <section className="hero" id="top">
      <Navbar />

      <div className="hero__portrait">
        <ImageSlot
          src={profile.heroImage}
          alt={`Portrait of ${profile.brand}`}
          hint="Your photo: public/hero.png"
        />
      </div>

      <SocialLinks className="hero__socials" />

      <div className="hero__badge" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <path id="badge-ring" d="M60 14a46 46 0 1 1-0.1 0" fill="none" />
          <text>
            <textPath href="#badge-ring" textLength="286">
              {profile.role} · based in {profile.location} ·
            </textPath>
          </text>
        </svg>
        <span>&lt;/&gt;</span>
      </div>

      <div className="hero__text">
        <p className="hero__intro">{profile.intro}</p>
        <h1 className="hero__name">
          <span className="hero__line">
            <span className="hero__mark" aria-hidden="true">&lt;/&gt;</span>
            {first}
          </span>{' '}
          <span className="hero__line">{second}</span>
        </h1>
      </div>
    </section>
  )
}
