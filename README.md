# Matthew Vollo Resume Site

Personal resume site. Built with vanilla HTML, CSS, and JavaScript

## Structure

- `index.html` - the page. Content is static HTML. `assets/js/main.js` wires interactions and dynamic behavior (theme toggle, mobile drawer, scroll spy, copy-email, scrollbar fade, copyright year)
- `resume.html` - print-ready resume document (rendered from the `data/` files)
- `assets/css/styles.css` - all styling
- `assets/css/resume.css` - resume document styling (letter size)
- `assets/js/main.js` - site interactions and dynamic copyright year
- `assets/js/resume.js` - resume document rendering
- `assets/Matthew-Vollo-Resume.pdf` - downloadable resume PDF (generated, committed)
- `data/site.js` - site copy and top-level metadata (used by resume.html)
- `data/experience.js` - work history
- `data/projects.js` - project highlights
- `data/skills.js` - skills blocks
- `data/education.js` - education entry
- `assets/fonts/` - self-hosted Inter and Newsreader subsets
- `assets/img/` - favicon, `og-card.svg` (editable source for the social preview image), `og-card.png` (generated 1200x630 raster that `og:image` points to; social crawlers do not render SVG), and images
- `favicon.ico` - root favicon (browser default request)

## Editing content

The site renders without JavaScript, so page content lives directly in `index.html`. Edit it by hand. The `data/` files are the source for `resume.html` only; keep both in sync when content changes (experience, projects, skills, contact details).

### Recommended workflow

1. Update `index.html` for page content (also `data/experience.js`, `data/projects.js`, `data/skills.js`, and `data/site.js` for the resume document).
2. Regenerate the resume PDF (below).
3. Verify locally and regenerate screenshots if the layout changed.

After editing `data/`, regenerate the resume PDF so the download stays in sync. After editing `assets/img/og-card.svg`, re-rasterize the PNG with any browser:

```bash
chromium --headless=new --window-size=1200,630 --screenshot=assets/img/og-card.png http://localhost:8000/assets/img/og-card.svg
```

After editing `data/`, regenerate the resume PDF so the download stays in sync:

```bash
python3 -m http.server 8000
chromium --headless=new --print-to-pdf=assets/Matthew-Vollo-Resume.pdf http://localhost:8000/resume.html
```

Any Chromium/Chrome headless print works as long as the output is Letter size.

## Local preview

The site must be served over HTTP rather than opened directly from the filesystem.

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## CI

`.github/workflows/ci.yml` runs on pushes to `main` and on pull requests. It validates
`index.html` and `resume.html` with html-validate and checks that the resume PDF is present.
GitHub Pages deploys from `main` independently of this workflow, so CI is advisory unless
you make it a required status check in branch protection.

## Deployment

Hosted on GitHub Pages. Push to `main` to deploy.
