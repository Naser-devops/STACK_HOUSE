# STACK HOUSE V3 FINAL — Changes

## Baseline and protection

Source: user-provided `STACK_HOUSE_V3_CHECKPOINT2.zip`. The original ZIP was not overwritten. `js/cart.js` and `js/catalog.js` retained for pricing/state compatibility. V3 checkpoint-1 hero feathered image was also preserved.

## Verified implemented changes

1. **Burger Scrub Repair:** Replaced the incorrectly cropped/segmented 764×720 `burger-assembly-dark.mp4` with `burger-assembly-cinematic.mp4`, generated from the intact 848×480 source. Added soft frame-edge vignette (not destructive masking), retained complete buns, vegetables and patties. Preserved original videos as rollback assets. The broken isolated file is excluded from final distribution.
2. **Scroll percentage stuck at 00%:** Added `js/motion/scroll-driver.js`: GSAP ScrollTrigger path where available, native sticky-pinned scroll fallback otherwise. Both branches update assembly progress, step chapter, progress bar and video seek. Reverse scrolling returns the counter to 00% in browser DOM tests.
3. **Mobile burger scroll:** Added 21 source-derived storyboard frames in `assets/images/assembly-frames/` and synchronized them with scroll; avoids video seek lag on coarse/small screens.
4. **Hero:** Preserved `hero-exploded-padded.webp` and dark feathering, tuned black/gold grading and mobile spacing; removed overlap between scroll indicator and primary buttons.
5. **Final Reveal:** Added dark-to-dark upper transition and polished spotlight controls to bridge the warm assembly stage and existing dark `hero-reveal.mp4`, preserving cinematic full-bleed composition.
6. **Signature Cards:** Gold surface highlights, lift, clearer text/pricing, focus-visible states and GSAP grouped entrance where library exists. Added decorative animated cart feedback that does not update cart state.
7. **Menu:** Category-dependent grid width and no artificial large min-height; added subtle Web Animations transitions and consistent empty search state.
8. **Our Story:** Improved spacing, cinematic media and section entry choreography while preserving original Grill and Cheese footage.
9. **Locations:** Preserved both Gemini clips and purposefully opaque chapter bridge; strengthened typography/overlay balance and added native pinned scrolling when GSAP is unavailable. Mobile uses existing extracted stills.
10. **Checkout:** Structured three-step progress UI with active/completed states; accessible floating labels and inline field error messages; delivery/pickup controls; full actual cart line items with extras/prices; detailed editable order review; a disabled card-payment option and explicit no-order preview warning. Added `js/checkout-validation.js` without touching cart prices.
11. **Cart/Drawer:** Refined visuals and accessibility; preserves event handling, quantity/cost/localStorage logic. Added keyboard focus cycling, focus restoration, Escape close and better mobile layout.
12. **Product gallery:** Retained truthful single-photo layout when no distinct real product angles exist; removed customer-visible developer note.
13. **Global:** Strong CTA contrast, consistent brand font sizing, page backgrounds, responsive spacing, accessibility focus styles, removal of technical-looking Locations note.

## Source edits

- JS: `js/app.js`, `js/motion.js`, `js/motion/assembly.js`, `js/motion/walkthrough.js`, `js/motion/scene-reveals.js`.
- New JS: `js/checkout-validation.js`, `js/motion/scroll-driver.js`.
- CSS: `css/v3.css`.
- Media: `assets/videos/burger-assembly-cinematic.mp4`, `assets/images/burger-cinema-*.jpg`, `assets/images/assembly-frames/*.jpg`.
- Tests: `tests/checkout-validation.test.mjs`.

## Intentional non-changes / limitations

- Does not implement backend, actual payment, restaurant reservation, real address, or live ordering.
- Did not generate new substitute product images or pretend an existing burger photograph is a different angle.
- The original burger video is low-resolution with an amber studio background; intact layers were prioritized over aggressive background removal.
- GSAP source is loaded from CDN, and external network restrictions prevent direct GSAP browser execution in this environment. Native scroll fallback was tested separately; final GSAP smoothness still needs device/browser testing with Live Server.


## Cinematic Grill Intro (November 2026)
- Added a full-screen scroll-driven cooking / Smash / cheddar / final burger opening before the unchanged V3 homepage.
- Added five timed editorial chapters, progress indicator, accessible Skip Intro, and final Order Now / Explore CTA.
- Added a locally encoded short-GOP version of the original supplied video, original footage, posters, and 80 optimized WebP frames for mobile.
- Isolated JS animation and CSS in `js/motion/cinematic-intro.js` and `css/cinematic-intro.css`; checkout and catalog business logic unchanged.
- Included GSAP ScrollTrigger initialization, dependency-free native scroll fallback, and reduced-motion still-image mode.
- See `CINEMATIC_INTRO_GUIDE.md` for full control mapping, source media specifications, and preserved V3 behavior.


## Latest approved luxury revision (preserves Burger Scroll Journey)

- **Kept at the user's explicit request:** `#scroll-journey`, original lower-page burger assembly video (`burger-assembly-cinematic.mp4`), five step indicators, scroll progress display, independent `js/motion/assembly.js`, GSAP ScrollTrigger and native sticky fallback. No destructive re-cutting or re-matting was performed.
- Removed only the **repeated old Hero photograph/headline** after the cinematic grilling intro and replaced it with a luxury editorial `THE HOUSE STANDARD` chapter. The opening's final burger remains the main product reveal.
- Removed the **separate Final Reveal block** to avoid repeating the cinematic climax; the independent lower Burger Scroll Journey remains.
- Added a controlled dark fade over the final 5% of the introduction to transition to the editorial section.
- Added responsive editorial spacing and centered sparse-category menu cards (single and two-item states), without touching cart/catalog/checkout logic.
- Confirmed browser-simulated native scroll advances the *preserved lower Burger Assembly* 30%, 70% and reverses to 8% at desktop (1440px) and mobile widths (390px and 320px). These tests use template HTML, inline CSS and scrub modules rather than a full networked page.
