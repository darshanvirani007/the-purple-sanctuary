# The Purple Sanctuary

Static one-page website for The Purple Sanctuary. The HTML, CSS and images are in `dist/`; `src/main.js` is bundled to `dist/main.js` during the build.

## Local build

```bash
npm ci
npm run build
```

## Deploy on Vercel

Import `darshanvirani007/the-purple-sanctuary` as a new project in Vercel. The committed `vercel.json` selects the **Other** framework preset, runs `npm run build`, and serves `dist/`. Keep the project root at the repository root. No environment variables are needed.

The site uses in-page anchor links and absolute paths for its bundled assets. Vercel serves `dist/index.html` at `/`.
