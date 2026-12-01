# STACK HOUSE — Cinematic Grill Opening

## Purpose
A new full-screen, scroll-controlled opening followed by a different luxury editorial `THE HOUSE STANDARD` chapter to prevent duplication. The trust strip, fire story, Signature Burgers, **independent lower Burger Scroll Journey**, all other pages and existing cart/checkout functionality remain. The old standalone Final Reveal has been merged conceptually into the opening video.

## Source footage
- `assets/videos/grill-intro-original.mp4` is the exact 10.0-second supplied Gemini clip (1280×720, 24 fps). **It is not native 4K.**
- `assets/videos/grill-intro-scrub.mp4` is a muted, short-GOP H.264 version to make seeking more responsive.
- `assets/images/grill-intro-poster.jpg` is the opening video frame.
- `assets/images/grill-intro-final.jpg` is the closing frame.
- `assets/images/grill-intro-frames/frame-000.webp` through `frame-079.webp` are a lightweight 8-fps sequence for touch screens and video decode errors.

## Files changed
- `js/app.js`: added `cinematicOpening()` markup only before the original home Hero; gave existing Hero an anchor `#home-hero`.
- `js/motion.js`: initializes the new scroll controller before the other GSAP section triggers. Existing commerce logic untouched.
- `index.html`: loads the standalone intro stylesheet and preloads its poster. Other pages do not load the new stylesheet.
- Added `js/motion/cinematic-intro.js`, `css/cinematic-intro.css`, new local video and image assets.

## UX
- The introductory section stays pinned during scrolling. At 0–100% scroll progress, the full supplied film advances from griddle to smash, cheese, burger build and final hero burger.
- The editorial titles are: `BORN FROM FIRE.`, `PRESSED WITH PURPOSE.`, `MADE TO MELT.`, `LAYER BY LAYER.`, and `STACKED RIGHT. SERVED HOT.`.
- The final stage has real links to `menu.html` and the original homepage hero.
- `SKIP INTRO` is always available, works from keyboard, and moves the viewport to `#home-hero` below the fixed header.
- Reverse scrolling rewinds the film and the chapters. The intro does not autoplay.
- On coarse pointers / <=700 px: 80 real WebP frames preserve full 16:9 food composition in a dark cinematic stage.
- On `prefers-reduced-motion`: static final poster, readable caption, functional links, and **no pinned animation**.
- If GSAP/ScrollTrigger CDN is not available, the existing native sticky progress driver keeps the intro functional.

## Tuning / future Laravel move
- Scene breakpoints are in `js/motion/cinematic-intro.js`: `CHAPTER_BREAKS = [0, .17, .39, .60, .84]`.
- Pinned distance is `distance:4.4` in `initCinematicIntro` (4.4 viewport heights, plus the stage).
- Visual treatments / responsive layouts are isolated in `css/cinematic-intro.css`.
- The intro uses static asset paths; if moved to Laravel Blade, use `asset()` or your chosen asset manifest for URLs. Keep `js/catalog.js` / `js/cart.js` / `js/app.js` commerce event handlers unchanged.
- No payment processing or backend was added.

## Run
1. Extract ZIP. Open the **inner** `STACK_HOUSE_V3_CINEMATIC` folder in VS Code.
2. Right-click `index.html` > **Open with Live Server**.
3. Scroll the first scene forward and backward, click `SKIP INTRO`, and verify that the new editorial Hero and the **separate lower Burger Scroll Journey** both remain available, and all other pages still work.
4. Internet is needed for fonts and for the GSAP CDN; the scene has a native-scroll fallback if GSAP fails.

## Known source limitation
The supplied footage itself jumps from cooking to the exploded-burger composition around 5.5–6s and has framing changes inherent to the generated video. The website preserves the full clip rather than inventing missing transitions or falsely claiming 4K footage. Video seeking can still have device-specific differences; the low-load mobile frame sequence is provided for resilience.
