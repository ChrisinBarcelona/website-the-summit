# The Summit — UX Design with AI Portfolio

A single-page, scroll-driven portfolio built with **React**, **Vite**, **Tailwind CSS v4**, and **React Three Fiber**.

## Live site

Hosted on GitHub Pages at: `https://chrisinbarcelona.github.io/website-the-summit/`

## Getting started

```bash
cd site
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Content

All narrative copy lives in `src/content/` as Markdown files:

- `home.md` — Hero and journey sections
- `cornerstones.md` — Curriculum modules
- `schedule.md` — Course schedule
- `workshops.md` — Workshop offerings

## WebGL scenes

The immersive background layer is in `src/webgl/`. Scenes are rendered based on scroll progress and mapped to the narrative sections defined in `src/data/sections.js`.

## Higgsfield video

Large video files should not be committed to the repo. Export from Higgsfield, upload to a CDN (Cloudinary recommended), and set the URL in `src/config/media.js`.

## Deployment

GitHub Actions builds and deploys to GitHub Pages on every push to `main`.
