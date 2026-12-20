<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## DailyPulse Project Conventions

### Next.js 16 & React 19 Guardrails
- **Do not drop `{children}` in client wrappers**: With `cacheComponents` and `partialPrefetching` enabled, layout shells like `AppShell` must always render `{children}`. Use a `fixed inset-0` overlay for loading/redirect gates so Instant Navigation validation never reports a dropped segment.
- **Sync browser storage with `useSyncExternalStore`**: Read `localStorage`/`sessionStorage` via `useSyncExternalStore` with cached snapshots rather than calling `setState` synchronously in `useEffect` (required by `react-hooks/set-state-in-effect`).

### Responsive Layout
- **Desktop navbar breakpoint**: Show the full horizontal nav bar at `lg:` (`1024px+`), not `md:`, so tablet portrait widths (`768px–1023px`) do not overflow horizontally.
- **Preserve sticky elements**: Use `overflow-x: clip` (not `overflow-x: hidden`) on `html, body`.
- **Mobile footer clearance**: Apply bottom clearance (`pb-20 md:pb-0`) on `Footer` so the fixed 64px mobile bottom nav does not overlap it.
- **Mobile ticker**: Keep `MetalsTicker` non-sticky on mobile (`md:sticky md:top-[64px]`) to preserve reading space on small screens.

### Theme & Design System
- **Use theme variables, not hardcoded hex colors**: Define palette colors in `src/app/globals.css` (`@theme inline`) and reference them via Tailwind tokens (`navy`, `steel`, `mist`, `accent`, `gold`) or `var(--color-*)`. Only `src/app/layout.js` (`themeColor`) and `src/app/manifest.js` require literal hex strings.
- **Editorial v2 style**: Favor crisp white/off-white light surfaces and charcoal dark surfaces with hairline borders (`border-mist` / `dark:border-white/10`) and the restrained emerald-teal `--color-accent` over heavy gradients.
- Keep `max-w-[1280px]` for `Navbar`, `MetalsTicker`, `main`, and `Footer`, and keep the `HeroSection` lead story at the top of the Home page above category rows.

### Git & Deployment
- **Single production repo**: `https://github.com/anilkumar9493/dailypulse.git` (public, branch `main`), connected to Vercel and live at `https://dailypulse-eight.vercel.app/` (free Hobby plan).
- Every push to `main` auto-deploys to Vercel.

### Auth & UI Conventions
- Keep `/login` and `/signup` as dedicated pages connected by bottom links rather than segmented tabs inside the card.
- First-time visitors (neither signed in nor skipped) start on `/login` with a **Skip** button at the top right.
- Do not display browser-storage disclaimers on auth pages.
- Minimum password length is **12 characters**; keep the password requirements checklist hidden until the user focuses the password field, types in it, or triggers a password error.

### Explanations
- Explain backend, database, environment variable, and deployment topics in plain, beginner-friendly language with clear step-by-step clicks.

### Planned Feature Goals
- Real backend authentication and cloud database (e.g., Supabase) so user accounts and saved articles sync across devices instead of staying in one browser.
- Forgot password / OTP verification flow.
- Live news RSS feeds and Gold/Silver APIs connected through Vercel environment variables (`NEWS_API_KEY` and `METALS_API_KEY` stored as **Secret**).
- Custom domain, SEO metadata/Open Graph image, and PWA install polish.
