import useScrollReveal from '../hooks/useScrollReveal'
import './Skills.css'

const CATEGORIES = [
  {
    icon: '◈',
    name: 'Leadership & Strategy',
    items: [
      { name: 'Transformational Leadership', level: 0.93 },
      { name: 'Team Development & Coaching', level: 0.88 },
      { name: 'Executive Communication', level: 0.90 },
      { name: 'Stakeholder Influence', level: 0.93 },
      { name: 'Strategic Direction Setting', level: 0.87 },
      { name: 'Program Management', level: 0.93 },
    ],
  },
  {
    icon: '⬡',
    name: 'Project & Product Management',
    items: [
      { name: 'Agile & Waterfall Delivery', level: 0.95 },
      { name: 'Intake Design', level: 0.92 },
      { name: 'Sprint Planning', level: 0.90 },
      { name: 'Launch Coordination', level: 0.88 },
      { name: 'User Research', level: 0.86 },
      { name: 'Feedback Loop Design', level: 0.90 },
    ],
  },
  {
    icon: '◎',
    name: 'Data & Analytics',
    items: [
      { name: 'Power Platform', level: 0.93 },
      { name: 'Power BI', level: 0.92 },
      { name: 'Data Visualization', level: 0.90 },
      { name: 'Operational Reporting', level: 0.91 },
      { name: 'KPI Frameworks', level: 0.88 },
      { name: 'SQL', level: 0.78 },
    ],
  },
  {
    icon: '◇',
    name: 'Domain Expertise',
    items: [
      { name: 'Financial Services', level: 0.94 },
      { name: 'Product Operations', level: 0.93 },
      { name: 'Audit & Compliance', level: 0.91 },
      { name: 'Risk Assessment', level: 0.89 },
      { name: 'Process Automation', level: 0.87 },
      { name: 'Fintech', level: 0.85 },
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
      style={{ '--delay': `${delay}ms` }}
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
                style={{ '--level': `${item.level * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
