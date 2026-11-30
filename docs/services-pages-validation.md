# Services navigation and media update

Scope: preserve the three-area overview design, replace expanding panels with separate localized area pages, clarify Services and process headings, compact Contact, verify keyboard navigation and correct video posters/playback.

- `node scripts/build.mjs`: builds 14 localized pages and the entry point.
- `node scripts/check.mjs`: all 14 pages pass local-link, asset, anchor, language and primary-heading checks.
- Chrome validation in `.impeccable/check-services-pages.mjs`: EN/ES, three native area links, all detail destinations, 320/390/768/1440 px without horizontal overflow.
- Complete Tab traversal of Services at each tested width confirms the active control is visible and has an outline, including contact and footer links. Immediate scrolling is scoped to Services and its detail pages to prevent the smooth-scroll/focus timing issue.
- Actual playback of Oil & Gas followed by Design in another tab confirms the first video is paused. Same-document playback also pauses peer videos; leaving a page pauses its players.
- First-frame JPEGs were extracted from the local source videos through Chrome at time zero. Oil & Gas shows fieldwork; Design starts with a solid dark frame. No area cover photograph is used as a video poster.
- Desktop and mobile overview screenshots and an area detail screenshot were visually reviewed in `.impeccable/shots/services-interactions/`.
- Mechanical scan saved to `.impeccable/services-pages-detect.json`. The earlier whole-page gate report is historical, not a current count of remaining defects; its viewport-height and kit-structure requirements were not the target of this update.

Preview with correct MP4 content types and range requests: http://127.0.0.1:4175/en/services.html . The older process on port 4173 predates the video-serving update.

Specific services and their assignment to areas are not implemented in this update.
