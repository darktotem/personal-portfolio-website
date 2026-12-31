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
        <p>A Tech and Finance Enthusiast, and professionally a full-stack web developer in Nairobi Kenya, aiming to change the world through philanthropy, mentorship and leadership while solving business problems through technology.</p>
      </article>

      <article className="about__what">
        <h3>What I build</h3>
        <p>E-commerce websites, Fin-tech solutions, B2B Applications, Creative landing pages that express a person's expression and brand.</p>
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
        <p>I start by trying to understand the business logic and workflow then listen to the client's wants before offering solutions that align with their needs before diving into the technical implementation.</p>
        <ArrowButton label="Get in touch" href="#contact" tone="maroon" />
      </article>
    </section>
  )
}
