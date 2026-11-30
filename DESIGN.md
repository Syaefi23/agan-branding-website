---
name: Agan Branding Portfolio
description: Logo-Unified Gallery & Arch Exhibition design system for Agan Branding (Muhammad Ivan Banalfa)
world: "digital-design-canon-greiman-hybrid-collage"
colors:
  deep-ocean-navy: "#002654"
  ocean-navy-luminous: "#003e85"
  print-cobalt: "#0057c8"
  gallery-paper: "#f4f4f1"
  gallery-white: "#ffffff"
  mist-tint: "#e9ecf2"
  ink-secondary: "#33435a"
  ink-muted: "#4b5a70"
  whatsapp-green: "#25d366"
  exhibition-crimson: "#b91c3a"
typography:
  display:
    fontFamily: "Rubik, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "4.1rem"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Rubik, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "2.85rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Rubik, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.02em"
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
  frame: "12px"
  control: "8px"
  pill: "9999px"
spacing:
  gutter: "clamp(1rem, 3vw, 2.5rem)"
  section-gap: "clamp(3.5rem, 6.5vw, 5.75rem)"
components:
  button-primary:
    backgroundColor: "{colors.deep-ocean-navy}"
    textColor: "{colors.gallery-white}"
    rounded: "{rounded.control}"
    padding: "0.78rem 1.35rem"
  button-primary-hover:
    backgroundColor: "{colors.ocean-navy-luminous}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.deep-ocean-navy}"
    rounded: "{rounded.control}"
    padding: "0.78rem 1.35rem"
  button-secondary-hover:
    backgroundColor: "{colors.deep-ocean-navy}"
    textColor: "{colors.gallery-white}"
  chip-filter:
    backgroundColor: "{colors.gallery-white}"
    textColor: "{colors.deep-ocean-navy}"
    rounded: "{rounded.control}"
    padding: "0.45rem 0.9rem"
  chip-filter-active:
    backgroundColor: "{colors.deep-ocean-navy}"
    textColor: "{colors.gallery-white}"
  input-field:
    backgroundColor: "{colors.gallery-white}"
    textColor: "{colors.deep-ocean-navy}"
    rounded: "{rounded.control}"
    padding: "0.8rem 0.95rem"
---

# Design System: Agan Branding Portfolio

## Overview

**Creative North Star: "Arch Exhibition Unity"**

Agan Branding's interface extends the geometry, palette, and friendly-precision voice of the official Agan Branding logo (`Agan BRANDING` + rounded arch-"A" upward arrow mark on `#002654` -> `#003e85` gradient). Warm gallery paper (`#f4f4f1`) and crisp Deep Ocean Navy (`#002654`) ink frames let client branding, packaging, and modular identity spreads carry the expressive color richness without fighting studio chrome.

This system explicitly rejects monospace metadata costumes, bloated SaaS cards, eyebrow number kickers, and generic templates. Rounded geometric display headings (`Rubik` 800) unify headline rhythm directly with the `"Agan"` wordmark, while `Schibsted Grotesk` drives clear Indonesian UI copy and controls.

**Key Characteristics:**
- Rounded geometric uppercase display titles (`Rubik` 800, matching the Agan logo wordmark) paired with crisp humanist grotesque body copy (`Schibsted Grotesk`).
- Strictly zero monospace fonts anywhere in the interface.
- Measured arch-aligned corner radii (`12px` for gallery frames/modals/colophon, `8px` for controls/inputs/chips/tags) replacing harsh `0px` corners without turning into pill soup.
- Deep Ocean Navy (`#002654` -> `#003e85`) anchoring primary CTAs, colophon watermark panel, footer, and the floating WhatsApp action button.

## Colors

All structural surfaces use deep ocean navy and neutral gallery paper so diverse client work (Warung Nasi Kak Yanti maroon, HACKTA yellow-black, Yayasan Aurora indigo-violet) sits naturally without clashing.

### Primary
- **Deep Ocean Navy** (`#002654`): Official brand mark ink, primary action buttons (`Mulai Proyek`, `Lihat Semua Karya`, `Kirim Brief ke WhatsApp`), `1.5px`/`2px` structural borders, and dark gradient start. Shifts to **Ocean Navy Luminous** (`#003e85`) on hover and inside the `145deg` colophon/footer/floating-WA gradient.

### Secondary
- **Print Press Cobalt** (`#0057c8`): Index numerals (`01`–`04`), hero emphasis accents, hover outlines, and `:focus-visible` rings.
- **WhatsApp Green** (`#25d366`): Tiny status indicator dot on the floating circular Deep Ocean Navy WhatsApp button.
- **Exhibition Crimson** (`#b91c3a`): Reserved sparingly for F&B branding emphasis.

### Neutral
- **Gallery Paper** (`#f4f4f1`): Main page canvas and sticky header surface.
- **Gallery White** (`#ffffff`): Elevated surface for portfolio spreads, process table cells, catalog banner, and project brief form.
- **Mist Tint** (`#e9ecf2`): Subtle container fill for image wells and quick-WhatsApp panel.
- **Ink Secondary** (`#33435a`): Body paragraphs, summaries, and navigation links.
- **Ink Muted** (`#4b5a70`): Secondary uppercase labels and optional form annotations (`>= 6.4:1` contrast against paper and mist tint).

**The Gallery Frame Rule.** Structural chrome stays in gallery paper, white, Deep Ocean Navy (`#002654`/`#003e85`), and cobalt accents so client artwork supplies expressive color.

## Typography

**Display Font:** `Rubik` (weights 600, 700, 800; fallback `Schibsted Grotesk`)
**Body Font:** `Schibsted Grotesk` (weights 400, 500, 600, 700; fallback `system-ui, sans-serif`)

**Character:** Heavy geometric rounded-edge `Rubik` titles mirror the curves of the official `"Agan"` wordmark with tight negative tracking (`-0.025em` / `-0.02em`), while `Schibsted Grotesk` keeps forms, pricing chips, and case study copy scannable.

### Hierarchy
- **Display (`poster-title`)**: 800 weight `Rubik`, `clamp(2.45rem, 4.8vw, 4.1rem)`, `0.98` line-height, `-0.025em` tracking, uppercase — used exclusively for the hero `<h1>`.
- **Headline (`section-title`)**: 800 weight `Rubik`, `clamp(1.85rem, 3.4vw, 2.85rem)`, `1.02` line-height, `-0.02em` tracking, uppercase, `text-wrap: balance`.
- **Title (`project-title`, `service-title`, `catalog-banner-title`)**: 800 weight `Rubik`, `1.35rem`–`2rem`, `1.06`–`1.1` line-height, `-0.02em` tracking, uppercase.
- **Body**: 400/500 weight `Schibsted Grotesk`, `1rem` (`0.9375rem`–`1.08rem`), `1.58` line-height, `text-wrap: pretty`, max measure `44ch`–`62ch`.
- **Label (`editorial-label`)**: 700 weight `Schibsted Grotesk`, `0.78rem` (`12.48px`), `0.07em` tracking, uppercase.

**The Zero-Monospace Rule.** Never introduce monospace typefaces (`JetBrains Mono`, `IBM Plex Mono`, `ui-monospace`) or numbered eyebrow kickers (`01 / ...`) above headings.

## Layout

Content sits inside `--container-max` (`1360px`) with fluid gutters (`clamp(1rem, 3vw, 2.5rem)`) and section separation (`clamp(3.5rem, 6.5vw, 5.75rem)`):

- **Opening Exhibition Stage**: Asymmetric 2-column grid (`0.92fr` copy/CTA left, `1.08fr` overlapping 3-plate collage right) resting directly above a `2px`-bordered `2x2` ruled project index (`01`–`04`). Collapses cleanly at `<=1024px` (ordered 2-column photo grid) and `<=680px` (single-column index).
- **Portfolio Spreads & Full Catalog Banner**: Featured project (`1.2fr / 1fr` desktop, stacking cleanly `<=980px`), 2-column grid (last odd item expands wide on desktop, full media height), visual promo callout, and `"Katalog Karya Lengkap"` banner (`Lihat Semua Karya ↗`).
- **Services Ledger, Process Table & Arch Colophon**: Full-width ruled service rows, 4-column process table, and `#002654` -> `#003e85` founder colophon with low-opacity arch-A watermark.

## Elevation & Depth

Surfaces are flat by default (`box-shadow: none`), separated by `1.5px` and `2px` `#002654` ink rules and crisp tonal contrast (`#f4f4f1`, `#ffffff`, `#002654`). Elevation appears only on hovered/focused hero collage plates (`0 18px 36px -18px rgba(0, 38, 84, 0.35)`), active modal sheets, and the floating circular WhatsApp button (`0 12px 28px -8px rgba(0, 38, 84, 0.48)`).

## Shapes

Measured arch-aligned geometry echoing the Agan mark: `12px` (`--radius-frame`) for portfolio plates, spreads, callouts, catalog banner, colophon, and modal sheets; `8px` (`--radius-control`) for buttons, filter pills, badges, form chips, and inputs; `9999px` reserved strictly for the brand-unity floating WhatsApp icon button and its status dot.

## Components

### Buttons
- **Shape:** `8px` radius (`--radius-control`), minimum `44px` (`2.75rem`) tap height, `700` weight `Schibsted Grotesk`.
- **Primary (`.btn-primary`):** `#002654` fill with `#ffffff` text; shifts to `#003e85` on hover.
- **Secondary (`.btn-secondary`):** Transparent ground, `1.5px solid #002654` border, `#002654` text; inverts cleanly on hover.
- **Floating WhatsApp (`.floating-wa`):** `54px` (`48px` mobile) `#002654` -> `#003e85` circular icon button with `2px` white ring, white WhatsApp mark, `#25d366` dot, and desktop hover label (`Chat WhatsApp`). Hidden whenever the case-study modal is open.

### Filter Chips, Catalog Banner & Inputs
- **`8px` radius**, `1.5px solid #002654` border; active chips fill `#002654` with `#ffffff` text.
- **Catalog Archive CTA (`.catalog-banner` & Footer):** Reads centralized `SITE_CONFIG.portfolioCatalogUrl`, automatically falling back to `buildWhatsAppUrl` catalog-request message when empty.

## Do's and Don'ts

### Do:
- **Do** use `Rubik` (800, uppercase) for display/section/project titles matching the `"Agan"` wordmark and `Schibsted Grotesk` for all UI copy.
- **Do** keep `#002654` -> `#003e85` Deep Ocean Navy as the primary structural and CTA anchor.
- **Do** preserve `12px` frame / `8px` control radii and responsive collage/horizontal-card media resets (`<=1024px`, `<=980px`).
- **Do** ensure every interactive control meets `44px` minimum height and crisp `:focus-visible` visibility.

### Don't:
- **Don't** introduce monospace fonts, numbered eyebrow kickers (`01 / ...`), or full-pill rectangular cards.
- **Don't** place text overlays over client logo wordmarks or crop artwork edges.
- **Don't** nest bordered cards inside other bordered cards.
