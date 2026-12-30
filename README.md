# Breachline — Operators and Maps Preview

A static one-page preview of the Breachline lineup, built from the real game
data in the Unity project (10 operators, 5 tactical maps). Posters and cosmetic
art are on hold until the lineup is reviewed.

- Live preview (Cloudflare Worker): https://breachline-lineup.amalgam-essentials.workers.dev/
- Mirror on the project site: https://breachline-hi2z3a-preview.freebuff.site/lineup/
- Game data sheet: `breach-complex-fps-2.3.4/docs/OPERATORS-AND-MAPS.md` (workspace, not in this repo)

## Files

| File | Purpose |
|---|---|
| `index.html` | The page: operators, maps, how to see it in the build, checked/not checked |
| `styles.css` | All styles (self-contained; palette and fonts at the top) |
| `app.js` | Side filter (All / Attack / Defense) |

## Status (2026-12-30)

- Checked: Unity import PASS, 65/65 EditMode tests, full Windows build PASS.
- Not checked: the game has not been launched or playtested.
- Breach House has a site plan, but the scene is not in the build settings or the menu.
- Gadget values are first-pass prototypes, not final balance.

## Hosting

The Cloudflare Worker `breachline-lineup` (account `eb8d5d08b1a788d8ac8b8a4254b016ce`)
serves `index.html`, `styles.css`, and `app.js` from this repository (main branch)
with a 5-minute edge cache. It serves `/assets/icon.png` from the project site.
The same page files live in the workspace at `web/public/lineup/` and deploy with
the project site through Freebuff Sites.
