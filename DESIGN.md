---
name: Ivana The Art
description: Professional nail supply, presented as a beauty-magazine cover in drenched cobalt.
colors:
  cobalt: "#1c2cd0"
  cobalt-deep: "#1320a3"
  ink: "#0c1138"
  ink-2: "#3b4270"
  ink-3: "#5c628c"
  ground: "#ffffff"
  ground-2: "#e7eafb"
  surface: "#eef0fa"
  on-dark-2: "#cdd3ff"
  on-dark-3: "#b3bcff"
  line: "rgba(12,17,56,.12)"
  line-2: "rgba(12,17,56,.22)"
  line-dark: "rgba(255,255,255,.22)"
typography:
  masthead:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(88px, 23.4vw, 336px)"
    fontWeight: 600
    lineHeight: 0.8
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(56px, 6.4vw, 104px)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 62"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(40px, 5vw, 72px)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 62"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(26px, 2.3vw, 36px)"
    fontWeight: 600
    lineHeight: 1
    fontVariation: "'wdth' 62"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  hairline: "2px"
  sm: "4px"
  md: "6px"
spacing:
  page-gutter: "clamp(20px, 4vw, 56px)"
  section: "clamp(64px, 8vw, 120px)"
  container: "1440px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.ground}"
    rounded: "{rounded.md}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-deep}"
  button-on-cobalt:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 22px"
    height: "48px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 22px"
    height: "48px"
  chip:
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  search-field:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "44px"
  product-card:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.md}"
    padding: "14px"
---

# Design System: Ivana The Art

## Overview

**Creative North Star: "The Cobalt Cover"**

The store reads like a beauty magazine whose cover star is a real Ivana set. Drenched cobalt, taken from the Acrylic Blue Moon powder, owns the cover and the big bands; inside, the pages are white with blue-black ink. One family, Archivo, does everything by changing width: extended for the IVANA masthead, condensed for headings and cover lines, normal width for reading.

Photography is the content. Every image is a real Ivana product or set photo, framed like a cover shot or a plain catalog plate, never dressed up as a floating card. Surfaces are flat; structure comes from hairlines, colour blocks and type scale.

**Key Characteristics:**
- Cobalt is a ground, not an accent: whole bands, not sprinkles.
- One variable family at two width extremes carries the whole hierarchy.
- Hairline rules and 1px inset outlines instead of shadows.
- Small, consistent corners (6px) on every control and frame.

## Colors

A two-colour world: saturated cobalt and blue-black ink on white, with tints of the same blue for secondary text and placeholders.

### Primary
- **Blue Moon Cobalt** (cobalt): the cover, the statement band, primary buttons, focus rings, text selection, category hover. Used as a full-bleed ground wherever it appears in volume.
- **Deep Cobalt** (cobalt-deep): hover of primary buttons and inline text links on white.

### Neutral
- **Blue-Black Ink** (ink): all body text on white, the top note bar, the footer, selected chips, the bag count.
- **Slate Ink** (ink-2) and **Faded Ink** (ink-3): secondary copy, captions, product specs, placeholders, disabled controls.
- **White Page** (ground): page ground, cards, panels; also the button fill on cobalt.
- **Ice Blue** (ground-2): hover fill for white buttons on cobalt.
- **Plate Blue** (surface): photo placeholder behind every image and sprite.
- **Pale Cobalt** (on-dark-2, on-dark-3): secondary text on cobalt and ink grounds.
- **Hairlines** (line, line-2 on white; line-dark on cobalt and ink): every divider, border and outline.

### Named Rules
**The Drench Rule.** Cobalt appears as a full-width band (cover, statement) or as a solid control, never as a thin decorative accent, gradient or tint wash.

**The Blue Ink Rule.** Neutrals are blue-tinted, derived from ink #0c1138. No warm greys, no pure black.

## Typography

**Display Font:** Archivo variable (wdth 62 to 125, wght 400 to 600), loaded from Google Fonts, with ui-sans-serif / system-ui fallback.
**Body Font:** Archivo at normal width.

**Character:** One family stretched to its two extremes. The extended masthead is loud and wide; condensed headings stack tight like cover lines; normal width keeps product copy plain and readable.

### Hierarchy
- **Masthead** (600, wdth 125, uppercase, clamp(88px, 23.4vw, 336px), line-height 0.8): the IVANA word on the cover only. One per site.
- **Display** (600, wdth 62, clamp(56px, 6.4vw, 104px), 0.92): the lead cover line.
- **Headline** (600, wdth 62, 40px to about 84px by clamp, 0.95 to 1): section heads, statement, split features, shop title, footer sign-off. Applied with the `display` class.
- **Title** (600, wdth 62, 26px to 48px): cover lines, category names (30px), step titles, drawer links, bag heading.
- **Body** (400, 16px, 1.55): copy at 30 to 56ch measure.
- **Label** (500, 14px to 15px): nav, chips, buttons (16px), meta and captions; 12px for counts and badges. Sentence case throughout.

### Named Rules
**The Two Widths Rule.** Headings are condensed (wdth 62); only the masthead is extended (wdth 125). Nothing else uses the extended cut.

**The Three Weights Rule.** Weights are 400, 500 and 600 only. Prices are 600 with tabular figures.

## Layout

Content sits in a 1440px container with a fluid gutter (clamp 20px to 56px). Sections are separated by clamp(64px, 8vw, 120px); cobalt and ink bands run full bleed with the same vertical padding.

The cover is a three-column grid (4 / 5 / 3): the masthead spans all columns, the portrait photo overlaps its lower half in the centre column, the lead line sits bottom-left and the cover lines bottom-right. Between 701px and 1100px it becomes two columns; under 700px it stacks, with the masthead sized to the viewport width.

Catalog grids are 4 columns (3 under 1100px, 2 under 700px) with 20px gaps (10px on phones). Feature splits are 7/5 and flip order with `rev`. Breakpoints in use: 1100px, 900px, 700px, 600px. Header is sticky at 68px (60px under 900px); shop filters stick beneath it.

**The Edge-to-Edge Masthead.** The masthead deliberately runs to the container edges with no inner padding and a slight negative indent. This is the cover device, not a spacing defect.

## Elevation & Depth

The system is flat. Depth comes from colour blocks (cobalt and ink bands), hairline borders and stacking order, not shadows. Outlined controls use a 1px inset box-shadow as a border (`inset 0 0 0 1px` line-2, darkening to ink on hover). Overlays (bag drawer, menu, quick view) separate with a 55% ink scrim.

**The Hairline Rule.** Borders are 1px at 12% or 22% ink. Hover darkens a hairline; it never adds a drop shadow or lift.

## Shapes

Corners are small and consistent: 6px on buttons, chips, fields, cards, media frames and panels; 4px on thumbnails, badges and captions; 2px on the cover photo, which should read almost square-cut like a printed cover. Pills appear only on the round bag count.

## Components

### Buttons
- **Shape:** gently rounded (6px), 48px tall, 22px side padding, label 500 at 16px.
- **Primary:** cobalt fill, white text; hover deep cobalt (150ms ease-out).
- **On cobalt:** inverts to white fill with ink text; hover ice blue.
- **Quiet:** transparent with a 1px inset hairline; hover darkens the hairline to ink (white on cobalt).
- **Card add:** 40px quiet button that fills cobalt on hover.

### Chips
- **Style:** 44px, 6px corners, inset hairline, count in 12px at 70% opacity.
- **State:** selected fills ink with white text; hover darkens the outline.

### Cards / Containers
- **Product card (shop grid):** white, 1px hairline, 6px corners, square photo on plate blue, 14px body; name 500, price 600 tabular.
- **Rail card (home):** the same content unframed: no border, photo with 6px corners, text below.
- **Spec list and boxes:** white with hairline border, 48px rows split by hairlines.

### Inputs / Fields
- **Style:** white, 1px line-2 border, 6px corners, 44px tall, 16px text, leading search glyph in ink-3.
- **Focus:** border turns cobalt; global focus ring is 2px cobalt with 3px offset.

### Navigation
- **Header:** white, sticky, hairline bottom; brand word in condensed 34px. Nav links 15px with a 1px ink underline on hover and on the current page. Under 900px the nav collapses into a full-screen white menu with condensed 44px and 32px links divided by hairlines.
- **Top note and footer:** ink grounds with white and pale-cobalt text.

### Cover Lines (signature)
A stack of condensed titles separated by white hairlines on cobalt, each a real link with a 14px pale-cobalt subline; hover underlines the title (2px).

## Do's and Don'ts

### Do:
- **Do** use only real Ivana product and set photos, on a plate-blue placeholder.
- **Do** anchor crops of the Blue Moon and Ferrari sources to the right (object-position 100% or a widened image aligned right) so their baked-in script labels on the left stay out of frame.
- **Do** run cobalt as full-bleed bands and solid controls, with white buttons on top of it.
- **Do** keep every interactive target at least 44px tall.
- **Do** keep motion short: 150ms, 200ms or 300ms with ease-out or cubic-bezier(.2,.7,.2,1), and only on colour, opacity and transform.

### Don't:
- **Don't** use the extended width for anything except the masthead.
- **Don't** add drop shadows, gradients or glass effects to cards and buttons.
- **Don't** use weights above 600 or a second typeface.
- **Don't** frame cover photography as a floating card with a border and shadow.
