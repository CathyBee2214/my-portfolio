# Portfolio Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace all placeholder content with Catherine Bautista's real professional content and add two new sections (Leadership, Beyond Work) to the React/Vite portfolio.

**Architecture:** Content swaps for Hero/About/Timeline/CaseStudies/Philosophy/Skills/Contact, a structural data+rendering update for Timeline and CaseStudies, a full rewrite of Ideas (horizontal scroll + inline demos), two new section components (Leadership, BeyondWork), and App.jsx wiring to register and order all sections correctly.

**Tech Stack:** React 18, Vite, CSS custom properties (no CSS-in-JS), `useScrollReveal` hook (exists at `src/hooks/useScrollReveal.js`), no test runner configured — verify each task with `npm run dev` and visual inspection.

**Spec:** `docs/superpowers/specs/2026-03-22-portfolio-redesign-design.md`

---

## File Structure

**Modified:**
- `src/App.jsx` — import + render Leadership and BeyondWork; reorder sections
- `src/sections/Hero.jsx` — eyebrow, headline, subtitle copy
- `src/sections/About.jsx` — bio paragraphs
- `src/sections/Timeline.jsx` — ROLES array (4 roles, `bullets` array per role) + TimelineCard renders `<ul>` bullets
- `src/sections/CaseStudies.jsx` — CASE_STUDIES (2 platforms, new schema) + CaseStudyCard rendering + section title
- `src/sections/Ideas.jsx` — full rewrite: horizontal scroll, `useState` step-through, all 3 demo UIs inline
- `src/sections/Ideas.css` — full rewrite: horizontal scroll layout + demo screen styles
- `src/sections/Philosophy.jsx` — MANTRAS array (4 principles)
- `src/sections/Skills.jsx` — CATEGORIES array (4 new categories)
- `src/sections/Contact.jsx` — CONTACT object with real info + add LinkedIn link

**New:**
- `src/sections/Leadership.jsx`
- `src/sections/Leadership.css`
- `src/sections/BeyondWork.jsx`
- `src/sections/BeyondWork.css`

**Deleted:**
- `src/demos/IdeaDemo1.jsx`
- `src/demos/IdeaDemo2.jsx`
- `src/demos/IdeaDemo3.jsx`

---

## Task 1: Hero — update copy

**Files:**
- Modify: `src/sections/Hero.jsx`

- [ ] **Step 1: Update the three copy strings**

Replace the entire file content with:

```jsx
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
```

- [ ] **Step 2: Verify**

Run: `npm run dev`
Open browser → confirm eyebrow reads "Financial Services · Product · Risk · Data · Strategy", headline reads the three-line version, subtitle matches.

- [ ] **Step 3: Commit**

```bash
git add src/sections/Hero.jsx
git commit -m "content: update Hero copy with real headline and eyebrow"
```

---

## Task 2: About — update bio

**Files:**
- Modify: `src/sections/About.jsx`

- [ ] **Step 1: Replace bio content**

```jsx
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
```

- [ ] **Step 2: Verify**

Navigate to the About section — confirm three paragraphs render correctly with no placeholder text.

- [ ] **Step 3: Commit**

```bash
git add src/sections/About.jsx
git commit -m "content: update About bio with real KPMG/AmEx background"
```

---

## Task 3: Contact — update real contact info + add LinkedIn

**Files:**
- Modify: `src/sections/Contact.jsx`

- [ ] **Step 1: Update CONTACT object and add LinkedIn link**

Replace the top of the file's CONTACT constant and add a LinkedIn `<a>` element:

```jsx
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
```

- [ ] **Step 2: Verify**

Navigate to Contact section — confirm phone, email, LinkedIn all display real values. LinkedIn link should open in new tab.

- [ ] **Step 3: Commit**

```bash
git add src/sections/Contact.jsx
git commit -m "content: update Contact with real phone, email, and LinkedIn"
```

---

## Task 4: Philosophy — replace 4 principles

**Files:**
- Modify: `src/sections/Philosophy.jsx`

- [ ] **Step 1: Replace MANTRAS array**

Only the `MANTRAS` constant changes. Replace it:

```jsx
const MANTRAS = [
  {
    text: 'Turn complexity into clarity by starting with real user problems, learning quickly, and building products that empower people to move forward with confidence.',
    sub: 'The best product work starts with honesty about what users actually need — not what's easiest to build.',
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
```

Keep the rest of the file (MantraItem component and Philosophy component) unchanged.

- [ ] **Step 2: Verify**

Scroll to Philosophy section — confirm 4 principles render, numbered 01–04, layout intact.

- [ ] **Step 3: Commit**

```bash
git add src/sections/Philosophy.jsx
git commit -m "content: update Philosophy with 4 real product principles"
```

---

## Task 5: Skills — replace categories with real skill data

**Files:**
- Modify: `src/sections/Skills.jsx`

- [ ] **Step 1: Replace CATEGORIES array**

Only the `CATEGORIES` constant changes. The component rendering stays identical (it still uses `icon`, `name`, `items[{name, level}]`). Replace:

```jsx
const CATEGORIES = [
  {
    icon: '◈',
    name: 'Leadership & Strategy',
    items: [
      { name: 'Transformational Leadership', level: 0.93 },
      { name: 'Team Development & Coaching', level: 0.88 },
      { name: 'Executive Communication', level: 0.90 },
      { name: 'Stakeholder Influence', level: 0.93 },
      { name: 'Strategic Direction Setting', level: 0.87 },
      { name: 'Program Management', level: 0.93 },
    ],
  },
  {
    icon: '⬡',
    name: 'Project & Product Management',
    items: [
      { name: 'Agile & Waterfall Delivery', level: 0.95 },
      { name: 'Intake Design', level: 0.92 },
      { name: 'Sprint Planning', level: 0.90 },
      { name: 'Launch Coordination', level: 0.88 },
      { name: 'User Research', level: 0.86 },
      { name: 'Feedback Loop Design', level: 0.90 },
    ],
  },
  {
    icon: '◎',
    name: 'Data & Analytics',
    items: [
      { name: 'Power Platform', level: 0.93 },
      { name: 'Power BI', level: 0.92 },
      { name: 'Data Visualization', level: 0.90 },
      { name: 'Operational Reporting', level: 0.91 },
      { name: 'KPI Frameworks', level: 0.88 },
      { name: 'SQL', level: 0.78 },
    ],
  },
  {
    icon: '◇',
    name: 'Domain Expertise',
    items: [
      { name: 'Financial Services', level: 0.94 },
      { name: 'Product Operations', level: 0.93 },
      { name: 'Audit & Compliance', level: 0.91 },
      { name: 'Risk Assessment', level: 0.89 },
      { name: 'Process Automation', level: 0.87 },
      { name: 'Fintech', level: 0.85 },
    ],
  },
]
```

- [ ] **Step 2: Verify**

Skills section should show 4 categories with new names, bar charts rendering for each skill. No Jira or Python visible.

- [ ] **Step 3: Commit**

```bash
git add src/sections/Skills.jsx
git commit -m "content: update Skills with real categories — Leadership, PM, Data, Domain"
```

---

## Task 6: Timeline — 4 roles with bullet arrays + update rendering

**Files:**
- Modify: `src/sections/Timeline.jsx`

This task has TWO parts: (a) change the data schema from `detail: string` to `bullets: string[]`, and (b) update `TimelineCard` to render `<ul>/<li>` instead of `<p>`.

- [ ] **Step 1: Replace the full Timeline.jsx**

```jsx
import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './Timeline.css'

const ROLES = [
  {
    id: 1,
    role: 'Product & Program Operations Manager',
    company: 'American Express',
    dates: '2023 – Present',
    summary: 'Architect dual-system product operations platform used by 500+ users across 20 business units.',
    bullets: [
      'Architect dual-system product operations platform using Power Platform — real-time monitoring, user feedback, and stakeholder collaboration for 500+ users across 20 business units.',
      'Own operational framework for 400+ concurrent strategic initiatives spanning new products, real estate, technology, and compliance; achieved 93% milestone success rate.',
      'Lead cross-functional intake mechanism for enterprise initiatives with automated risk scoring (impact × likelihood of failure) to provide leadership instant portfolio visibility.',
      'Drive without authority across business, design, tech, risk, and compliance stakeholders to align on delivery strategy and unblock execution.',
    ],
  },
  {
    id: 2,
    role: 'Senior Associate, Data & Analytics',
    company: 'KPMG',
    dates: '2022 – 2023',
    summary: 'Designed Power BI dashboards and automated reporting workflows for financial services clients.',
    bullets: [
      'Designed Power BI dashboards and automated reporting workflows, improving operational efficiency 30%.',
      'Introduced data visualization techniques enabling stakeholders to interpret complex financial data for risk assessment and scoping.',
      'Partnered with engagement leads to translate analytical findings into strategic recommendations for financial services clients.',
    ],
  },
  {
    id: 3,
    role: 'Associate, Advisory',
    company: 'KPMG',
    dates: '2021 – 2022',
    summary: 'Conducted operational audits across financial services, insurance, and fintech clients.',
    bullets: [
      'Conducted operational audits across financial services, insurance, and fintech clients — identifying control gaps and recommending remediation.',
      'Built process documentation and workflow maps that reduced onboarding time for new team members by 25%.',
      'Supported internal control testing and risk assessment for clients with $1B+ in assets under management.',
    ],
  },
  {
    id: 4,
    role: 'Audit Associate',
    company: 'KPMG',
    dates: '2020 – 2021',
    summary: 'Executed financial statement audits for public and private clients in banking and fintech.',
    bullets: [
      'Executed financial statement audits for public and private clients in banking, asset management, and fintech.',
      'Coordinated cross-functional audit teams and client documentation across 8+ concurrent engagements.',
      'Identified material weaknesses and communicated findings to senior management and audit committees.',
    ],
  },
]

export default function Timeline() {
  const [expanded, setExpanded] = useState(null)
  const headerRef = useScrollReveal()

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id))

  return (
    <section id="timeline" aria-label="experience">
      <div className="section-container timeline">
        <div className="timeline__header reveal" ref={headerRef}>
          <p className="timeline__label">Experience</p>
          <h2 className="timeline__heading">Where I've built things.</h2>
        </div>

        <div className="timeline__list">
          {ROLES.map((item, i) => (
            <TimelineCard
              key={item.id}
              item={item}
              isExpanded={expanded === item.id}
              onToggle={() => toggle(item.id)}
              delay={i * 100}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineCard({ item, isExpanded, onToggle, delay }) {
  const ref = useScrollReveal()

  return (
    <article
      className="timeline__card reveal"
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      onClick={onToggle}
      data-cursor="interactive"
      data-cursor-label={isExpanded ? 'close' : 'read'}
      role="button"
      aria-expanded={isExpanded}
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle()}
    >
      <div className="timeline__card-header">
        <div>
          <p className="timeline__role">{item.role}</p>
          <p className="timeline__company">{item.company}</p>
        </div>
        <span className="timeline__dates">{item.dates}</span>
      </div>
      <p className="timeline__summary">{item.summary}</p>
      <p className="timeline__expand-hint">{isExpanded ? 'Collapse ↑' : 'Read more ↓'}</p>
      <div className="timeline__detail">
        <ul className="timeline__bullets">
          {item.bullets.map((bullet, i) => (
            <li key={i} className="timeline__bullet">{bullet}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
```

- [ ] **Step 2: Add bullet styles to Timeline.css**

Open `src/sections/Timeline.css` and add these rules at the bottom:

```css
.timeline__bullets {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.timeline__bullet {
  font-size: 0.88rem;
  line-height: 1.7;
  opacity: 0.72;
  padding-left: 1.25rem;
  position: relative;
}

.timeline__bullet::before {
  content: '—';
  position: absolute;
  left: 0;
  color: var(--color-green);
  opacity: 0.6;
  font-size: 0.8rem;
}
```

- [ ] **Step 3: Verify**

Timeline section: 4 cards visible. Click to expand — each shows bullet list (not a paragraph). AmEx role first, then 3 KPMG roles.

- [ ] **Step 4: Commit**

```bash
git add src/sections/Timeline.jsx src/sections/Timeline.css
git commit -m "content: update Timeline with 4 real roles and bullet point rendering"
```

---

## Task 7: CaseStudies — 2 platforms, new schema, updated rendering + title

**Files:**
- Modify: `src/sections/CaseStudies.jsx`

This task changes: (a) data schema (`tag/title/hook/insight/outcome` → `tags/name/subtitle/impact`, no insight), (b) `CaseStudyCard` JSX rendering, (c) section title text.

- [ ] **Step 1: Replace the full CaseStudies.jsx**

```jsx
import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './CaseStudies.css'

const CASE_STUDIES = [
  {
    id: 1,
    tags: 'Power Platform · Operations · 0-to-1',
    name: 'Enterprise Initiative Tracker',
    subtitle: 'AmEx · Internal Platform · 2024',
    problem: 'Enterprise initiatives were scattered and untracked across 20+ business units. Leadership had no real-time visibility into delivery risk — decisions were made on gut feel and stale status reports.',
    solution: 'Architected a dual-platform operations system on Power Platform. Centralized intake with automated risk scoring (impact × likelihood of failure). Role-based access, real-time monitoring dashboards, and stakeholder collaboration tools embedded in the workflow.',
    impact: '400+ concurrent initiatives managed with 93% milestone success rate. 500+ daily active users across 20 business units. Leadership now has real-time portfolio visibility for the first time.',
  },
  {
    id: 2,
    tags: 'Power Platform · Feedback Systems · Product Ops',
    name: 'Product Feedback & Monitoring Hub',
    subtitle: 'AmEx · Internal Platform · 2023',
    problem: 'No structured mechanism for product teams to collect user feedback or track adoption metrics across the portfolio. Product decisions were based on anecdote, not data.',
    solution: 'Built an integrated feedback loop and monitoring system embedded into the operations platform. Automated user feedback collection, synthesized signals into actionable reports, and gave PMs a single pane of glass for product health.',
    impact: 'Enabled data-driven product decisions for 500+ users. Feedback loop reduced decision lag from weeks to days. PM team now runs weekly product health reviews using the hub.',
  },
]

export default function CaseStudies() {
  const [expanded, setExpanded] = useState(null)
  const headerRef = useScrollReveal()

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id))

  return (
    <section id="case-studies" aria-label="what I've built">
      <div className="section-container case-studies">
        <div className="case-studies__header reveal" ref={headerRef}>
          <p className="case-studies__label">What I've Built</p>
          <h2 className="case-studies__heading">Products that shipped.</h2>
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
        aria-label={`${cs.tags}: ${cs.name} — click to ${isExpanded ? 'collapse' : 'expand'}`}
      >
        <span className="case-study__tag">{cs.tags}</span>
        <h3 className="case-study__title">{cs.name}</h3>
        <p className="case-study__hook">{cs.subtitle}</p>
      </div>

      <div className="case-study__breakdown">
        <div className="case-study__breakdown-inner">
          {[
            { label: 'Problem', text: cs.problem },
            { label: 'Solution', text: cs.solution },
            { label: 'Impact', text: cs.impact },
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
```

- [ ] **Step 2: Verify**

"What I've Built" section shows 2 cards. Click each — breakdown shows Problem / Solution / Impact (no Insight). Section label reads "What I've Built", heading reads "Products that shipped."

- [ ] **Step 3: Commit**

```bash
git add src/sections/CaseStudies.jsx
git commit -m "content: update What I've Built with 2 real AmEx platforms"
```

---

## Task 8: BeyondWork — create new section

**Files:**
- Create: `src/sections/BeyondWork.jsx`
- Create: `src/sections/BeyondWork.css`

Reference design: `.superpowers/brainstorm/1772-1774217156/beyond-work-v4.html`

- [ ] **Step 1: Create BeyondWork.jsx**

```jsx
import './BeyondWork.css'
import useScrollReveal from '../hooks/useScrollReveal'

const HOBBIES = [
  {
    badge: 'Ongoing Lab',
    icon: '🍳',
    title: 'Cooking & Experimenting',
    note: 'I test new dishes, rate my experiments — the best and the truly disastrous ones — and iterate. My kitchen is basically a product lab: hypothesis, test, feedback, repeat.',
  },
  {
    badge: 'Active',
    icon: '🧗',
    title: 'Rock Climbing & Bowling',
    note: 'Climbing taught me that every route has a solution — you just haven\'t found the right sequence yet. A great reminder for product problems. Bowling keeps me humble.',
  },
  {
    badge: 'Creating',
    icon: '🏺',
    title: 'Pottery',
    note: 'There\'s something grounding about building something tangible with your hands. Pottery reminds me that constraints — the clay, the wheel — often produce the most interesting outcomes.',
  },
  {
    badge: 'Always On',
    icon: '📚',
    title: 'Lifelong Learning',
    note: 'I\'m always hunting for the next interesting skill, book, or course. Whether AI safety, behavioral economics, or a new language — I treat learning like a competitive advantage.',
  },
]

export default function BeyondWork() {
  const headerRef = useScrollReveal()

  return (
    <section id="beyond-work" aria-label="beyond work">
      <div className="section-container beyond-work">
        <div className="beyond-work__header reveal" ref={headerRef}>
          <p className="beyond-work__label">Beyond Work</p>
          <h2 className="beyond-work__heading">The full picture.</h2>
        </div>
        <div className="beyond-work__grid">
          {HOBBIES.map((h) => (
            <div key={h.title} className="hobby-card">
              <div className="hobby-card__corner-dot" aria-hidden="true" />
              <span className="hobby-card__badge">{h.badge}</span>
              <span className="hobby-card__icon" aria-hidden="true">{h.icon}</span>
              <div className="hobby-card__name">{h.title}</div>
              <div className="hobby-card__note">{h.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create BeyondWork.css**

```css
.beyond-work {
  background: var(--color-bg);
}

.beyond-work__header {
  margin-bottom: 3rem;
}

.beyond-work__label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 0.75rem;
}

.beyond-work__heading {
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  letter-spacing: -0.02em;
}

.beyond-work__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  max-width: 680px;
}

/* ── Card ── */
.hobby-card {
  background: #1a2e20;
  border-radius: 18px;
  padding: 28px 24px 26px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  position: relative;
  overflow: hidden;
  cursor: default;
  transition:
    transform 0.28s cubic-bezier(0.22, 0.68, 0, 1.2),
    box-shadow 0.28s ease,
    border-color 0.28s ease;
  box-shadow:
    0 4px 16px rgba(10, 18, 12, 0.22),
    0 1px 0 rgba(255, 255, 255, 0.04) inset;
}

.hobby-card:hover {
  transform: translateY(-8px) scale(1.015);
  box-shadow:
    0 24px 52px rgba(10, 18, 12, 0.38),
    0 8px 20px rgba(10, 18, 12, 0.2),
    0 1px 0 rgba(255, 255, 255, 0.07) inset;
  border-color: rgba(122, 158, 130, 0.35);
}

/* Subtle inner glow on hover */
.hobby-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 18px;
  background: radial-gradient(ellipse at 30% 0%, rgba(122, 158, 130, 0.1) 0%, transparent 65%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.hobby-card:hover::before {
  opacity: 1;
}

/* ── Badge ── */
.hobby-card__badge {
  display: inline-block;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(122, 158, 130, 0.75);
  border: 1px solid rgba(122, 158, 130, 0.28);
  padding: 3px 8px;
  border-radius: 4px;
  margin-bottom: 18px;
  transition: background 0.28s, color 0.28s, border-color 0.28s;
}

.hobby-card:hover .hobby-card__badge {
  background: rgba(122, 158, 130, 0.12);
  color: rgba(160, 200, 168, 0.95);
  border-color: rgba(122, 158, 130, 0.5);
}

/* ── Icon ── */
.hobby-card__icon {
  font-size: 2.6rem;
  line-height: 1;
  display: block;
  margin-bottom: 14px;
  transition: transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1);
  transform-origin: center;
  will-change: transform;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.4));
}

.hobby-card:hover .hobby-card__icon {
  transform: rotate(12deg) scale(1.12);
}

/* ── Text ── */
.hobby-card__name {
  font-family: var(--font-accent, serif);
  font-size: 16px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 8px;
  line-height: 1.25;
}

.hobby-card__note {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.42);
  line-height: 1.65;
  transition: color 0.28s;
}

.hobby-card:hover .hobby-card__note {
  color: rgba(255, 255, 255, 0.58);
}

/* ── Corner dot ── */
.hobby-card__corner-dot {
  position: absolute;
  top: 22px;
  right: 22px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(122, 158, 130, 0.35);
  transition: background 0.28s, transform 0.28s;
}

.hobby-card:hover .hobby-card__corner-dot {
  background: rgba(160, 200, 168, 0.7);
  transform: scale(1.4);
}

@media (max-width: 600px) {
  .beyond-work__grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: Verify** *(after wiring in App.jsx in Task 11)*

BeyondWork section shows 2×2 grid of dark green cards. Hover each card: card lifts, icon rotates with spring spring easing, badge tints green, corner dot pulses.

- [ ] **Step 4: Commit**

```bash
git add src/sections/BeyondWork.jsx src/sections/BeyondWork.css
git commit -m "feat: add BeyondWork section with 4 static hobby cards and hover interactions"
```

---

## Task 9: Leadership — create new section

**Files:**
- Create: `src/sections/Leadership.jsx`
- Create: `src/sections/Leadership.css`

- [ ] **Step 1: Create Leadership.jsx**

```jsx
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
```

- [ ] **Step 2: Create Leadership.css**

```css
.leadership {
  background: var(--color-bg);
}

.leadership__header {
  margin-bottom: 4rem;
}

.leadership__label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 0.75rem;
}

.leadership__heading {
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  letter-spacing: -0.02em;
}

/* ── Principles list ── */
.leadership__principles {
  display: flex;
  flex-direction: column;
  margin-bottom: 4rem;
}

.leadership__principle {
  padding: 2rem 0;
  border-bottom: 1px solid var(--color-border, rgba(0, 0, 0, 0.08));
  display: grid;
  grid-template-columns: 3.5rem 1fr;
  gap: 2rem;
  align-items: start;
  transition-delay: var(--delay, 0ms);
}

.leadership__principle:first-child {
  border-top: 1px solid var(--color-border, rgba(0, 0, 0, 0.08));
}

.leadership__principle-num {
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--color-green);
  opacity: 0.7;
  padding-top: 0.4rem;
  letter-spacing: 0.08em;
  font-family: var(--font-heading);
}

.leadership__principle-quote {
  font-family: var(--font-accent);
  font-size: clamp(1.1rem, 2vw, 1.5rem);
  font-weight: 600;
  font-style: italic;
  line-height: 1.3;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.leadership__principle-detail {
  font-size: 0.88rem;
  opacity: 0.55;
  line-height: 1.65;
}

/* ── Meta grid (styles + strengths) ── */
.leadership__meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

.leadership__meta-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 1rem;
  opacity: 0.8;
}

/* Leadership styles */
.leadership__styles {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.leadership__style {
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--color-border, rgba(0, 0, 0, 0.06));
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.leadership__style-name {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--color-text);
}

.leadership__style-desc {
  font-size: 0.8rem;
  opacity: 0.55;
  line-height: 1.5;
}

/* Clifton strengths */
.leadership__strengths {
  display: flex;
  flex-direction: column;
}

.leadership__strengths-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.leadership__strength-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.75rem;
  border: 1px solid var(--color-border, rgba(0, 0, 0, 0.12));
  border-radius: 100px;
  font-size: 0.8rem;
  color: var(--color-text);
}

.leadership__strength-num {
  font-size: 0.65rem;
  font-weight: 700;
  color: var(--color-green);
  opacity: 0.7;
}

.leadership__mbti {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--color-text);
  opacity: 0.35;
}

@media (max-width: 700px) {
  .leadership__principle {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }

  .leadership__meta {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: Verify** *(after wiring in App.jsx in Task 11)*

Leadership section shows 3 principle cards (numbered 01–03), below that two columns: leadership styles (Transformational, Coach, Participative) and Clifton Strengths tags with INFJ-T badge.

- [ ] **Step 4: Commit**

```bash
git add src/sections/Leadership.jsx src/sections/Leadership.css
git commit -m "feat: add Leadership section with principles, styles, and Clifton strengths"
```

---

## Task 10: Ideas — full rewrite with horizontal scroll and inline demos

**Files:**
- Modify: `src/sections/Ideas.jsx` (full rewrite)
- Modify: `src/sections/Ideas.css` (full rewrite)
- Delete: `src/demos/IdeaDemo1.jsx`, `src/demos/IdeaDemo2.jsx`, `src/demos/IdeaDemo3.jsx`

This is the most complex task. Read carefully before starting.

**Key patterns to preserve:**
- `visibility: hidden` (not just `pointer-events: none`) on inactive cards — prevents child `.screen.on` elements from intercepting clicks
- Advance button lives **outside** `.screens-wrap` as a flex sibling — never inside a `.screen` div
- Horizontal scroll: 300vh outer section, sticky inner container, JS maps scroll position to `translateX`
- Snap-to-nearest card after 80ms debounce

- [ ] **Step 1: Write the new Ideas.jsx**

```jsx
import { useEffect, useRef, useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './Ideas.css'

// ─── Idea metadata ─────────────────────────────────────────────────────────────

const IDEAS = [
  {
    id: 1,
    number: '01',
    tag: 'Fintech · Consumer',
    title: 'True Cost Browser Layer',
    problem: 'Hidden fees make checkout prices a lie. Users rarely know the true cost until it\'s too late — after the impulse buy is done.',
    thinking: 'A browser extension that intercepts checkout and overlays the true cost — including interest if paying over time, fees, and price-history context. Frictionless, non-judgmental, informative.',
    totalSteps: 4,
    stepLabels: [
      'User sets up extension →',
      'Extension activates at checkout →',
      'See outcome →',
      '✓ Complete',
    ],
  },
  {
    id: 2,
    number: '02',
    tag: 'Fintech · Relationships',
    title: 'Group Finance Mediator',
    problem: 'Shared expenses create invisible tension in relationships. Bill-splitting apps track money but not fairness.',
    thinking: 'Goes beyond bill-splitting — surfaces 3-month patterns, generates fairness summaries, and provides a neutral AI-drafted conversation starter to address imbalances without confrontation.',
    totalSteps: 4,
    stepLabels: [
      'AI analyzes 3-month history →',
      'Fairness summary generated →',
      'Conversation starter →',
      '✓ Complete',
    ],
  },
  {
    id: 3,
    number: '03',
    tag: 'Fintech · Access',
    title: 'Loan Plain-Speak Translator',
    problem: 'Loan documents are written to protect lenders, not inform borrowers. Jargon creates invisible walls, especially for first-gen borrowers and ESL users.',
    thinking: 'Upload any loan document → get a plain-English risk breakdown → translate into your first language → ask an AI follow-up. MVP feature is language translation (EN/ES/ZH).',
    totalSteps: 5,
    stepLabels: [
      'Upload document →',
      'See risk breakdown →',
      'Translate into your language →',
      'Ask the AI a follow-up →',
      '✓ Complete',
    ],
  },
]

// ─── Idea 1 screens ────────────────────────────────────────────────────────────

function S1_Setup() {
  return (
    <div className="demo-screen">
      <div className="demo-header">
        <span className="demo-dot" /><span className="demo-title">TruePrice Extension</span>
      </div>
      <div className="demo-body">
        <div className="demo-setup-icon">🔌</div>
        <p className="demo-text">Connect your bank to see true purchase costs</p>
        <div className="demo-steps-list">
          <div className="demo-step demo-step--done">✓ Extension installed</div>
          <div className="demo-step demo-step--active">→ Link bank account</div>
          <div className="demo-step">Set spending alerts</div>
        </div>
        <button className="demo-btn">Link with Plaid →</button>
      </div>
    </div>
  )
}

function S1_Checkout() {
  return (
    <div className="demo-screen">
      <div className="demo-header">
        <span className="demo-dot" /><span className="demo-title">amazon.com · checkout</span>
      </div>
      <div className="demo-body">
        <div className="demo-product-row">
          <span className="demo-product-thumb">📦</span>
          <div>
            <p className="demo-text demo-text--sm">Sony WH-1000XM5 Headphones</p>
            <p className="demo-price">$349.99</p>
          </div>
        </div>
        <div className="demo-overlay-banner">
          <span>⚠️</span>
          <span className="demo-text demo-text--sm">TruePrice: See your real cost before buying</span>
        </div>
      </div>
    </div>
  )
}

function S1_Breakdown() {
  return (
    <div className="demo-screen">
      <div className="demo-header">
        <span className="demo-dot" /><span className="demo-title">True Cost Breakdown</span>
      </div>
      <div className="demo-body">
        <div className="demo-row"><span>Item price</span><strong>$349.99</strong></div>
        <div className="demo-row demo-row--alert"><span>Interest if financed (6mo)</span><strong>+$24.40</strong></div>
        <div className="demo-row"><span>Historical low (past 90d)</span><strong>$289.99</strong></div>
        <div className="demo-row demo-row--total"><span>True cost</span><strong>$374.39</strong></div>
        <p className="demo-tip">💡 This item dropped 17% in January</p>
      </div>
    </div>
  )
}

// ─── Idea 2 screens ────────────────────────────────────────────────────────────

function S2_Scan() {
  return (
    <div className="demo-screen">
      <div className="demo-header">
        <span className="demo-dot" /><span className="demo-title">Group · Last 90 days</span>
      </div>
      <div className="demo-body">
        <div className="demo-scan-bar" />
        <p className="demo-text demo-text--sm demo-text--muted">Analyzing transactions…</p>
        <div className="demo-tx-feed">
          <div className="demo-tx">Alex paid $78 · Dinner</div>
          <div className="demo-tx">Jordan paid $18 · Coffee</div>
          <div className="demo-tx">Alex paid $120 · Groceries</div>
          <div className="demo-tx">Jordan paid $30 · Brunch</div>
        </div>
      </div>
    </div>
  )
}

function S2_Fairness() {
  return (
    <div className="demo-screen">
      <div className="demo-header">
        <span className="demo-dot" /><span className="demo-title">Fairness Summary</span>
      </div>
      <div className="demo-body">
        <p className="demo-text demo-text--sm demo-text--muted">90-day contribution split</p>
        <div className="demo-fairness-row">
          <span>Alex</span>
          <div className="demo-bar-wrap"><div className="demo-bar-fill" style={{ width: '68%' }} /></div>
          <span>68%</span>
        </div>
        <div className="demo-fairness-row">
          <span>Jordan</span>
          <div className="demo-bar-wrap"><div className="demo-bar-fill demo-bar-fill--low" style={{ width: '32%' }} /></div>
          <span>32%</span>
        </div>
        <p className="demo-tip">Alex covered $340 more over 3 months.</p>
      </div>
    </div>
  )
}

function S2_Convo() {
  return (
    <div className="demo-screen">
      <div className="demo-header">
        <span className="demo-dot" /><span className="demo-title">Conversation Starter</span>
      </div>
      <div className="demo-body">
        <p className="demo-text demo-text--sm demo-text--muted">AI-drafted · edit before sending</p>
        <div className="demo-bubble">
          "Hey — I've been noticing I've been covering a bit more of our shared expenses lately.
          Can we sync on how we want to split things going forward?"
        </div>
        <div className="demo-actions">
          <button className="demo-btn demo-btn--ghost">Edit</button>
          <button className="demo-btn">Send</button>
        </div>
      </div>
    </div>
  )
}

// ─── Idea 3 screens ────────────────────────────────────────────────────────────

function S3_Upload() {
  return (
    <div className="demo-screen">
      <div className="demo-header">
        <span className="demo-dot" /><span className="demo-title">LoanLens</span>
      </div>
      <div className="demo-body">
        <div className="demo-drop-zone">
          <span style={{ fontSize: '2rem' }}>📄</span>
          <p className="demo-text">Drop your loan document here</p>
          <p className="demo-text demo-text--sm demo-text--muted">PDF · DOC · Image</p>
        </div>
      </div>
    </div>
  )
}

function S3_Risks() {
  return (
    <div className="demo-screen">
      <div className="demo-header">
        <span className="demo-dot" /><span className="demo-title">Risk Breakdown</span>
      </div>
      <div className="demo-body demo-body--scroll">
        <div className="demo-risk demo-risk--high">
          <span className="demo-risk-badge">⚠ High</span>
          <p className="demo-risk-name">Prepayment Penalty</p>
          <p className="demo-text demo-text--sm demo-text--muted">You'll be charged a fee if you pay off the loan early.</p>
        </div>
        <div className="demo-risk demo-risk--med">
          <span className="demo-risk-badge">~ Med</span>
          <p className="demo-risk-name">Variable Rate Trigger</p>
          <p className="demo-text demo-text--sm demo-text--muted">Your interest rate can increase if the prime rate rises.</p>
        </div>
        <div className="demo-risk demo-risk--med">
          <span className="demo-risk-badge">~ Med</span>
          <p className="demo-risk-name">Balloon Payment</p>
          <p className="demo-text demo-text--sm demo-text--muted">A large final payment is due at the end of the term.</p>
        </div>
      </div>
    </div>
  )
}

function S3_Translate() {
  return (
    <div className="demo-screen">
      <div className="demo-header">
        <span className="demo-dot" /><span className="demo-title">Risk Breakdown</span>
      </div>
      <div className="demo-body demo-body--scroll">
        <div className="demo-lang-toggle">
          <button className="demo-lang-btn">EN</button>
          <button className="demo-lang-btn demo-lang-btn--active">ES</button>
          <button className="demo-lang-btn">ZH</button>
        </div>
        <div className="demo-risk demo-risk--high">
          <span className="demo-risk-badge">⚠ Alto</span>
          <p className="demo-risk-name">Penalización por Pago Anticipado</p>
          <p className="demo-text demo-text--sm demo-text--muted">Se le cobrará una tarifa si paga el préstamo antes de tiempo.</p>
        </div>
        <div className="demo-risk demo-risk--med">
          <span className="demo-risk-badge">~ Medio</span>
          <p className="demo-risk-name">Activador de Tasa Variable</p>
          <p className="demo-text demo-text--sm demo-text--muted">Su tasa de interés puede aumentar si sube la tasa preferencial.</p>
        </div>
      </div>
    </div>
  )
}

function S3_Chat() {
  return (
    <div className="demo-screen">
      <div className="demo-header">
        <span className="demo-dot" /><span className="demo-title">Ask LoanLens</span>
      </div>
      <div className="demo-body demo-body--scroll">
        <div className="demo-chat-msg demo-chat-msg--user">
          What happens if I pay off my loan 2 years early?
        </div>
        <div className="demo-chat-msg demo-chat-msg--ai">
          Based on your document, paying off 2 years early would trigger a prepayment
          penalty of approximately 2% of the remaining balance. On a $50k loan, that's about $1,000.
        </div>
      </div>
    </div>
  )
}

// ─── Complete screen (shared) ──────────────────────────────────────────────────

function ScreenComplete({ sub }) {
  return (
    <div className="demo-screen demo-screen--complete">
      <div className="demo-complete">
        <div className="demo-complete-check">✓</div>
        <p className="demo-complete-text">That's the idea.</p>
        <p className="demo-text demo-text--sm demo-text--muted">{sub}</p>
      </div>
    </div>
  )
}

// ─── Screen registry ───────────────────────────────────────────────────────────

const SCREENS = {
  1: [
    S1_Setup,
    S1_Checkout,
    S1_Breakdown,
    () => <ScreenComplete sub="Transparent pricing. No surprises." />,
  ],
  2: [
    S2_Scan,
    S2_Fairness,
    S2_Convo,
    () => <ScreenComplete sub="Money conversations, made easier." />,
  ],
  3: [
    S3_Upload,
    S3_Risks,
    S3_Translate,
    S3_Chat,
    () => <ScreenComplete sub="Loan documents that actually inform." />,
  ],
}

// ─── Main component ────────────────────────────────────────────────────────────

export default function Ideas() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const headerRef = useScrollReveal()
  const [activeCard, setActiveCard] = useState(0)
  const [steps, setSteps] = useState([0, 0, 0])

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    let debounceTimer = null
    let isSnapping = false

    function handleScroll() {
      if (isSnapping) return

      const sectionTop = section.offsetTop
      const sectionHeight = section.offsetHeight
      const viewportHeight = window.innerHeight
      const scrollable = sectionHeight - viewportHeight
      const scrolled = window.scrollY - sectionTop

      if (scrolled < 0 || scrolled > scrollable) return

      const progress = scrolled / scrollable
      const translateX = -(progress * (IDEAS.length - 1) * 100)
      track.style.transform = `translateX(${translateX}vw)`

      const cardIndex = Math.min(Math.floor(progress * IDEAS.length), IDEAS.length - 1)
      setActiveCard(cardIndex)

      clearTimeout(debounceTimer)
      debounceTimer = setTimeout(() => {
        const nearestCard = Math.round(progress * (IDEAS.length - 1))
        const targetProgress = nearestCard / (IDEAS.length - 1)
        const targetScrollY = sectionTop + targetProgress * scrollable
        if (Math.abs(window.scrollY - targetScrollY) > 5) {
          isSnapping = true
          window.scrollTo({ top: targetScrollY, behavior: 'smooth' })
          setTimeout(() => { isSnapping = false }, 600)
        }
      }, 80)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(debounceTimer)
    }
  }, [])

  const advanceStep = (ideaIdx) => {
    setSteps((prev) => {
      const next = [...prev]
      if (next[ideaIdx] < IDEAS[ideaIdx].totalSteps - 1) {
        next[ideaIdx] += 1
      }
      return next
    })
  }

  return (
    <section
      id="ideas"
      className="ideas-outer"
      aria-label="ideas worth building"
      ref={sectionRef}
    >
      <div className="ideas-sticky">
        <div className="ideas__header reveal" ref={headerRef}>
          <p className="ideas__label">Ideas</p>
          <h2 className="ideas__heading">Ideas worth building.</h2>
        </div>

        <div className="ideas-track" ref={trackRef}>
          {IDEAS.map((idea, i) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              isActive={activeCard === i}
              stepIndex={steps[i]}
              onAdvance={() => advanceStep(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── IdeaCard ──────────────────────────────────────────────────────────────────

function IdeaCard({ idea, isActive, stepIndex, onAdvance }) {
  const screens = SCREENS[idea.id]
  const isComplete = stepIndex >= idea.totalSteps - 1

  return (
    <div className={`idea-card${isActive ? ' active' : ''}`}>
      {/* Left: text content */}
      <div className="idea__content">
        <p className="idea__number" aria-hidden="true">{idea.number}</p>
        <p className="idea__tag">{idea.tag}</p>
        <h3 className="idea__title">{idea.title}</h3>
        <p className="idea__problem">{idea.problem}</p>
        <div className="idea__thinking">
          <p className="idea__thinking-label">My thinking</p>
          <p>{idea.thinking}</p>
        </div>
      </div>

      {/* Right: demo */}
      <div className="idea__demo-wrapper">
        <div className="screens-wrap">
          {screens.map((ScreenComp, si) => (
            <div key={si} className={`screen${stepIndex === si ? ' on' : ''}`}>
              <ScreenComp />
            </div>
          ))}
        </div>
        {/* Advance button is OUTSIDE screens-wrap — never inside a screen div */}
        {!isComplete && (
          <button
            className="advance-btn"
            onClick={onAdvance}
            aria-label={`Next step: ${idea.stepLabels[stepIndex]}`}
          >
            {idea.stepLabels[stepIndex]}
          </button>
        )}
        <p className="step-counter" aria-live="polite">
          {isComplete ? 'Complete ✓' : `Step ${stepIndex + 1} of ${idea.totalSteps}`}
        </p>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Write the new Ideas.css**

```css
/* ─── Outer scroll space (300vh = 3 cards) ─── */
.ideas-outer {
  height: 300vh;
  position: relative;
}

/* ─── Sticky viewport container ────────────── */
.ideas-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
}

/* ─── Section header ────────────────────────── */
.ideas__header {
  padding: 3rem var(--space-page, 2rem) 2rem;
  flex-shrink: 0;
}

.ideas__label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 0.75rem;
}

.ideas__heading {
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  letter-spacing: -0.02em;
}

/* ─── Horizontal track ──────────────────────── */
.ideas-track {
  display: flex;
  width: 300vw;
  flex: 1;
  will-change: transform;
}

/* ─── Individual idea card ──────────────────── */
.idea-card {
  width: 100vw;
  flex-shrink: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  padding: 0 var(--space-page, 2rem);
  /* CRITICAL: visibility: hidden prevents child .screen.on from intercepting clicks on active card */
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.25s, visibility 0.25s;
}

.idea-card.active {
  opacity: 1;
  visibility: visible;
}

/* ─── Text content (left column) ────────────── */
.idea__number {
  font-size: 4.5rem;
  font-weight: 900;
  color: var(--color-green-tint);
  line-height: 1;
  margin-bottom: 0.75rem;
  letter-spacing: -0.04em;
  font-family: var(--font-heading);
}

.idea__tag {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-gold);
  margin-bottom: 0.75rem;
}

.idea__title {
  font-size: clamp(1.4rem, 2.5vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
}

.idea__problem {
  font-size: 0.95rem;
  line-height: 1.75;
  opacity: 0.68;
  margin-bottom: 1.5rem;
}

.idea__thinking {
  background: var(--color-green-tint);
  border-left: 3px solid var(--color-green);
  padding: 1rem 1.25rem;
  font-size: 0.88rem;
  line-height: 1.7;
  opacity: 0.85;
}

.idea__thinking-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-green-dark);
  margin-bottom: 0.5rem;
}

/* ─── Demo wrapper (right column) ───────────── */
.idea__demo-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* ─── Screen stack ──────────────────────────── */
.screens-wrap {
  position: relative;
  width: 100%;
  height: 380px;
  background: #0d1a10;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(122, 158, 130, 0.15);
}

.screen {
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s;
}

.screen.on {
  opacity: 1;
  pointer-events: auto;
}

/* ─── Advance button (outside screens-wrap) ─── */
.advance-btn {
  align-self: flex-start;
  background: var(--color-green, #1a2e20);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.6rem 1.2rem;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
  font-family: var(--font-body);
}

.advance-btn:hover {
  opacity: 0.82;
}

/* ─── Step counter ──────────────────────────── */
.step-counter {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  opacity: 0.38;
  color: var(--color-text);
}

/* ─── Shared demo screen styles ─────────────── */
.demo-screen {
  height: 100%;
  display: flex;
  flex-direction: column;
  color: #fff;
  font-family: var(--font-body);
}

.demo-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.03);
  flex-shrink: 0;
}

.demo-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: rgba(122, 158, 130, 0.7);
  flex-shrink: 0;
}

.demo-title {
  font-size: 0.7rem;
  font-weight: 600;
  opacity: 0.6;
  letter-spacing: 0.04em;
}

.demo-body {
  padding: 1.25rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  flex: 1;
}

.demo-body--scroll {
  overflow-y: auto;
}

.demo-text {
  font-size: 0.88rem;
  opacity: 0.85;
  line-height: 1.55;
}

.demo-text--sm {
  font-size: 0.75rem;
}

.demo-text--muted {
  opacity: 0.5;
}

/* Setup screen */
.demo-setup-icon {
  font-size: 1.8rem;
}

.demo-steps-list {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.demo-step {
  font-size: 0.78rem;
  opacity: 0.45;
  padding: 0.2rem 0;
}

.demo-step--done {
  opacity: 0.9;
  color: #7ae075;
}

.demo-step--active {
  opacity: 1;
  color: var(--color-gold, #c9a84c);
}

.demo-btn {
  background: rgba(122, 158, 130, 0.25);
  color: rgba(200, 230, 210, 0.9);
  border: 1px solid rgba(122, 158, 130, 0.4);
  border-radius: 6px;
  padding: 0.45rem 0.9rem;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  align-self: flex-start;
  font-family: inherit;
}

.demo-btn--ghost {
  background: transparent;
  border-color: rgba(255, 255, 255, 0.18);
  color: rgba(255, 255, 255, 0.55);
}

/* Checkout screen */
.demo-product-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem;
  background: rgba(255, 255, 255, 0.04);
  border-radius: 8px;
}

.demo-product-thumb {
  font-size: 1.6rem;
  flex-shrink: 0;
}

.demo-price {
  font-size: 1rem;
  font-weight: 700;
  color: rgba(200, 240, 210, 0.9);
  margin-top: 0.2rem;
}

.demo-overlay-banner {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(201, 168, 76, 0.12);
  border: 1px solid rgba(201, 168, 76, 0.28);
  border-radius: 8px;
  padding: 0.55rem 0.75rem;
  color: rgba(255, 210, 100, 0.9);
}

/* Breakdown screen */
.demo-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
  padding: 0.38rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  opacity: 0.72;
}

.demo-row--alert {
  color: #f87171;
  opacity: 1;
}

.demo-row--total {
  font-weight: 700;
  font-size: 0.92rem;
  opacity: 1;
  border-bottom: none;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  padding-top: 0.55rem;
  margin-top: 0.2rem;
}

.demo-tip {
  font-size: 0.74rem;
  color: rgba(122, 200, 130, 0.8);
}

/* Scan screen */
.demo-scan-bar {
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(122, 200, 130, 0.8), transparent);
  border-radius: 2px;
  animation: scan 1.6s ease-in-out infinite;
}

@keyframes scan {
  0%, 100% { opacity: 0.25; }
  50% { opacity: 1; }
}

.demo-tx-feed {
  display: flex;
  flex-direction: column;
  gap: 0.38rem;
}

.demo-tx {
  font-size: 0.75rem;
  opacity: 0.6;
  padding: 0.3rem 0.5rem;
  background: rgba(255, 255, 255, 0.04);
  border-radius: 4px;
}

/* Fairness screen */
.demo-fairness-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.78rem;
}

.demo-fairness-row > span:first-child {
  width: 48px;
  opacity: 0.8;
}

.demo-fairness-row > span:last-child {
  width: 32px;
  text-align: right;
  opacity: 0.65;
}

.demo-bar-wrap {
  flex: 1;
  height: 7px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.demo-bar-fill {
  height: 100%;
  background: rgba(122, 200, 130, 0.65);
  border-radius: 4px;
}

.demo-bar-fill--low {
  background: rgba(248, 113, 113, 0.5);
}

/* Conversation screen */
.demo-bubble {
  background: rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  border-top-left-radius: 2px;
  padding: 0.7rem 0.85rem;
  font-size: 0.78rem;
  line-height: 1.6;
  opacity: 0.85;
}

.demo-actions {
  display: flex;
  gap: 0.5rem;
}

/* Upload screen */
.demo-drop-zone {
  border: 2px dashed rgba(122, 158, 130, 0.35);
  border-radius: 12px;
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
  text-align: center;
}

/* Risk screens */
.demo-risk {
  padding: 0.6rem 0.7rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  border-left: 3px solid;
  margin-bottom: 0.5rem;
}

.demo-risk--high {
  border-left-color: #f87171;
}

.demo-risk--med {
  border-left-color: #fbbf24;
}

.demo-risk-badge {
  font-size: 0.62rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  opacity: 0.65;
  display: block;
  margin-bottom: 0.2rem;
}

.demo-risk-name {
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 0.2rem;
}

/* Lang toggle */
.demo-lang-toggle {
  display: flex;
  gap: 0.35rem;
  margin-bottom: 0.25rem;
}

.demo-lang-btn {
  padding: 0.22rem 0.55rem;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: transparent;
  color: rgba(255, 255, 255, 0.55);
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
}

.demo-lang-btn--active {
  background: rgba(122, 158, 130, 0.22);
  border-color: rgba(122, 158, 130, 0.45);
  color: rgba(200, 230, 210, 0.9);
}

/* Chat screen */
.demo-chat-msg {
  max-width: 88%;
  padding: 0.55rem 0.75rem;
  border-radius: 10px;
  font-size: 0.77rem;
  line-height: 1.55;
  margin-bottom: 0.6rem;
}

.demo-chat-msg--user {
  background: rgba(122, 158, 130, 0.22);
  color: rgba(200, 230, 210, 0.9);
  border-bottom-right-radius: 2px;
  align-self: flex-end;
  margin-left: auto;
}

.demo-chat-msg--ai {
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.8);
  border-bottom-left-radius: 2px;
}

/* Complete screen */
.demo-screen--complete {
  background: rgba(122, 158, 130, 0.07);
}

.demo-complete {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  padding: 2rem;
  text-align: center;
}

.demo-complete-check {
  font-size: 1.8rem;
  color: #7ae075;
}

.demo-complete-text {
  font-size: 1.05rem;
  font-weight: 700;
  opacity: 0.9;
}

/* ─── Responsive fallback ───────────────────── */
@media (max-width: 900px) {
  .ideas-outer {
    height: auto;
  }

  .ideas-sticky {
    position: static;
    height: auto;
    overflow: visible;
  }

  .ideas-track {
    flex-direction: column;
    width: 100%;
    transform: none !important;
  }

  .idea-card {
    width: 100%;
    grid-template-columns: 1fr;
    opacity: 1;
    visibility: visible;
    padding: 3rem var(--space-page, 2rem);
    border-bottom: 1px solid var(--color-border, rgba(0, 0, 0, 0.08));
  }
}
```

- [ ] **Step 3: Delete IdeaDemo files**

```bash
rm src/demos/IdeaDemo1.jsx src/demos/IdeaDemo2.jsx src/demos/IdeaDemo3.jsx
```

- [ ] **Step 4: Verify**

Run `npm run dev`. Confirm:
- No import errors in console (IdeaDemo imports are gone)
- Scrolling through the Ideas section horizontally transitions through 3 cards
- Active card is visible, inactive cards are not (visibility: hidden)
- Advance button advances through demo steps for each card
- Step counter increments correctly
- At mobile breakpoint (< 900px): cards stack vertically, all visible

- [ ] **Step 5: Commit**

```bash
git add src/sections/Ideas.jsx src/sections/Ideas.css
git rm src/demos/IdeaDemo1.jsx src/demos/IdeaDemo2.jsx src/demos/IdeaDemo3.jsx
git commit -m "feat: rewrite Ideas with horizontal scroll and inline step-through demos"
```

---

## Task 11: App.jsx — register Leadership and BeyondWork, fix section order

**Files:**
- Modify: `src/App.jsx`

Section order per spec: Hero → About → Timeline → CaseStudies → Ideas → Leadership → Philosophy → Skills → BeyondWork → Contact

- [ ] **Step 1: Update App.jsx**

```jsx
import './index.css'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import About from './sections/About'
import Timeline from './sections/Timeline'
import CaseStudies from './sections/CaseStudies'
import Ideas from './sections/Ideas'
import Leadership from './sections/Leadership'
import Philosophy from './sections/Philosophy'
import Skills from './sections/Skills'
import BeyondWork from './sections/BeyondWork'
import Contact from './sections/Contact'

function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Timeline />
        <CaseStudies />
        <Ideas />
        <Leadership />
        <Philosophy />
        <Skills />
        <BeyondWork />
        <Contact />
      </main>
    </>
  )
}

export default App
```

- [ ] **Step 2: Verify full page**

Run `npm run dev`. Scroll through the entire page top to bottom and confirm:

| # | Section | Spot-check |
|---|---------|------------|
| 1 | Hero | New headline + eyebrow |
| 2 | About | 3-paragraph real bio |
| 3 | Experience | 4 expandable cards with bullet lists |
| 4 | What I've Built | 2 platform cards, Problem/Solution/Impact |
| 5 | Ideas | Horizontal scroll, 3 cards with step demos |
| 6 | Leadership | 3 principles + styles + Clifton strengths |
| 7 | Philosophy | 4 real principles numbered 01-04 |
| 8 | Skills | 4 categories with real skill bars |
| 9 | Beyond Work | 2×2 grid, hover lifts card + rotates icon |
| 10 | Contact | Real phone, email, LinkedIn |

- [ ] **Step 3: Commit**

```bash
git add src/App.jsx
git commit -m "feat: register Leadership and BeyondWork sections, finalize section order"
```

---

## Task 12: Final verification commit

- [ ] **Step 1: Run full build to catch any remaining issues**

```bash
npm run build
```

Expected: Build succeeds with no errors. Warnings about unused variables are OK; errors are not.

- [ ] **Step 2: Commit build verification**

```bash
git add -A
git status
# Confirm nothing unexpected is staged
git commit -m "chore: verify portfolio redesign build passes"
```

---

## Done

All 10 sections updated with real content. Two new sections (Leadership, BeyondWork) added. Ideas section fully rewritten with horizontal scroll and inline demos. IdeaDemo files deleted. Section order matches spec.
