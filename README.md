# Manoj Bhandari — Interactive 3D Portfolio

An immersive developer portfolio built with **React, Vite, Three.js, React Three Fiber, Drei, Framer Motion and GSAP**. The experience combines a 3D environment with a responsive HTML interface and scroll-driven scene transitions.

## Tech stack

- React 18 + Vite
- Three.js + React Three Fiber + Drei
- Framer Motion for interface transitions
- GSAP for smooth section navigation
- Tailwind CSS utilities and custom responsive CSS

## Run locally

```bash
yarn install
yarn dev
```

Create a production build:

```bash
yarn build
yarn preview
```

## Portfolio sections

1. **Introduction** — developer profile, CV and contact links, with the original 3D office environment.
2. **Technology** — JavaScript and Java as primary languages, with React, React Native, Spring Boot, TypeScript, PostgreSQL and supporting tools. A 3D technology orbit and the original animated avatar form the scene.
3. **Selected work** — Sajilo Tayaar, Gym Udaan and Sitoula Tech Solution, with project navigation and experience details.

## Project structure

```text
src/
├── components/
│   ├── Avatar.jsx              # Original animated avatar model
│   ├── Experience.jsx          # Three.js scene, lighting and camera transitions
│   ├── Navigation.jsx          # Fixed responsive site navigation
│   ├── Office.jsx              # Original 3D office environment
│   ├── ProjectGallery3D.jsx    # Procedural 3D project panels
│   ├── ScrollManager.jsx       # GSAP section snapping and scroll state
│   └── TechOrbit.jsx           # Procedural 3D technology panels
├── data/
│   └── portfolio.js            # Profile, experience, skills and project content
├── App.jsx                     # Canvas, scroll controls and application state
├── index.css                   # Design system and responsive interface styles
└── main.jsx                    # React entry point

public/
├── animations/                 # Original avatar FBX animation clips
├── models/                     # Original GLB/GLTF models and textures
└── projects/                   # Project preview images
```

## Featured work

- **Sajilo Tayaar** — multi-tenant repair-service management SaaS built with Java, Spring Boot, React, TypeScript and PostgreSQL.
- **Gym Udaan** — contribution to a React Native and Expo mobile application for a gym-management platform used by 25+ gyms.
- **Sitoula Tech Solution** — frontend development experience from September 2023 to May 2025, contributing to restaurant-management software.

## Notes

The 3D technology and project panels are built from Three.js primitives and Drei text components in the React UI. The original office and avatar assets are retained as part of the portfolio's visual identity. The interface respects the user's reduced-motion preference and adapts for smaller screens.
