# Rosterly Landing Page

A React + Three.js landing page for an AI agent/chatbot business, built with Vite.

## Project structure

```
rosterly-react/
├── index.html              # HTML entry point (loads Google Fonts + mounts React)
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx             # React root
    ├── App.jsx              # Composes all sections
    ├── index.css            # All styling (single shared stylesheet)
    ├── data.js               # Content: roster roles, process steps, FAQs
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx          # Headline + the 3D scene + chat demo card
        ├── Scene3D.jsx       # Three.js rotating wireframe network
        ├── TrustStrip.jsx
        ├── Roster.jsx
        ├── Process.jsx
        ├── CaseStudy.jsx
        ├── Pricing.jsx
        ├── FAQ.jsx
        ├── LeadForm.jsx
        └── Footer.jsx
```

## Running it locally

You'll need [Node.js](https://nodejs.org) (v18+) installed.

```bash
cd rosterly-react
npm install
npm run dev
```

Then open the local URL it prints (usually `http://localhost:5173`).

## Building for production

```bash
npm run build
```

This outputs a `dist/` folder you can deploy to Netlify, Vercel, or any static host —
just drag the `dist` folder onto their dashboard, or connect your GitHub repo for
automatic deploys.

## What's editable where

- **Copy/content** (roster roles, process steps, FAQ text): `src/data.js`
- **Colors, fonts, spacing**: CSS variables at the top of `src/index.css`
- **The 3D visual**: `src/components/Scene3D.jsx` — swap the `IcosahedronGeometry`
  for any other Three.js geometry, or change node/wireframe colors
- **Lead form behavior**: `src/components/LeadForm.jsx` — the `handleSubmit`
  function currently just shows a confirmation message; point it at a real
  endpoint (e.g. Formspree, or your own API route) to actually receive submissions
