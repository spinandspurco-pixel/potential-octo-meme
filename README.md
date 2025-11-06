
# Spin & Spur Co. Website

This repository contains the Vite/React implementation of the Spin & Spur Co. marketing site. The production build now resolves the animation dependency correctly, allowing you to deploy the site without errors.

## Prerequisites

- Node.js 18 or later (the project is built with Vite 6).
- npm 9 or later.

## Local development

```bash
npm install
npm run dev
```

The development server runs at <http://localhost:5173> by default.

## Production build

```bash
npm run build
```

The compiled assets are emitted to the `build/` directory. You can preview the production bundle locally with:

```bash
npm run preview
```

## Deploying to Vercel

1. Push this repository to GitHub (or another Git provider).
2. In the Vercel dashboard, create a new project and import the repository.
3. When prompted for build settings, use:

   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`

4. Trigger the deployment. Vercel will install dependencies, run the build, and serve the contents of the `build/` folder.

> **Tip:** Ignore the legacy files located under `src/` such as `src/package.json` and `src/vite.config.ts`. They came from an earlier export and are not used in the current build. All work should be done from the repository root.

## Troubleshooting

- If the build fails with a module resolution error, run `npm install` to refresh dependencies and ensure that `framer-motion` is installed.
- Large static images in `src/assets/` significantly increase the bundle size. Optimizing or hosting them on a CDN can improve build times and load performance.
  