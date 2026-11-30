# Area services carousels

Source: read-only inspection of PARPAL Framer project `YwHZJmLXBnmjI4uNUh9Y`, Services collection `ydBQFtKGW`, on 2026-11-29. Resolved each field from its item value or collection default. Area pages filter Service - Type by contains Oil&Gas, Industrial or Design, respectively. Framer was not modified.

## Confirmed membership

- Oil & Gas: Shutdown & Specialized Field Services; Equipment Installation & Setting; Civil Works & Earthworks; Concrete Works & Foundations; Pipe Fabrication & Installation; Structural Steel Fabrication & Erection.
- Industrial: Civil Works & Earthworks; Concrete Works & Foundations; Structural Steel Fabrication & Erection.
- Design: Process & Mechanical Engineering; P&ID & Engineering Documentation; 3D Modeling, Layout & BIM Coordination; Piping & Structural Design.

Ten unique services, thirteen area entries. Source record and original asset references: `docs/framer-services-source.json`. Local bilingual catalogue: `src/service-catalog.mjs`. Source images downloaded with `scripts/download-service-images.mjs` into `public/assets/images/services/catalog/`. Existing template slugs such as interior-design and decoration are recorded as evidence but not used as local detail links.

## Verification

- Build and link/asset/language/heading checks pass for all 14 localized pages.
- Chrome tests in `.impeccable/check-service-carousels.mjs` pass for all three area routes in EN and ES at 320, 390, 768 and 1440px.
- Counts match confirmed memberships; all carousel images decode; no horizontal page overflow.
- Previous starts disabled; Right moves; End reaches the final position and disables Next; Previous moves back and re-enables Next.
- Desktop screenshots for Oil & Gas and Design and mobile Industrial screenshot visually reviewed. Screenshots of all three carousels at desktop/mobile saved under `.impeccable/shots/services-interactions/`.
- Mechanical detector: no non-advisory findings on the scanned area pages and stylesheet; output saved to `.impeccable/carousels-detect.json`. Type-ramp advisories remain tied to the site's existing design-system metadata.

No automatic slide advancement, no added video players and no changes to the three-area overview composition.
