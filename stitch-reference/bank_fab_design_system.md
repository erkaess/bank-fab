---
name: "BANK FAB — Calm Digital Banking"
description: "A calm, trustworthy, minimalist design system for BANK FAB, an interactive digital banking simulation in Bahasa Indonesia."
---

## Overview

BANK FAB is an interactive educational digital banking simulator designed to feel like a refined, trustworthy modern consumer bank rather than a generic dashboard or student project. Its aesthetic balances **Warm Ivory** and **Fog Gray** surfaces with **Deep Charcoal** typography and restrained **Sage** and **Soft Coral** accents. Every element has a clear functional purpose, prioritizing typographic hierarchy, tabular financial numerals, generous whitespace, and calm, structured layouts across both mobile (`390×844`) and desktop (`1440×900`) experiences.

## Colors

The color system follows a 60 / 30 / 10 distribution:
- **60% Neutral Surfaces:** Warm Ivory (`#F7F7F3`), Pure White (`#FFFFFF`), Soft Fog (`#E9E8E3`), and Fog Gray (`#D8D6D0`) establish a calm, paper-like foundation.
- **30% Charcoal & Muted Typography:** Deep Charcoal (`#252B30`) and Muted Stone (`#8C918E`) provide crisp legibility and hierarchy.
- **10% Sage & Coral Functional Accents:** Dark Sage (`#64776A`) and Soft Sage (`#A8B7AA`) signify primary actions, credits, and positive states; Soft Coral (`#C77B70`) and Pale Coral (`#F4E6E2`) signify debits, warnings, and insufficient-balance states.

Avoid bright fintech blues, neon gradients, glowing purples, and excessive glassmorphism.

```yaml
colors:
  fog-gray: "#D8D6D0"
  soft-fog: "#E9E8E3"
  warm-ivory: "#F7F7F3"
  pure-white: "#FFFFFF"
  deep-charcoal: "#252B30"
  muted-stone: "#8C918E"
  soft-sage: "#A8B7AA"
  dark-sage: "#64776A"
  soft-coral: "#C77B70"
  pale-coral: "#F4E6E2"
  success: "#64776A"
  on-success: "#FFFFFF"
  success-container: "#E3EBE4"
  on-success-container: "#252B30"
  warning: "#A66A3E"
  on-warning: "#090909"
  warning-container: "#F5ECE3"
  on-warning-container: "#252B30"
  light:
    primary: "#64776A"
    on-primary: "#FFFFFF"
    primary-container: "#A8B7AA"
    on-primary-container: "#252B30"
    secondary: "#252B30"
    on-secondary: "#FFFFFF"
    secondary-container: "#E9E8E3"
    on-secondary-container: "#252B30"
    surface: "#F7F7F3"
    on-surface: "#252B30"
    surface-container-low: "#FFFFFF"
    surface-container: "#E9E8E3"
    surface-container-high: "#D8D6D0"
    on-surface-variant: "#585D5A"
    outline: "#8C918E"
    outline-variant: "#D8D6D0"
    error: "#A3564C"
    on-error: "#FFFFFF"
    error-container: "#F4E6E2"
    on-error-container: "#252B30"
```

## Typography

**Instrument Sans** anchors headings and large financial balances with confident, clean proportions, while **Plus Jakarta Sans** handles body copy, labels, and navigation for high legibility on small mobile screens. **Red Hat Mono** is reserved for account numbers, transaction IDs, and reference codes. All monetary figures, balances, timestamps, and table numbers use `tabular-nums` (`font-variant-numeric: tabular-nums`). Avoid excessive uppercase text.

```yaml
typography:
  display-lg:
    fontFamily: "Instrument Sans"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Instrument Sans"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Instrument Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg-mobile:
    fontFamily: "Instrument Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Instrument Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.15px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile (`390×844` primary, supporting `360px`–`430px`) uses a single-column layout with `16px`–`20px` horizontal margins, a compact top header, and fixed bottom navigation (`Beranda`, `Transaksi`, `Riwayat`, `Aktivitas`, `Profil`) with minimum `44px` touch targets. Desktop (`1440×900` primary, supporting `1280px`–`1920px`) uses a persistent left sidebar (`248px`), a spacious multi-column main workspace (`max-w-1200px`), and a contextual right sidebar when helpful (for spending insights or Salsa assistant). A strict `4px`/`8px` spacing scale keeps alignment crisp.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 20px
```

## Elevation & Depth

BANK FAB uses **Tonal Layers** and **Low-Contrast Outlines** rather than heavy drop shadows or glassmorphism. Cards sit on Pure White (`#FFFFFF`) or Soft Fog (`#E9E8E3`) against a Warm Ivory (`#F7F7F3`) canvas, separated by `1px` Fog Gray (`#D8D6D0`) borders and subtle ambient shadows only on floating modals, bottom sheets, and overlays.

## Shapes

Cards and primary containers use generous `16px` to `24px` rounded corners (`rounded-lg`, `rounded-xl`). Buttons, inputs, and chips use `12px` (`rounded-md`) or pill (`rounded-full`) geometry for a calm, approachable tactile feel.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained (`150ms`–`250ms`), functional, and respects `prefers-reduced-motion`. Interactive button presses, balance reveal toggles, bottom sheet transitions, and transaction stage progress use smooth `transform` and `opacity` transitions without decorative looping animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Warm, calm, intelligent, and approachable in natural **Bahasa Indonesia**, using familiar English banking terms where natural (e.g., *Transfer*, *Top Up*, *QRIS Demo*, *Simulasi*).
- **Capitalisation:** Sentence case for headings, descriptions, and buttons. Avoid excessive all-caps.
- **Clarity & Transparency:** Every account, balance, QRIS code, and receipt visibly states its simulation status (*Rekening Simulasi*, *Transaksi simulasi. Bukan bukti pembayaran resmi.*).
- **Numbers & Dates:** Indonesian Rupiah formatting (`Rp1.000.000` or `Rp 1.000.000`) with dot thousand separators, integer values, and clear timestamps (`22 Des 2026, 14:30`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
