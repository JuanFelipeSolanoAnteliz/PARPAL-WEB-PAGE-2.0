# Services area presentation

Scope: the three principal areas in the English and Spanish Services pages. Existing palette, Manrope and open ruled composition retained. No stand-in imagery: the three photographs are PARPAL project images already downloaded from Framer.

## Verification

- `node scripts/build.mjs` and `node scripts/check.mjs`: pass across all eight localized pages.
- Actual Chrome screenshots reviewed at 1440, 1024, 768 and 390 px.
- Browser interaction checks: three disclosures in EN/ES open and close with Enter at 320, 390, 768, 1024 and 1440 px; no horizontal overflow in closed or expanded states. Reduced-motion rendering inspected.
- UI/UX Pro Max search could not run because Python and py were unavailable. Applied its documented accessibility, responsive layout and touch-target priorities as fallback; no database match is claimed.

## Global skill checks

`GATE: FAIL 35 (round 1 of 3)`. Full output: `.taste-skill/gate/consistency/report.json` and gate artifacts. No waivers were added. The global checker requests a different page architecture: viewport-height sections, a full-screen photographic hero, kit-specific header/footer classes, an authored full-page moment, different copy in inherited sections, and changes to contact/footer. Those changes exceed the requested three-area presentation and conflict with bringing the areas forward in the page. The checker also flags focus visibility in inherited contact/footer links; those links were not changed. Therefore the full-page gate is not presented as passing.

Impeccable detection output is saved in `.impeccable/services-detect.json`. It reports type-ramp advisories (the intentionally larger area headings), existing surface colors, flush open dividers and skipped-heading warnings. The area titles expose heading level 2 through ARIA inside native summaries, which the detector's HTML-heading scan does not count. Expanded text alignment was subsequently adjusted to share the exact grid of each summary.

The ten-service taxonomy, separate area pages, remaining project corrections and deployment are outside this change.

## Area media — 2026-11-29

Replaced the three portfolio stand-in thumbnails with the matching area photos from the published /services page. Downloaded the Oil & Gas and Design MP4 files and the Industrial detail photograph from the corresponding /areas pages. Industrial has no MP4 in its published detail. Original URLs, local paths and sizes are recorded in area-media-sources.json; rerun scripts/download-area-media.mjs to retrieve missing files.

Both languages include native video controls, posters and deferred loading on disclosure open. Closing a disclosure pauses playback. Verified Design playback (27.6 seconds), Oil & Gas playback (60.035 seconds), Industrial image loading (1280 px), pause on close and no overflow at 390 px. Build and all eight-page link/asset checks passed. Local preview now streams MP4 with byte range support; verified 206 response and correct video/mp4 MIME type. Originals total approximately 112 MB, with no video requested before its disclosure opens. No deployment performed. The previous global design-gate limitations remain outside this media change.
