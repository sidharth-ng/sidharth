# CASALABS — Website

A clone of [sculpt.work](https://sculpt.work/) rebranded as **CasaLabs**.

## Project Structure

```
casallabs/
├── index.html          ← Main HTML file (open this in browser)
├── css/
│   └── style.css       ← All styles, tokens, animations
├── js/
│   └── main.js         ← Scroll reveals, parallax, cursor glow, tilt
├── images/             ← Add your images here
├── videos/             ← Add background videos here
└── README.md
```

## How to Run

**Option 1 — Just open in browser:**
Double-click `index.html` — works instantly, no build step needed.

**Option 2 — Live reload (recommended):**
```bash
# Using VS Code
Install the "Live Server" extension → right-click index.html → "Open with Live Server"

# Using Node.js
npx serve .

# Using Python
python3 -m http.server 3000
```
Then visit `http://localhost:3000`

## Customization

| What to change | Where |
|---|---|
| Brand name | Search `CASALABS` in `index.html` |
| Accent color | `--accent: #FF4D00` in `css/style.css` line 10 |
| Font | `--font-display` / `--font-body` in `css/style.css` |
| Hero headline | `<h1 class="hero-headline">` in `index.html` |
| Services/Projects | Respective sections in `index.html` |
| Contact email | Replace `hello@casalabs.dev` in `index.html` |
| Social links | `.nav-links` and `.footer-links` in `index.html` |

## Animations

All animations are pure CSS + vanilla JS (no dependencies):
- **Hero fade-up** — CSS keyframes with staggered delays
- **Scroll reveal** — `IntersectionObserver` adds `.visible` class
- **Marquee** — CSS `animation: marquee-scroll` (pauses on hover)
- **Parallax mockups** — `requestAnimationFrame` on scroll
- **Card tilt** — `mousemove` perspective transform
- **Cursor glow** — Smooth lerp-following radial gradient

## Dependencies

None. Pure HTML/CSS/JS.
Google Fonts loaded via CDN (`Syne` + `DM Sans`).
