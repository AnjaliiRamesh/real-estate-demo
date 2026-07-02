# LuxeEstate — Luxury Real Estate Website

A premium luxury real estate landing page built with Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion, and shadcn/ui.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — scroll & hover animations
- **shadcn/ui** — Button, Badge components
- **Lucide React** — icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                  # Next.js App Router
├── components/
│   ├── blog/             # BlogCard, LatestNews
│   ├── hero/             # Hero, PropertySearch
│   ├── layout/           # Navbar, Footer
│   ├── newsletter/       # Newsletter
│   ├── properties/       # PropertyCard, FeaturedProperties
│   ├── services/         # Services
│   ├── shared/           # SectionHeading
│   ├── stats/            # Stats
│   ├── testimonials/     # Testimonials
│   └── ui/               # shadcn/ui (Button, Badge)
├── data/                 # Static content
└── lib/                  # Utilities
```

## Features

- Transparent sticky navbar with blur on scroll
- Hero with parallax image and glassmorphism search card
- Featured property cards with hover animations
- Services section with 2×2 grid + interior image
- Statistics banner
- Testimonials with slider (mobile)
- Blog section with swipeable cards (mobile)
- Newsletter signup
- Dark green footer with 5 columns
- Fully responsive (desktop, tablet, mobile)

## Design System

| Token | Value |
|-------|-------|
| Background | `#FAF8F5` |
| Primary | `#17352B` |
| Accent | `#B89465` |
| Text | `#1A1A1A` |
| Secondary Text | `#6B7280` |
| Card Radius | `20px` |
| Button Radius | `12px` |
| Max Width | `1440px` |
| Section Spacing | `120px` |

**Fonts:** Playfair Display (headings), Inter (body)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
