# Plyavi Residency

Website for **Plyavi**, a civic build week: visiting builders and local partners arrive seven days before Devcon, ETHGlobal, EthCC and regional Ethereum events to ship free, open-source tools for the host city.

The page is static HTML, CSS and JavaScript with no build step.

## Structure

| File | What it holds |
| --- | --- |
| `index.html` | All page content and markup |
| `styles.css` | Design system: black, white and forest-green panels, cobalt and violet tiles, one orange accent, square corners. Geist / Geist Mono |
| `app.js` | Day-by-day tabs, filters, problem briefs, application and sign-up forms |
| `quant.js` | Canvas tile effects: hero and Day 0 mosaics, week skyline, day-photo reveal, scan line, tile globe, footer wordmark |
| `assets/` | Stock photos and videos (see `CREDITS.md`), favicon, social card (`og.jpg`) |

Page order: tile-mosaic hero, the problem and our fix, how it works, the week, problems we fix (with the scan line), the offer, who it is for, cities (tile globe), partners, FAQ, and a Day 0 closing block with the sign-up form.

## Before launch

Open `app.js` and fill in `CONFIG` at the top:

```js
const CONFIG = {
  formEndpoint: '',  // URL that accepts a JSON POST, e.g. a Formspree or Getform endpoint
  contactEmail: '',  // fallback address for the email button
  nextCity: null     // { name: 'City', event: 'Devcon', dayZero: '2027-01-01T09:00:00+05:30' }
};
```

- With `formEndpoint` set, applications, partner briefs, sponsor enquiries and the sign-up form are sent as JSON (each payload has a `type` and `role`).
- Without it, applicants see their details with Copy and (if `contactEmail` is set) Send by email buttons.
- Setting `nextCity` shows a live countdown in the hero.

Content rules the page follows: only confirmed terms are shown as confirmed, nothing is invented (no stats, partner logos, dates or people). Add those as they become real.

## Running locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.
