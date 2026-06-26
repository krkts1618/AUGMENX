# AugMenX | Enterprise AI Workflow Orchestration & Intelligent Automation

AugMenX is an award-winning, enterprise-grade SaaS landing page showcasing premium design, modular component architecture, and high-performance interactive interfaces. Built for scale, security, and velocity, it communicates sophistication, trust, and technical excellence.

---

## 🛠️ Technology Stack

- **Core Framework**: React 19 + TypeScript + Vite 8
- **Styling Engine**: Tailwind CSS v4 (using the high-performance `@tailwindcss/vite` compiler)
- **Programming Language**: TypeScript (Strict Mode)
- **Icons & Assets**: Custom SVG geometry system

---

## 📂 Project Architecture

```
augmenx-landing/
├── src/
│   ├── assets/            # Static assets and icons
│   │   └── icons/         # Core SVG icons
│   ├── components/        # Isolated React UI components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── TrustShowcase.tsx
│   │   ├── LiveMetrics.tsx
│   │   ├── ProblemIntro.tsx
│   │   ├── BentoAccordion.tsx
│   │   ├── WorkflowVisualization.tsx
│   │   ├── ArchitectureTimeline.tsx
│   │   ├── PricingEngine.tsx
│   │   ├── Testimonials.tsx
│   │   ├── CTASection.tsx
│   │   └── Footer.tsx
│   ├── config/            # Centralized configurations & matrices
│   │   ├── pricing.ts
│   │   ├── features.ts
│   │   └── testimonials.ts
│   ├── App.tsx            # Main layout orchestration
│   ├── index.css          # Design tokens & keyframes
│   └── main.tsx           # Application entry-point
├── index.html             # SEO tags & fonts loading
├── vite.config.ts         # Vite configuration with Tailwind integration
├── package.json           # Dependencies and scripts
└── tsconfig.json          # TypeScript configurations
```

---

## 🧠 Design Philosophy & Brand Tokens

The visual identity of AugMenX follows a strictly controlled design system loaded via Google Fonts (Inter & JetBrains Mono) and structured hex tokens:

- **Oceanic Noir** (`#172B36`): Dominant rich dark background.
- **Nocturnal Expedition** (`#114C5A`): Establishes border layers, structural depth, and outlines.
- **Arctic Powder** (`#F1F6F4`): Primary cool light text and highlights.
- **Mystic Mint** (`#09E8E2`): Glowing status signals, pulses, and telemetry highlights.
- **Forsythia** (`#FFC801`): Accent highlighting for key CTAs.
- **Deep Saffron** (`#FF9932`): Complements Forsythia with premium gradient sweeps.

---

## 📈 Performance & Animation Philosophy

The landing page runs at **60fps/120fps** using native web APIs. We have strictly prohibited external runtime animation libraries (Framer Motion, GSAP, Headless UI, Radix) to optimize Time to Interactive (TTI) and avoid bundle bloating:

1. **GPU Hardware Acceleration**: Transitions use `transform` and `opacity` exclusively to prevent layout recalculations or paint cycles.
2. **React Render Isolation**: pricing filters (billing cycles and currency conversions) are locally isolated to prevent re-rendering of outer components (e.g. Hero, Testimonials).
3. **No-Re-render Parallax**: Mouse movements on the Hero dashboard directly update CSS custom properties (`--mouse-x` and `--mouse-y`) on a container reference. Parallax transforms are calculated inside pure CSS, generating zero React virtual DOM overhead.
4. **Staggered Scroll Reveals**: Uses the browser's native `IntersectionObserver` to trigger entrance transitions and sequential SVG check reveals only when components enter the viewport.
5. **Key-Based Animations**: Modifying prices triggers a key-based React re-mount, firing the slide-up keyframe (`animate-fade-in-up`) natively via CSS.

---

## ♿ Accessibility & Semantic Standards

- **Semantic HTML**: Built using `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`, and `button` tags. There is exactly one `h1` element on the page.
- **Keyboard Access**: Focus states satisfy WCAG AA recommendations. Segmented toggles, dropdown lists, and accordion nodes support keyboard tabs and trigger keypress actions.
- **ARIA Implementation**: Expandable sections (Mobile Accordion menu) utilize `aria-expanded` and `aria-controls` to declare states to screen readers.
- **Contrast Ratios**: Verified text contrast against Oceanic Noir background using WCAG targets.

---

## 🚀 Installation & Launch

1. **Clone & Navigate**:
   ```bash
   cd C:\Users\krkts\.gemini\antigravity\scratch\augmenx-landing
   ```
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Launch Local Server**:
   ```bash
   npm run dev
   ```
   *Serves the app live at `http://localhost:5173/`.*
4. **Compile Production Bundle**:
   ```bash
   npm run build
   ```
