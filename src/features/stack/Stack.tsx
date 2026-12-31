import { skillGroups } from '../../data/skills'
import './Stack.css'

export default function Stack() {
  return (
    <section className="stack" id="stack">
      <h2>Tech stack</h2>
      <div>
        {skillGroups.map((group) => (
          <div className="stack__group" key={group.title}>
            <div>
              <h3>{group.title}</h3>
              <p>{group.note}</p>
            </div>
            <ul>
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
