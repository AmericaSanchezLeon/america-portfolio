---
name: América Sánchez · Portfolio
description: A neon bookshelf seen through a night street; every project is a spine of light that comes into focus when you reach for it.
colors:
  film-black: "#0c0a0b"
  warm-ink: "#f2e7df"
  ink-muted: "#c3b3ab"
  ink-faint: "#8f807a"
  night-line: "#2c2427"
  on-spine: "#1a0f14"
  neon-amber: "#ffad33"
  neon-coral: "#ff6f4e"
  neon-rose: "#ff4f97"
  neon-lavender: "#9a62f2"
  neon-cobalt: "#2f5fd6"
  spine-cobalt-deep: "#1f45b5"
  lit-lettering: "#ffd27a"
  stack-amber: "#f4b35e"
  stack-rose: "#ee7fa8"
  stack-lavender: "#ab95e3"
  stack-cobalt: "#5b8ee0"
  day-concrete: "#d9d5d1"
  day-ink: "#17131a"
  day-ink-muted: "#3f3843"
  day-ink-faint: "#5d5560"
  day-line: "#b9b2ad"
  day-on-spine: "#120c10"
  day-amber: "#e0901f"
  day-coral: "#e2603e"
  day-rose: "#d8467f"
  day-lavender: "#7a5bd0"
  day-cobalt: "#2d62c4"
  day-lit-lettering: "#fff1d6"
typography:
  display:
    fontFamily: "Big Shoulders Display, Hanken Grotesk, sans-serif"
    fontSize: "clamp(3.75rem, 7.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Big Shoulders Display, Hanken Grotesk, sans-serif"
    fontSize: "clamp(3rem, 8vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.88
  title:
    fontFamily: "Big Shoulders Display, Hanken Grotesk, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.92
  spine-title:
    fontFamily: "Big Shoulders Display, Hanken Grotesk, sans-serif"
    fontSize: "clamp(1.1rem, 1.5vw, 1.45rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "0.02em"
  button:
    fontFamily: "Big Shoulders Display, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    letterSpacing: "0.06em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.1em"
rounded:
  none: "0px"
spacing:
  spine-gap: "0.375rem"
  gutter: "clamp(1rem, 4vw, 3.5rem)"
  section: "clamp(4rem, 10vw, 8rem)"
  spread-page: "clamp(1.5rem, 4vw, 3.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.neon-amber}"
    textColor: "{colors.on-spine}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.25rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.neon-coral}"
    textColor: "{colors.on-spine}"
  button-quiet:
    textColor: "{colors.warm-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.25rem"
    height: "3rem"
  tab:
    textColor: "{colors.ink-faint}"
    typography: "{typography.label}"
    height: "2.75rem"
  tab-active:
    textColor: "{colors.warm-ink}"
  lang-toggle-active:
    backgroundColor: "{colors.warm-ink}"
    textColor: "{colors.film-black}"
    height: "2.5rem"
  spine:
    textColor: "{colors.on-spine}"
    typography: "{typography.spine-title}"
    rounded: "{rounded.none}"
    padding: "0.85rem 0.25rem 0.9rem"
    width: "3.25rem"
  spine-lit:
    backgroundColor: "{colors.neon-cobalt}"
    textColor: "{colors.lit-lettering}"
  stack-book:
    textColor: "{colors.on-spine}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.25rem"
    height: "4.25rem"
  reading-spread:
    textColor: "{colors.warm-ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.spread-page}"
---

# Design System: América Sánchez · Portfolio

## Overview

**Creative North Star: "The Neon Bookshelf"**

The portfolio is a bookshelf seen through a night street. Every project is a tall, flat spine of neon light, smeared sideways as if a camera moved past it, and it resolves to sharp focus the moment a visitor reaches for it. The ground is grainy film-black; the light is a single continuous gradient of amber through coral, rose and lavender to cobalt, laid across the shelf one spine at a time. Day is the same shelf in daylight: warm grey paper-concrete with ink-saturated spines and multiply blending in place of screen.

Density is low and the gestures are large. One expressive condensed display face carries names and titles in uppercase; one quiet grotesk carries everything a visitor reads. Surfaces are flat colour fields with square edges: no cards, no boxes, no panels, no rounded corners. Depth comes from light (blur, streak, glow, spill, wash) rather than from stacked surfaces or shadows. The shelf is the navigation: a spine opens in place into a two-page reading spread, and the contact section is the same books lying flat in a stack.

Night is the home world (`data-theme="night"` is the default and the `theme-color`); day is a full, first-class translation of it, not an inverted afterthought.

**Key Characteristics:**
- Film-black ground under a fixed fractal-noise grain layer.
- Five neon stops interpolated across the shelf, so no two adjacent spines share a colour.
- Vertical uppercase titles on spines; the cobalt end carries lit amber lettering.
- Blur-to-focus and horizontal streak as the only motion grammar.
- Square edges everywhere; colour fields, hairlines and one colour-tinted rule do all the structuring.

## Colors

A night street of five neon stops over warm film-black, with warm off-white ink; day swaps to concrete grey and deeper, ink-saturated versions of the same five stops.

### Primary
- **Sodium Amber** (neon-amber / day-amber): the first stop and the voice of action. Fills the primary button, the skip link, the caret, the role line under the name, and the first spine. The shelf gradient starts here.
- **Signal Coral** (neon-coral / day-coral): the second stop; the primary button's hover fill and the far street-light smear behind the shelf.
- **Sign Rose** (neon-rose / day-rose): the third stop; the active-tab underline and the text-selection highlight.
- **Tube Lavender** (neon-lavender / day-lavender): the fourth stop; part of the street-light smear and the shelf gradient.
- **Night Cobalt** (neon-cobalt / day-cobalt): the last stop of the page palette; the cobalt end of the shelf-board rule and the cool end of the portrait duotone.
- **Deep Spine Cobalt** (spine-cobalt-deep): the night spine run ends on this deeper cobalt instead of neon-cobalt, so the last books are dark enough to carry lit lettering. Used only as the final night interpolation stop.

### Secondary
- **Lit Lettering** (lit-lettering): warm amber light for lettering on the cobalt end of the night shelf (`t >= 0.9`), with a glowing text-shadow.
- **Day Lit Lettering** (day-lit-lettering): pale cream lettering on the deep end of the day shelf (`t >= 0.8`), no glow.
- **Flat-book tints** (stack-amber, stack-rose, stack-lavender, stack-cobalt): softer night versions of four stops, used only for the flat-book contact stack, cycling in that order. By day the stack uses the day stops directly.

### Neutral
- **Film Black** (film-black / day-concrete): page ground and top bar.
- **Warm Ink** (warm-ink / day-ink): headings, primary text, focus outlines, the active language button fill.
- **Muted Ink** (ink-muted / day-ink-muted): body paragraphs, intro, nav links.
- **Faint Ink** (ink-faint / day-ink-faint): hints, unpressed tabs, toolkit levels, footer.
- **Hairline** (night-line / day-line): 1px borders on the top bar, toggles, spread page divider, toolkit rows, footer.
- **On-Spine Ink** (on-spine / day-on-spine): near-black lettering on every neon field.

### Spine interpolation
Spine colours are not picked; they are computed. Each project's position `t = i / (n - 1)` is mapped piecewise-linearly across five stops: amber, coral, rose, lavender, deep spine cobalt at night; the five day stops by day, so the shelf reads as one continuous gradient broken into books. The spine colour arrives as `--c-night` / `--c-day` and resolves to `--c` by theme; every element tied to a book (spine, streak, smear, ground spill, the spread's light wash, list bullets, meta line, step headings, link underlines) uses `--c`. Heights cycle through a fixed run (100, 84, 93, 72, 97, 80, 90, 76, 88, 70, 95, 82, 78 percent of the shelf) so the row reads as real books.

### Named Rules
**The One Gradient Rule.** Neon colour enters the page only as a stop on the amber-coral-rose-lavender-cobalt run, or as `--c` derived from it. No sixth hue. On the ground, neon appears as text only in the amber role line and in book-derived `--c` details inside the reading spread (meta line, step headings, link underlines, bullets).

**The Lit End Rule.** Spines at the cobalt end carry light lettering instead of on-spine ink: lit amber at night from `t >= 0.9`, pale cream by day from `t >= 0.8`. The switch is positional, never per project.

**The Two Worlds Rule.** Every colour token has a night and a day value; night blends with `screen`, day with `multiply`. A new surface that only works at night is unfinished.

## Typography

**Display Font:** Big Shoulders Display (variable 100-900, self-hosted from `public/fonts`, latin + latin-ext), falling back to Hanken Grotesk.
**Body Font:** Hanken Grotesk (variable 100-900, roman and italic, self-hosted), falling back to system-ui.

**Character:** A tall, condensed, signage-like display face set heavy (800) and uppercase, against a calm humanist grotesk for reading. The display face is the neon sign; the grotesk is the street.

### Hierarchy
- **Display** (800, clamp 3.75-6rem, line-height 1, uppercase): the name in the first viewport, one word per line, with a soft amber glow at night.
- **Headline** (800, clamp 3-6rem, line-height 0.88, uppercase): section titles (Practice, Contact).
- **Title** (800, clamp 2.5-4.5rem, line-height 0.92, uppercase, balanced): the reading-spread title. Smaller display steps for the shelf title (2rem), process heading (2.25rem), step headings (1.75rem, in `--c`), toolkit groups (1.5rem).
- **Spine title** (800, clamp 1.1-1.45rem, line-height 1.02, uppercase, `writing-mode: vertical-rl`): project names on spines; horizontal on phones.
- **Button** (Big Shoulders 700, 1.125rem, 0.06em, uppercase): both button variants.
- **Lead** (400, 1.375rem, line-height 1.45): the first paragraph of Practice; contact lead at 1.25rem.
- **Body** (400, 1.0625rem, line-height 1.6; 1rem on phones): all reading text, capped at 62-66ch.
- **Label** (600, 0.75-0.8125rem, 0.07-0.12em tracking, uppercase): nav, tabs, back link, language buttons, "made with" labels, flat-book labels.

### Named Rules
**The Sign and Street Rule.** Big Shoulders Display is set only at 700-800, only in uppercase, and only for names, titles and buttons. Anything a visitor reads in sentences is Hanken Grotesk.

**The Tabular Year Rule.** Years and counts use tabular figures.

## Layout

The first viewport is a two-column opening: the intro (name, role, one-sentence intro, Resume and Contact actions) in a left column of `minmax(18rem, 27rem)`, bottom-aligned, and the shelf filling the rest at a minimum height of `clamp(22rem, 60vh, 40rem)`. The opening fills `100svh` minus the 3.75rem sticky top bar. Page gutters are `clamp(1rem, 4vw, 3.5rem)` throughout; sections below the opening open with `clamp(4rem, 10vw, 8rem)` of top space.

The shelf row is a bottom-aligned flex row with 0.375rem between spines; each spine flexes between 3.25rem and 5.5rem wide and takes its height from the cycle. It scrolls horizontally with proximity snap when it overflows, and a 3px neon gradient rule (the full five-stop run) is the shelf board, drawn 2.5rem above the row's bottom edge.

The reading spread opens in place directly under the opening, as a two-page grid (`1fr / 1.1fr`): text page left, media page right, with a full-width "after" band for second embeds and process steps (a 12rem heading column beside the content).

Practice is a portrait column (`minmax(14rem, 22rem)`) beside text capped at 62ch, then a three-column toolkit of hairline-ruled definition rows.

### Responsive
- **1100px and below:** the top-bar nav hides; language and theme controls move to the right edge.
- **960px and below:** the opening stacks to one column; tabs become a single horizontally scrolling row; the spread, practice grid and process steps collapse to one column; toolkit goes to two columns.
- **640px and below: the books lie flat.** The shelf row becomes a vertical stack of horizontal books (gap 0.3rem), each `max(72%, height)` wide with a 3.6rem minimum height, title set horizontally, year beside it, tag hidden, no ground spill, no shelf board. Reaching slides a book right (0.75rem) instead of up. The toolkit becomes one column; flat contact books go full width with the label above the value.

### Named Rules
**The Shelf Is the Navigation Rule.** Projects are reached by spines, and open in place into the spread; there is no project grid and no separate project page.

## Elevation & Depth

Depth is made of light, not surfaces, and the system uses no box shadows. Spines are flat colour fields with a cylindrical shading gradient across their width and faint horizontal bands every 43px; at rest they are blurred (1.2px night, 1.6px day; 0.6px on lit spines; 0.5px on touch devices without hover) and wear a horizontal streak at 55% (30% on lit spines and on touch devices), a copy of their own colour run through an SVG Gaussian blur of `22px 0`, screen-blended at night and multiplied by day. Behind each spine a wider smear of the same colour sits at 75% by night and 14% by day. At night each spine spills a blurred gradient of its colour onto the ground beneath it; by day there is no spill. Behind the whole opening, three blurred horizontal bars of coral, amber and lavender stand in for street lights far behind the shelf.

The opened book does not rise as a panel either: its colour washes the ground beneath the spread. A fixed grain layer (fractal noise SVG, opacity 0.11 screen at night, 0.12 multiply by day) sits above everything at z-index 60 and never takes pointer events.

### Shadow Vocabulary
- **Name glow** (`text-shadow: 0 0.04em 0.5em var(--glow)`; glow is amber at 32% by night, transparent by day): the display name.
- **Lit lettering glow** (`text-shadow: 0 0 0.35em rgba(255,190,90,.75), 0 0 1.2em rgba(255,160,60,.45)`): titles on the cobalt end, night only.

### Named Rules
**The Light Not Lift Rule.** Nothing rises on a shadow. Emphasis is focus (blur removed), glow, a colour wash, or a slide, never elevation.

**The Grain Is Constant Rule.** The grain layer covers every surface in both themes and is never removed per section.

## Shapes

Square-edged throughout (0px radius): spines, flat books, buttons, toggles, spread, frames and gallery tiles are all rectangles. Structure comes from colour fields, colour washes and 1px hairlines. The single round form in the world is the small 0.4rem dot that marks the open book beneath its spine (beside it on phones); it is a marker, not a container.

Images are cropped rectangles: the portrait at 4:5 in grayscale under an amber-rose-cobalt colour-blend duotone; gallery tiles square; embeds at 4:3 on film-black.

### Named Rules
**The Square Field Rule.** Containers and controls take no rounded corners; the open-book marker dot is the only circle.

## Components

### Spine (signature)
The project as a tall neon book.
- **Rest:** fill `--c` with cylindrical shading and band lines, on-spine lettering, blurred by the rest blur, streak at 55%, smear behind at 75% (14% by day). Year at the top (0.75rem tabular), vertical title filling the middle, vertical tag at the foot at 78% opacity.
- **Reach (hover, focus-visible, open):** the blur clears, the streak fades to 0, the smear tightens to 35%, and the spine slides up 1.25rem (right 0.75rem on phones), all on 450ms ease-out. While one spine is reached, every other spine blurs to twice the rest blur and dims to 80% brightness.
- **First-spine invitation:** until a visitor reaches for any spine, the first spine on the shelf stands sharp with no streak, so the shelf is legible on arrival.
- **Lit / deep:** the cobalt end swaps on-spine ink for lit amber lettering with a glow and a lighter rest blur (0.6px) and streak (30%) at night, and for pale cream lettering by day.
- **Open:** `aria-expanded="true"` holds the reached state and shows the marker dot under the spine.
- **Focus:** 2px warm-ink outline, 4px offset.

### Reading Spread (signature)
The opened book, as light on the ground rather than a panel: a vertical wash from 30% of the book's colour into the ground, down to 8% at 30rem and gone by 60rem, with no border, no edge and no shadow; a hairline divides the text page from the media page. Text page carries a Back control (label type), the title, a meta line of year and tags in the book's colour mixed 45% with white at night (muted ink by day), prose with `--c` dash bullets, a "made with" line, and underlined external links whose underline is `--c`. Media page holds embeds, cover and gallery. Focus moves to the title on open; Escape closes and returns focus to the spine.

### Flat-Book Contact Stack (signature)
The same books lying flat. A vertical stack (gap 0.375rem, max 60rem) of horizontal colour fields, each 6% narrower than the one above (100%, 94%, 88%, 82%), minimum 20rem. Each book is a three-column grid: an uppercase label (0.75rem, 700, 0.12em), the value in Big Shoulders 800 (clamp 1.25-1.9rem), and an icon. Colours cycle through the four flat-book tints by night and the day stops by day, with a soft top highlight and bottom shade. Reach slides the book right 1.25rem and fades in its streak to 70%. Under 640px every book is full width and the label moves above the value.

### Buttons
- **Shape:** square (0px), minimum 3rem tall.
- **Primary:** amber field, on-spine ink, Big Shoulders 700 uppercase, 0.75rem 1.25rem padding. Hover fills coral and lifts 2px.
- **Quiet:** no fill, 1px faint-ink border, warm ink text. Hover darkens the border to warm ink and lifts 2px.

### Tabs (shelf filter)
Unboxed uppercase labels (0.75rem, 600) at faint ink, 2.75rem tall, spaced 0.85rem. Pressed: warm ink with a 2px rose underline offset 0.5em. A polite live count line beneath reports the filter result.

### Navigation and Toggles
Sticky top bar on the page ground with a hairline bottom border: the name as a Big Shoulders 800 mark, uppercase label-type links in muted ink (underline on hover), a bordered EN/ES pair whose pressed button inverts to warm ink on ground, and a square bordered theme button that rotates -18deg on hover.

### Motion Grammar

Motion grammar has two verbs: **blur-to-focus** and **horizontal streak**. Everything uses `cubic-bezier(0.16, 1, 0.3, 1)` for transforms and filters (450ms on spines and flat books, 300ms on buttons), plain `ease` for colour and opacity.
- **Arrival:** spines enter from the left, stretched horizontally (`scaleX(1.25)`), blurred 10px and at 35% opacity, resolving over 1100ms with a 55ms stagger. Flat books on phones use a shorter version (700ms, 25ms stagger, 8px blur).
- **Book opening:** the reading spread opens from its centre outward with `clip-path: inset(0 50% 0 50%)` to full over 700ms.
- **Theme change:** background and text colour cross-fade over 400ms.
- **Reduced motion:** all animation and transition is removed; spines rest sharp (no blur), streaks drop to 20%, hover slides are cancelled, and only the open book keeps its raised position as a state marker.

## Do's and Don'ts

### Do:
- **Do** derive every book colour from the five-stop interpolation and pass it as `--c-night` / `--c-day`.
- **Do** keep spines blurred and streaked at rest and sharp when reached; the first spine stays sharp until a visitor reaches.
- **Do** set titles, names and buttons in Big Shoulders Display 700-800 uppercase, and all reading text in Hanken Grotesk.
- **Do** give every new surface a night and a day value, with screen blending at night and multiply by day.
- **Do** lay the books flat below 640px, sliding right instead of up.
- **Do** keep the grain layer on in both themes.
- **Do** honour reduced motion by removing blur, streak motion and slides, never by removing the open-book state.

### Don't:
- **Don't** use cards, boxed panels or rounded corners on containers and controls; the open-book dot is the only circle.
- **Don't** add a hero-plus-card-grid of projects; the shelf is the project index.
- **Don't** introduce a sixth neon hue or a neon outside the amber-to-cobalt run.
- **Don't** add drop shadows; depth is light, blur and colour wash.
- **Don't** set the display face in lowercase, light weights or running text.
- **Don't** use motion other than blur-to-focus, horizontal streak, slides along the shelf axis and the centre-out book opening.
