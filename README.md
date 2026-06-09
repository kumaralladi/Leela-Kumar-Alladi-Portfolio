# Leela Kumar Alladi — Portfolio

**Bringing Structure to Complexity**

A professional portfolio site built with Vite + TypeScript. Deployable to Vercel, GitHub Pages, or any static host.

---

## Tech Stack

- **Vite 5** — build tool & dev server
- **TypeScript** — typed JavaScript
- **Vanilla CSS** — no framework, full custom design system
- **Google Fonts** — DM Serif Display + DM Sans

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Install & Run

```bash
# Install dependencies
npm install

# Start development server (opens at http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Project Structure

```
leela-portfolio/
├── index.html          # Entry point — all HTML markup
├── src/
│   ├── main.ts         # All JavaScript logic (animations, orbit engine, etc.)
│   └── style.css       # Complete design system (3,200+ lines)
├── public/
│   └── favicon.svg     # Site favicon
├── package.json
├── vite.config.ts
├── tsconfig.json
├── vercel.json         # Vercel deployment config
└── .gitignore
```

---

## Deployment

### Vercel (Recommended)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import repo
3. Vercel auto-detects Vite — just click **Deploy**

Or via CLI:
```bash
npm i -g vercel
vercel --prod
```

### GitHub Pages

1. Push to GitHub
2. In repo Settings → Pages → Source: **GitHub Actions**
3. Add `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: actions/deploy-pages@v4
        with:
          path: dist
```

> Note: For GitHub Pages with a repo subpath (e.g. `username.github.io/leela-portfolio`),
> update `base` in `vite.config.ts` to `"/leela-portfolio/"`.

### Netlify

Drag and drop the `dist/` folder after `npm run build`, or connect the GitHub repo with build command `npm run build` and publish directory `dist`.

---

## Customisation

| What | Where |
|------|-------|
| Name, copy, links | `index.html` |
| Colours, fonts, spacing tokens | `src/style.css` — see `:root` / `.portfolio` CSS variables at the top |
| Domain ecosystem data | `src/main.ts` — `ECOSYSTEM` array at the top |
| Animations & orbit speed | `src/main.ts` — `ORBIT_SPEED` constant |
| Section content | `index.html` — each `<section>` element |

---

## Adding a Profile Photo

Replace the `<img>` inside `.hero-portrait` in `index.html` with your actual photo:

```html
<img src="/your-photo.jpg" alt="Leela Kumar Alladi" />
```

Place the image in the `public/` folder so Vite copies it to `dist/` on build.

---

## License

Personal portfolio — all rights reserved by Leela Kumar Alladi.
