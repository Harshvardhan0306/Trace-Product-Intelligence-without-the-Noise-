# Trace | Product Intelligence Landing Page

> **Product intelligence, without the noise.**

A polished, high-craft frontend project built for the **Acdyon Technologies Frontend Challenge (Part 2: Premium Home Page)**. Trace is a fictional product analytics platform designed to demonstrate modern web engineering skills, visual restraint, product interaction, and clean component design.

---

## Overview

Trace helps product teams understand how users interact with their software, detect meaningful behavioral changes automatically, and trace root-cause evidence—without digging through raw event streams.

The landing page is designed as a single-page React application that emphasizes:
- **Function-Driven Design**: Clean typography, minimal visual noise, and intentional whitespace.
- **Realistic Product Demonstration**: Tabbed, interactive React dashboard with illustrative analytics data.
- **Interactive Signature Feature**: Dynamic signal detection card with expandable root-cause evidence.
- **Responsive Craft**: Tested and optimized for 390px mobile screens and 1440px desktop displays.
- **Complete Interactivity**: Zero dead buttons or broken navigation links across the page.

---

## Key Features

1. **Header & Navigation**
   - Sticky navbar with backdrop blur and active highlight states.
   - Smooth-scrolling links to `#product`, `#insights`, `#pricing`, and `#about`.
   - Accessible mobile menu drawer for 390px responsive viewports.

2. **Hero Section**
   - 3-second value proposition: *"PRODUCT ANALYTICS — Product intelligence, without the noise."*
   - Clear primary (`Explore Trace`) and secondary (`See how it works`) CTAs.
   - Coded live dashboard preview with pulse indicator and illustrative metrics.

3. **Interactive Product Dashboard**
   - Real coded React interface (no static fallback images).
   - Three interactive tab views: **Overview**, **Feature Usage**, and **User Analytics**.
   - Dynamic time range switcher (`Last 7 days`, `Last 30 days`, `Last 90 days`) that alters metric cards, SVG trend charts, and activity streams.
   - Subtly labeled with *"Illustrative product data"*.

4. **Trace's Signature Feature: Signal Engine**
   - *"Know what changed. Know why."*
   - Interactive signal switcher displaying 3 distinct detected anomalies.
   - Expandable **View evidence** interaction revealing supporting events, metric deltas, and timeline context.

5. **Capabilities Section**
   - **Understand**, **Detect**, **Decide**.
   - Built with custom SVG iconography (no stock emoji or generic illustrations).

6. **Pricing & Transparency**
   - Three structured tiers (Starter, Pro, Enterprise) with interactive plan selection.
   - Includes subtle *"Illustrative pricing tiers"* disclosure and feedback toasts.

7. **About & Final CTA**
   - Concise explanation of Trace's core product philosophy.
   - Primary action focused on bringing users directly back into the live dashboard demo.

8. **Easter Egg**
   - Press `t` or `s` on the keyboard, or click the `Trace` logo 3 times to unlock the hidden signal mode!

---

## Tech Stack

- **Framework**: React 18+
- **Build Tool**: Vite 8
- **Styling**: Vanilla CSS (Hand-crafted design tokens in `App.css` and `index.css`)
- **State Management**: React Hooks (`useState`, `useEffect`)
- **Icons & Graphics**: Inline custom SVGs
- **Dependencies**: Zero UI framework overhead

---

## How to Run Locally

### Prerequisites
- Node.js 18+ and npm

### Steps

```bash
# Clone or navigate to directory
cd trace-landing

# Install dependencies
npm install

# Start local dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Production Build

```bash
# Generate optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

The output will be generated in the `/dist` directory.

---

## Deployment

- **Live URL**: [https://trace-product-intelligence-without.vercel.app/](https://trace-product-intelligence-without.vercel.app/)
- **Platform**: Vercel

```bash
# Production Build & Deploy
npm run build
npx vercel
```

---

## Design Rationale

- **Restrained Visual Aesthetics**: Uses clean typography, a subtle `#7c3aed` purple accent, and thin 1px structural borders rather than heavy gradients or generic AI visual tropes.
- **Honesty in Demo Data**: Avoids fake company logos, fake user counters, or fabricated social proof. All metrics are clearly labeled as illustrative.
- **Performant & Lightweight**: ~66KB gzipped JavaScript footprint with fast 60fps renders and full support for `prefers-reduced-motion`.

---

## AI Usage Disclosure

AI was utilized during project scaffolding to generate component skeletons and initial layout concepts. All React state logic, CSS design system rules, signal evidence expansion, SVG chart math, keyboard event listeners, and accessibility attributes were manually reviewed, rewritten, and tested.

---

&copy; 2026 Trace. Built for the Acdyon Technologies Frontend Challenge.
