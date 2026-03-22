# Portfolio Design Document
**Date:** 2026-03-21
**Project:** Personal PM Portfolio
**Status:** Approved

---

## Purpose

A creative, interactive personal portfolio for a Product Manager. Not a static resume — a living depiction of identity, thinking, and craft. Serves as a bold, engaging showcase for hiring managers, peers, executives, and investors simultaneously.

---

## Architecture

**Stack:** React + Vite
**Deployment:** Vercel
**Pattern:** Single-page app with scroll-based storytelling and anchor navigation

**Directory structure:**
```
my-portfolio/
├── public/
│   └── resume.pdf              # Uploaded resume, served as static asset
├── src/
│   ├── components/
│   │   ├── Cursor.jsx          # Global custom cursor overlay
│   │   ├── Nav.jsx             # Sticky smart nav with anchor links
│   │   └── ...                 # Shared UI primitives
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Timeline.jsx
│   │   ├── CaseStudies.jsx
│   │   ├── Ideas.jsx
│   │   ├── Philosophy.jsx
│   │   ├── Skills.jsx
│   │   └── Contact.jsx
│   ├── demos/                  # Inline interactive prototype components
│   │   ├── IdeaDemo1.jsx
│   │   ├── IdeaDemo2.jsx
│   │   └── IdeaDemo3.jsx
│   └── App.jsx
```

---

## Navigation

- Sticky nav at the top
- Smart behavior: hides on scroll down, reappears on scroll up
- Anchor links jump to each section
- Collapses to hamburger menu on mobile
- Active section highlighted in nav

---

## Sections

### 1. Hero
- Full viewport height
- Bold statement headline (not just a job title — a real identity statement)
- Animated subtitle cycling through PM identity facets
- **Horizontal marquee ticker** of key skill snippets (1–2 word each): e.g. `Systems Thinker · User Obsessed · Data-Informed · Zero-to-One · Roadmap Builder`
- Infinite scroll, auto-playing, subtle speed

### 2. About
- Short, punchy human paragraph — personality first, not a bio dump
- Optional subtle photo or illustrated element

### 3. Career Timeline
- Vertical or horizontal scrolling timeline
- Each role: company, title, key impact (1–2 lines)
- Clicking a card expands it with full detail
- Bold, scannable, story-driven

### 4. Case Studies
- 2–3 featured case studies
- Card expands into full breakdown: Problem → Insight → Solution → Outcome
- Clean, structured narrative format

### 5. Ideas (Product Concepts)
- 2–3 original product ideas
- Each contains:
  - The user problem being solved
  - Thought process and reasoning
  - Inline interactive HTML/JS prototype demo
- This is the showstopper section — most interactive

### 6. Philosophy
- Product mantras and principles
- Large, editorial typographic treatment
- Not a bulleted list — bold statements with visual weight

### 7. Skills & Tools
- Categorized (e.g. Product Strategy, Execution, Tools, Soft Skills)
- Visually engaging — not a tag cloud
- Animated reveal per category on scroll
- Interactive hover states

### 8. Contact
- Callable phone number (`tel:` link — tappable on mobile)
- Emailable address (`mailto:` link — works on all devices)
- Resume download button (links to `public/resume.pdf` with `download` attribute)
- Warm, direct tone — clear CTA to connect

---

## Visual Design System

### Color Palette
| Role | Name | Hex |
|---|---|---|
| Primary accent | Forest green | `#33812F` |
| Dark shade | Deep forest | `#1E5C1B` |
| Light tint | Sage | `#EAF2E9` |
| Background | Warm off-white | `#F8FAF8` |
| Text | Green-tinted near-black | `#0D1A0C` |
| Pop accent | Warm gold | `#C9892A` |

### Typography
- **Headings:** Geist (geometric sans-serif)
- **Body:** Clean sans-serif, lighter weight (same family or companion)
- **Accent / mantras / quotes:** Contrasting serif or display font for personality moments

### Layout
- Max content width: ~1200px, centered
- Generous section padding — sections breathe
- Hero is full viewport height

---

## Motion & Interaction

### Scroll Animations
- Sections fade + slide up on scroll enter (Intersection Observer, no heavy libs)
- Subtle, not dramatic

### Custom Cursor
- Global `Cursor.jsx` component tracks mouse position
- **States:**
  - Default: clean dot + ring
  - Interactive (links, cards): expands + shows label ("explore", "read", etc.)
  - Demo: distinct state for prototype areas
- Smooth morphing between states
- Not frilly — intentional and clear

### Hover States
- Cards: subtle lift + accent color reveal
- Links: cursor state change makes clickability obvious
- All hover changes are clear signals, not decoration

### General
- No autoplay animations except the Hero ticker
- Everything else triggered by scroll or user interaction

---

## Resume
- Stored at `public/resume.pdf`
- User uploads their own PDF to this path
- Served as a static asset by Vite
- Contact section uses `<a href="/resume.pdf" download>` for cross-device download
