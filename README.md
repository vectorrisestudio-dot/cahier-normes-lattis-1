# Lattis — Livre des normes (site vitrine)

Next.js (App Router) + Tailwind CSS + Framer Motion. Reproduction fidèle des 10 frames Figma (1440×900).

## Installation
```bash
npm install
# dépendances principales : npm install framer-motion lucide-react
npm run dev        # http://localhost:3000
npm run build
```

## Structure
- `app/` layout (Jost via next/font, repli de Futura), page, styles
- `components/` Cover, Mission, LogoSheet, Colors, Typography, Graphics, Imagery, DosDonts, Applications, Mockups
- `components/LattisLogoAnimated.tsx` logo animé (vrais vecteurs Figma, `prefers-reduced-motion` respecté)
- `lib/logo-paths.json`, `lib/logo.ts` vecteurs exportés de Figma
- `public/brand/` SVG du logo

## Images raster à exporter depuis Figma (PNG @2x)
`public/figma/` : `icone-1.png` … `icone-9.png` (nœuds 12:571–12:579), `motif-geometrique.png` (9:567),
`imagerie-espace-de-travail.png` (13:674), `imagerie-collaboration-focus.png` (13:677),
`imagerie-architecture-modulaire.png` (13:680), `applications-banniere.png` (20:897).
`public/mockups/` : `01-signaletique.jpg`, `02-dashboard.jpg`, `03-carnet.jpg`, `04-badge.jpg`.
Tant qu'ils sont absents, des repères s'affichent à la place.

## Déploiement
1. `git init && git add . && git commit -m "Lattis"` puis push sur GitHub.
2. vercel.com → Add New Project → importer le dépôt (preset Next.js détecté) → Deploy.
