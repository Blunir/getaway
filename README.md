# GetAway by BUYME — UI Improvements Prototype

Interactive, static HTML/CSS/JS prototype of the restyled **getaway.buyme.co.il** experience
(Hebrew, RTL), aligned with the BUYME design language.

## Pages (hash routes)

| Route | Page |
|---|---|
| `#home` | Home – hero banner, search, voucher & experience carousels |
| `#versailles` | Attraction page – Versailles, 4-step booking (date → option → time → participants) |
| `#cart` | Checkout step 1 – Cart (order summary, coupon) |
| `#details` | Checkout step 2 – Customer details form with validation |
| `#payment` | Checkout step 3 – Payment (BUYME voucher + credit card) |
| `#shows` | Live shows listing (concert carousels by city) |

Cart drawer opens from the cart icon in the header.

## Run locally

No build step, no dependencies.

```bash
# any static server works, e.g.
python3 -m http.server 8080
# then open http://localhost:8080
```

Opening `index.html` directly in the browser also works.

## Deploy with GitHub Pages

1. Create a new repository and push the contents of this folder to the `main` branch.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site will be published at `https://<your-user>.github.io/<repo-name>/`.

```bash
git init
git add .
git commit -m "GetAway by BUYME prototype"
git branch -M main
git remote add origin https://github.com/<your-user>/<repo-name>.git
git push -u origin main
```

## Structure

```
index.html          markup for all pages (single-page app, hash router)
css/styles.css      all styles – brand tokens in :root
js/app.js           data + behaviour (ES5, no framework)
assets/             hero banner, BUYME logo + icons (gift, like, delete)
```

## Design tokens

| Token | Value | Use |
|---|---|---|
| `--btn-primary` | `#FFA126` | Primary button / brand orange |
| `--btn-primary-hover` | `#F48D07` | Primary hover, link hover |
| `--btn-secondary-hover` | `#FFF4E5` | Secondary button hover / selected backgrounds |
| `--heading` | `#262B36` | Headings |
| `--btn-radius` | `8px` | Button corner radius (search button: 12px) |
| Cool greys | `#F2F4F7 … #1A1E25` | Backgrounds, borders, text |

Font: Open Sans (Hebrew) via Google Fonts.

## Notes

* Product images, flags and the concerts background are loaded from their live CDNs
  (media.bridgify.io, flagcdn.com, marketplace-fe S3) – an internet connection is required.
* Prices, availability and voucher balances are demo data (any 6–16 digit voucher code = ₪100).
