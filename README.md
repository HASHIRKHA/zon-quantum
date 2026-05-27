<div align="center">

<br />

# ZON QUANTUM

### *Not Just a Grade. It's a Moment. It's History.*

<p align="center">
  <a href="https://zon-quantum.vercel.app">
    <img src="https://img.shields.io/badge/Live%20Site-zon--quantum.vercel.app-C9A54C?style=for-the-badge&logo=vercel&logoColor=white" />
  </a>
  &nbsp;
  <img src="https://img.shields.io/badge/Next.js-16.2.6-black?style=for-the-badge&logo=next.js&logoColor=white" />
  &nbsp;
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  &nbsp;
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Three.js-R3F-black?style=flat-square&logo=three.js" />
  &nbsp;
  <img src="https://img.shields.io/badge/Framer_Motion-12-ff0055?style=flat-square" />
  &nbsp;
  <img src="https://img.shields.io/badge/GSAP-3-88ce02?style=flat-square" />
  &nbsp;
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white" />
  &nbsp;
  <img src="https://img.shields.io/badge/Turbopack-enabled-FF6154?style=flat-square" />
</p>

<br />

</div>

---

## Overview

ZON Quantum is a **cinematic, award-level frontend** for a premier card grading company — built entirely in the **deep-space luxury** design language. Every pixel breathes. Every scroll triggers a story. Every card glows with its own universe.

This is not a template. This is not a scaffold. This is a handcrafted production experience.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 App Router + TypeScript (strict) |
| **3D Rendering** | React Three Fiber + `@react-three/drei` |
| **Scroll Animation** | GSAP 3 + ScrollTrigger |
| **Component Animation** | Framer Motion 12 |
| **Smooth Scroll** | Lenis |
| **Styling** | Tailwind CSS v4 |
| **Fonts** | Orbitron (display) · Space Grotesk (body) |
| **Build** | Turbopack |
| **Deploy** | Vercel (Edge Network) |

---

## Pages

| Route | Description |
|---|---|
| `/` | Cinematic hero — full-viewport video, 3D flying card slabs, light beams, golden pedestal |
| `/about` | Origin story, team, philosophy — constellation particle field background |
| `/grading` | Grade scale system — 3D card tilt, interactive hover environment |
| `/events` | Starfall Events — shooting stars, animated event cards |
| `/submissions` | Submission flow — orbital progress system, tier selector, animated form |
| `/cereal-lookup` | CEREAL ID search — grade breakdown, proof photos, population report |
| `/cereal-lookup/[id]` | Per-card 3D detail — color-adaptive slab, orbital rings, particles |
| `/contact` | Radar ping UI, live FAQ accordion, animated contact form |
| `/policy` | Privacy policy |
| `/terms` | Terms of service |

---

## Design System

```
Background    #000000 → #060610
Gold          #C9A54C · #D4AF37
Beam — Blue   #00BFFF
Beam — Purple #9B59FF
Beam — Red    #FF1744
Beam — Green  #00E676
Beam — Yellow #FFD600
```

### Card Color Themes

Each card slab has a fully adaptive color environment — lights, rings, particles, and glow all derive from a single theme definition in `lib/card-themes.ts`.

| Card | Primary | Shader |
|---|---|---|
| Cosmic Eclipse | Purple `#9B59FF` | iridescent |
| Celestial Wraith | Blue `#00BFFF` | prismatic |
| Ember Dragon | Orange `#FF6B35` | fire |
| Verdant Guardian | Green `#00E676` | electric |
| Thunder Titan | Electric Blue `#00B4D8` | electric |
| Golden Legend | Gold `#FFD700` | iridescent |
| Omniverse Prime | Rainbow prismatic | hue-shift |
| Luminous Phoenix | Amber `#FF8C00` | fire |

---

## Project Structure

```
zon-quantum/
├── app/
│   ├── layout.tsx              # Root layout — Navbar, Footer, Lenis, CustomCursor
│   ├── template.tsx            # Gold wipe page transition (AnimatePresence)
│   ├── page.tsx                # Home
│   ├── about/                  # About
│   ├── grading/                # Grading scale
│   ├── events/                 # Starfall Events
│   ├── submissions/            # Submission flow
│   ├── cereal-lookup/          # CEREAL search + [id] detail
│   ├── contact/                # Contact + FAQ
│   ├── policy/                 # Privacy
│   └── terms/                  # Terms
│
├── components/
│   ├── canvas/                 # React Three Fiber 3D components
│   │   ├── SpaceCanvas         # Root R3F canvas
│   │   ├── StarField           # 3 000-point particle drift
│   │   ├── GalaxySpiral        # Rotating galaxy top-center
│   │   ├── LightBeams          # 6 colored vertical beam cylinders
│   │   ├── FlyingCards         # Diagonal card slab entry animation
│   │   ├── HeroPedestal        # Golden multi-tier circular stage
│   │   └── CardSlab3D          # Per-card holographic slab
│   ├── layout/
│   │   ├── Navbar              # Glass morphism + scroll transition
│   │   └── Footer              # Deep space footer
│   ├── providers/
│   │   └── LenisProvider       # Smooth scroll wrapper
│   ├── sections/
│   │   ├── HeroSection         # Video hero + canvas overlay
│   │   ├── FeatureBar          # Animated stat pills + orbital icons
│   │   ├── ScrollStory         # Parallax narrative panels
│   │   └── CardShowcase        # Card grid with 3D hover
│   └── ui/
│       ├── GoldButton          # Primary CTA component
│       ├── CustomCursor        # Ring cursor with trail
│       └── SectionTitle        # Animated section headings
│
├── lib/
│   ├── card-themes.ts          # Color theme definitions per card
│   ├── mock-data.ts            # Sample CEREAL lookup data
│   └── animation-variants.ts   # Shared Framer Motion variants
│
└── public/
    └── hero-video.mp4          # Deep-space city hero background
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build && npm start
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deployment

Deployed on **Vercel** with zero configuration. Push to `main` → automatic production deploy.

```bash
vercel deploy --prod
```

**Live:** [https://zon-quantum.vercel.app](https://zon-quantum.vercel.app)

---

## Performance Notes

- All R3F canvases are loaded via `dynamic` with `ssr: false` — zero WebGL on server
- All star/particle values use a **seeded deterministic PRNG** — no SSR hydration mismatches
- Tailwind CSS v4 is processed entirely at build time — zero runtime style injection
- Gold wipe page transition runs at 60 fps via a CSS-layer `template.tsx`

---

<div align="center">

**ZON Quantum** &nbsp;·&nbsp; Premier Card Grading &nbsp;·&nbsp; Est. 2025

[Website](https://zon-quantum.vercel.app) &nbsp;·&nbsp; [Submissions](https://zon-quantum.vercel.app/submissions) &nbsp;·&nbsp; [Events](https://zon-quantum.vercel.app/events)

</div>
