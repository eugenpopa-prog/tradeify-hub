# Futures · Get funded button

**Status: draft** · Brand: Futures only · Updated 2026-12-29

- Preview: [index.html](./index.html). Serve the repo over localhost (for example `python3 -m http.server`) and open it.
- Pictures: [desktop](./shots/desktop.png) (1440 px) and [mobile](./shots/mobile.png) (393 px).
- Source: Futures design system `GetFunded` ([link](https://claude.ai/artifact/83rxw7kFPhVrCgH6V8FSPt), version `1798550567-9688`) for sizes and face; the production glow is `components/futures/header/futures-glow.css` and `futures-glow.js`, used as they are.

The main Futures call to action, on its own: a white face with the green glow that follows the pointer. Two sizes: compact (header, 14 px) and large (16 px, with the bolt). Use one per view. It links to `https://tradeify.co/#pricing`; the page provides the link and label.

The glow files stay in `../header/`, so there is one copy of the production effect. Under reduced motion the glow does not move. Futures only: not for Perps or FX.
