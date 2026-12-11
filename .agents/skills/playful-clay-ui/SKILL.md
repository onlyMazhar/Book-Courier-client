---
name: playful-clay-ui
description: Playful claymorphism UI system with thick outlines, hard offset shadows, press-down hover and light/dark theme tokens. Use for any UI work in this project, including landing pages, catalog and book cards, progress tracking, testimonials, CTAs, and every dashboard screen (sidebar, stats, tables, forms, modals), even if the request does not mention the style.
---

# Playful Clay UI

One visual language for the public site and the dashboard. When editing existing screens, change the styling and layout only; keep data fetching, routes and logic as they are.

## Tokens & Color System

Wrap the whole app (site and dashboard) in `.edu-platform` and toggle `[data-theme="dark"]` on `<html>` (following the system setting first, then remembering the user's choice in `localStorage`). Define all color tokens once in global CSS (`src/index.css`) — never hard-code colors in components.

| Token | Light | Dark | Purpose |
| --- | --- | --- | --- |
| `--page` | `#faf7f0` | `#121826` | Page background |
| `--bg` | `#ffffff` | `#1b2335` | Card & panel surface |
| `--text` | `#1f2a44` | `#e8e6df` | Primary text |
| `--muted` | `#5b6478` | `#a3acc0` | Secondary / muted text |
| `--primary` | `#0f766e` | `#2dd4bf` | Primary CTA, active progress |
| `--on-primary` | `#ffffff` | `#08201d` | Text on `--primary` |
| `--secondary` | `#dbe7f3` | `#2a3a55` | Secondary surface / button |
| `--accent` | `#b45309` | `#fbbf24` | Accent highlights, stars, warnings |
| `--line` | `#1f2a44` | `#8a94ac` | Outlines and borders |
| `--shadow` | `#1f2a44` | `#05080f` | Hard offset shadows |

Soft tints and structural tones are derived from the core tokens in global CSS so every surface stays readable with `--text` in both light and dark modes:

```css
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700&display=swap');

.edu-platform {
  --page: #faf7f0;
  --bg: #ffffff;
  --text: #1f2a44;
  --muted: #5b6478;
  --primary: #0f766e;
  --on-primary: #ffffff;
  --secondary: #dbe7f3;
  --accent: #b45309;
  --line: #1f2a44;
  --shadow: #1f2a44;

  --tint-primary: color-mix(in srgb, var(--primary) 16%, var(--bg));
  --tint-accent: color-mix(in srgb, var(--accent) 16%, var(--bg));
  --tint-secondary: var(--secondary);
  --border-subtle: color-mix(in srgb, var(--line) 16%, var(--bg));
  --skeleton: color-mix(in srgb, var(--line) 14%, var(--bg));
  --inset-shadow: color-mix(in srgb, var(--shadow) 14%, transparent);
  --soft-shadow: color-mix(in srgb, var(--shadow) 10%, transparent);
  --backdrop: color-mix(in srgb, var(--shadow) 55%, transparent);

  background: var(--page);
  color: var(--text);
  font-family: 'Nunito', 'Hind Siliguri', sans-serif;
}

[data-theme="dark"] .edu-platform {
  --page: #121826;
  --bg: #1b2335;
  --text: #e8e6df;
  --muted: #a3acc0;
  --primary: #2dd4bf;
  --on-primary: #08201d;
  --secondary: #2a3a55;
  --accent: #fbbf24;
  --line: #8a94ac;
  --shadow: #05080f;

  --tint-primary: color-mix(in srgb, var(--primary) 18%, var(--bg));
  --tint-accent: color-mix(in srgb, var(--accent) 18%, var(--bg));
  --tint-secondary: var(--secondary);
  --border-subtle: color-mix(in srgb, var(--line) 22%, var(--bg));
  --skeleton: color-mix(in srgb, var(--line) 18%, var(--bg));
  --inset-shadow: color-mix(in srgb, var(--shadow) 45%, transparent);
  --soft-shadow: color-mix(in srgb, var(--shadow) 35%, transparent);
  --backdrop: color-mix(in srgb, var(--shadow) 68%, transparent);
}

.edu-platform :is(h1, h2, h3, h4) {
  font-family: 'Fredoka', 'Hind Siliguri', sans-serif;
  line-height: 1.2;
}
```

Load Hind Siliguri too if the content includes Bangla.

## Core components

```css
.edu-platform .clay-card {
  background: var(--bg);
  border: 3px solid var(--line);
  box-shadow: 6px 6px 0 var(--shadow), inset 0 -4px 0 var(--inset-shadow);
  border-radius: 24px;
  transition: all .2s;
}
.edu-platform .clay-card:hover {
  box-shadow: 4px 4px 0 var(--shadow), inset 0 -4px 0 var(--inset-shadow);
  transform: translate(2px, 2px);
}
/* Panels that are not clickable (tables, forms, charts) must not move */
.edu-platform .clay-card.is-static:hover {
  box-shadow: 6px 6px 0 var(--shadow), inset 0 -4px 0 var(--inset-shadow);
  transform: none;
}

.edu-platform .clay-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 12px 24px; min-height: 44px;
  font-weight: 700; color: var(--on-primary); background: var(--primary);
  border: 3px solid var(--line); border-radius: 16px;
  box-shadow: 4px 4px 0 var(--shadow), inset 0 -3px 0 var(--inset-shadow);
  transition: all .2s; cursor: pointer;
}
.edu-platform .clay-btn:hover {
  box-shadow: 2px 2px 0 var(--shadow), inset 0 -3px 0 var(--inset-shadow);
  transform: translate(2px, 2px);
}
.edu-platform .clay-btn:active {
  box-shadow: 0 0 0 var(--shadow);
  transform: translate(4px, 4px);
}
.edu-platform .clay-btn.secondary { background: var(--tint-secondary); color: var(--text); }
.edu-platform .clay-btn.plain { background: var(--bg); color: var(--text); }
.edu-platform .clay-btn.tint-primary { background: var(--tint-primary); color: var(--text); }
.edu-platform .clay-btn.tint-accent { background: var(--tint-accent); color: var(--text); }
.edu-platform .clay-btn:disabled { opacity: .5; pointer-events: none; }

.edu-platform .pill {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 4px 14px; font-size: 13px; font-weight: 700; color: var(--text);
  background: var(--tint-primary); border: 2px solid var(--line); border-radius: 999px;
}
.edu-platform .pill.secondary { background: var(--tint-secondary); }
.edu-platform .pill.accent { background: var(--tint-accent); }
.edu-platform .pill.plain { background: var(--bg); }

.edu-platform .icon-tile {
  display: grid; place-items: center; width: 48px; height: 48px; color: var(--text);
  background: var(--tint-accent); border: 2px solid var(--line); border-radius: 14px;
}
.edu-platform .icon-tile.primary { background: var(--tint-primary); }
.edu-platform .icon-tile.secondary { background: var(--tint-secondary); }
.edu-platform .icon-tile.plain { background: var(--bg); }

.edu-platform .soft-card {
  background: var(--bg); border-radius: 24px; padding: 24px;
  box-shadow: 0 8px 24px var(--soft-shadow), inset 0 -4px 0 var(--soft-shadow);
  border: 2px solid var(--border-subtle);
}
.edu-platform .clay-input {
  width: 100%; min-height: 44px; padding: 10px 14px;
  background: var(--bg); color: var(--text);
  border: 2px solid var(--line); border-radius: 14px;
}
.edu-platform .progress {
  height: 12px; overflow: hidden;
  background: var(--skeleton); border: 2px solid var(--line); border-radius: 999px;
}
.edu-platform .progress > span { display: block; height: 100%; background: var(--primary); }

.edu-platform :is(a, button, input, select, textarea):focus-visible {
  outline: 3px solid var(--line); outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .edu-platform * { transition: none !important; }
}
```

## Book / catalog cards

Keep them quiet. A card shows only these, in this order:

1. Cover (2:3, `object-fit: cover`, 14px radius, 2px `--line` border), category pill on top
2. Title, 1 line with ellipsis
3. Author, 1 line, muted
4. Price and period on the left, "View" button on the right

Move location, date and rating to the details page. Do not show the category twice, a "Rental price" label or divider lines. Show a rating on a card only if it comes from real reviews.

```css
.edu-platform .book-card { padding: 14px; display: flex; flex-direction: column; gap: 6px; }
.edu-platform .book-card .cover {
  width: 100%; aspect-ratio: 2 / 3; object-fit: cover;
  border: 2px solid var(--line); border-radius: 14px;
}
.edu-platform .book-card :is(h3, .author) {
  margin: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis;
}
.edu-platform .book-card .author { color: var(--muted); font-size: 14px; }
.edu-platform .book-card .foot {
  display: flex; justify-content: space-between; align-items: center;
  gap: 8px; margin-top: 8px; flex-wrap: wrap;
}
```

Grid: `repeat(auto-fill, minmax(220px, 1fr))`, 28px gap so shadows have room.

## Landing page

Sections in order, alternating `--page` and `--bg` backgrounds:

1. Floating clay navbar: logo tile, links, theme toggle, "Log in", primary button
2. Hero: pill, large headline with one word in `--primary`, two buttons, three stats; progress tracking demo card on the right with small floating icon tiles
3. Course/book catalog preview with "View all"
4. Benefits: four `soft-card`s with tinted icon tiles
5. Testimonials: three clay cards (static) with `--accent` stars, quote, initial avatar
6. Enrollment CTA: `--secondary` band with a centered `--bg` clay card and two buttons
7. Footer: brand, three link columns, social tiles

Use only real stats and testimonials. Mark any placeholder clearly so it is replaced before launch.

## Dashboard

Same tokens and components, with calmer density.

- Layout: `--page` background, `--bg` sidebar with a 3px `--line` right border. The active nav item is a `--tint-primary` block with a 2px `--line` border; inactive items have no border.
- Stat tiles: static clay card, icon tile, large Fredoka number, short label. Rotate `--tint-accent`, `--tint-secondary`, and `--tint-primary` across tiles.
- Tables: inside one static clay card, 2px `--line` header underline, 1px `--border-subtle` row dividers, status as pills (primary tint = active/delivered, accent tint = overdue/cancelled, secondary tint = pending). Scroll horizontally on small screens.
- Forms and modals: static clay card, `clay-input`, labels above fields, one primary button per view.
- Progress and charts: `.progress` bars; charts use the soft tints with `--line` outlines and `--bg` tooltips.
- Use hard shadows (`--shadow`) on top-level panels only. Never nest one clay card inside another.

## Rules

- Primary buttons use `--on-primary` text on `--primary`, for readability in both light and dark modes.
- Movement on hover is for clickable things only.
- Use one icon set (Lucide) with 2px strokes.
- Below 768px: single column, sidebar becomes a drawer, headline shrinks.

## Done check

- No element jumps or loses its shadow room on hover
- Book cards show only the four items above
- Dashboard and site look like the same product in both light and dark themes
- Keyboard focus is visible, and the layout works at 360px width
