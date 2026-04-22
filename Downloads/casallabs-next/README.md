# CASALABS — Next.js + shadcn/ui

A full Next.js 14 + shadcn/ui + Framer Motion port of the CasaLabs website (sculpt.work clone).

---

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| UI components | shadcn/ui (Button, Card, Badge) |
| Animations | Framer Motion |
| Styling | Tailwind CSS |
| Fonts | Google Fonts via `next/font` (Syne + DM Sans) |
| Language | TypeScript |

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          ← Root layout, font setup, metadata
│   ├── page.tsx            ← Main page (assembles all sections)
│   └── globals.css         ← Tailwind base + scrollbar + selection
│
├── components/
│   ├── ui/
│   │   ├── button.tsx      ← shadcn Button (primary / ghost / outline)
│   │   ├── card.tsx        ← shadcn Card family
│   │   └── badge.tsx       ← shadcn Badge (default / surface / outline)
│   │
│   ├── sections/
│   │   ├── Hero.tsx        ← Hero + device mockups
│   │   ├── Marquee.tsx     ← Scrolling text band (forward / reverse)
│   │   ├── Testimonials.tsx
│   │   ├── Projects.tsx
│   │   ├── Process.tsx
│   │   ├── Services.tsx
│   │   └── CTA.tsx
│   │
│   ├── Navbar.tsx          ← Floating pill navbar + mobile nav
│   ├── Footer.tsx
│   └── Reveal.tsx          ← Framer Motion scroll-reveal wrapper
│
└── lib/
    └── utils.ts            ← cn() helper (clsx + tailwind-merge)
```

---

## Customisation

| What | Where |
|---|---|
| Brand name | Search `CASALABS` in `layout.tsx`, `Navbar.tsx`, `Footer.tsx` |
| Accent colour | `#FF4D00` in `tailwind.config.ts` → `colors.accent.DEFAULT` |
| Fonts | `layout.tsx` → swap `Syne` / `DM_Sans` imports |
| Hero copy | `src/components/sections/Hero.tsx` |
| Testimonials | `testimonials` array in `Testimonials.tsx` |
| Projects | `projects` array in `Projects.tsx` |
| Services | `services` array in `Services.tsx` |
| Process steps | `steps` array in `Process.tsx` |
| Contact email | Replace `hello@casalabs.dev` across components |
| Social links | `Navbar.tsx` nav-links array + `Footer.tsx` footer-links array |

---

## Animations

| Animation | Implementation |
|---|---|
| Hero fade-up | Framer Motion `initial/animate` with staggered delays |
| Scroll reveals | `Reveal.tsx` — `useInView` + Framer Motion variants |
| Marquee band | Pure CSS `@keyframes` via Tailwind custom animations |
| Floating orbs in CTA | CSS `animate-orb-float` Tailwind keyframe |
| Navbar scroll effect | `useEffect` + `scrollY` toggling a `scrolled` class |
| Card hover tilt | Tailwind `hover:-translate-y-1` + `transition-all` |

---

## shadcn Components Used

- **Button** — `variant: primary | ghost | outline`, `size: sm | default | lg`
- **Card** — `Card`, `CardContent`, `CardHeader`, `CardTitle`, `CardDescription`, `CardFooter`
- **Badge** — `variant: default | surface | outline`

To add more shadcn components:
```bash
npx shadcn@latest add <component-name>
```
