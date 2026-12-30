# Futures · Team 01

**Status: draft** · Brand: Futures only · Updated 2026-12-30

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Source: Figma: Tradeify – Marketing, section templates (node 3546:4854 / 3785:5393)

A support section with a team carousel. Top: a dotted world map with glowing location tags (California, Florida, United Kingdom), greeting pills with flags, the heading "24/5 human support, in any language", a short line, two stats and a Get help button. Below: a carousel of team cards in the style of the tradeify.co "Verified payouts" slider (264 × 309 px cards, 24 px corners, 32 px gap, 40 px arrow buttons). Based on the support block on tradeifyperps.co, rebuilt in Futures style.

- **Map:** `world-dots.svg`, traced from the owner's reference picture (2026-12-30). No image file needed.
- **Numbers:** support hours, experts and years come from `data/futures-numbers.json` (`support_hours`, `experts`, `years`).
- **Team photos:** each card has `data-photo="team-N"`. Photos are people, so they stay out of the repo and are added when an artifact is built. Names and roles are stand-ins until the owner gives the real team list.
- **Motion:** arrows scroll one card (smooth, instant with reduced motion).

Below 1100 px the map sits on top and the text is centred. Below 600 px the arrows hide and the cards swipe.
