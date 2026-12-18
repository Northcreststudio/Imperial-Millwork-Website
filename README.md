# Imperial Custom Millwork website (preview)

Static site, no dependencies. Pages are generated from `src/` and the output is committed, so Netlify serves the files as they are (no build command needed).

## Rebuild after any change
```
node build.js
```
Writes `index.html`, `services/index.html`, `services/<slug>/index.html` and `assets/data.js`.

## Where things live
| File | What |
|---|---|
| `src/data.js` | The 10 services (`CATS`: id, URL slug, name, cover photo, blurb) and every photo (`PHOTOS`) |
| `src/services.js` | Service page copy: answer-first intro, what we build, design-meeting topics, FAQs, related services |
| `src/home.html` | Home page content |
| `src/partials/` | Quote wizard, mobile call bar, desktop dock, lightbox, icons (shared by every page) |
| `assets/site.css`, `assets/site.js` | Shared styles and behaviour (animations, wizard, gallery) |
| `build.js` | Page templates, structured data, `SITE_URL` and `PREVIEW` switches |
| `docs/seo-aeo-plan.md` | SEO + AI-search plan |

## Rules
- Never invent content. Unknowns go in `<span class="confirm">Confirm: …</span>` (FAQs containing one are left out of structured data automatically).
- Service area wording is "the Okanagan" only until Cathy approves town names.
- Pages stay `noindex` while `PREVIEW = true` in `build.js`. At launch: set `SITE_URL`, set `PREVIEW = false`, wire the form, rebuild.

## Add a photo
1. Full size to `photos/name.jpg` (about 1200px, quality 82), 640px thumbnail to `photos/t/name.jpg` (quality 78).
2. Add `['name.jpg', 'categoryId', 'Caption', 1?]` to `PHOTOS` in `src/data.js` (the `1` features it on the home page).
3. `node build.js`. It shows up on the home gallery and on that service's page.
