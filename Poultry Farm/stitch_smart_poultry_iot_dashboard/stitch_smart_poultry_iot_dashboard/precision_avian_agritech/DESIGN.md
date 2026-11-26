---
name: Precision Avian Agritech
colors:
  surface: '#ebfeef'
  surface-dim: '#ccdfd0'
  surface-bright: '#ebfeef'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#e5f8e9'
  surface-container: '#e0f3e3'
  surface-container-high: '#daedde'
  surface-container-highest: '#d4e7d8'
  on-surface: '#0f1f16'
  on-surface-variant: '#414943'
  inverse-surface: '#24342a'
  inverse-on-surface: '#e2f6e6'
  outline: '#717972'
  outline-variant: '#c0c9c1'
  surface-tint: '#36684d'
  primary: '#00341e'
  on-primary: '#ffffff'
  primary-container: '#174b32'
  on-primary-container: '#86ba9a'
  inverse-primary: '#9dd3b1'
  secondary: '#196c40'
  on-secondary: '#ffffff'
  secondary-container: '#a1f1b9'
  on-secondary-container: '#1f7044'
  tertiary: '#402700'
  on-tertiary: '#ffffff'
  tertiary-container: '#5d3b00'
  on-tertiary-container: '#e7a139'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b8efcc'
  primary-fixed-dim: '#9dd3b1'
  on-primary-fixed: '#002112'
  on-primary-fixed-variant: '#1d5036'
  secondary-fixed: '#a4f4bc'
  secondary-fixed-dim: '#88d7a1'
  on-secondary-fixed: '#00210f'
  on-secondary-fixed-variant: '#00522c'
  tertiary-fixed: '#ffddb5'
  tertiary-fixed-dim: '#ffb957'
  on-tertiary-fixed: '#2a1800'
  on-tertiary-fixed-variant: '#643f00'
  background: '#ebfeef'
  on-background: '#0f1f16'
  surface-variant: '#d4e7d8'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.025em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
  telemetry-num:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-sm: 0.75rem
  gutter-lg: 1.5rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.25rem
---

## Brand & Style

This design system serves a modern enterprise IoT and precision agritech platform built for high-density poultry operations and biometric AI diagnostics. The visual language blends the dependable rigor of high-velocity industrial dashboards with an organic, clean agricultural clarity.

### Personality & Emotional Tenor
- **Operational Vigilance:** Immediate, glanceable clarity for environmental telemetry (ammonia, humidity, thermal gradients, acoustic stress markers).
- **Proactive Intelligence:** Clinical, calm authority during routine states; distinct, high-signal triage cues during critical bio-hazard or respiratory disease alerts.
- **Modern Agronomy:** Premium, clean, and technologically advanced, dismantling the stereotype of dated farming software.

### Design Movement & Aesthetic Form
- **Tactile SaaS Minimalist:** Pristine, structured card modules set against a cool, tinted botanical canvas. 
- **High-Information Density:** Balanced micro-typography, crisp tabular figures, and tightly structured telemetry grids.
- **Contextual Glow & Atmospheric Depth:** Fine hairline borders combined with soft ambient drop-shadows and illuminated LED-style state indicators to highlight sensor health and livestock alert severity.

## Colors

The system employs an authoritative natural spectrum anchored by deep canopy greens, luminous field emeralds, and diagnostic alert states.

### Palette Architecture
- **Primary (`#174B32`):** Deep Forest Green. Used for primary navigation bars, primary interactive buttons, high-level metric summaries, and authoritative headings.
- **Secondary (`#2E7D4F`):** Vibrant Field Green. Utilized for active states, positive trends, operational normalcy, toggle fills, and real-time live sensor pulses.
- **Tertiary (`#E8A23A`):** Bio-Warning Amber. Deployed for pre-symptomatic warnings (e.g., elevated humidity, cluster heating, slight cough index rise).
- **Critical Alert (`#D94841`):** Bio-Hazard Red. Strictly reserved for emergent conditions: confirmed vocalization anomalies, sudden feed drop, or urgent automated quarantine warnings.
- **Neutral Foreground (`#1E2E24`):** Deep Slate Forest. Replaces harsh true black to maintain high contrast while harmonizing with biological hues.
- **Neutral Background Canvas (`#F4F7F2`):** Soft Sage-Tinted Off-White. Minimizes ocular fatigue across long monitoring shifts in low-light farm control rooms.
- **Surface Container (`#FFFFFF`):** Pure white container backgrounds creating clear spatial segregation over the tinted base canvas.

### Accent & Functional Accents
- **Demo Mode Tag:** Background `#F2EFE9`, text `#6E624E`, border `#E3DDD1`. Communicates synthetic sensor feeds cleanly without visual noise.

## Typography

Typographic scale is structured around **Inter**, optimized for screen readability and tabular clarity. 

### Implementation Rules
- **Tabular Figures:** Always apply `font-variant-numeric: tabular-nums` or `font-feature-settings: "tnum" 1` to all telemetry metrics, timestamps, and PPM/temperature monitors to prevent jittering during real-time data streaming.
- **Letter Spacing:** Tighter letter spacing on `headline-*` roles delivers an intentional, engineered look. All uppercase micro-labels (`label-sm`, telemetry units, and operational flags) utilize wider tracking (`0.04em`) to ensure legibility across industrial monitors.
- **Telemetry Display:** Large metrics must pair with a smaller, baseline-aligned unit descriptor (e.g., `21.4` at `telemetry-num` weight 600, paired with `°C` at `label-md` weight 500).

## Layout & Spacing

The layout is architected around a dense, responsive 12-column fluid grid system engineered for multi-shed sensor telemetry and spatial heatmaps.

### Breakpoints & Composition
- **Desktop (1280px+):** 12-column grid with `1.5rem` gutters and `2rem` outer page margins. Supports three-tier layouts: Global Barn Directory (2-col), Telemetry & House Sensor Feed (7-col), and AI Triage & Bio-Acoustic Alert Stream (3-col).
- **Tablet (768px - 1279px):** 8-column layout with `1.25rem` gutters and `1.5rem` canvas margins. Side panels collapse into contextual off-canvas drawers or stacked module rows.
- **Mobile (<768px):** 4-column layout with `0.75rem` gutters and `1rem` outer screen margin. High-priority flock alerts and house climate vitals reflow into full-width micro-cards.

### Spatial Rhythm
- Apply `space-xs` (4px) for inline status badge gaps and micro icons.
- Apply `space-sm` (8px) for internal form groups, badge padding, and chip layouts.
- Apply `space-md` (16px) for interior card padding on secondary telemetry panels.
- Apply `space-lg` (24px) for major module interior padding and card-to-card structural layout blocks.
- Apply `space-xl` (36px) for major dashboard section headers and multi-shed separations.

## Elevation & Depth

Visual hierarchy combines low-contrast organic outlines with clean, low-opacity ambient shadows to simulate refined, physical observation panels.

### Surface Hierarchy
1. **Base Surface (Level 0):** Hex `#F4F7F2`. Flat canvas background under all content.
2. **Elevated Card Surface (Level 1):** Hex `#FFFFFF`. Bound by a crisp border `1px solid rgba(23, 75, 50, 0.08)` and supported by an ultra-soft ambient shadow: `0 2px 8px -2px rgba(23, 75, 50, 0.04), 0 1px 3px 0 rgba(23, 75, 50, 0.02)`.
3. **Interactive & Hover Surface (Level 2):** Elevated interactive components and hovered house tiles lift smoothly via `0 8px 24px -4px rgba(23, 75, 50, 0.08), 0 2px 6px -1px rgba(23, 75, 50, 0.03)` with border accentuation `rgba(23, 75, 50, 0.16)`.
4. **Modal / Critical Diagnostic Overlay (Level 3):** Urgent disease alert modals use `0 20px 32px -8px rgba(30, 46, 36, 0.16)` along with a delicate frosted backdrop filter (`backdrop-blur-sm` over `rgba(244, 247, 242, 0.75)`).

### Atmospheric Glow States
Critical telemetry badges and sensor indicators incorporate radiating micro-glows:
- **Optimal Sensor Condition:** Ring highlight `0 0 0 3px rgba(46, 125, 79, 0.15)`.
- **Bio-Acoustic Hazard Alert:** Radiating pulse `0 0 0 3px rgba(217, 72, 65, 0.20)`.

## Shapes

The design uses a refined roundedness standard (`roundedness: 2`) to deliver approachable yet precision-engineered dashboard geometry.

### Radius Assignments
- **Micro Radii (`0.25rem` / 4px):** Data tables, internal progress bar tracks, and micro sparkline tooltips.
- **Base Components (`0.5rem` / 8px):** Standard buttons, text input fields, segmented telemetry toggles, and dropdown selectors.
- **Cards & Primary Modules (`1rem` / 16px):** Telemetry sensor containers, barn overview cards, and bio-acoustic analysis graphs.
- **Hero Diagnostic Panels & Modals (`1.5rem` / 24px):** AI Disease Prediction containers and shed heatmaps.
- **Full Pill (`9999px`):** Telemetry state tags, status pills, live pulse beacons, and the 'DEMO DATA' tag.

## Components

### Buttons
- **Primary:** Background `#174B32`, text `#FFFFFF`, border `1px solid transparent`. Active/Hover: `#0F3523`. Height: 38px, padding `0 16px`, border-radius `0.5rem`, typography `label-lg`.
- **Secondary / Subtle:** Background `#FFFFFF`, text `#174B32`, border `1px solid rgba(23, 75, 50, 0.16)`. Hover: background `#F4F7F2`.
- **Danger Alert Action:** Background `#D94841`, text `#FFFFFF`. Hover: `#B83933`. Used for initiating flock quarantine workflows or silencing bio-sirens.

### Status Indicators & Glowing Ambient Badges
- **Normal / Nominal:** Pill container with background `rgba(46, 125, 79, 0.10)`, text `#2E7D4F`, border `1px solid rgba(46, 125, 79, 0.20)`. Includes a 6px central circular dot featuring an active LED ring glow: `box-shadow: 0 0 6px #2E7D4F`.
- **Warning State:** Pill container with background `rgba(232, 162, 58, 0.12)`, text `#9A6209`, border `1px solid rgba(232, 162, 58, 0.3)`.
- **Critical Bio-Alert:** Pill container with background `rgba(219, 72, 65, 0.12)`, text `#D94841`, border `1px solid rgba(219, 72, 65, 0.3)`. Dot maintains an animated pulse cycle.

### Telemetry Value Chips
- Compact metric badges displaying values such as Ammonia (`NH3: 12 ppm`), Temperature (`22.4°C`), and Relative Humidity (`RH: 64%`).
- Background: `#FFFFFF`, border: `1px solid rgba(23, 75, 50, 0.10)`, shadow: subtle inset, font: `label-md` with tabular numbers. Units are tinted with neutral slate text.

### Demo Data Tag
- Explicit tag to separate live production hardware from simulation streams.
- Pill shape: `height: 22px`, `padding: 0 8px`, background `#EDE8DF`, text `#6E624E`, border `1px solid #D8D0C2`. Text style: `label-sm`, uppercase tracking `0.05em`.

### Cards & Container Panels
- Base `#FFFFFF` background, `border-radius: 1rem` (`rounded-xl`), `1px solid rgba(23, 75, 50, 0.10)`. Internal padding is typically `space-lg` (24px).
- Header row includes shed indicator, telemetry category, sync timestamp, and status badge aligned to the top edge.

### Inputs & Form Controls
- **Text Inputs:** Height 40px, background `#FFFFFF`, border `1px solid rgba(23, 75, 50, 0.16)`, border-radius `0.5rem`, text `#1E2E24`. Focus: border color `#2E7D4F`, ring `0 0 0 3px rgba(46, 125, 79, 0.15)`.
- **Checkboxes & Radios:** Accent color `#174B32` with crisp off-state borders.

### AI Disease Alert Incident Row (Product-Specific)
- High-priority alert list item with a `3px` left-side border indicator (Critical: `#D94841`, Warning: `#E8A23A`).
- Contains bird house ID, acoustic anomaly frequency, AI confidence score meter (e.g., `94% Bronchial Pattern Match`), and quick-action triage buttons.