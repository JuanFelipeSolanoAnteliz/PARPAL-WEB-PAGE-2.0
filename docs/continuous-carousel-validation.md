# Continuous service carousel correction

The user reported that the four-second carousel appeared stationary and explicitly requested continuous movement, no Play/Pause button and mobile backward scrolling. Reviewed the supplied 3.23-second screen recording using sampled frames. Inspected the provided PARPAL Corre reference page in Chrome and its carousel source; the reference is an automatic photo gallery, while this implementation retains the service-tile layout.

Replaced timer-based advances with a continuous 32px/second scroll, using a floating-point position and requestAnimationFrame. Removed hover, focus, reduced-motion and intersection gates from automatic progression in accordance with the explicit always-moving brief. No Play/Pause control remains. Browser-hidden tabs skip updates; native touch ownership pauses writes only while the finger is held down so backward swiping is not fought. Releasing continues from that position. Native wheel/trackpad position changes become the next automatic position.

Infinite wrapping retains inert, aria-hidden duplicate buffer sets. CSS scroll snapping is disabled on the enhanced track so each tiny automatic scroll is not snapped back to the start of a tile. A mobile range scrollbar supports direct forward/backward browsing; desktop keeps previous/next controls. The catalogue and three-area overview remain unchanged.

Verification: `.impeccable/check-continuous.mjs` passes for EN/ES and all three area pages at 320, 390 and 1440px: measurable automatic advance within 350ms under actual pointer hover and track focus, no pause/play button, backward scrub, seamless wrap and no horizontal page overflow. All 14 localized pages pass link/asset/anchor/language/heading checks. Desktop and mobile screenshots visually reviewed. Mechanical scan saved in `.impeccable/continuous-detect.json`.

Earlier pause/autoplay tests and documentation describe superseded behavior. The latest user direction is authoritative.
