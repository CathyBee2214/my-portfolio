import useScrollReveal from '../hooks/useScrollReveal'
import './Contact.css'

const CONTACT = {
  phone: '(716) 986-2553',
  phoneHref: 'tel:+17169862553',
  email: 'catherine-bautista@hotmail.com',
  emailHref: 'mailto:catherine-bautista@hotmail.com',
  linkedin: 'linkedin.com/in/catherine-a-bautista',
  linkedinHref: 'https://www.linkedin.com/in/catherine-a-bautista/',
}

export default function Contact() {
  const ref = useScrollReveal()

  return (
    <section id="contact" aria-label="contact">
      <div className="section-container contact">
        <div className="contact__inner reveal" ref={ref}>
          <p className="contact__label">Contact</p>
          <h2 className="contact__heading">Let's build something.</h2>
          <p className="contact__sub">
            I'm always open to conversations about interesting problems,
            new roles, and ambitious ideas. Reach out — I respond to everything.
          </p>

          <div className="contact__links">
            <a
              href={CONTACT.phoneHref}
              className="contact__link"
              data-cursor="interactive"
              data-cursor-label="call"
            >
              <div className="contact__link-icon" aria-hidden="true">📞</div>
              <div className="contact__link-text">
                <p className="contact__link-label">Phone</p>
                <p className="contact__link-value">{CONTACT.phone}</p>
              </div>
              <span className="contact__link-arrow" aria-hidden="true">→</span>
            </a>

            <a
              href={CONTACT.emailHref}
              className="contact__link"
              data-cursor="interactive"
              data-cursor-label="email"
            >
              <div className="contact__link-icon" aria-hidden="true">✉️</div>
              <div className="contact__link-text">
                <p className="contact__link-label">Email</p>
                <p className="contact__link-value">{CONTACT.email}</p>
              </div>
              <span className="contact__link-arrow" aria-hidden="true">→</span>
            </a>

            <a
              href={CONTACT.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__link"
              data-cursor="interactive"
              data-cursor-label="connect"
            >
              <div className="contact__link-icon" aria-hidden="true">💼</div>
              <div className="contact__link-text">
                <p className="contact__link-label">LinkedIn</p>
                <p className="contact__link-value">{CONTACT.linkedin}</p>
              </div>
              <span className="contact__link-arrow" aria-hidden="true">→</span>
            </a>

            <a
              href="/resume.pdf"
              download
              className="contact__link"
              data-cursor="interactive"
              data-cursor-label="download"
            >
              <div className="contact__link-icon" aria-hidden="true">📄</div>
              <div className="contact__link-text">
                <p className="contact__link-label">Resume</p>
                <p className="contact__link-value">Download PDF</p>
              </div>
              <span className="contact__link-arrow" aria-hidden="true">↓</span>
            </a>
          </div>

          <p className="contact__footer">
            Built with React + Vite · Deployed on Vercel
          </p>
        </div>
      </div>
    </section>
  )
}
