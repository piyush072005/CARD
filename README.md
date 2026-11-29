# Mohd. Sheraz & Vania Aijaz – Wedding Invitation

Static wedding invitation website configured for deployment on **Netlify**.

## Project Structure

- `index.html` — Main invitation page with semantic markup and Open Graph metadata.
- `css/style.css` — Emerald-sage & metallic gold styling, automatic light/dark mode, wax-sealed envelope opening gate, twinkling lights, lanterns, glassmorphic arch cards, and reduced-motion support.
- `js/main.js` — Wax-seal envelope gate, ambient Web Audio music, falling botanical leaves & golden dust, countdown timer, gold foil heart scratch card, and Google Calendar links.
- `404.html` — Custom styled fallback page.
- `netlify.toml` — Publish configuration, HTML/CSS/JS processing, security headers, and asset caching.
- `assets/` — Favicon and Open Graph social preview image.
- `site.webmanifest` & `robots.txt` — Web app manifest and crawler rules.

## Deploy to Netlify

### Option 1: Drag & Drop (Fastest)
1. Open [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag this entire folder onto the page.

### Option 2: Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=.
```

### Option 3: Git Repository
1. Push this folder to GitHub, GitLab, or Bitbucket.
2. Create a new site in Netlify and import the repository — `netlify.toml` automatically sets `publish = "."` with no build command required.
