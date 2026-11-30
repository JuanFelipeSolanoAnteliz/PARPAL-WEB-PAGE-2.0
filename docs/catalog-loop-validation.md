# General service catalogue and automatic area carousels

The Services page now ends its main content with ten unique service entries, before Contact. Each entry uses the existing bilingual catalogue and links to every corresponding area; three shared services carry both Oil & Gas and Industrial links. The three-area overview markup remains unchanged.

Area carousels now automatically advance by one service every four seconds. Two inert, aria-hidden buffer sets surround the real service entries, allowing seamless wrapping in either direction. Position normalization happens after scrolling settles; the original ten-service taxonomy is unchanged. Previous/next remain available at every position. The counter reports the first visible original service rather than counting buffers.

Autoplay has a localized Pause/Play control, pauses on hover and keyboard focus, and stops when out of view or the tab is hidden. Touch interaction pauses autoplay until resumed. Reduced-motion preference starts it paused; manual navigation still wraps without animation. Automatic counter updates are not announced repeatedly by screen readers.

Checks: build, syntax and all 14 localized page link/asset/heading checks pass. Chrome verification script: `.impeccable/check-overview-loop.mjs`. Desktop/mobile catalogue captures: `.impeccable/shots/services-interactions/all-services-1440.png` and `all-services-390.png`. Mechanical scan: `.impeccable/catalog-loop-detect.json`.
