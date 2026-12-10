---
name: playful-clay-ui
description: Playful claymorphism UI system with thick outlines, hard offset shadows, press-down hover and vibrant pastels. Use for any UI work in this project, including landing pages, catalog and book cards, progress tracking, testimonials, CTAs, and every dashboard screen (sidebar, stats, tables, forms, modals), even if the request does not mention the style.
---

# Playful Clay UI

One visual language for the public site and the dashboard. When editing existing screens, change the styling and layout only; keep data fetching, routes and logic as they are.

## Tokens

Wrap the whole app (site and dashboard) in `.edu-platform`.

```css
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700&display=swap');

.edu-platform {
  --page: #fff9f5;      /* cream page background */
  --bg: #ffffff;        /* card surface */
  --text: #2d3748;      /* text, borders, shadows */
  --muted: #64748b;
  --primary: #22c55e;   /* main action, progress */
  --blue: #add8e6;      /* secondary action */
  --pink: #fdbcb4;
  --mint: #98ff98;
  --lavender: #e6e6fa;
  --star: #facc15;

  background: var(--page);
  color: var(--text);
  font-family: 'Nunito', 'Hind Siliguri', sans-serif;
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
  border: 3px solid var(--text);
  box-shadow: 6px 6px 0 var(--text), inset 0 -4px 0 #0000001a;
  border-radius: 24px;
  transition: all .2s;
}
.edu-platform .clay-card:hover {
  box-shadow: 4px 4px 0 var(--text), inset 0 -4px 0 #0000001a;
  transform: translate(2px, 2px);
}
/* Panels that are not clickable (tables, forms, charts) must not move */
.edu-platform .clay-card.is-static:hover {
  box-shadow: 6px 6px 0 var(--text), inset 0 -4px 0 #0000001a;
  transform: none;
}

.edu-platform .clay-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 12px 24px; min-height: 44px;
  font-weight: 700; color: var(--text); background: var(--primary);
  border: 3px solid var(--text); border-radius: 16px;
  box-shadow: 4px 4px 0 var(--text), inset 0 -3px 0 #0000001a;
  transition: all .2s; cursor: pointer;
}
.edu-platform .clay-btn:hover {
  box-shadow: 2px 2px 0 var(--text), inset 0 -3px 0 #0000001a;
  transform: translate(2px, 2px);
}
.edu-platform .clay-btn:active {
  box-shadow: 0 0 0 var(--text);
  transform: translate(4px, 4px);
}
.edu-platform .clay-btn.secondary { background: var(--blue); }
.edu-platform .clay-btn.plain { background: var(--bg); }
.edu-platform .clay-btn:disabled { opacity: .5; pointer-events: none; }

.edu-platform .pill {
  display: inline-block; padding: 4px 14px;
  font-size: 13px; font-weight: 700;
  background: var(--mint); border: 2px solid var(--text); border-radius: 999px;
}
.edu-platform .icon-tile {
  display: grid; place-items: center; width: 48px; height: 48px;
  background: var(--pink); border: 2px solid var(--text); border-radius: 14px;
}
.edu-platform .soft-card {
  background: var(--bg); border-radius: 24px; padding: 24px;
  box-shadow: 0 8px 24px #0000000f, inset 0 -4px 0 #0000000a;
}
.edu-platform .clay-input {
  width: 100%; min-height: 44px; padding: 10px 14px;
  background: var(--bg); color: var(--text);
  border: 2px solid var(--text); border-radius: 14px;
}
.edu-platform .progress {
  height: 12px; overflow: hidden;
  background: #e2e8f0; border: 2px solid var(--text); border-radius: 999px;
}
.edu-platform .progress > span { display: block; height: 100%; background: var(--primary); }

.edu-platform :is(a, button, input, select, textarea):focus-visible {
  outline: 3px solid var(--text); outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .edu-platform * { transition: none !important; }
}
```

## Book / catalog cards

Keep them quiet. A card shows only these, in this order:

1. Cover (2:3, `object-fit: cover`, 14px radius, 2px border), category pill on top
2. Title, 1 line with ellipsis
3. Author, 1 line, muted
4. Price and period on the left, "View" button on the right

Move location, date and rating to the details page. Do not show the category twice, a "Rental price" label or divider lines. Show a rating on a card only if it comes from real reviews.

```css
.edu-platform .book-card { padding: 14px; display: flex; flex-direction: column; gap: 6px; }
.edu-platform .book-card .cover {
  width: 100%; aspect-ratio: 2 / 3; object-fit: cover;
  border: 2px solid var(--text); border-radius: 14px;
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

Sections in order, alternating cream and white backgrounds:

1. Floating clay navbar: logo tile, links, "Log in", primary button
2. Hero: pill, large headline with one word in `--primary`, two buttons, three stats; progress tracking demo card on the right with small floating icon tiles
3. Course/book catalog preview with "View all"
4. Benefits: four `soft-card`s with colored icon tiles
5. Testimonials: three clay cards (static) with stars, quote, initial avatar
6. Enrollment CTA: blue band with a centered white clay card and two buttons
7. Footer: brand, three link columns, social tiles

Use only real stats and testimonials. Mark any placeholder clearly so it is replaced before launch.

## Dashboard

Same tokens and components, with calmer density.

- Layout: cream page, white sidebar with a 3px right border. The active nav item is a mint block with a 2px border; inactive items have no border.
- Stat tiles: static clay card, icon tile, large Fredoka number, short label. Rotate pink, blue, lavender and mint across tiles.
- Tables: inside one static clay card, 2px header underline, 1px `#e2e8f0` row dividers, status as pills (mint = active, pink = overdue, lavender = pending). Scroll horizontally on small screens.
- Forms and modals: static clay card, `clay-input`, labels above fields, one primary button per view.
- Progress and charts: `.progress` bars; charts use the pastel colors with `--text` outlines.
- Use hard shadows on top-level panels only. Never nest one clay card inside another.

## Rules

- Primary buttons use dark text on green, for readability.
- Movement on hover is for clickable things only.
- Use one icon set (Lucide) with 2px strokes.
- Below 768px: single column, sidebar becomes a drawer, headline shrinks.

## Done check

- No element jumps or loses its shadow room on hover
- Book cards show only the four items above
- Dashboard and site look like the same product
- Keyboard focus is visible, and the layout works at 360px width