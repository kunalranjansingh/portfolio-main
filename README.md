# Kunal Ranjan Singh — Portfolio

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Motion.

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## What's on the site

- **Hero** — flip-calendar cycling roles, cut-out portrait, holographic *ability card* (tilt + flip).
- **Pull cord** (top-right) — pull or click to switch the lights (light ↔ dark). Remembered per visitor.
- **Doors** — one arched door per product; hover opens it, click walks through to `/work/[slug]`.
- **Toolkit** — capabilities + grouped skill chips.
- **My story** — sticky year marker over a clock face; education + current work, real dates only.
- **Let's talk** — 3-step form that opens a pre-filled email (no backend, nothing stored).
- Live India local time in the header and footer; back-to-top with scroll progress.

## Content & configuration

| What | Where |
| --- | --- |
| Name, contact links, education, CGPA | `src/lib/site.ts` |
| Products (copy, features, door colour, verified tech tags) | `src/data/projects.ts` |
| Roles, capabilities, skills, story timeline | `src/data/content.ts` |
| Portrait | `public/images/kunal-ranjan-singh.webp` (original) and `-cutout.webp` (background removed locally) |
| Project screenshots | `public/images/projects/*.png` (captures of the live sites) |
| Production URL (canonical, sitemap, OG) | `NEXT_PUBLIC_SITE_URL` env var (auto-detected on Vercel) |

## Structure

```
src/app/                layout, home, /work/[slug], template (page fade), sitemap, robots, icons, OG
src/components/
  layout/               Header, ContactFooter
  sections/             Hero, Doors, Toolkit, Story
  hero/                 FlipCalendar, AbilityCard
  request/              RequestModal (provider + button)
  ui/                   Pill, Modal, PullCord, LocalTime, BackToTop, motion helpers
src/data/               projects + content
src/lib/                site config, theme store, theme init script
```
