---
name: Agan Branding Portfolio
description: Layered Exhibition Poster Wall design system for Agan Branding (Muhammad Ivan Banalfa)
world: "digital-design-canon-greiman-hybrid-collage"
colors:
  print-cobalt: "#0057c8"
  print-cobalt-deep: "#003e94"
  ink-navy: "#0a1a33"
  newsprint-stock: "#f3f3ef"
  gallery-white: "#ffffff"
  stone-tint: "#e9e9e3"
  ink-secondary: "#343d4c"
  ink-muted: "#4b5563"
  exhibition-crimson: "#b91c3a"
typography:
  display:
    fontFamily: "Barlow Condensed, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "5.25rem"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Barlow Condensed, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "3.65rem"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Barlow Condensed, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "2.3rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "0em"
  body:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.58
    letterSpacing: "0em"
  label:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.07em"
rounded:
  none: "0px"
  btn: "2px"
spacing:
  gutter: "clamp(1rem, 3vw, 2.5rem)"
  section-gap: "clamp(3.5rem, 6.5vw, 5.75rem)"
components:
  button-primary:
    backgroundColor: "{colors.print-cobalt}"
    textColor: "{colors.gallery-white}"
    rounded: "{rounded.btn}"
    padding: "0.78rem 1.35rem"
  button-primary-hover:
    backgroundColor: "{colors.print-cobalt-deep}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.btn}"
    padding: "0.78rem 1.35rem"
  button-secondary-hover:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.gallery-white}"
  chip-filter:
    backgroundColor: "{colors.gallery-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.9rem"
  chip-filter-active:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.gallery-white}"
  input-field:
    backgroundColor: "{colors.gallery-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.none}"
    padding: "0.8rem 0.95rem"
---

# Design System: Agan Branding Portfolio

## Overview

**Creative North Star: "The Layered Exhibition Poster Wall"**

Agan Branding's interface behaves like a wall-scale printed design monograph rather than a software landing page. Uncoated newsprint paper (`#f3f3ef`), deep Prussian ink (`#0a1a33`), and press-cobalt accents (`#0057c8`) frame real client branding, packaging, and modular identity plates at full confidence—letting client artwork carry the color richness while typography and `1.5px`/`2px` ink rules structure the page.

This system explicitly rejects monospace metadata costumes, rounded SaaS card grids, pill-badge clutter, and drop-shadow chrome. Every label, button, plate, and tabular index uses crisp grotesque and condensed exhibition sans-serif typography paired with zero-radius structural geometry.

**Key Characteristics:**
- Monumental condensed uppercase display titles (`Barlow Condensed` 800) paired with clear humanist-grotesque reading copy (`Schibsted Grotesk`).
- Strictly zero monospace fonts anywhere in the interface.
- Sharp `0px` exhibition plates framed by solid `2px` ink borders, lifting to the top z-layer on interaction.
- Structural `1.5px` and `2px` ink hairline tables replacing floating card boxes across the project index and 4-step process ledger.

## Colors

The palette anchors all chrome in high-contrast ink navy and uncoated paper stock so diverse client palettes (Warung Nasi Kak Yanti maroon, HACKTA yellow-black, Yayasan Aurora indigo-violet) never clash with the studio frame.

### Primary
- **Print Press Cobalt** (`#0057c8`): Used for primary conversion actions (`Mulai Proyek`, `Kirim Brief ke WhatsApp`), index numerals, hero title emphasis, and interactive hover/active focus states. Deepens to **Cobalt Hover** (`#003e94`) on hover.

### Secondary
- **Deep Ink Navy** (`#0a1a33`): Anchors the Agan Branding mark, primary headlines, `1.5px`/`2px` structural borders, dark plate caption bars, the founder colophon block, and the footer.
- **Exhibition Crimson** (`#b91c3a`): Reserved sparingly for editorial accents echoing F&B branding work.

### Neutral
- **Newsprint Stock** (`#f3f3ef`): Main page canvas and sticky header surface.
- **Gallery White** (`#ffffff`): Elevated surface for portfolio spreads, process table cells, and the project brief form.
- **Stone Tint** (`#e9e9e3`): Muted container fill for image wells and secondary quick-WhatsApp panel.
- **Ink Secondary** (`#343d4c`): Body paragraphs, summaries, and navigation links.
- **Ink Muted** (`#4b5563`): Secondary uppercase labels and optional form annotations (`>= 6.5:1` contrast against paper and stone tint).

**The Gallery Frame Rule.** Structural chrome stays strictly in newsprint, gallery white, ink navy, and press cobalt so client artwork supplies all expressive color.

## Typography

**Display Font:** `Barlow Condensed` (weights 600, 700, 800; fallback `Schibsted Grotesk`)
**Body Font:** `Schibsted Grotesk` (weights 400, 500, 600, 700; fallback `system-ui, sans-serif`)

**Character:** Heavy condensed exhibition headlines command immediate attention at tight vertical leading (`0.9`–`0.96`), while `Schibsted Grotesk` handles UI controls, Indonesian body prose, and tabular metadata with zero monospace styling.

### Hierarchy
- **Display (`poster-title`)**: 800 weight, `clamp(3.1rem, 6.2vw, 5.25rem)` (`84px` max), `0.9` line-height, `-0.015em` tracking, uppercase — used exclusively for the opening exhibition wall `<h1>`.
- **Headline (`section-title`)**: 800 weight, `clamp(2.15rem, 4.4vw, 3.65rem)`, `0.94` line-height, uppercase, balanced wrapping.
- **Title (`project-title`, `service-title`)**: 800 weight, `clamp(1.65rem, 2.6vw, 2.3rem)`, `1.02` line-height, uppercase.
- **Body**: 400/500 weight, `1rem` (`0.95rem`–`1.08rem` responsive), `1.58` line-height, `text-wrap: pretty`, max measure `44ch`–`60ch`.
- **Label (`editorial-label`)**: 700 weight `Schibsted Grotesk`, `0.78rem` (`12.48px`), `0.07em` tracking, uppercase.

**The Zero-Monospace Rule.** Never introduce monospace typefaces (`JetBrains Mono`, `IBM Plex Mono`, `ui-monospace`) or numbered eyebrow kickers (`01 / ...`) above headings.

## Layout

Content sits inside a centered `--container-max` (`1360px`) container with fluid horizontal gutters (`clamp(1rem, 3vw, 2.5rem)`) and section separation (`clamp(3.5rem, 6.5vw, 5.75rem)`). Sections never use opaque box containers when a ruled structural table suffices:

- **Opening Exhibition Stage**: Asymmetric 2-column grid (`0.92fr` headline/CTA left, `1.08fr` overlapping 3-plate collage right) resting directly above a `2px`-bordered `2x2` ruled project index (`01`–`04`). Collapses below `1024px`, and below `680px` converts the collage into an ordered sharp grid (full-width Kak Yanti plate above 2-up Sweetoes & HACKTA) above a single-column project index.
- **Portfolio Spreads**: Featured project spans full width (`1.2fr / 1fr` split), followed by a 2-column grid (last odd item expands wide).
- **Services Ledger & Process Table**: Services run as full-width horizontal rows separated by `1.5px` ink rules; the 4 process stages sit inside a single `2px`-bordered 4-column table (`2x2` on tablet, `1-column` on phone).

## Elevation & Depth

Surfaces are flat by default (`box-shadow: none`). Structural separation relies on `1.5px` and `2px` solid ink rules (`#0a1a33`) and sharp tonal contrast between `#f3f3ef`, `#ffffff`, and `#0a1a33`. Depth appears strictly as a response to state: hovering or focusing an exhibition plate lifts it from `translateY(0)` to `rotate(0deg) translateY(-4px) scale(1.02)` with `z-index: 12` and a soft shadow (`0 18px 36px -18px rgba(10, 26, 51, 0.35)`).

**The Flat-By-Default Rule.** Resting cards, tables, forms, and navigation bars carry zero drop shadows; only active modal overlays and hovered collage plates cast elevation.

## Shapes

The geometry is crisp and architectural: `0px` corner radius on all portfolio plates, spreads, filter chips, form inputs, process cells, modals, and color swatches, paired with a minimal `2px` radius on primary/secondary action buttons. Images inside container frames either bleed cleanly (`object-fit: cover` with explicit trim when source slides include header bars) or sit centered with `object-fit: contain` on matched backgrounds so client wordmarks never crop.

## Components

### Buttons
- **Shape:** Sharp rectangle (`2px` radius), minimum `44px` (`2.75rem`) tap height, `700` weight `Schibsted Grotesk`.
- **Primary (`.btn-primary`):** Solid Print Press Cobalt (`#0057c8`) fill with `#ffffff` text and `0.78rem 1.35rem` padding; shifts to `#003e94` on hover.
- **Secondary (`.btn-secondary`):** Transparent ground, `1.5px solid #0a1a33` border, `#0a1a33` text; inverts to solid `#0a1a33` fill with `#ffffff` text on hover.
- **Focus:** `2px solid #0057c8` outline with `2px` offset (`:focus-visible`).

### Filter Chips & Selection Chips
- **Style:** `0px` radius, `1.5px solid #0a1a33` border, `#ffffff` (filters) or `#f3f3ef` (form chips) background, `0.45rem 0.9rem` padding.
- **Selected State:** Solid `#0a1a33` background with `#ffffff` text.

### Exhibition Plates & Portfolio Spreads
- **Corner Style:** `0px` radius (`--radius-none`).
- **Border:** `2px solid #0a1a33` resting, shifting to `#0057c8` on hover/focus.
- **Interactive Hit Target:** Entire spread is clickable via a stretched overlay pseudo-element anchored on `.project-open-btn`, keeping keyboard focus rings cleanly framed around the outer spread.

### Inputs & Order Sheet Form
- **Style:** `0px` radius, `1.5px solid #0a1a33` border, `#ffffff` background, `0.8rem 0.95rem` padding.
- **Focus:** Border shifts to `#0057c8` with a `3px` cobalt soft halo (`rgba(0, 87, 200, 0.08)`).
- **Error State:** `1.5px` `#b42318` border with linked `aria-describedby` alert message.
- **Live Preview:** Integrated directly inside the form below a `1.5px` top divider (never a nested bordered card).

### Navigation
- **Desktop:** Sticky `4.1rem` header on `#f3f3ef` with a `2px solid #0a1a33` bottom rule; logo + vertical divider + designer name on left; sans-serif section links (`Karya`, `Layanan`, `Proses`) + boxed `Brief` link on right. Active section displays a `2px` cobalt underline (`Brief` fills `#0057c8` with `#ffffff` text).
- **Mobile (`<=720px`):** Brand header row paired with an integrated 4-column ruled quick-navigation strip (`Karya`, `Layanan`, `Proses`, `Brief`) directly underneath.

## Do's and Don'ts

### Do:
- **Do** use `Barlow Condensed` (800, uppercase) for display/section/project headings and `Schibsted Grotesk` for all body copy and metadata labels.
- **Do** keep `0px` borders on artwork plates, spreads, tabs, and tables (`2px` max on action buttons).
- **Do** use `coverFit: "contain"` on matched canvases for wide logo sheets (`HACKTA`, `Yayasan Aurora`) and `coverTrimTop` where presentation slide bars appear at the top edge.
- **Do** ensure every interactive control meets `44px` minimum height and crisp `#0057c8` focus visibility.

### Don't:
- **Don't** introduce monospace fonts, numbered section eyebrow kickers (`01 / ...`), or rounded pill cards.
- **Don't** place text overlays directly over client logo wordmarks or crop artwork edges.
- **Don't** nest bordered cards inside other bordered cards (use `1.5px` horizontal/vertical dividers instead).
