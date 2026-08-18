# DECISIONS.md — Acdyon Frontend Challenge (Part 2: Premium Home Page)

## 1. Why this approach over the obvious alternative?
*Track Note: We selected Part 2 (The Premium Home Page) per challenge instructions.*

**The Decision**: Building a custom React component architecture styled with hand-crafted Vanilla CSS design tokens and native SVG visualizations, rather than pulling in a heavy UI component framework (e.g., Material UI, Chakra UI) or an off-the-shelf landing page template.

**Why this approach**:
- **Engineering Craft & Layout Mastery**: Demonstrates fundamental CSS layout control (Flexbox, CSS Grid, custom properties, responsive breakpoints) and DOM manipulation rather than assembling third-party pre-styled components.
- **Explainability**: Every state hook, scroll handler, and CSS token is lightweight, transparent, and easy to explain line-by-line during a technical interview.
- **Performance & Zero Bloat**: Delivers an instant-loading, performant bundle (~66KB gzipped JS) with zero UI library overhead.

---

## 2. One trade-off made under the time limit & what would be done with a real week

**The Trade-off**: Utilized an illustrative, reactive client-side dataset with multiplier matrices for the interactive dashboard tabs and date-range switcher, rather than wiring up a live backend or complex canvas animation library.

**Why this trade-off was made**:
- Part 2 focuses on creating an exceptional, responsive, and believable product home page. Delivering a zero-bug, accessible, 390px/1440px responsive experience with a working signal-to-evidence micro-interaction was prioritized over backend infrastructure.

**What would be done with a full week**:
1. **Live Event Stream**: Connect the dashboard to a lightweight WebSocket mock service streaming simulated telemetry events in real time.
2. **Interactive Chart Tooltips**: Implement interactive cursor-tracking SVG/D3 tooltips displaying precise timestamps and conversion deltas.
3. **Automated Testing Suite**: Add end-to-end Playwright tests covering mobile drawer toggles, tab switching, and keyboard focus flows.

---

## 3. Where AI tools were used & what was personally verified or changed

**Where AI tools were used**:
- Initial component scaffolding and drafting initial SVG coordinate arrays for the sparklines and trend charts.
- Brainstorming the product pitch framing ("Product intelligence, without the noise").

**What was personally verified & rewritten**:
- **State Logic & Interactivity**: Hand-coded and validated the tab switching, date-range multiplier logic, signal evidence expansion (`useState`), toast feedback, and modal dialog handlers.
- **Design System & Contrast Calibration**: Created a custom design token system in `App.css` ensuring strict WCAG AA/AAA contrast across both the dark landing page and the crisp embedded light product dashboard.
- **Accessibility & Motion Compliance**: Verified semantic HTML5 tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), ARIA attributes (`role="tab"`, `aria-selected`, `aria-expanded`), visible focus outlines (`:focus-visible`), and `prefers-reduced-motion` support.
- **Responsive Testing & Build Quality**: Verified layout integrity at 390px (mobile drawer, stacked cards, zero horizontal scroll) and 1440px desktop width, and ensured clean production builds (`npm run build`).

