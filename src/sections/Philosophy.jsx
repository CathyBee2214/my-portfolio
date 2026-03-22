import useScrollReveal from '../hooks/useScrollReveal'
import './Philosophy.css'

const MANTRAS = [
  {
    text: 'Turn complexity into clarity by starting with real user problems, learning quickly, and building products that empower people to move forward with confidence.',
    sub: 'The best product work starts with honesty about what users actually need — not what\'s easiest to build.',
  },
  {
    text: 'Enterprise thinking isn\'t a constraint — it\'s a design input. The best products work inside the system, not around it.',
    sub: 'Compliance, risk, and org structure shape what ships. Treat them as product requirements, not obstacles.',
  },
  {
    text: 'Operational rigor is a product skill. Feedback loops, intake design, and delivery tracking are features, not overhead.',
    sub: 'The infrastructure around a product often determines whether it succeeds or dies after launch.',
  },
  {
    text: 'The best cross-functional work happens when everyone understands the user problem first and the org chart second.',
    sub: 'Alignment around outcomes beats alignment around process. Start with the problem, not the RACI.',
  },
]

function MantraItem({ mantra, index }) {
  const ref = useScrollReveal()
  return (
    <div
      className="philosophy__mantra reveal"
      ref={ref}
      style={{ '--delay': `${index * 100}ms` }}
    >
      <span className="philosophy__mantra-num" aria-hidden="true">
        0{index + 1}
      </span>
      <div>
        <p className="philosophy__mantra-text">{mantra.text}</p>
        <p className="philosophy__mantra-sub">{mantra.sub}</p>
      </div>
    </div>
  )
}

export default function Philosophy() {
  const labelRef = useScrollReveal()

  return (
    <section id="philosophy" aria-label="philosophy">
      <div className="section-container philosophy">
        <p className="philosophy__label reveal" ref={labelRef}>Philosophy</p>
        <div className="philosophy__mantras">
          {MANTRAS.map((mantra, i) => (
            <MantraItem key={i} mantra={mantra} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
