# Tradeify Hub

Start here to find the right project, its approved design references, and the checks to run before handoff. This is a map, not a second copy of any design system.

| Project | Live product | Design and code |
| --- | --- | --- |
| Futures | [tradeify.co](https://tradeify.co/) | [Figma](https://www.figma.com/design/LeNjnKM0FZAnTx4wKEPn1y/Tradeify---Futures-Website-Updated?node-id=1-612) · [Current working DS repo](https://github.com/tevant/tradeify-futures-design-system) |
| Perps | [tradeifyperps.co](https://www.tradeifyperps.co/) | [Current working DS repo](https://github.com/tevant/tradeify-perps-design-system) · [Academy pilot brief](https://linear.app/mishaharbr/issue/MIS-104/design-a-perps-academy-promotion-widget-for-the-tradeify-blog) |
| FX | To confirm | [Candidate DS repo](https://github.com/Liviuas/tradeify-fx-design-system), not yet confirmed as canonical |

Working links may require their own access. A hub invitation does not grant access to linked repositories, Figma files, or Linear issues.

## Start a task

1. Open the target product repo and its AGENTS.md. Use the ticket for scope and the approved Figma frame for the intended layout. Use the product's existing code and live site to verify components and interaction behavior.
2. Find the existing component and reuse it with its tokens and states. If it is missing, note the gap and propose the smallest addition. Do not silently use another product's button, accent, font, or motion.
3. Run the product repo's documented checks. Compare desktop and mobile at the same viewport as the reference. Check hover, focus, click destinations, motion/reduced motion, and overflow where relevant.
4. Hand off the exact preview, Figma frame, and PR or commit. State what matched, what remains unverified, and any open decisions.

## Share context without mixing styles

Share checklists and workflow patterns here. Keep assets, product rules, tokens, and component implementations in the product repo. When a team approves a reusable implementation across products, record the source and version plus any required adaptations. Do not copy private assets, font binaries, credentials, customer data, or chat transcripts into the hub.

## Pilot: Perps Academy

Use MIS-104 as a clean-start exercise. Give a colleague or Claude/Codex the Perps repo, the brief, and the approved Figma reference. Reuse the Perps CTA with its interactions, verify inline and sidebar placements plus the mobile fallback, and compare the result visually. Keep unconfirmed lesson URLs marked as open. Record any missing links or instructions here after the trial.

## QA

- [Resizes and taps](docs/qa-resize-and-tap.md): widths to check and a console check for buttons that something covers.
