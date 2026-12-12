# Madhav Ojha — Portfolio

Personal portfolio built with **Vite**, **React**, **TypeScript**, and hand-written CSS.

## Stack

- Vite
- React 19 + TypeScript
- Self-hosted Poppins fonts

## Development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build & preview

```bash
npm run build    # production build to ./dist
```

Serve the exported site locally:

```bash
npm run preview
```

## Project layout

```
src/App.tsx      top-level React application
src/main.tsx     Vite entrypoint
src/app/         global styles
src/components/  shared UI (nav, cursor, typing headline, carousel pieces)
src/sections/    page sections (hero, about, skills, experience, projects, ...)
src/lib/         data + i18n strings
public/assets/   images, icons, music, cv.pdf
assets/fonts/    Poppins TTFs used by next/font/local
scripts/         make-cv.mjs (regenerates public/assets/cv.pdf)
```

## Content

All copy, roles, skills, projects, certificates, community items, and socials live in
`src/lib/data.ts`; English/Vietnamese strings live in `src/lib/i18n.ts`.
