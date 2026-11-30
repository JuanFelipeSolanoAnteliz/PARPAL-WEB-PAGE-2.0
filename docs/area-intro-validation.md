# Area intro layout refinement

Requested: replace the oversized title and scattered opening layout with the organized structure in the supplied Framer screenshot, preserving PARPAL styling.

Implemented on Oil & Gas, Industrial and Design in English/Spanish: a centered 1040px content column; functional Services/Area breadcrumb; compact responsive h1; short description; immediate photo/video frame. Moved supporting heading and context below the media. Retained source media, first-frame posters, video controls and all service-carousel behavior. The overview and ten-service catalogue are unchanged.

`node scripts/build.mjs` and `node scripts/check.mjs` pass for 14 localized pages. `.impeccable/check-area-intro.mjs` passes for all six area pages at 320/390/768/1024/1440px: no page overflow, single h1, media visible in the opening viewport, shared left edges for breadcrumb/title/description/media, and preserved carousel. Desktop Industrial and mobile Oil & Gas screenshots were visually reviewed; captures for all areas are in `.impeccable/shots/services-interactions/*-intro-*.png`. Mechanical scan saved to `.impeccable/area-intro-detect.json`.
