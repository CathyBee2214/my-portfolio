import './Hero.css'

const TICKER_ITEMS = [
  'Systems Thinker',
  'User Obsessed',
  'Data-Informed',
  'Zero-to-One',
  'Roadmap Builder',
  'Cross-Functional',
  'Problem First',
  'Outcome Driven',
  'Clear Communicator',
  'Bold Bets',
]

// Duplicate for seamless infinite loop
const TICKER_DOUBLED = [...TICKER_ITEMS, ...TICKER_ITEMS]

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-label="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">Product Manager</p>
        <h1 className="hero__headline">
          I build products<br />
          people <em>actually</em> want.
        </h1>
        <p className="hero__subtitle">
          Obsessed with the gap between user problems and elegant solutions.
          I turn ambiguity into roadmaps and ideas into shipped products.
        </p>
        <a
          href="#about"
          className="hero__cta"
          data-cursor="interactive"
          data-cursor-label="explore"
        >
          See my work
        </a>
      </div>

      <div className="hero__ticker-wrapper" aria-hidden="true">
        <div className="hero__ticker">
          {TICKER_DOUBLED.map((item, i) => (
            <span key={i} className="hero__ticker-item">{item}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
