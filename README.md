# Madhav Ojha — Portfolio

Personal portfolio built with **Next.js (App Router)**, **TypeScript**, and hand-written CSS.

## Stack

- Next.js 16 (static export)
- React 19 + TypeScript
- `next/font/local` self-hosted Poppins

## Development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build & preview

```bash
npm run build    # static export to ./out
```

Serve the exported site locally:

```bash
python -m http.server 3000 --bind 127.0.0.1 --directory out
```

## Project layout

```
src/app/         layout, page, global styles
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
