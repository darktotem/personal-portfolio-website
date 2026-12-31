import ImageSlot from '../../components/ImageSlot/ImageSlot'
import ArrowButton from '../../components/ArrowButton/ArrowButton'
import { profile } from '../../data/profile'
import './About.css'

export default function About() {
  return (
    <section className="about" id="about">
      <h2 className="about__title">About me</h2>

      <article className="about__who">
        <h3>Who I am</h3>
        <p>A frontend developer in Nairobi, studying software engineering at Moringa School.</p>
      </article>

      <article className="about__what">
        <h3>What I build</h3>
        <p>E-commerce, fintech, supply chain and point of sale apps: software people use to buy, pay and keep count.</p>
      </article>

      <div className="about__image">
        <ImageSlot
          src={profile.aboutImage}
          alt={`${profile.brand} at work`}
          hint="Second photo: public/about.jpg"
        />
      </div>

      <article className="about__how">
        <h3>How I work</h3>
        <p>I start with what the person on the screen needs to do, then build typed, reusable components around it.</p>
        <ArrowButton label="Get in touch" href="#contact" tone="maroon" />
      </article>
    </section>
  )
}
