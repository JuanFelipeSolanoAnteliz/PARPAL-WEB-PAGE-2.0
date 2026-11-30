# GitHub Pages

The site is published from the committed `public/` directory by `.github/workflows/pages.yml`. The workflow validates local links, assets, anchors, language and headings before uploading the Pages artifact. It never publishes the repository root, tools, browser profiles or documentation.

Push changes to `public/` on `master`, or run the workflow manually, to deploy. The workflow deploys the committed HTML rather than regenerating it, preserving reviewed changes in the published files. When editing the content/templates, generate with `node scripts/build.mjs`, review the resulting HTML and commit it before publishing.

Production URL: https://juanfelipesolanoanteliz.github.io/PARPAL-WEB-PAGE-2.0/

- Spanish: `/es/index.html`
- English: `/en/index.html`

Repository Settings → Pages must use **GitHub Actions** as its source. The `github-pages` environment receives the deployment URL after a successful run.
