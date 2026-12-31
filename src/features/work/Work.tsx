import { projects } from '../../data/projects'
import ProjectCard from '../ProjectCard/ProjectCard'
import './Work.css'

export default function Work() {
  return (
    <section className="work" id="work">
      <h2>Selected work</h2>
      <div
        className="work__list"
        role="region"
        aria-label="Projects, swipe horizontally to browse"
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <p className="work__hint">Swipe to explore projects</p>
    </section>
  )
}
