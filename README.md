# Crave N Go — Website

A premium, conversion-focused website for **Crave N Go**, Melbourne's viral dessert house.
Built as a fast, dependency-free static site — host it anywhere (GitHub Pages, Netlify, Vercel, any web host).

## Pages

| Page | File | Highlights |
|---|---|---|
| Home | `index.html` | Night-shot hero, crowd favourites, trust badges, story teaser, all-you-can-eat banner, locations, social |
| Menu | `menu.html` | 5 categories, sticky category pills, real photography, dietary/ordering note |
| Our Story | `about.html` | Ahmed & Moey's journey from one truck in Campbellfield, timeline, founders, values, store gallery |
| Locations | `locations.html` | 4 store cards with directions + delivery links, delivery CTA band |

## Brand system

Derived from the Crave N Go logo and neon storefront photography:

- **Deep purple** `#532383` / plum black `#1c0b2b` — primary brand
- **Neon pink** `#ff3d8d` — energy / CTAs
- **Fresh green** `#8fd14f` — freshness accents (from the logo outline)
- **Cream** `#fff7ef` — warm base
- Type: **Sora** (display) + **Inter** (body), via Google Fonts

## Photography

Real brand photos are hot-linked from the shared Google Drive folder
(`un edited`, shared with "anyone with link") via Google's image CDN:

```
https://lh3.googleusercontent.com/d/<FILE_ID>=s<SIZE>
```

**Before going live**, download the originals and serve them from your own host
(or an image CDN like Cloudinary) — Drive links work but aren't built for
production traffic, and they break if the folder's sharing settings change.
The high-res storefront shots are `DSC05912–DSC05936` and the juice trio is
`DSC06061–DSC06063` in the Drive folder.

## Content to verify before launch

- **Prices** — these were sourced from the live DoorDash/UberEats listings and are accurate as of June 2026: Açaí $19.50, Viral Dubai Strawberry Cup $17.95, Strawberry Cup $14.95, San Sebastian Cheesecake $14.95, Dutch Pancakes (20) $16.50, Watermelon Blast Sugarcane $9.95. **All other prices are realistic placeholders** — update them to match the real menu.
- **Hours** — shown as "Open late, 7 days". Replace with exact hours per store.
- **Hoppers Crossing delivery link** — currently points at the Campbellfield Uber Eats store; swap in the store-specific URL.
- **Founders' bios** — written from public info; have Ahmed & Moey approve the wording.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```
