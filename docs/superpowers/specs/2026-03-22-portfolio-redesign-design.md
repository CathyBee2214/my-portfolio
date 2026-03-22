# Portfolio Redesign — Design Spec
**Date:** 2026-03-22
**Status:** Approved

---

## Overview

Full content and section overhaul of the existing React/Vite portfolio at `C:/Users/cathe/my-portfolio/`. All placeholder content is replaced with real content from Catherine Bautista's resume and original HTML portfolio. Three new sections are added (Leadership, Beyond Work, and a reordered Ideas section). The audience is hiring managers, peers, and executive leaders across financial services, product, and strategy.

---

## Section Order

1. Hero
2. About
3. Experience *(Timeline)*
4. What I've Built *(renamed from Case Studies)*
5. Ideas *(horizontal scroll)*
6. Leadership *(new)*
7. Philosophy
8. Skills
9. Beyond Work *(new)*
10. Contact

---

## 1. Hero

**Eyebrow:** `Financial Services · Product · Risk · Data · Strategy`

**Headline:**
> Built on audit rigor. Sharpened by data. Ready to lead what's next.

**Subtitle:**
> KPMG trained. AmEx tested. Fluent in the language of risk, product, data, and people — I build things that matter and lead teams that deliver.

**CTA buttons:** Keep existing layout. No "APM Candidate" framing anywhere.

**Implementation notes:**
- Update `Hero.jsx` — replace eyebrow, headline, and subtitle copy only.
- Keep existing animation/layout structure.

---

## 2. About

**Copy:**
> I started in audit at KPMG — where I learned that the most important skill isn't technical fluency, it's knowing what questions to ask. I moved into data analytics, then operations, building systems that connected strategy to execution across hundreds of concurrent initiatives.
>
> Now at American Express, I manage the operational framework for 400+ strategic initiatives — designing platforms, establishing feedback loops, and shipping things that actually get used. My edge is being able to translate between business, tech, risk, and design — and knowing when to build 0-to-1 versus when to stabilize what exists.
>
> I'm not just a product person. I'm a systems thinker who leads teams, drives strategy, and knows how to get complex things done in enterprise environments.

**Implementation notes:**
- Update `About.jsx` copy.

---

## 3. Experience

Section title: **Experience**

Four roles, most recent first:

### Role 1 — American Express
- **Title:** Product & Program Operations Manager
- **Company:** American Express
- **Period:** 2023 – Present
- **Bullets:**
  - Architect dual-system product operations platform using Power Platform — real-time monitoring, user feedback, and stakeholder collaboration for 500+ users across 20 business units
  - Own operational framework for 400+ concurrent strategic initiatives spanning new products, real estate, technology, and compliance; achieved 93% milestone success rate
  - Lead cross-functional intake mechanism for enterprise initiatives with automated risk scoring (impact × likelihood of failure) to provide leadership instant portfolio visibility
  - Drive without authority across business, design, tech, risk, and compliance stakeholders to align on delivery strategy and unblock execution

### Role 2 — KPMG (Senior Associate, Data & Analytics)
- **Title:** Senior Associate, Data & Analytics
- **Company:** KPMG
- **Period:** 2022 – 2023
- **Bullets:**
  - Designed Power BI dashboards and automated reporting workflows, improving operational efficiency 30%
  - Introduced data visualization techniques enabling stakeholders to interpret complex financial data for risk assessment and scoping
  - Partnered with engagement leads to translate analytical findings into strategic recommendations for financial services clients

### Role 3 — KPMG (Associate, Advisory)
- **Title:** Associate, Advisory
- **Company:** KPMG
- **Period:** 2021 – 2022
- **Bullets:**
  - Conducted operational audits across financial services, insurance, and fintech clients — identifying control gaps and recommending remediation
  - Built process documentation and workflow maps that reduced onboarding time for new team members by 25%
  - Supported internal control testing and risk assessment for clients with $1B+ in assets under management

### Role 4 — KPMG (Audit Associate)
- **Title:** Audit Associate
- **Company:** KPMG
- **Period:** 2020 – 2021
- **Bullets:**
  - Executed financial statement audits for public and private clients in banking, asset management, and fintech
  - Coordinated cross-functional audit teams and client documentation across 8+ concurrent engagements
  - Identified material weaknesses and communicated findings to senior management and audit committees

**Implementation notes:**
- Update `ROLES` array in `Timeline.jsx` with these four entries.
- Keep existing component layout and animation.

---

## 4. What I've Built

Section title changes from **Case Studies** → **What I've Built**

Two internal platforms:

### Platform 1 — Enterprise Initiative Tracker
- **Name:** Enterprise Initiative Tracker
- **Subtitle:** AmEx · Internal Platform · 2024
- **Problem:** Enterprise initiatives were scattered and untracked across 20+ business units. Leadership had no real-time visibility into delivery risk.
- **Solution:** Architected a dual-platform operations system on Power Platform. Centralized intake with automated risk scoring (impact × likelihood of failure). Role-based access, real-time monitoring dashboards, and stakeholder collaboration tools.
- **Impact:** 400+ concurrent initiatives managed; 93% milestone success rate; 500+ daily active users across 20 business units.
- **Tags:** Power Platform · Power BI · Operations · 0-to-1

### Platform 2 — Product Feedback & Monitoring Hub
- **Name:** Product Feedback & Monitoring Hub
- **Subtitle:** AmEx · Internal Platform · 2023
- **Problem:** No structured mechanism for product teams to collect user feedback or track adoption metrics across the portfolio.
- **Solution:** Built an integrated feedback loop and monitoring system embedded into the operations platform. Automated user feedback collection, synthesized signals into actionable reports, and gave PMs a single pane of glass for product health.
- **Impact:** Enabled data-driven product decisions for 500+ users; feedback loop reduced decision lag from weeks to days.
- **Tags:** Power Platform · Feedback Systems · Product Operations

**Implementation notes:**
- Update `CaseStudies.jsx` — rename component, update section title prop, replace case study data.
- Component file can remain `CaseStudies.jsx` (rename is cosmetic/content-level only unless refactoring is in scope).

---

## 5. Ideas

Section title: **Ideas Worth Building**

Horizontal scroll effect: 300vh outer wrapper, sticky inner container, JS scroll-to-translate mapping. Snap-to-nearest with 80ms debounce.

Three fintech product ideas with inline step-through demos. All demo logic lives inside `Ideas.jsx` — `IdeaDemo1.jsx`, `IdeaDemo2.jsx`, `IdeaDemo3.jsx` are retired and deleted.

### Critical CSS pattern (visibility bug fix)
Inactive cards must use `visibility: hidden` (not just `pointer-events: none`) to prevent child `.screen.on` elements from intercepting clicks on the active card:

```css
.idea-card { opacity: 0; visibility: hidden; transition: opacity .25s, visibility .25s; }
.idea-card.active { opacity: 1; visibility: visible; }
.screen { position: absolute; inset: 0; opacity: 0; pointer-events: none; }
.screen.on { opacity: 1; pointer-events: auto; }
```

### Advance button pattern
The advance button lives **outside** `.screens-wrap` as a flex sibling — never inside a `.screen` div — so it's always visible and never clipped.

---

### Idea 1 — True Cost Browser Layer

**Problem:** Hidden fees make checkout prices a lie. Users rarely know true cost until it's too late.

**Target users:** Budget-conscious digital shoppers, people with variable income.

**Product thinking:** A browser extension that intercepts checkout and overlays the true cost — including interest (if paying over time), fees, and price-history context. Frictionless, non-judgmental, informative.

**Demo steps (4 steps):**
1. "User sets up extension →" — onboarding screen showing extension install + bank link
2. "Extension activates at checkout →" — simulated checkout page with overlay appearing
3. "See outcome →" — true cost breakdown modal (item: $89.99, interest if financed: +$12.40, historical low: $74.99)
4. ✓ Complete

---

### Idea 2 — Group Finance Mediator

**Problem:** Shared expenses create invisible tension in relationships. Bill-splitting apps track money but not fairness.

**Target users:** Roommates, couples, friend groups, travel partners.

**Product thinking:** Goes beyond bill-splitting — surfaces 3-month patterns, generates fairness summaries, and provides a neutral AI-drafted "conversation starter" to address imbalances without confrontation.

**Demo steps (4 steps):**
1. "AI analyzes 3-month history →" — loading/scanning animation with transaction feed
2. "Fairness summary generated →" — chart showing contribution imbalance between two parties
3. "Conversation starter →" — AI-drafted, empathetic message to open the money conversation
4. ✓ Complete

---

### Idea 3 — Loan Plain-Speak Translator

**Problem:** Loan documents are written to protect lenders, not inform borrowers. Jargon creates invisible walls, especially for first-gen borrowers and ESL users.

**Target users:** First-generation loan seekers, ESL speakers, anyone intimidated by financial documents.

**Product thinking:** Upload any loan document → get a plain-English risk breakdown → translate into your first language → ask an AI follow-up. MVP feature is language translation (EN/ES/ZH supported).

**Demo steps (5 steps):**
1. "Upload document →" — file drop UI, document thumbnail appears
2. "See risk breakdown →" — 3 flagged clauses with plain-language explanations (prepayment penalty, variable rate trigger, balloon payment)
3. "Translate into your language →" — EN/ES/ZH toggle, text re-renders in selected language
4. "Ask the AI a follow-up →" — chat input, example question + AI response about prepayment penalty
5. ✓ Complete

**Default state:** Step 1 active on load. Step counter shows "Step 1 of 5".

---

**Implementation notes:**
- Full rewrite of `Ideas.jsx` — all state, step logic, and screen HTML inline.
- Delete `IdeaDemo1.jsx`, `IdeaDemo2.jsx`, `IdeaDemo3.jsx`.
- Horizontal scroll: 300vh outer `<div>` with sticky inner container. Scroll position maps to `translateX` via JS `scroll` listener.

---

## 6. Leadership *(new section)*

Section title: **Leadership Philosophy**

This is a **new section**, separate from Philosophy. It showcases Catherine as a people leader and strategic thinker — not just a product person.

### Leadership style
A blend of three styles:
- **Transformational** — clear team vision, rallying the team behind shared goals
- **Coach** — builds capacity not dependency; develops people for the long run
- **Participative** — brings the team together to break down problems and co-create solutions; values collaboration for sustainable outcomes

### Clifton Strengths (in order)
1. Restorative
2. Intellection
3. Consistency
4. Harmony
5. Empathy

**16Personalities:** INFJ-T

### Three Leadership Principles

1. **"Everyone comes to the table prepared — data-driven decisions, always."**
   - No gut-feel-only decisions. Preparation and evidence are baseline expectations.

2. **"Build capacity, not dependency."**
   - The goal is a team that grows stronger without needing to route everything through me.

3. **"An interim solution beats paralysis while the right answer is designed."**
   - When the team is stuck, a thoughtful bridge solution keeps momentum and buys time for the right long-term design.

### Layout
Three principle cards (each with quote + short elaboration). Below: Clifton Strengths shown as a horizontal tag list. INFJ-T badge shown discretely.

**Implementation notes:**
- Create `src/sections/Leadership.jsx` and `src/sections/Leadership.css` (new files).
- Register in `App.jsx` between Ideas and Philosophy.

---

## 7. Philosophy

Section title: **Product Philosophy** *(or keep existing title from component)*

Four personalized principles (replace all existing placeholder mantras):

1. **"Turn complexity into clarity by starting with real user problems, learning quickly, and building products that empower people to move forward with confidence."**

2. **"Enterprise thinking isn't a constraint — it's a design input. The best products work inside the system, not around it."**

3. **"Operational rigor is a product skill. Feedback loops, intake design, and delivery tracking are features, not overhead."**

4. **"The best cross-functional work happens when everyone understands the user problem first and the org chart second."**

**Implementation notes:**
- Update `Philosophy.jsx` — replace principles array, keep layout/animation.

---

## 8. Skills

Section title: **Skills**

Four categories (Jira and Python removed):

### Leadership & Strategy
- Transformational Leadership · Team Development & Coaching · Executive Communication · Stakeholder Influence Without Authority · Strategic Direction Setting · Roadmap Planning · 0-to-1 Thinking · Enterprise Thinking · Program Management · Risk Management

### Project & Product Management
- Agile & Waterfall Delivery · Sprint Planning · Intake Design · Operational Frameworks · Launch Coordination · Milestone Tracking · Capacity Planning · Resource Allocation · User Research · Feedback Loop Design

### Data & Analytics
- Power BI · Power Platform · SQL · Data Visualization · Dashboard Design · Operational Reporting · KPI Frameworks · Quantitative & Qualitative Analysis

### Domain Expertise
- Financial Services · Audit & Compliance · Risk Assessment · Internal Controls · Fintech · Product Operations · Process Automation · Cross-functional Program Delivery

**Implementation notes:**
- Update `Skills.jsx` — replace categories and skills arrays, keep layout.

---

## 9. Beyond Work *(new section)*

Section title: **Beyond Work**

Four static hobby cards in a 2×2 grid. No animations. Hover interaction only.

### Hover behavior
- Card lifts: `translateY(-8px) scale(1.015)`
- Deep layered shadow appears
- Border gets a subtle green tint (`rgba(122,158,130,.35)`)
- Inner radial glow fades in
- **Icon rotates** with spring easing: `rotate(12deg) scale(1.12)`, `transition: transform .55s cubic-bezier(.34,1.56,.64,1)`
- Badge gets green background tint
- Corner dot pulses green

### Four cards

| Badge | Icon | Title | Copy |
|---|---|---|---|
| Ongoing Lab | 🍳 | Cooking & Experimenting | I test new dishes, rate my experiments — the best and the truly disastrous ones — and iterate. My kitchen is basically a product lab: hypothesis, test, feedback, repeat. |
| Active | 🧗 | Rock Climbing & Bowling | Climbing taught me that every route has a solution — you just haven't found the right sequence yet. A great reminder for product problems. Bowling keeps me humble. |
| Creating | 🏺 | Pottery | There's something grounding about building something tangible with your hands. Pottery reminds me that constraints — the clay, the wheel — often produce the most interesting outcomes. |
| Always On | 📚 | Lifelong Learning | I'm always hunting for the next interesting skill, book, or course. Whether AI safety, behavioral economics, or a new language — I treat learning like a competitive advantage. |

**Implementation notes:**
- Create `src/sections/BeyondWork.jsx` and `src/sections/BeyondWork.css` (new files).
- Register in `App.jsx` after Skills.
- Reference approved visual: `beyond-work-v4.html` in brainstorm directory.

---

## 10. Contact

Section title: **Let's Connect** *(or keep existing)*

**Phone:** (716) 986-2553
**Email:** catherine-bautista@hotmail.com
**LinkedIn:** include LinkedIn link (use placeholder URL if not provided; do not invent a URL)

**Implementation notes:**
- Update `Contact.jsx` with real contact info.

---

## File Changes Summary

### Modified files
| File | Change |
|---|---|
| `src/sections/Hero.jsx` | Replace eyebrow, headline, subtitle |
| `src/sections/About.jsx` | Replace bio copy |
| `src/sections/Timeline.jsx` | Replace `ROLES` array with 4 real roles |
| `src/sections/CaseStudies.jsx` | Replace case studies, update section title to "What I've Built" |
| `src/sections/Ideas.jsx` | Full rewrite — inline demo logic, horizontal scroll, 3 ideas |
| `src/sections/Philosophy.jsx` | Replace principles array |
| `src/sections/Skills.jsx` | Replace categories and skills |
| `src/sections/Contact.jsx` | Replace contact info |
| `src/App.jsx` | Register Leadership and BeyondWork; update section order |

### New files
| File | Purpose |
|---|---|
| `src/sections/Leadership.jsx` | New Leadership section component |
| `src/sections/Leadership.css` | Leadership section styles |
| `src/sections/BeyondWork.jsx` | New Beyond Work section component |
| `src/sections/BeyondWork.css` | Beyond Work section styles |

### Deleted files
| File | Reason |
|---|---|
| `src/sections/IdeaDemo1.jsx` | Demo logic moved inline to Ideas.jsx |
| `src/sections/IdeaDemo2.jsx` | Demo logic moved inline to Ideas.jsx |
| `src/sections/IdeaDemo3.jsx` | Demo logic moved inline to Ideas.jsx |

---

## Design Tokens & Visual Consistency

Maintain existing design token usage from the current codebase (CSS variables for colors, typography, spacing). New sections (Leadership, BeyondWork) should use the same token system observed in existing sections.

The Beyond Work card dark green (`#1a2e20`) matches the existing portfolio palette. Sage green accent (`rgba(122,158,130,...)`) is consistent with the existing sage/forest color system.

---

## Out of Scope

- No new routing or page structure
- No changes to global nav or footer
- No third-party integrations
- No Origin Story section (explicitly decided against during brainstorm)
- No changes to existing CSS design tokens or global styles
