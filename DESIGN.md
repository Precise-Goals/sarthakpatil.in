# Design system: Monochrome Liquid, lit

The rules behind the portfolio. Tokens live in `src/index.css`.

## Principles

1. **Greyscale structure, tinted light.** Hierarchy comes from contrast, type weight, glass and motion. Three tints (orange, hot pink, neon blue) act as light sources, never as surface fills or text colours for body copy.
2. **Show the mechanism.** Project visuals show how a system behaves, such as recovery order, caps, forecasts and speedups, not decorative screenshots.
3. **Calm interface, alive content.** Interface controls move briefly and predictably; content (hero, visuals) can breathe.

## Themes

Each theme is hand-tuned, not inverted. All of them share these variables: `--bg`, `--bg-2`, `--bg-3`, `--fg`, `--fg-2`, `--fg-3`, `--line`, `--line-strong`, `--glass`, `--glass-hi`, `--glass-lo`, `--shadow`, `--dot`, `--heat-0…4`.

| Theme | Background | Foreground | Character |
| --- | --- | --- | --- |
| Obsidian | `#050505` | `#f4f4f2` | True black, default in dark mode |
| Graphite | `#1b1b1d` | `#ececea` | Softer dark, lower glare |
| Mist | `#dededa` | `#121212` | Mid-grey, editorial |
| Paper | `#fbfbfa` | `#0a0a0a` | Bright white, default in light mode |

High-importance actions use the inverse of the theme (solid `--fg` background with `--bg` text).

## Accent tints

| Token | Dark themes | Light themes | Used for |
| --- | --- | --- | --- |
| `--c-orange` | `#ff5a1f` | `#ec4a0c` | Ambient pool, stat suffixes, recovering state |
| `--c-pink` | `#ff2e88` | `#e5187a` | Ambient pool, failure state, active timeline node, selection |
| `--c-blue` | `#2e8bff` | `#1f6feb` | Ambient pool, live dot, heatmap ramp, verified state |
| `--grad` | orange → pink → blue | | Progress bar, preloader, hero period, contact line, timeline rail |

Each work card cycles one tint as its `--accent`, shown on its award star and as a glowing ring on hover.

## Typography

| Role | Family | Notes |
| --- | --- | --- |
| Display | Inter Tight 500–600 | Tracking −0.035 to −0.05em, line-height 0.92 |
| Accent | Instrument Serif italic | Second line of every section title |
| Body | Inter 400–500 | 15–17 px, line-height 1.55–1.6 |
| Data and labels | JetBrains Mono | Uppercase eyebrows at 0.14em, tabular numbers |

## Material: liquid glass

- **Base:** translucent `--glass` fill, `blur(18px) saturate(1.6)`, an inset top highlight (`--glass-hi`), an inset hairline, and a soft drop shadow.
- **Refraction (Chromium):** `backdrop-filter: url(#liquid-glass)` using an `feTurbulence` → `feDisplacementMap` filter, limited to small surfaces.
- **Large surfaces** (cards, panels) use solid tinted glass with no backdrop filter, for scroll performance.
- **Popovers** use an 84 % background fill so text over busy content stays legible.
- A **sheen** radial gradient tracks the pointer through `--mx` / `--my`.

## Motion

- Interface controls use the tokens 100 / 150 / 200 / 300 ms, ease-out on enter and ease-in on exit, animating only transform and opacity.
- Scroll reveals (900 ms) and the hero line reveals are documented exceptions for content, not interface.
- Smooth scroll uses Lenis (lerp 0.085) driven by the GSAP ticker; anchors land 24 px below the top.
- Scroll choreography uses GSAP ScrollTrigger: scrubbed for parallax, card tilt and the timeline rail; one-shot `expo.out` for cascades.
- Reduced motion turns off Lenis, autoplay, ambient loops and reveals.

## Layout

- Content is capped at 1280 px with 20–40 px side padding; the nav and page backgrounds span the full width.
- Breakpoints are 768 px (two columns) and 1100 px (full bento); the archive table switches layout at 900 px.
- Sections have `clamp(72px, 10vw, 136px)` vertical padding; section headers go two-column from 1100 px.
- Radii: 12 px (small), 20 px (medium), 28 px (cards and panels), pills at 999 px.

## Charts

- Single-series only, so no categorical palette is needed.
- The contribution heatmap uses a five-step neon-blue sequential ramp (one hue), `--heat-0` to `--heat-4`.
- Two-series comparisons (stars vs forks) pair solid with hatched fills and include a legend.
- Every mark has a hover tooltip, grids are faint, and labels sit directly on the data where possible.
