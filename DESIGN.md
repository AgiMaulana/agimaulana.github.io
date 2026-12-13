---
name: Agi Maulana — Engineering Record
description: A mobile-engineering leadership profile set as a clinical observation chart, where every claim is a measured figure with its provenance beside it.
colors:
  chart-paper: "#edf0eb"
  chart-paper-raised: "#f4f6f1"
  panel-wash: "#e2e7e0"
  ink: "#1b2a33"
  ink-secondary: "#41565f"
  ink-muted: "#566a73"
  hairline: "#c7cec5"
  hairline-strong: "#97a49e"
  flag-red: "#b23a2c"
  measurement-blue: "#2c6b93"
  night-shift-paper: "#0f161b"
  night-shift-panel: "#18242c"
  night-shift-ink: "#e7e9de"
  night-shift-flag: "#e57a67"
  night-shift-measure: "#7fb4d1"
typography:
  display:
    fontFamily: "Archivo Black, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6.2vw, 4.6rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Archivo Black, system-ui, sans-serif"
    fontSize: "clamp(1.55rem, 2.6vw, 2.1rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.06rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.006em"
  body:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.62
  label:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    letterSpacing: "0.14em"
  annotation:
    fontFamily: "Architects Daughter, cursive"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.42
rounded:
  flat: "0"
  control: "2px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "24px"
  xl: "44px"
  section: "56px"
  section-wide: "64px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.chart-paper}"
    rounded: "{rounded.control}"
    padding: "11px 18px"
  button-primary-hover:
    backgroundColor: "{colors.measurement-blue}"
    textColor: "{colors.chart-paper-raised}"
    rounded: "{rounded.control}"
    padding: "11px 18px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.control}"
    padding: "11px 18px"
  record-panel:
    backgroundColor: "{colors.chart-paper-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.flat}"
    padding: "22px"
---

# Design System: Agi Maulana — Engineering Record

## Overview

**Creative North Star: "The Observation Chart"**

The site is a record someone kept, not a page someone designed. It borrows the object a hospital
uses to follow a patient over time: a ruled sheet with a time axis across the top, parameter rows
down the side, figures entered in ink, and a margin where the person filling it in writes what the
number actually meant. The sheet is the page; the chart's furniture is the layout.

Two inks carry all meaning. Blue-black ink writes the record. A single flag red marks the abnormal —
availability, abort criteria, an annotation that changes how a figure reads. A measurement blue
appears only where a figure is being referenced or acted on. Nothing else is coloured, and nothing
is decorated to look clinical: the paper is paper, the rules are rules, and the handwriting is
handwriting because a person filled this in.

Density is deliberate and quiet in equal measure. Sections sit on a real time axis and advance
irreversibly from 2019 to now, so the page reads as forward innings rather than a stack of
interchangeable blocks. Tables do the work a chart does: a measure, a figure, the date it was
recorded, and the provenance in a hand beside it.

**Key Characteristics:**
- Ruled record sheets, not cards: tables with real column heads and 1px rules.
- A year gutter that runs the page as its time axis.
- Two-ink semantics: ink for the record, flag red for anything abnormal or open.
- One plotted figure carrying real graph paper; no grid anywhere else.
- Hand annotations in Architects Daughter beside measured figures.
- Dark mode is the same chart on night shift, not a different product.

## Colors

A paper stock, two inks, and the shift light. The palette is fully committed: the paper is the page
field, not a neutral behind accent dabs.

### Primary
- **Blue-Black Ink** (`#1b2a33`): headings, body emphasis, table headings, the primary button, every 2px rule that marks a section boundary. It is the record's own ink.
- **Measurement Blue** (`#2c6b93`): links, the reference mark, and the primary button's hover fill. Used where the visitor can act on a figure, never as decoration. Contrast on chart paper is 5.1:1.

### Secondary
- **Flag Red** (`#b23a2c`): the open-to-roles mark, abort criteria, hand annotations, and the end-of-timeline milestone. It is the chart's abnormal flag, so it appears fewer than ten times a page. Contrast on chart paper is 4.9:1.

### Neutral
- **Chart Paper** (`#edf0eb`): the page field. Cool, faintly green, clinical — deliberately not a warm cream.
- **Chart Paper Raised** (`#f4f6f1`): record panels, the contact block, hovered table rows.
- **Panel Wash** (`#e2e7e0`): the timeline's phase band, skeleton bars in loading states.
- **Hairline** (`#c7cec5`): every 1px rule inside a table or between entries.
- **Hairline Strong** (`#97a49e`): the reference mark on links (underline), tick marks in the gutter.
- **Muted Ink** (`#566a73`): column heads, dates, provenance labels, the year in the gutter.
- **Night Shift** (`#0f161b`, `#18242c`, `#e7e9de`, `#e57a67`, `#7fb4d1`): dark mode inverts the paper and the ink and keeps both ink semantics; the flag red and measurement blue lighten to hold contrast.

### Named Rules
**The Two-Ink Rule.** Ink writes the record, red flags what is abnormal or open, blue marks what can be acted on. Any third accent is a defect.

**The Cool Paper Rule.** The field is cool chart paper (`#edf0eb`), never warm cream or beige. Warmth is what this world is not.

## Typography

**Display Font:** Archivo Black (with system-ui fallback)
**Body Font:** Familjen Grotesk (with system-ui fallback)
**Annotation Font:** Architects Daughter

**Character:** A heavy industrial grotesk sets the name, the headings and every recorded figure —
the voice of a printed chart head. A sturdier, slightly narrow grotesk sets the running text so the
dense record stays readable. The handwriting is the only casual voice on the page, and it is
reserved for provenance, because a person wrote those.

### Hierarchy
- **Display** (400, `clamp(2.6rem, 6.2vw, 4.6rem)`, 1.02, −0.022em): the name and the page title only. One per page.
- **Headline** (400, `clamp(1.55rem, 2.6vw, 2.1rem)`, 1.1, −0.022em): section headings, set on the time axis. Space above is always larger than space below.
- **Title** (700, 1.06rem, 1.35): entry headings — a role, a project, an education entry — in the body face, not the display face.
- **Body** (400, 17px, 1.62, tabular figures): running text, capped at 58ch; table cells 14–15px.
- **Figure** (400, `clamp(1.45rem, 1.9vw, 1.78rem)`, tabular): measured values in tables. These are the page's loudest type after the display face.
- **Label** (700, 11px, 0.14em, uppercase): column heads, field names, dates. Never below 11px.
- **Annotation** (400, 15px, 1.42): provenance notes and the closing line, in flag red.

### Named Rules
**The Figure Rule.** If a number is stated, it is set in the display face with tabular figures and it sits beside its date and its source. A number without provenance is a claim, and claims are not allowed here.

**The No-Kicker Rule.** No eyebrow, overline or category label sits above a heading. Headings carry their own weight; the year in the gutter does the only orienting work.

**The Quoted Text Rule.** Literal code, commands and JSON are set in Familjen Grotesk with tabular figures, not in a monospace. They are text quoted from the record, not a separate medium.

## Layout

A single ruled sheet, `max-width: 1180px`, `24px` side padding. Sections are rows in a two-column
grid: an `84px` gutter that carries the year, a tick mark and a vertical hairline, then the body
column. At `720px` the grid collapses to one column and the year becomes an inline underlined label
above its section.

Vertical rhythm is `56–64px` between sections, `18px` inside record panels, and `15px` per table
row. The hero is a two-column split at `900px` and up — copy left, a ruled admission panel `320px`
wide on the right — collapsing to a single column below. Project records reuse the same split with
the panel headed **Project record**. On a record that is not chronological, the `84px` gutter
carries a short section name (Why, Features, Build, Evidence, Install) instead of a year; it never
repeats the heading beside it.

Tables fold rather than scroll on phones: the header row is hidden and each cell carries its column
name as a `data-label` prefix. Embedded figures follow the same rule — the timeline plot is replaced
below `720px` by the same three milestones as a linear list, so no chart text is ever rendered below
legible size.

## Elevation & Depth

Flat by construction. There are no shadows on the page and no blur. Depth comes from three things
only: the 2px ink rule that opens a section, the hairline rules inside a table, and the difference
between chart paper and raised chart paper for panels. Dark mode keeps the same flatness.

## Shapes

Square. Radii are `0` everywhere except controls, which take `2px` so they read as printed fields
rather than as app buttons. Borders do the separating — a full `1px` hairline, or a `2px` ink rule
where a section truly changes. No one-sided accent bars, no pills, no rounded cards.

## Components

### Buttons
- **Shape:** rectangular, `2px` radius, `1px` hairline-strong border at rest.
- **Primary:** ink fill, chart-paper text, `11px 18px` padding, 700 weight at 14px.
- **Hover / Focus:** primary fills with measurement blue; secondary gains an ink border and raised-paper fill. Both transition in `150ms`. Focus is a `2px` measurement-blue outline offset `2px`, site-wide.
- **Secondary:** transparent fill, secondary-ink text, hairline border.

### Record Panels
- **Corner Style:** square.
- **Background:** raised chart paper, or plain chart paper for the contact block.
- **Border:** `1px` solid ink — a full border, never one side.
- **Internal Padding:** `22px`; rows inside share a `1px` hairline and a `88px` field-name column.

### Observation Tables
- **Style:** full-width, `border-collapse: collapse`, no vertical rules. Column heads are 11px uppercase muted ink with a `1px` ink rule beneath; body rows carry a hairline beneath and hover to raised paper.
- **Figure cell:** display face, tabular numerals, no wrapping.
- **Provenance cell:** annotation face in flag red — the hand-written note beside the measurement.

### Artifact Plates
- **Shape:** square, a full `1px` ink border on raised chart paper, no padding.
- **Content:** a real raster at full sheet width, or a two-up pair of rasters at half width. The
  plate is evidence, never decoration; it opens the record before any claim.
- **Caption:** an 11px uppercase muted label (`Figure 1 — …`) beneath the plate.
- **Provenance:** a `.note` hand line in flag red naming the source of the raster, directly under
  the caption.

### Recorded Sessions
- **Shape:** a full `1px` ink border on raised chart paper, square corners.
- **Head row:** two 11px uppercase labels (the medium and its qualifier) over a `1px` ink rule.
- **Lines:** one hairline per line, a muted `$` prompt in an `18px` column, the command in Familjen
  Grotesk with tabular figures, and output in secondary ink. No monospace.
- **Use:** CLI transcripts, install sequences and command output; never a decorative terminal.

### Project Records
- **Register:** the `/projects` index is an observation table with Project, Kind (with a `.sub`
  line for the stack), What it does and State columns. No cards.
- **Detail record:** the project hero split plus the artifact plate, capability table, module
  table, build record and install session. One raster or recorded session leads the page.

### Navigation
- Fixed header band, `64px` tall, chart paper with a `2px` ink bottom rule. Wordmark at 15px/700, section links at 13.5px/600 in secondary ink, underlined in flag red when current. GitHub, theme toggle and the mobile menu sit as `34px` square icon buttons. Below `768px` the links move to a full-screen sheet with display-face entries and their state written at the right.

### Timeline Figure (signature)
The one plotted surface on the site: a `1000×212` SVG with a phase band in panel wash, a month axis
M0–M7, two milestone dots, and annotations. Its ground is graph paper (`.plot-paper`) — the only
place on the site where graph paper is allowed. The axis draws itself once on entry via
`stroke-dashoffset`, `1.4s` exponential ease-out, and is fully drawn when the visitor prefers
reduced motion.

## Do's and Don'ts

### Do:
- **Do** set every measured figure in the display face with tabular figures, and place its date and provenance beside it in the same row.
- **Do** put each section on the time axis: a year, a tick, a hairline in the `84px` gutter.
- **Do** use `2px` ink rules for section boundaries and `1px` hairlines inside records.
- **Do** keep graph paper inside figures that actually plot, and give that figure a real axis and real milestones.
- **Do** use flag red sparingly: availability, abort criteria, hand annotation, the final milestone.
- **Do** fold tables and figures on phones rather than shipping sub-12px chart labels.

### Don't:
- **Don't** build the page from equal cards, icon tiles or a grid of project cards; a record is rows in a table.
- **Don't** present a headline metric block — a big number with a small caption in a row of four is the category default this world refuses.
- **Don't** add a kicker, eyebrow or overline above a heading.
- **Don't** warm the paper into cream, or tint neutrals arbitrarily; the two inks and the cool paper are the system.
- **Don't** use a third accent colour, a gradient, a glow, or a hard offset shadow.
- **Don't** render a chart with invented data, invented thresholds or an invented composite score; if the source has no such number, the chart does not plot it.
- **Don't** set functional text below 11px, and never below 14px for body copy.
