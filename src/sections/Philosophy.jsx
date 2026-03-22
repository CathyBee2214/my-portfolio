import useScrollReveal from '../hooks/useScrollReveal'
import './Philosophy.css'

const MANTRAS = [
  {
    text: 'Fall in love with the problem, not the solution.',
    sub: 'Solutions age. Problems persist. Stay anchored to what users actually need.',
  },
  {
    text: 'Clarity is a product feature.',
    sub: 'If users are confused, the product failed — not the user.',
  },
  {
    text: 'Ship to learn, not to launch.',
    sub: 'The best roadmap is built from real usage data, not guesses.',
  },
  {
    text: 'Say no to protect the yes.',
    sub: 'Focus is a strategy. Every yes to something mediocre is a no to something great.',
  },
  {
    text: 'The best PM is invisible at launch.',
    sub: 'Great product leadership shows in team confidence and clean execution.',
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
