<div align="center">

# DailyPulse

**Daily news & live Gold/Silver rates at a glance — fast, bilingual, and built for every screen.**

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

**[Live Demo →](https://dailypulse-eight.vercel.app/)**

</div>

---

## Overview

**DailyPulse** is a modern, responsive web application that brings together daily headlines across **India, Politics, Movies, and Technology** alongside **per-gram Gold & Silver market rates** in a single, distraction-free experience.

Designed with a mobile-first, bilingual (**English & Telugu**) interface, DailyPulse balances speed, readability, and practical everyday utility — from commuters checking morning headlines to households tracking daily metal prices.

---

## Key Features

### News & Editorial Experience
- **Category Feeds:** Dedicated views for **Home**, **India**, **Politics**, **Movies**, and **Tech**, plus a weekly **OTT Releases** strip.
- **Instant Bookmarking:** Save articles for later reading in the **Saved** tab with live badge counters synced across navigation bars.
- **Hybrid Data Layer:** Seamlessly switches between structured mock data and live RSS / News API feeds via environment configuration.

### Gold & Silver Rate Tracker
- **Persistent Live Ticker:** Sticky header ticker displaying 24K Gold, 22K Gold, and Silver prices across major Indian states with up/down indicators.
- **City & State Selector:** Drill down to indicative per-gram rates by state and city, paired with interactive trend charts.

### Authentication & Onboarding
- **Dedicated Sign In & Sign Up Pages:** Clean, focused pages (`/login` and `/signup`) supporting **Email or 10-digit Indian mobile numbers** with automatic format detection.
- **Password UX:** Minimum **12-character** requirement with a show/hide toggle, strength meter, live match check, and progressive requirement checklist revealed on focus.
- **Frictionless Guest Access:** First-time visitors start on `/login` with a top-right **Skip** button to browse freely without mandatory registration.

### Modern UI / UX & Performance
- **Bilingual Support:** One-tap **English / Telugu** language toggle across navigation, labels, news UI, and auth screens.
- **Dark & Light Themes:** Refined navy, steel, and mist color palette with persistent theme preference.
- **Responsive Across Devices:** Dedicated mobile bottom navigation, tablet-optimized menu layout, sticky ticker, visible mobile footer clearance, and a smooth **Back to Top** button.
- **PWA-Ready:** Includes web app manifest and metadata for home-screen installation on mobile devices.
- **Next.js 16 Architecture:** Built with `cacheComponents` and `partialPrefetching` for fast navigation and Server Component efficiency.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **UI Library** | React 19 |
| **Styling** | Tailwind CSS 4 |
| **Icons** | Lucide React |
| **Typography** | Inter (`next/font/google`) |
| **Linting** | ESLint 10 (`eslint-config-next`) |
| **Deployment** | Vercel (Hobby Tier) |

---

## Project Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── metals/route.js
│   │   └── news/route.js
│   ├── gold-silver/page.js
│   ├── india/page.js
│   ├── login/page.js
│   ├── movies/page.js
│   ├── politics/page.js
│   ├── saved/page.js
│   ├── signup/page.js
│   ├── tech/page.js
│   ├── globals.css
│   ├── layout.js
│   └── manifest.js
├── components/
│   ├── auth/
│   ├── common/
│   ├── layout/
│   ├── metals/
│   ├── movies/
│   ├── news/
│   └── saved/
├── config/
├── context/
├── data/
├── i18n/
└── lib/
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and configure as needed:

| Variable | Scope | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_DATA_MODE` | Public Config | `mock` (default) or `live` |
| `NEXT_PUBLIC_DEFAULT_LANG` | Public Config | Default language: `en` or `te` |
| `RSS_FEED_INDIA` | Server Config | RSS feed URL for India news |
| `RSS_FEED_POLITICS` | Server Config | RSS feed URL for Politics news |
| `RSS_FEED_MOVIES` | Server Config | RSS feed URL for Movies news |
| `RSS_FEED_TECH` | Server Config | RSS feed URL for Tech news |
| `NEWS_API_BASE_URL` | Server Config | Base URL for external news API |
| `NEWS_API_KEY` | **Server Secret** | API key for external news provider |
| `METALS_API_BASE_URL` | Server Config | Base URL for external metals API |
| `METALS_API_KEY` | **Server Secret** | API key for Gold & Silver rate provider |

> Always store `NEWS_API_KEY` and `METALS_API_KEY` as **Secret** environment variables in Vercel. Variables without the `NEXT_PUBLIC_` prefix are never exposed to the browser.

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/anilkumar9493/dailypulse.git
   cd dailypulse
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Lint & build for production**
   ```bash
   npm run lint
   npm run build
   ```

---

## Deployment

DailyPulse is live at **[dailypulse-eight.vercel.app](https://dailypulse-eight.vercel.app/)** and configured for zero-config deployment on **Vercel**:

1. Connect the `anilkumar9493/dailypulse` repository in Vercel.
2. Add environment variables under **Project Settings → Environment Variables**.
3. Every push to `main` automatically triggers a production build and deployment.

---

## Product Roadmap

- [ ] Cloud authentication & database integration (e.g., Supabase) for cross-device account and bookmark sync
- [ ] Forgot password & OTP verification flow
- [ ] Live RSS & Gold/Silver API integration in production
- [ ] Custom domain, Open Graph social preview image, and enhanced SEO metadata
- [ ] Full offline-ready PWA installation polish

---

## Author

**Anil Kumar** — [GitHub](https://github.com/anilkumar9493)

*Built as part of a continuous journey in modern full-stack web development.*
