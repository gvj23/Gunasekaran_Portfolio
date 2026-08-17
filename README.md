# K Gunasekaran — Portfolio

React + TypeScript + Vite portfolio site, styled as a systems dashboard.

## Run locally

```bash
npm install
npm run dev
```

Opens at https://gunaupdates.netlify.app

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`.

## Deploy

Any static host works since this builds to plain HTML/CSS/JS:

- **Vercel**: `npx vercel` from this folder, or connect the GitHub repo — auto-detects Vite.
- **Netlify**: drag the `dist/` folder into Netlify's deploy UI, or connect the repo (build command `npm run build`, publish directory `dist`).
- **GitHub Pages**: build, then push `dist/` to a `gh-pages` branch, or use the `gh-pages` npm package.

## Editing content

All copy — skills, experience, incidents, education, contact links — lives in
`src/data/content.ts`, typed by `src/data/types.ts`. Update the data there;
the components render from it automatically.

## Structure

```
src/
  components/    one component + CSS module per section
  data/          content.ts (your info) + types.ts (shape)
  App.tsx        assembles the page
  index.css      design tokens (colors, fonts) as CSS variables
```
