# Plyavi Residency Website

Official static web application for **Plyavi Residency** — a pre-conference ("Week -1") Web3 civic residency held seven days before **Devcon**, **ETHGlobal**, **EthCC**, and regional ETH conferences to co-build open-source solutions for host-country challenges.

## Files

- `index.html` — Semantic page layout, editorial hero, Week -1 thesis, 7-day cadence explorer, host circuits, problem tracks, FAQ, and multi-role intake modal.
- `styles.css` — Responsive Swiss-editorial & civic-brutalist design system (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`).
- `app.js` — Interactive sprint day tabs, conference circuit switcher, track category filters, problem brief inspector modal, and validated application dossier generator.
- `assets/favicon.svg` — Plyavi geometric arch/node mark.
- `assets/hero-courtyard.jpg` — Custom risograph architectural illustration.

## Running Locally

Open `index.html` directly in any browser, or serve via any static server (e.g. `npx serve .` or `python -m http.server`).

## Connecting Live Form Submissions

Currently, submitting the Builder / Local Partner / Steward modal validates inputs and generates a structured JSON dossier receipt ready to copy or forward. To connect a live backend (such as Formspree, Tally, Airtable, or a custom webhook), update the form submit handler in `app.js` to `fetch()` your endpoint before displaying `receiptPane`.
