# kexin-LIU207.github.io

A simple personal website starter that can be deployed directly to GitHub Pages.

## Project Structure

```text
.
├── .github/workflows/deploy.yml
├── 404.html
├── index.html
├── README.md
└── assets
    ├── css/style.css
    └── js/main.js
```

## Run Locally

This is a plain static site with no build step.

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy

1. Push the repository to the default GitHub branch.
2. In `Settings > Pages`, make sure the source is set to `GitHub Actions`.
3. The workflow will publish the site automatically.

## Files You Will Probably Edit

- [index.html](/home/kexin/kexin-LIU207.github.io/index.html): page content and sections
- [assets/css/style.css](/home/kexin/kexin-LIU207.github.io/assets/css/style.css): visual design and layout
- [assets/js/main.js](/home/kexin/kexin-LIU207.github.io/assets/js/main.js): small interactive behavior
