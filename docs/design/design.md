# Design System — System Design Blueprint

Source of truth for visual identity, tokens, components, and accessibility.

**Visual reference analyzed:** https://www.coders.com.br/ (2026-12-01)

This product is **inspired by** the Coders visual language (dark-first + neon green accent) but is an **independent educational open-source project**. It is not an official Coders product.

## Brand

| Element | Value |
|---|---|
| Product name | System Design Blueprint |
| Subtitle | From Requirements to Architecture |
| Headline | Learn how to design any system. Not how to memorize one. |
| Tone | Premium engineering education — clear, calm, high contrast |

## Design Tokens

### Colors

Extracted / adapted from Coders CSS variables:

| Token | Value | Usage |
|---|---|---|
| `--color-primary` | `#44d62c` | Accents, CTAs, active states, diagram highlights |
| `--color-primary-muted` | `rgba(68, 214, 44, 0.15)` | Soft fills, selected rows |
| `--color-primary-glow` | `rgba(68, 214, 44, 0.35)` | Subtle glow under focus / hero accents |
| `--color-bg` | `#0b0b0b` | App background |
| `--color-bg-elevated` | `#171717` | Panels, sidebar |
| `--color-bg-surface` | `#242424` | Cards / interactive surfaces (sparingly) |
| `--color-border` | `rgba(255,255,255,0.08)` | Dividers |
| `--color-border-strong` | `rgba(255,255,255,0.16)` | Focus rings / active borders |
| `--color-text` | `#fbfbfb` | Primary text |
| `--color-text-muted` | `#b3b3b3` | Secondary text |
| `--color-text-subtle` | `#737373` | Meta / captions |
| `--color-danger` | `#ea384c` | Errors / critical issues |
| `--color-warning` | `#f5c542` | Warnings |
| `--color-info` | `#3898ec` | Informational |

Light theme is supported for print/export and optional preference, but **dark-first** is the default for live class presentation.

### Typography

Coders uses proprietary `nexa-text`. We use open alternatives with similar geometric presence:

| Role | Font | Notes |
|---|---|---|
| Display / headings | **Space Grotesk** | Strong geometric display |
| Body / UI | **IBM Plex Sans** | Excellent technical readability |
| Code / formulas | **IBM Plex Mono** | Formulas, JSON, API snippets |

Scale:

| Token | Size | Weight |
|---|---|---|
| `display` | clamp(2.25rem, 4vw, 3.5rem) | 500–600 |
| `h1` | 2rem | 600 |
| `h2` | 1.5rem | 600 |
| `h3` | 1.25rem | 500 |
| `body` | 1rem | 400 |
| `small` | 0.875rem | 400 |
| `caption` | 0.75rem | 500 |

### Spacing

Based on Coders spacing rhythm, compressed for dense educational UI:

`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96`

### Radii

Prefer restrained radii for engineering aesthetics:

| Token | Value |
|---|---|
| `sm` | `6px` |
| `md` | `10px` |
| `lg` | `14px` |
| `pill` | Avoid by default |

### Shadows & Glow

- Soft elevation: `0 8px 32px rgba(0,0,0,0.45)`
- Primary glow (sparingly): `0 0 24px rgba(68, 214, 44, 0.25)`
- No multi-layer neon stacks; glow only on focus/active instructional cues

## Layout

### Application shell

- Persistent left sidebar for lesson navigation + progress
- Top bar: product name, mode switch (Masterclass / Playground), AI status, presentation toggle
- Main content area with generous padding for Meet/Zoom readability
- Presentation mode: hide chrome, enlarge type, enlarge diagrams

### Breakpoints

| Name | Width |
|---|---|
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |
| `2xl` | 1536px |

Desktop-first for live teaching; mobile must remain usable (stacked sidebar drawer).

## Component Styling

### Buttons

- Primary: solid `#44d62c` on dark text (`#0b0b0b`), hover slightly brighter
- Secondary: transparent with subtle border
- Ghost: text-only muted
- Focus visible: 2px primary outline offset

### Surfaces

Default: **no cards**. Use borders/dividers and spacing for hierarchy. Cards only when they contain a discrete interactive unit (challenge selection, checklist item).

### Navigation

- Active lesson: primary left bar + muted green fill
- Completed: checkmark in primary
- Progress bar thin, primary fill

### Diagrams (React Flow)

| Category | Accent |
|---|---|
| Clients | `#7dd3fc` |
| Networking | `#a78bfa` |
| Security | `#f87171` |
| Compute | `#44d62c` |
| APIs | `#60a5fa` |
| Communication | `#fbbf24` |
| Caching | `#fb923c` |
| Databases | `#34d399` |
| Storage | `#c084fc` |
| Observability | `#94a3b8` |
| Infrastructure | `#e2e8f0` |
| AI | `#f472b6` |

Nodes: dark surface, colored left border, readable labels, no heavy shadows.

## Animation Rules

- Prefer opacity/transform under 250ms
- Scroll reveals: subtle fade/slide, once
- Diagram interactions: immediate selection feedback
- Respect `prefers-reduced-motion: reduce` — disable non-essential motion
- Avoid continuous background particle systems during teaching modules

## Accessibility

- Contrast AA minimum for text and interactive controls
- Visible focus rings
- Keyboard navigation for modules, matrix, calculator, builder toolbar
- Do not trap shortcuts when typing in inputs or editing diagram labels
- ARIA labels on icon-only controls
- Diagram details available in text panel (not only hover)

## Visual Interaction Patterns

1. **Explain on click** — architecture components open a detail panel
2. **Progressive reveal** — instructor rounds for e-commerce challenge
3. **Formula beside result** — calculator always shows the math
4. **Decision with trade-offs** — matrix never shows a single “always do X” answer
5. **AI vs deterministic** — clearly label generated feedback vs rule-based checks

## Anti-patterns (do not ship)

- Purple-on-white / indigo gradient AI aesthetic
- Excessive rounded pill clusters
- Badge soup / floating stickers on heroes
- Decorative animations that distract the instructor
- Flat generic dashboard chrome without brand hierarchy
