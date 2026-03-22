import useScrollReveal from '../hooks/useScrollReveal'
import './Skills.css'

const CATEGORIES = [
  {
    icon: '◈',
    name: 'Product Strategy',
    items: [
      { name: 'Roadmapping', level: 0.95 },
      { name: 'OKR Setting', level: 0.9 },
      { name: 'Market Research', level: 0.85 },
      { name: 'Competitive Analysis', level: 0.88 },
    ],
  },
  {
    icon: '⬡',
    name: 'Execution',
    items: [
      { name: 'Agile / Scrum', level: 0.95 },
      { name: 'Sprint Planning', level: 0.92 },
      { name: 'Stakeholder Mgmt', level: 0.9 },
      { name: 'Go-to-Market', level: 0.85 },
    ],
  },
  {
    icon: '◎',
    name: 'Discovery',
    items: [
      { name: 'User Interviews', level: 0.95 },
      { name: 'Usability Testing', level: 0.88 },
      { name: 'Jobs-to-be-Done', level: 0.9 },
      { name: 'A/B Testing', level: 0.82 },
    ],
  },
  {
    icon: '◇',
    name: 'Tools',
    items: [
      { name: 'Figma', level: 0.85 },
      { name: 'Jira / Linear', level: 0.95 },
      { name: 'Amplitude / Mixpanel', level: 0.88 },
      { name: 'SQL', level: 0.75 },
    ],
  },
]

export default function Skills() {
  const headerRef = useScrollReveal()

  return (
    <section id="skills" aria-label="skills">
      <div className="section-container skills">
        <div className="skills__header reveal" ref={headerRef}>
          <p className="skills__label">Skills & Tools</p>
          <h2 className="skills__heading">How I work.</h2>
        </div>

        <div className="skills__grid">
          {CATEGORIES.map((cat, i) => (
            <SkillCategory key={cat.name} cat={cat} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillCategory({ cat, delay }) {
  const ref = useScrollReveal()

  return (
    <div
      className="skills__category reveal"
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      data-cursor="interactive"
      data-cursor-label="hover"
    >
      <div className="skills__category-icon" aria-hidden="true">{cat.icon}</div>
      <p className="skills__category-name">{cat.name}</p>
      <div className="skills__items">
        {cat.items.map((item) => (
          <div key={item.name} className="skills__item">
            <span className="skills__item-name">{item.name}</span>
            <div className="skills__item-bar" role="presentation">
              <div
                className="skills__item-fill"
                style={{ width: `${item.level * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
