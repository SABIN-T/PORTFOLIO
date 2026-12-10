# Sabin T — Editorial Monochrome Portfolio

A responsive, pure black-and-white (zero neon) portfolio website built from Sabin T's CV, scaled from small mobile screens (`320px`) to 4K desktops.

## Signature Highlights
- **Interactive Al₂O₃-on-Silicon Thin-Film Reflectance Simulator** — live Fresnel / Transfer Matrix `R(λ)` curve (`340–850 nm`), thickness slider (`20–500 nm`), presets, and pointer/touch spectral probe.
- **Architectural Monochrome Craft** — Light Gallery & Dark Obsidian modes (`T` key), subtle archival paper grain, Swiss corner crosshairs, cursor-aware spotlight borders, and a kinetic instrument ticker.
- **Professional Gestures & Controls** — Swipeable lab experiment deck, swipe-right-to-close mobile drawer, drag-down-to-dismiss bottom-sheet modals, `Ctrl+K` / `⌘K` command palette, animated metric counters, and an embedded quick contact form.

## Optional Drop-In Assets (`assets/` folder)
Everything works cleanly out of the box with crisp architectural fallbacks. To plug in your real files, create an `assets/` folder beside `index.html` and add any of these:
- `assets/portrait.jpg` — Automatically displayed in grayscale inside the Hero Dossier card.
- `assets/Sabin_T_CV.pdf` — Set `PROFILE_LINKS.cvPdf = 'assets/Sabin_T_CV.pdf'` in `app.js` for direct 1-click PDF download.
- `assets/al2o3-setup.png`, `assets/vanamap-preview.png`, `assets/ybco-ppms.png`, `assets/ybco-xrd.png`, `assets/ito-tauc.png`, `assets/hopg-stm.png` — Automatically upgrade the inline scientific figures inside each detail modal.
- **Direct Form Delivery**: Paste a free Formspree or Web3Forms endpoint into `PROFILE_LINKS.formEndpoint` in `app.js` (otherwise the form opens a pre-filled email draft automatically).
