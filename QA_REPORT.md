# STACK HOUSE V3 FINAL — Quality Assurance Report

Date: 2026-11-07

## Automated checks completed here

| Check | Outcome | Evidence |
|---|---|---|
| JavaScript syntax | PASS | `node --check` on all `js/**/*.js` files |
| CSS syntax | PASS | PostCSS parsed base, V2 and V3 stylesheets |
| Cart state and pricing | PASS | `tests/cart.test.mjs` |
| Checkout step regression | PASS | `tests/checkout.test.mjs` |
| Checkout validation | PASS | `tests/checkout-validation.test.mjs` (3 named cases) |
| Native Burger Scrub | PASS | Chromium in-memory DOM: 00% → ~63% with scroll → 00% reversing, sticky stage |
| Native Locations Scrub | PASS | Chromium in-memory DOM: location progress `scaleX(0.55)`, sticky stage |
| Menu filter | PASS | Chromium DOM: Desserts 1 product, empty-result state works |
| Cart controls/drawer | PASS | Chromium DOM: count 3 → 4; drawer open/close aria state and Escape |
| Checkout browser behavior | PASS | Chromium DOM: empty fields yielded 3 inline errors, valid form advanced, review totals matched sample, Edit restored name |
| Main eight template pages | PASS | Chromium in-memory DOM: each loaded with no JS page errors and without desktop overflow |
| Asset paths and video decodability | PASS | Local paths scanned; ffprobe on MP4 assets |
| ZIP archive integrity | See final packaging report | Independent zipfile test after packaging |

## What was NOT tested conclusively

- Real Google Fonts and GSAP from public CDN: sandbox network/DNS access unavailable. GSAP timeline API is present, but **its actual runtime with ScrollTrigger has not been browser-verified here**.
- Smooth video seeking on actual user devices, especially older phones.
- Pixel-perfect visual fidelity across all device/browser combinations. About:blank Chromium screenshots use **fallback fonts** and selected local media embedded for illustration.
- Server-side checkout, payment, genuine business locations: **no backend exists**.
- Screen-reader testing on physical assistive devices.

## Browser restriction / workaround

Chrome managed policies block navigating to `localhost` and `file://` in this environment. Actual code and stylesheet were run via `page.set_content()` in Chromium, with ES imports loaded from data URLs. This validates DOM behavior without inventing success for CDN-dependent animations.

## Required on-device acceptance before final launch

1. Open `index.html` through VS Code Live Server with internet. Verify full-page Hero scene, no cropped bun, responsive 390 and 320px layouts, legible CTAs.
2. Slowly scroll Burger Journey forward and backward 3 times. Five chapter names and % must progress/reverse, and **all burger ingredients** must stay visible. Desktop uses original-composition MP4; mobile uses source-derived stills.
3. Check the gold-to-dark transition into Final Reveal and cinematic CTA.
4. Open `locations.html`. Scrub both entrance and interior footage in both directions; observe the intentionally dark midpoint bridge.
5. Browse sparse categories (Desserts), all products, search, extras, add-to-cart and drawer/cart controls.
6. Test Checkout blank/invalid fields, Delivery/Pickup fee change, Pay-at-handover preview, edit confirmation, no real order claim. Verify cart survives refresh.
7. Check keyboard Tab focus, Escape, small screens and reduced-motion mode.

The above tests remain operational acceptance tasks, not claims of 100% cross-device validation.


## Cinematic Grill Intro QA (November 2026)
- **PASS:** `node --check` for all JS modules including new cinematic intro.
- **PASS:** existing cart, checkout, checkout-validation unit tests and source validation script.
- **PASS:** native scroll fallback in isolated Chromium test at 1440×900, 390×844 and 320×700. Forward 0→23→58→95%, reverse 95→25→0%, chapter state updates, skip returns to Hero at exactly the 68px fixed-header offset. No page JavaScript errors in this isolated test.
- **PASS:** static screenshots of the intro at 1440, 390 and 320 width show no horizontal overflow; full-frame filming is maintained.
- **PASS:** video source metadata and short-GOP H.264 output verified; 80/80 WebP sequence frames present.
- **NOT VERIFIED END-TO-END:** CDN-hosted GSAP path and MP4 seek smoothness on real devices; full cross-page visual regression and accessibility audits need an actual Live Server browser pass.
- **Source limitation:** input film is 1280×720, 10s; jump around 5.5–6s exists in the original and is intentionally not altered.


## Latest preservation and transition checks

- Browser-independent template assertions: 1 cinematic intro; 1 editorial `#home-hero`; **1 intact `#scroll-journey` and `data-assembly-video`**, including 5 stage labels.
- **Browser-injected native fallback (Chromium, 1440, 390, 320 px):** assembly progress 00% → 30% → 70% → 08% on reverse scroll; no page errors; no horizontal overflow. This test strips media source URLs because localhost navigation is blocked by the execution environment, so it verifies DOM progression rather than actual decoded MP4 seeking.
- `node --check` passed for JS modules; cart, checkout and checkout-field validation domain tests passed.
- **Not verified here:** full networked webpage playback, CDN-loaded GSAP pinning, real MP4 decoding smoothness, and individual phone/browser GPU performance. Review via VS Code Live Server on the target machine before final production use.
- The lower burger assembly video remains explicitly **present** and must never be removed during subsequent refinements.
