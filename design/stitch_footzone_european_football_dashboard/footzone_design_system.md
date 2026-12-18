---
name: "FootZone Design System"
description: "Dark navy sports dashboard design system with electric green accents, crisp geometric typography, and high-contrast data cards inspired by FotMob and SofaScore."
---

## Overview

FootZone is a modern European football web application designed for fans who want immediate clarity on league standings, club rosters, and match results. The interface pairs a deep dark navy canvas with high-energy electric green accents to spotlight live scores, top-of-table positions, and active navigation states without visual clutter.

- **Audience:** European football fans tracking Ligue 1, Premier League, La Liga, Bundesliga, and Serie A across mobile, tablet, and desktop.
- **Style:** Modern dark-mode sports dashboard with tonal card elevation, subtle borders, rounded corners, and tabular match statistics.

## Colors

FootZone operates exclusively in dark mode using deep navy surfaces (`#0D1322` base, `#151B2B` and `#191F2F` cards) to prevent eye strain during evening matchdays. Electric green (`#00E676` as `primary-container` and `#75FF9E` as `primary`) serves as the signature accent for active tabs, winning indicators, and primary calls to action.

- **Primary & Accent:** `#75FF9E` (`primary`) for high-contrast text accents and `#00E676` (`primary-container`) for electric green fills, active badges, and primary buttons.
- **Surfaces:** Step outward from `#080E1D` (lowest) to `#0D1322` (base) to `#151B2B` / `#191F2F` (cards) and `#242A3A` (elevated interactive rows).
- **Borders:** Subtle low-contrast slate borders (`#2A3040` and `#3B4A3D`) define card boundaries cleanly without heavy shadows.

```yaml
colors:
  electric-green: "#00E676"
  border-subtle: "#2A3040"
  win: "#00E676"
  draw: "#8B90A4"
  loss: "#FF5449"
  dark:
    primary: "#75FF9E"
    on-primary: "#003918"
    primary-container: "#00E676"
    on-primary-container: "#003918"
    secondary: "#88D899"
    on-secondary: "#003918"
    secondary-container: "#02602D"
    on-secondary-container: "#87D899"
    tertiary: "#FFDEC4"
    on-tertiary: "#4B2800"
    tertiary-container: "#FFBA79"
    on-tertiary-container: "#4B2800"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0D1322"
    on-background: "#DDE2F8"
    surface: "#0D1322"
    surface-dim: "#0D1322"
    surface-bright: "#33394A"
    surface-container-lowest: "#080E1D"
    surface-container-low: "#151B2B"
    surface-container: "#191F2F"
    surface-container-high: "#242A3A"
    surface-container-highest: "#2F3445"
    on-surface: "#DDE2F8"
    surface-variant: "#3B4A3D"
    on-surface-variant: "#BACBB9"
    outline: "#859585"
    outline-variant: "#3B4A3D"
    inverse-surface: "#DDE2F8"
    inverse-on-surface: "#2A3040"
    inverse-primary: "#006D35"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

FootZone uses **Afacad Flux** for geometric, high-impact headings, **Radio Canada Big** for legible French UI copy and tables, and **Red Hat Mono** with `tabular-nums` for match scores, kickoff times, and league standings.

```yaml
typography:
  display-lg:
    fontFamily: "Afacad Flux"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Afacad Flux"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Afacad Flux"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Afacad Flux"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Afacad Flux"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Radio Canada Big"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Radio Canada Big"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Radio Canada Big"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Radio Canada Big"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-lg:
    fontFamily: "Red Hat Mono"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.5px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The application follows a **mobile-first responsive grid** built on a strict 4px/8px spacing scale:

- **Mobile (< 768px):** Single-column layout with `16px` horizontal page padding and a fixed bottom navigation bar (`min-h-[64px]`) with touch targets of at least `44px x 44px`.
- **Tablet (768px – 1023px):** Two-column card grid for leagues, clubs, and match groups with `24px` page padding.
- **Desktop (>= 1024px):** Persistent left sidebar navigation (`256px` wide) paired with a multi-column dashboard canvas (`max-w-[1280px]`, `24px`–`32px` gutters).
- **No horizontal overflow:** Standings tables wrap or hide secondary columns gracefully or use a contained horizontal scroll wrapper inside the card so the page itself never overflows horizontally.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 32px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy is established through **tonal surface layering** and **1px subtle borders** (`border-subtle` `#2A3040`) rather than heavy drop shadows. Interactive cards brighten slightly on hover (`surface-container` to `surface-container-high`), and active navigation items use a subtle electric green tint (`primary-container` at low opacity or solid badge) with crisp text.

## Shapes

Cards, standings tables, and filter bars use clean, modern rounded corners that feel approachable yet structured.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and immediate, strictly limited to `color`, `background-color`, `border-color`, and `opacity` to keep the interface straightforward for Next.js and Tailwind CSS v4 implementation. No decorative loops or heavy animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Language:** 100% French across all navigation, headings, table headers, filters, buttons, and status labels.
- **Tone:** Direct, factual, and sports-authentic—no marketing fluff or buzzwords.
- **Capitalisation:** Sentence case for headings, buttons, and navigation items (e.g., *Accueil*, *Championnats*, *Clubs*, *Matchs*, *Classement général*).
- **Standings & Match Abbreviations (French):**
  - `MJ` (Matchs joués), `G` (Gagnés), `N` (Nuls), `P` (Perdus), `Pts` (Points)
  - Match statuses: `Terminé` (Full-time), `En direct` (Live), `À venir` (Upcoming)
- **Numbers & Dates:** `tabular-nums` on all scores and table columns; French date format (`Dim. 15 déc.`, `Sam. 14 déc.`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
