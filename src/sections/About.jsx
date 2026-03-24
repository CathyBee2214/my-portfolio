import useScrollReveal from '../hooks/useScrollReveal'
import './About.css'

export default function About() {
  const ref = useScrollReveal()

  return (
    <section id="about" aria-label="about">
      <div className="section-container about">
        <div className="about__inner reveal" ref={ref}>
          <div className="about__text">
            <p className="about__label">About</p>
            <h2 className="about__heading">
              More than a PM.<br />A builder of systems.
            </h2>
            <p className="about__body">
              I started in audit at KPMG — where I learned that the most important
              skill isn't technical fluency, it's knowing what questions to ask. I
              moved into data analytics, then operations, building systems that
              connected strategy to execution across hundreds of concurrent initiatives.
            </p>
            <p className="about__body">
              Now at American Express, I manage the operational framework for 400+
              strategic initiatives — designing platforms, establishing feedback loops,
              and shipping things that actually get used. My edge is being able to
              translate between business, tech, risk, and design — and knowing when to
              build 0-to-1 versus when to stabilize what exists.
            </p>
            <p className="about__accent">
              "I'm not just a product person. I'm a systems thinker who leads teams,
              drives strategy, and knows how to get complex things done in enterprise
              environments."
            </p>
          </div>
          <div className="about__visual" aria-hidden="true">
            Photo coming soon
          </div>
        </div>
      </div>
    </section>
  )
}
