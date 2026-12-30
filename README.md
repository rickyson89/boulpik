# Boulpik Trading website

One-page site for boulpiktrading.com. Plain HTML, CSS and JavaScript, no build step.

## Files

- `index.html` – the page
- `styles.css` – styles (brand colors at the top: blue `#216EB5`, orange `#E98907`)
- `script.js` – mobile menu and the Results carousel
- Icons in the course and TradeIQ Pro lists are inline SVGs from [Lucide](https://lucide.dev) (ISC license)
- `assets/scenes/` – one background scene per section (original 3D renders), plus `-sm` versions for phones
- `assets/` – logo, favicon, and `testimonials/` for result screenshots

## Adding testimonial screenshots

1. Put the images in `assets/testimonials/` (for example `result-01.jpg`).
2. List them at the top of `script.js` in `TESTIMONIALS`:

```js
const TESTIMONIALS = [
  { src: "assets/testimonials/result-01.jpg", alt: "Student options trade on Apple" },
];
```

Placeholders show until at least one image is listed.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Hosting

Any static host works. Cloudflare Pages or Vercel can deploy straight from this repo for free: connect the repo, leave the build command empty, and set the output folder to the repo root.
