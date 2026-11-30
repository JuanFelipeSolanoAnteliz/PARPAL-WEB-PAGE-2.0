# Dirección de esta propuesta: corporativa

Esta rama sustituye la apariencia oscura documentada debajo. El sistema actual se encuentra en public/assets/css/proposal.css y docs/propuesta.md. Fondo claro, tipografía Manrope, azul institucional, portada con bloque de texto y capacidades en tres columnas. Las páginas secundarias comparten los mismos tokens y controles.

La documentación siguiente conserva la referencia de master para comparar las decisiones.

---

---
name: PARPAL
description: A dark bilingual engineering and construction website grounded in field photography.
colors:
  night: "#080f26"
  surface: "#101b3d"
  blue: "#14257e"
  yellow: "#ffb400"
  text: "#f3f5fa"
  muted: "#bac7df"
  line: "#34425f"
typography:
  display:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "clamp(3rem, 6.1vw, 5.9rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "clamp(2.1rem, 4vw, 3.7rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "clamp(1.35rem, 2.2vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    lineHeight: 1.65
  label:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 600
spacing:
  section: "100px"
  section-mobile: "65px"
  project-gap: "36px"
components:
  button-primary:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.night}"
    padding: "15px 23px"
  text-link:
    textColor: "{colors.text}"
    typography: "{typography.label}"
  service-open:
    backgroundColor: "{colors.surface}"
    padding: "0 26px"
---

# Design System: PARPAL

## Overview

The established direction is technological and dark: night-blue grounds, restrained corporate-blue details, yellow action accents, Manrope typography and field photography. Open surfaces and generous spacing give technical content room to read. This description records the implemented direction; no additional creative metaphor has been selected.

The visual character is professional, direct and practical. English and Spanish share the same components and hierarchy. Photography provides physical context, while restrained motion supports interaction. The user has ruled out 3D.

**Key Characteristics:**
- Dark tonal surfaces with high-contrast text.
- Large, tightly spaced headings and readable supporting copy.
- Square actions, thin dividers and open project layouts.
- Real field imagery and bilingual parity.

## Colors

### Primary

**Signal yellow** marks primary actions, active navigation, project metadata and keyboard focus. Keep it concentrated on meaningful cues.

### Secondary

**Corporate blue** remains in the official logo and small identity details. Broad sections use night and surface tones.

### Neutral

**Night blue** is the page ground. **Raised blue surface** distinguishes expanded service content and application guidance. **Near-white** carries headings and controls; **muted blue-gray** carries supporting text. **Slate divider** separates content and navigation without enclosing every section.

**The Action Accent Rule.** Yellow identifies action or emphasis; it is not a decorative background for ordinary content sections.

## Typography

Manrope is self-hosted as a variable WOFF2 font with Arial and sans-serif fallbacks. A single family unifies headings, navigation and copy. Headings use balanced wrapping; paragraphs are limited to (66ch).

Display, headline and title roles use the frontmatter hierarchy. Body text inherits the browser's default size and uses the documented line height. Navigation and links use compact labels; primary buttons raise the weight to (700). Project metadata uses (12px). Introductory text uses (18px), with page introductions at (20px).

At the smallest breakpoint, home headlines use (3.1rem), inner-page headlines use (2.8rem), and introductory hero copy uses (17px). Preserve readable wrapping in both languages instead of forcing matching line breaks.

## Layout

The desktop content container caps at (1280px), with (48px) side gutters. Gutters become (32px) at (1100px) and (20px) at (600px). Sections use the frontmatter spacing scale. Intro sections pair heading and copy; project grids use two equal columns; process steps use three.

At (900px), navigation becomes a toggle-controlled vertical menu and intro, talent, contact and application layouts stack. At (600px), project and process grids become single-column, the capability strip wraps, and the footer stacks. Project photography uses a consistent cropped frame; preserve subject visibility when changing images.

## Elevation & Depth

There are no box shadows. Depth comes from tonal background changes, thin borders and photographic overlays. Hero imagery uses dark directional gradients for text legibility. Project sections use a slightly lighter night surface; the capability strip and talent area use quiet dark tones.

**The Flat Surface Rule.** Use tonal separation and dividers before introducing raised containers.

## Shapes

The implemented form language is square: actions, image frames and panels have no authored corner radius. Borders are thin and straight. The recurring arrow is a simple stroke icon, with a rightward direction for links and a quarter-turn for expanded service rows.

## Components

### Buttons and links

Primary actions are solid yellow with night-blue text, generous horizontal spacing and an arrow. Their minimum height is (54px). On fine-pointer hover, buttons brighten and rise (2px); on press, they scale to (.97). Text links remain open with a thin bottom border and turn yellow on hover.

Links, buttons and disclosure summaries receive a yellow keyboard outline (3px), offset (6px). Do not remove this treatment. Hover-only styling is limited to devices that support hover and have a fine pointer.

### Navigation

The header is in document flow, separated by a bottom border. Its desktop minimum height is (96px), reducing to (80px) with the mobile menu. The active page has a yellow underline; the active language has yellow text. Language links use padding (10px 5px), and footer links use vertical padding (10px). The header uses the supplied horizontal PARPAL logo, with its blue lettering displayed in light ink on the dark ground; the footer retains the text wordmark.

### Service disclosures

Native disclosure rows use large labels and dividing rules. The first service is initially open. Expanded rows gain the raised surface and horizontal padding, and their arrow rotates (90deg). Each row places a white SVG from Framer's Services collection beside the supporting copy and text action. Keep native keyboard behavior.

### Projects and process

The Services page uses three open photographic rows for Oil & Gas, Industrial and Design, retaining the existing Framer area photographs. Each entire row is a native link to its own localized area page: oil-and-gas.html, industrial.html or design.html. The row layout, large area names, visible descriptions and yellow overview actions remain unchanged; there are no expanding panels. The rows use the existing night ground and line tokens, without shadows or rounded containers. Area titles reach 4.6rem on desktop, 3.3rem on tablet, and scale from 2.6rem on phones. Below 700px the photograph spans the row above its title. Pointer hover zooms the image 1.025 and moves the arrow 3px. Links preserve native keyboard activation and visible focus. Each detail page has a return link to its area on Services, context, and the existing area video or Industrial image. Video posters are extracted at time zero from the source files; Design starts on a dark frame. Only one video plays across the same-origin site's tabs. Services and area pages use immediate anchor/focus scrolling so Tab navigation remains visible, and compact contact spacing. This component is separate from the Home's service list. The ten-service taxonomy remains pending.

Projects are open image-and-copy articles rather than enclosed cards. Yellow metadata precedes each title; a native disclosure exposes technical scope. Process steps use a yellow top rule. There are no filter chips, dialogs or form fields in the shipped system.

### Talent and contact

Area introduction layout now follows the supplied Framer reference: one centered content column capped at 1040px, a functional Services / Area breadcrumb, a compact 36–53px h1, the short description, then the existing photo/video at 16:9. The additional area context follows below the media instead of sitting between title and media. On mobile the column uses the site's regular 20px edges. This affects only area detail pages; the Services overview, ten-service catalogue and continuously moving carousels retain their design and behavior.

Current user-approved motion supersedes earlier carousel notes: service tracks move continuously at 32px/second, without Play/Pause controls or hover/focus stops. Enhanced tracks disable scroll snapping to permit continuous movement. Mobile has a visible range scrollbar for backward/forward browsing plus native touch scrolling; animation resumes immediately after release. Desktop retains previous/next. Infinite inert duplicate buffers preserve seamless wrapping. The user specifically requested this always-moving behavior after reviewing the previous interval/pause version and supplying a screen recording and PARPAL Corre reference.

Latest carousel behavior supersedes the manual-only description below: area carousels advance automatically every four seconds and wrap seamlessly using inert, aria-hidden image/text buffer sets. A localized Pause/Play button is always available with previous/next controls. Hover, focus, touch interaction, document visibility and reduced-motion preferences pause automatic movement; offscreen carousels stop advancing. Real service entries remain accessible once. Services now has a final open two-column catalogue of all ten unique services before Contact, collapsing to one column on tablet/mobile. Each service identifies and links to its corresponding areas. The original three-area composition is unchanged.

Area detail pages include a manual services carousel below the area media and above Contact. It uses open photo-and-copy tiles with square frames, native horizontal scrolling and scroll snapping. Desktop shows two full tiles and a preview of the next; phones show one tile and a preview. Previous/next buttons are 48px, disable at their limits, and accompany a live visible-range counter. The focused track supports Left/Right, Home and End without animation; pointer navigation scrolls smoothly unless reduced motion is requested. There is no autoplay or wraparound. Source membership and imagery come from the Framer Services CMS; the ten unique services produce six Oil & Gas, three Industrial and four Design entries because three services are shared. English titles and short descriptions preserve the source; Spanish content is translated. Controls hide without JavaScript while native horizontal scrolling remains usable.

Talent pairs photography with a dark surface text panel. Application guidance uses a raised-surface panel, list and email action. Contact presents a heading with primary email action and visible address. These are static links, not submission forms.

### Team

The Home places Team after Projects and before Talent. Its English heading and introduction come from the approved Framer Team page; the Spanish version mirrors that content. Four named members use their Framer portraits and job titles. The desktop section uses a uniform four-column portrait grid; at 1100px and below it becomes two columns, preserving the approved mobile arrangement. Portrait grounds are light slate within the otherwise dark section, with no enclosed cards or decorative effects. The Team/Equipo navigation link targets this section.

### Motion

The home heading enters once over (600ms), moving upward from (16px). Button transitions last (160ms); disclosure arrows use (180ms). On narrow screens, the navigation fades in while moving down (6px) over (200ms). Service and project disclosures animate the full row height over (240ms) when opening and (200ms) when closing; the surface and arrow change with the same close action. Repeated pointer clicks reverse the current movement, while keyboard and reduced-motion actions use the native immediate toggle. Reduced-motion preference removes animations, transitions and smooth scrolling. Do not add continuous decorative movement.

## Do's and Don'ts

- **Do** reuse the established palette and self-hosted Manrope.
- **Do** preserve focus outlines, native disclosures and reduced-motion behavior.
- **Do** maintain the same hierarchy and accessible navigation in English and Spanish.
- **Do** use field photographs with legible text overlays and honest image context.
- **Don't** introduce 3D visuals.
- **Don't** turn open content into decorative rounded cards or add shadows without a new design decision.
- **Don't** portray static email links as working application or contact forms.

Intro sections use a tighter bottom spacing (40px). Shipping field photographs are optimized to (1600px) wide.

Source of truth for this scan: `public/assets/css/styles.css`, `public/assets/css/refinements.css`, `scripts/build.mjs`, and the pinned direction in `docs/landing-brief.md`.

## Home About — 29 noviembre 2026

Bloque específico `.home-about` después del hero y su franja de capacidades. Conserva Manrope, azul noche y amarillo PARPAL. El título y párrafo proceden de la captura del usuario; Contact Us lleva a `#contact` y Our Team a `#team`, con traducciones EN/ES. Dos columnas iguales con 40–88px entre ellas, texto unido en una sola columna y fotografía de cimentaciones `areas/industrial-detail.jpeg` en la otra. A 700px o menos se apilan texto y foto, con acciones de ancho completo. Tipografía del título 40–61px, cuerpo 17px/1.8 (16px/1.75 móvil). La altura depende del contenido para corregir el espacio vacío señalado por el usuario; este ajuste es local al About y conserva el diseño general y el hero existentes.
