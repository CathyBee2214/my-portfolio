import './BeyondWork.css'
import useScrollReveal from '../hooks/useScrollReveal'

const HOBBIES = [
  {
    badge: 'Ongoing Lab',
    icon: '🍳',
    title: 'Cooking & Experimenting',
    note: 'I test new dishes, rate my experiments — the best and the truly disastrous ones — and iterate. My kitchen is basically a product lab: hypothesis, test, feedback, repeat.',
  },
  {
    badge: 'Active',
    icon: '🧗',
    title: 'Rock Climbing & Bowling',
    note: 'Climbing taught me that every route has a solution — you just haven\'t found the right sequence yet. A great reminder for product problems. Bowling keeps me humble.',
  },
  {
    badge: 'Creating',
    icon: '🏺',
    title: 'Pottery',
    note: 'There\'s something grounding about building something tangible with your hands. Pottery reminds me that constraints — the clay, the wheel — often produce the most interesting outcomes.',
  },
  {
    badge: 'Always On',
    icon: '📚',
    title: 'Lifelong Learning',
    note: 'I\'m always hunting for the next interesting skill, book, or course. Whether AI safety, behavioral economics, or a new language — I treat learning like a competitive advantage.',
  },
]

export default function BeyondWork() {
  const headerRef = useScrollReveal()

  return (
    <section id="beyond-work" aria-label="beyond work">
      <div className="section-container beyond-work">
        <div className="beyond-work__header reveal" ref={headerRef}>
          <p className="beyond-work__label">Beyond Work</p>
          <h2 className="beyond-work__heading">The full picture.</h2>
        </div>
        <div className="beyond-work__grid">
          {HOBBIES.map((h) => (
            <div key={h.title} className="hobby-card">
              <div className="hobby-card__corner-dot" aria-hidden="true" />
              <span className="hobby-card__badge">{h.badge}</span>
              <span className="hobby-card__icon" aria-hidden="true">{h.icon}</span>
              <div className="hobby-card__name">{h.title}</div>
              <div className="hobby-card__note">{h.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
