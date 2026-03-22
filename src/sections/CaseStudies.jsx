import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './CaseStudies.css'

const CASE_STUDIES = [
  {
    id: 1,
    tag: 'Mobile · 0 to 1',
    title: 'Case Study Title One',
    hook: 'One line hook — what was the challenge and why it mattered.',
    problem: 'Replace: Describe the user problem. Who was affected and how you discovered it.',
    insight: 'Replace: What non-obvious insight unlocked the solution?',
    solution: 'Replace: What did you build? How did you prioritize and scope it?',
    outcome: 'Replace: What happened after launch? Specific metrics or behavioral change.',
  },
  {
    id: 2,
    tag: 'Platform · Growth',
    title: 'Case Study Title Two',
    hook: 'One line hook.',
    problem: 'Replace with your real content.',
    insight: 'Replace with your real content.',
    solution: 'Replace with your real content.',
    outcome: 'Replace with your real content.',
  },
  {
    id: 3,
    tag: 'B2B · Retention',
    title: 'Case Study Title Three',
    hook: 'One line hook.',
    problem: 'Replace with your real content.',
    insight: 'Replace with your real content.',
    solution: 'Replace with your real content.',
    outcome: 'Replace with your real content.',
  },
]

export default function CaseStudies() {
  const [expanded, setExpanded] = useState(null)
  const headerRef = useScrollReveal()

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id))

  return (
    <section id="case-studies" aria-label="case studies">
      <div className="section-container case-studies">
        <div className="case-studies__header reveal" ref={headerRef}>
          <p className="case-studies__label">Case Studies</p>
          <h2 className="case-studies__heading">Problems I've solved.</h2>
        </div>

        <div className="case-studies__grid">
          {CASE_STUDIES.map((cs, i) => (
            <CaseStudyCard
              key={cs.id}
              cs={cs}
              isExpanded={expanded === cs.id}
              onToggle={() => toggle(cs.id)}
              delay={i * 100}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseStudyCard({ cs, isExpanded, onToggle, delay }) {
  const ref = useScrollReveal()

  return (
    <article
      className={`case-study__card reveal${isExpanded ? ' expanded' : ''}`}
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      data-cursor="interactive"
      data-cursor-label={isExpanded ? 'close' : 'explore'}
    >
      <div
        className="case-study__card-top"
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle()}
        aria-expanded={isExpanded}
        aria-label={`${cs.tag}: ${cs.title} — click to ${isExpanded ? 'collapse' : 'expand'}`}
      >
        <span className="case-study__tag">{cs.tag}</span>
        <h3 className="case-study__title">{cs.title}</h3>
        <p className="case-study__hook">{cs.hook}</p>
      </div>

      <div className="case-study__breakdown">
        <div className="case-study__breakdown-inner">
          {[
            { label: 'Problem', text: cs.problem },
            { label: 'Insight', text: cs.insight },
            { label: 'Solution', text: cs.solution },
            { label: 'Outcome', text: cs.outcome },
          ].map(({ label, text }) => (
            <div key={label} className="case-study__step">
              <span className="case-study__step-label">{label}</span>
              <p className="case-study__step-text">{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div
        className="case-study__toggle"
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle()}
        aria-expanded={isExpanded}
        aria-label={isExpanded ? 'Collapse case study' : 'Read breakdown'}
      >
        {isExpanded ? 'Collapse ↑' : 'Read breakdown ↓'}
      </div>
    </article>
  )
}
