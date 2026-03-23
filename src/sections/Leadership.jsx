import useScrollReveal from '../hooks/useScrollReveal'
import './Leadership.css'

const PRINCIPLES = [
  {
    quote: 'Everyone comes to the table prepared — data-driven decisions, always.',
    detail: 'No gut-feel-only decisions. Preparation and evidence are baseline expectations for every meeting, every recommendation, every strategy.',
  },
  {
    quote: 'Build capacity, not dependency.',
    detail: 'The goal is a team that grows stronger without needing to route everything through me. I invest in people so they can lead.',
  },
  {
    quote: 'An interim solution beats paralysis while the right answer is designed.',
    detail: 'When the team is stuck, a thoughtful bridge solution keeps momentum and buys time for the right long-term design.',
  },
]

const STRENGTHS = ['Restorative', 'Intellection', 'Consistency', 'Harmony', 'Empathy']

const STYLES = [
  { name: 'Transformational', desc: 'Clear team vision, rallying the team behind shared goals.' },
  { name: 'Coach', desc: 'Builds capacity not dependency; develops people for the long run.' },
  { name: 'Participative', desc: 'Co-creates solutions with the team; values collaboration for sustainable outcomes.' },
]

export default function Leadership() {
  const headerRef = useScrollReveal()

  return (
    <section id="leadership" aria-label="leadership philosophy">
      <div className="section-container leadership">
        <div className="leadership__header reveal" ref={headerRef}>
          <p className="leadership__label">Leadership Philosophy</p>
          <h2 className="leadership__heading">How I lead.</h2>
        </div>

        <div className="leadership__principles">
          {PRINCIPLES.map((p, i) => (
            <PrincipleCard key={i} principle={p} index={i} />
          ))}
        </div>

        <div className="leadership__meta">
          <div className="leadership__styles">
            <p className="leadership__meta-label">Leadership Styles</p>
            {STYLES.map((s) => (
              <div key={s.name} className="leadership__style">
                <span className="leadership__style-name">{s.name}</span>
                <span className="leadership__style-desc">{s.desc}</span>
              </div>
            ))}
          </div>

          <div className="leadership__strengths">
            <p className="leadership__meta-label">Clifton Strengths</p>
            <div className="leadership__strengths-tags">
              {STRENGTHS.map((s, i) => (
                <span key={s} className="leadership__strength-tag">
                  <span className="leadership__strength-num">{i + 1}</span>
                  {s}
                </span>
              ))}
            </div>
            <span className="leadership__mbti">INFJ-T</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function PrincipleCard({ principle, index }) {
  const ref = useScrollReveal()

  return (
    <div
      className="leadership__principle reveal"
      ref={ref}
      style={{ '--delay': `${index * 100}ms` }}
    >
      <span className="leadership__principle-num" aria-hidden="true">0{index + 1}</span>
      <div>
        <p className="leadership__principle-quote">"{principle.quote}"</p>
        <p className="leadership__principle-detail">{principle.detail}</p>
      </div>
    </div>
  )
}
