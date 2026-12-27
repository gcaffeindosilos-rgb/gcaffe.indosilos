# Indo Silos React Website

A React + Vite conversion of the multi-page Indo Silos website, including the interactive Three.js silo model in the homepage hero.

## Requirements
- Node.js 18+ recommended
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Pages
- `/` — Home
- `/about` — About Us
- `/solutions` — Solutions
- `/manufacturing` — Manufacturing
- `/lbr-group` — LBR Group
- `/contact` — Contact

## Notes
- Three.js is installed as an npm dependency and the silo is rendered from `src/components/ThreeSilo.jsx`.
- The 3D model gently rotates, responds to pointer movement, and adjusts its camera based on scroll progress.
- Contact form is currently front-end demo only. Connect an email/CRM endpoint to receive submissions.
- Contact details remain placeholders until confirmed.
- Images are remote Unsplash URLs; replace them with approved Indo Silos images before launch.
