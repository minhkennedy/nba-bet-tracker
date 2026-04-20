# Design Brief

**Category**: Productivity — Manual sports betting tracker
**Tone**: Brutally minimal, utilitarian, data-focused. Clarity over decoration.
**Primary Differentiation**: Status-first card design; bet results visible at a glance via color chips; no unnecessary visuals.

## Palette (Dark Mode)

| Token | OKLCH | Purpose |
| --- | --- | --- |
| background | 0.11 0 0 | Deep charcoal page base |
| foreground | 0.96 0 0 | Off-white body text |
| card | 0.15 0 0 | Slightly elevated card surfaces |
| primary | 0.72 0.20 150 | Indigo interactive elements, focus ring |
| accent | 0.72 0.20 150 | Secondary highlights (indigo) |
| success (chart-1) | 0.72 0.22 150 | Win status (emerald-toned indigo) |
| warning (chart-4) | 0.75 0.20 46 | Pending status (amber) |
| destructive | 0.60 0.20 25 | Loss status (crimson) |
| muted | 0.25 0 0 | Disabled, secondary backgrounds |
| border | 0.22 0 0 | Subtle edges between surfaces |

## Fonts

| Role | Font | Usage |
| --- | --- | --- |
| Display | Fraunces | Page heading, dashboard title only |
| Body | DM Sans | All UI text, labels, card content |
| Mono | Geist Mono | Odds, stakes, numbers in stats |

## Structural Zones

| Zone | Treatment | Notes |
| --- | --- | --- |
| Header | `bg-card border-b border-border` | Title "Bets" in Fraunces, subtitle in DM Sans |
| Sidebar filters | `bg-background` | Tabs with underline active state, left column width fixed |
| Main content | `bg-background` | Bet cards grid, scrollable |
| Stats dashboard | `bg-background` | Four stat cards in 2×2 grid or row (responsive) |
| Paste input | `bg-card border border-border` | Dedicated textarea section at bottom, no decorative accents |
| Footer | None | Minimal layout, no footer zone |

## Shape Language

| Element | Radius | Notes |
| --- | --- | --- |
| Cards | `rounded-lg` (0.5rem) | Gentle, not aggressive |
| Buttons / status chips | `rounded-sm` (0.25rem) | Tight, utilitarian |
| Inputs | `rounded-lg` | Consistent with cards |
| None | `rounded-none` | Borders between zones (header/footer dividers) |

## Component Patterns

**Bet Card**: Dark card with top-left status chip (2px × 20px badge, color-coded), description text, line/odds/stake in mono, click-to-update result state.
**Status Chips**: `status-win` (indigo), `status-loss` (red), `status-pending` (amber), `status-push` (grey).
**Filter Tab**: Bottom-border active state, no full-width background fill.
**Stat Card**: Muted background, centered label + large number, no icons.
**Paste Textarea**: `bg-input border-input`, placeholder shows example format "LeBron over 25.5 pts -110 $50".

## Motion & Transitions

| Trigger | Effect |
| --- | --- |
| Hover (cards, tabs) | `transition-smooth` (0.3s ease), border brightens to `border-primary/50` |
| Tab active | `border-b-2 border-primary`, text color to `text-primary` |
| Status change | Fade in, chip color updates (no bounce) |

## Constraints

- No gradients, no glows, no shadows deeper than `shadow-subtle`.
- Bet cards max-width 400px on large screens, stack vertically on mobile.
- Stats always visible (sticky or reflow above bet list).
- Status chips never disappear—pending/win/loss/push always shown.
- Filter tabs never hide (responsive: vertical stack on mobile, horizontal row on desktop).

## Signature Detail

Bet card design: status chip floats in top-left corner as a 2px decorative bar before the bet description, making result visible before reading any text. Minimal but purposeful visual hierarchy.
