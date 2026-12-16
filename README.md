# Matthew Vollo Resume Site

Personal resume site. Built with vanilla HTML, CSS, and JavaScript

## Structure

- `index.html` - page shell
- `resume.html` - print-ready resume document (rendered from the same `data/` files)
- `assets/css/styles.css` - all styling
- `assets/css/resume.css` - resume document styling (letter size)
- `assets/js/main.js` - rendering logic
- `assets/js/resume.js` - resume document rendering
- `assets/Matthew-Vollo-Resume.pdf` - downloadable resume PDF (generated, committed)
- `data/site.js` - site copy and top-level metadata
- `data/experience.js` - work history
- `data/projects.js` - project highlights
- `data/skills.js` - skills blocks
- `data/education.js` - education entry
- `components/` - placeholder folder reserved for future HTML partials
- `assets/img/` - favicon and images
- `favicon.ico` - root favicon (browser default request)

## Editing content

For the easiest updates, edit only the files in `data/`.

### Recommended workflow

1. Update `data/experience.js` for job changes.
2. Update `data/projects.js` for project highlights.
3. Update `data/skills.js` for skill categories.
4. Update `data/site.js` for header text, email, social links, or footer text.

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
