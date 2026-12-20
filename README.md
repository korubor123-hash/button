# THE BUTTON — visual-events prototype

## Run locally
Open `index.html` in a modern browser. No build step is required.

## Files
- `index.html` — page structure
- `styles.css` — responsive dark UI and event-specific visual themes
- `app.js` — bilingual interface, button logic, event generator, secret events, local persistence

## Event visuals
Each event has a `theme` property. The app applies it to `body[data-theme]`, and CSS changes the background, atmosphere, graphics, and (for selected rare events) button appearance. To add an event, define its English and Russian title/description, icon, and a theme name, then add matching CSS selectors.

## Current prototype limitations
The counter and event history are stored in `localStorage`, so they are not shared between visitors or devices. A public global version needs a backend (for example Supabase) with an atomic server-side counter, server-generated events, rate limiting, and realtime updates.

## Publish
Upload `index.html`, `styles.css`, and `app.js` to a static host such as GitHub Pages, Netlify, or Vercel. Keep all files in the same directory.


## Event generator and activity graph
The event generator creates combinations on demand from word sets (100 × 100 × 100 = 1,000,000 possible text combinations), rather than shipping one million large event objects. Events are randomly generated and can repeat; this is not a guarantee that every visitor will see a unique event. The 7-day graph tracks presses in this browser only. The prototype still does not share counters or events between visitors.
