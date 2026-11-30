# Propuesta corporativa de PARPAL

Rama: codex/propuesta-corporativa. Versión base: master en ad6655e.

Previsualizar con Node.js (sin instalar dependencias):

    node scripts/build.mjs
    node scripts/check.mjs
    node scripts/serve.mjs 4184

Abrir /es/index.html o /en/index.html. Consulta docs/propuesta.md para conocer el diseño y sus diferencias. La publicación se decide por separado.

Captura de escritorio:

![Propuesta corporativa](docs/qa/desktop.png)

Captura móvil: [ver imagen](docs/qa/mobile.png).

---

# PARPAL — static frontend

Landing, Services, Projects and Careers in English and Spanish. HTML, CSS and vanilla JavaScript. No frontend framework, runtime dependency, authentication, API or application backend.

## Preview

With Node.js installed:

```sh
npm run build
npm run dev
```

Open http://127.0.0.1:4173/es/index.html (Spanish) or /en/index.html (English). `scripts/serve.mjs` is a local-only static preview server, not the future app backend. You can also open the generated HTML files directly or serve `public/` with any static host.

## Structure

- `public/`: the complete deployable static site. Only expose this directory.
- `public/assets/css/styles.css`: design tokens, layout, responsive rules and motion.
- `public/assets/js/main.js`: mobile menu, isolated from content and routing.
- `src/content.mjs`: complete EN/ES content, not shipped to the browser.
- `scripts/build.mjs`: shared semantic HTML templates; generates all pages.
- `docs/`: integration and design decisions; never serve as public assets.

Run `npm run check` after building. It checks links, assets, anchors, language and headings.

## Future integration

The target app's framework is **unconfirmed**. The output has no Express/EJS assumptions. Mount `public/` as a static directory or move header, footer and body templates into the eventual server template engine. All assets and sibling links are relative so the site can be mounted below a path prefix. Keep EN/ES paths paired. Do not serve the repository root.

Contact and career actions open the visitor's email client. No form data is collected, stored or sent by the website. Replace those links with confirmed application routes/API adapters only when the backend contract, recruitment flow, privacy policy and upload validation are defined. No job openings are asserted as current.

## Content and assets

Project scope comes from existing PRODUCT.md. Images come from the existing PARPAL website and are used as general field imagery, not as evidence of particular projects. See `docs/assets.md`. Confirm publication rights and factual copy before production release. The plain wordmark is a temporary typographic treatment; replace it with the approved brand asset when available. No generated people or 3D model are used.

Local font loading falls back gracefully if unavailable. No external scripts, analytics, cookies, storage, CDN, or network calls are required by the shipped pages. Hosting, domain-specific canonical/Open Graph URLs and backend integration remain out of scope.
