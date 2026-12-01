# STACK HOUSE V3 FINAL — Engineering / Motion Handoff

## No rebuild required

Completed frontend pages and cart logic are in the ZIP. HTML/CSS/Vanilla JS only. Preserve the user-approved dark/gold branding and `hero-exploded-padded.webp`. Avoid rewriting `js/cart.js` or changing the `stack-house-demo-cart-v1` LocalStorage key.

## Scroll and motion architecture

- `js/motion.js` chooses GSAP+ScrollTrigger when both load, otherwise installs native IntersectionObserver reveals and the sticky scroll drivers. `prefers-reduced-motion` disables the pinned effects and gives a static navigable alternative.
- `js/motion/scroll-driver.js` is the single control interface. `driveScrollScene(section,stage,onUpdate,{gsap,ScrollTrigger,id,distance})` updates progress 0–1 in either mode. Do not create a second pin for the same section.
- `js/motion/assembly.js` drives 5 chapter steps and % UI. Desktop source: `burger-assembly-cinematic.mp4` 10s; mobile source: 21 extracted JPEGs. Original intact video assets remain available.
- `js/motion/video-scrubber.js` serializes seeking using `loadedmetadata` and `seeked`. Browser decoder/codec conditions may still affect timing.
- `js/motion/walkthrough.js` drives the two restaurant scenes with a deliberate opaque midpoint bridge because the footage itself is discontinuous. Desktop seeks clips; Mobile shows photographic stills.
- `js/motion/scene-reveals.js` owns hero headline/parallax, editorial text reveals, and product card entrances. `js/motion.js` owns fly-to-cart decoration; commerce state updates never depend on GSAP.

## Commerce boundaries

- `js/catalog.js`: illustrative sample catalog, extras and USD prices.
- `js/cart.js`: item identity / quantity / pricing / persistence; unchanged.
- `js/app.js`: renders page templates + UI events, calls pure `validateCheckoutDetails` from `js/checkout-validation.js`, and controls the three frontend-only Checkout steps.
- Payment card option is disabled; no actual card data is collected; no order is transmitted. Final success represents preview only and leaves cart intact.

## Testing

`node --test tests/*.test.mjs` and `node --check js/*.js`. Browser DOM tests used Chromium `page.set_content()` with actual project CSS and JS transformed into in-memory module data URLs because localhost/file:// navigation is blocked by administrator in this sandbox. These tests verify native scrollbar progress and core frontend event flows, **not GSAP animation under real network/browser conditions**. Test Live Server Chrome/Edge + mobile hardware before launch.

## Future backend integration

Attach real catalog/stock/checkout/API services behind domain adapters, replacing sample data only with verified business data. Do not mix API calls into GSAP. Backend integration must use validated server pricing, auth, order creation, payment processor (if required), and genuine location/address info. Frontend preview screens must not claim orders are real until that infrastructure exists.


### Mandatory preservation note

The user reversed the previous plan to delete the burger assembly. **NEVER delete the lower `#scroll-journey` or its video.** It is a separate scroll-pinned section after Signature Burgers with its own five stages and mobile image fallback. The *standalone Final Reveal* was removed, not the lower assembly video. The introduction has its own film, title sequence and progress UI.
