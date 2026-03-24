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

const TICKER_DOUBLED = [...TICKER_ITEMS, ...TICKER_ITEMS]

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-label="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">Financial Services · Product · Risk · Data · Strategy</p>
        <h1 className="hero__headline">
          Built on audit rigor.<br />
          Sharpened by data.<br />
          Ready to lead what's next.
        </h1>
        <p className="hero__subtitle">
          KPMG trained. AmEx tested. Fluent in the language of risk, product,
          data, and people — I build things that matter and lead teams that deliver.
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
