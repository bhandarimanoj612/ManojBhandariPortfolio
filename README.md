# Manoj Bhandari — Portfolio

A rebuilt, immersive developer portfolio using React, Three.js and React Three Fiber. The 3D environment is created procedurally in code; the interface and content are built as accessible React sections layered over the scene.

## Stack
- React 18 + Vite
- Three.js + React Three Fiber + Drei
- Framer Motion
- Lucide React
- Responsive CSS with reduced-motion support

## Run locally
```bash
npm install
npm run dev
```

Create a production build:
```bash
npm run build
npm run preview
```

## Structure
```text
src/
├── App.jsx
├── main.jsx
├── data/
│   └── portfolio.js
├── components/
│   ├── layout/
│   │   └── Navigation.jsx
│   ├── scene/
│   │   └── PortfolioScene.jsx
│   └── sections/
│       ├── HeroSection.jsx
│       ├── AboutSection.jsx
│       ├── ExperienceSection.jsx
│       ├── SkillsSection.jsx
│       ├── ProjectsSection.jsx
│       └── ContactSection.jsx
└── index.css
```

## Content
Project and profile content is centralised in `src/data/portfolio.js`. Update it there rather than editing the layout components.

## 3D scene
The scene uses procedural geometry, animated orbital objects, lights, fog and stars. It is intentionally code-built instead of relying on a pre-made 3D office model, so the scene can evolve alongside the portfolio.

Portfolio: https://manojbhandari.vercel.app/
