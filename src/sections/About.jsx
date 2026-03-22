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
              More than a PM.<br />A builder of clarity.
            </h2>
            <p className="about__body">
              I'm a Product Manager who sits at the intersection of data, design,
              and human behavior. I believe the best products don't just solve
              problems — they make people feel understood. I bring relentless
              curiosity, cross-functional fluency, and a bias toward shipping.
            </p>
            <p className="about__accent">
              "I'm not here to manage products. I'm here to make them matter."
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
