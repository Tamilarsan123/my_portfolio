# Portfolio — Tamilarasan K

This is a simple, responsive portfolio template built with HTML, CSS and JavaScript.

## Quick start

- Open `index.html` in your browser to preview locally.
- Replace `images/profile.svg` with your photo (keep the filename `profile.svg` or update `index.html`).
- Add your `resume.pdf` to the project root to enable the resume download link.

## Deploy options

### GitHub Pages (recommended)
1. Create a GitHub repo (e.g., `portfolio`).
2. Commit and push this folder to the repo.
3. In your repo settings -> Pages, choose `gh-pages` branch or `main`/`master` and save. Your site will be available at `https://<username>.github.io/<repo>`.

### Deploy with `gh-pages` npm package
1. Run `npm init -y` then `npm i --save-dev gh-pages`.
2. Add to `package.json`:
   "homepage": "https://<username>.github.io/<repo>",
   "scripts": { "predeploy": "npm run build || echo 'no build'", "deploy": "gh-pages -d ." }
3. Run `npm run deploy` to publish.

### Netlify
- Drag & drop the project folder to Netlify drop or connect the GitHub repo and deploy.

## Customize
- Update text, projects, and links in `index.html` (search for `Tamilarasan` to change name/title).
- Replace `images/profile.jpg` with your photo (prefer square image); name the file `profile.jpg` or update the `src` in `index.html`.
- Replace placeholder GitHub/LinkedIn usernames in the Contact section and in project links.
## Images & Attribution
- The hero background image has been **removed**; the hero now uses a dark gradient for better readability and consistent contrast with the portrait.
- To add a background image later: save it as `images/hero-bg.jpg` and update `css/styles.css` `.hero-landing` rule to use `background-image: linear-gradient(...), url('images/hero-bg.jpg')` (or upload the image and I’ll add and optimize it).
- If you want, I can replace the SVG tech icons with specific logos or your images — upload the files and I’ll add them and optimize for web.
## Structure
- `index.html` — main page (semantic sections, JSON-LD schema for SEO)
- `css/styles.css` — styles, color variables, responsive rules
  - Includes a photography-style dark hero layout, Oswald display font, and orange accent color.
- `js/script.js` — interactions: nav toggle, theme, filtering, modal, scroll reveal
- `images/` — profile and project images (includes `hero-person.svg` placeholder)

## Deploy
1. Create a GitHub repo and push the folder.
2. For GitHub Pages: enable Pages in repo settings and set source to `main` branch (or `gh-pages`).
3. Optionally use Netlify or Vercel for continuous deploy from GitHub.

## Notes for recruiters / ATS friendliness
- Use the `Download resume` button to attach an up-to-date PDF named `resume.pdf` to the project root.
- Keep clear, concise project descriptions that include outcomes and your role — ATS scanners and recruiters prefer bullet points.

---
If you want, I can: replace the placeholder links with your actual GitHub and LinkedIn URLs, add your real photo and project screenshots, or create the GitHub repo and show exact push + publish commands. Tell me which you'd like next.

Contact links:

- GitHub: https://github.com/Tamilarsan123
- LinkedIn: https://www.linkedin.com/in/tamilarasan-k-03a27834b/
- Email: tamilarasan675@gmail.com
- Location: Tirupur, Tamil Nadu, India

---

If you want, I can: replace the placeholder links with your actual GitHub and LinkedIn URLs, insert your resume content into the About section, replace the placeholder images with real project screenshots, or create a GitHub repo and show exact push + publish commands. Tell me which you'd like next.