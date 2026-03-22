import useScrollReveal from '../hooks/useScrollReveal'
import './Contact.css'

// Replace these with your real contact details before going live
const CONTACT = {
  phone: '+1 (555) 000-0000',
  phoneHref: 'tel:+15550000000',
  email: 'your@email.com',
  emailHref: 'mailto:your@email.com',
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
