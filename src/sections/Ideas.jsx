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
