[README (1).md](https://github.com/user-attachments/files/35691482/README.1.md)
<div align="center">

# STACK HOUSE

### THE ART OF THE STACK.

**A cinematic restaurant experience — from the first spark to the final bite.**

An immersive, scroll-driven frontend concept where food storytelling, motion design,
and an interactive ordering journey come together in one cohesive digital experience.

![HTML5](https://img.shields.io/badge/HTML5-Frontend-171717?style=flat-square&logo=html5&logoColor=FFB52E)
![CSS3](https://img.shields.io/badge/CSS3-Responsive_UI-171717?style=flat-square&logo=css&logoColor=FFB52E)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-171717?style=flat-square&logo=javascript&logoColor=FFB52E)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-171717?style=flat-square&logo=gsap&logoColor=FFB52E)
![Status](https://img.shields.io/badge/Status-Frontend_Demo-FFB52E?style=flat-square&labelColor=171717)

[The Experience](#the-experience) · [Engineering](#engineering) · [Local Setup](#local-setup) · [Quality Assurance](#quality-assurance)

<img src="docs/screenshots/cinematic-intro-desktop-final-composition.png" alt="STACK HOUSE cinematic opening finale, featuring a gourmet burger and gold editorial typography" width="100%" />

*STACKED RIGHT. SERVED HOT.*

</div>

---

## The concept

STACK HOUSE explores how a restaurant website can go beyond a conventional menu and become a memorable brand experience. A dark, fire-inspired visual identity, bold editorial typography and scroll-controlled films bring the product to life, while the storefront connects that narrative to an intuitive browsing and ordering interface.

The project is a multi-page **frontend showcase**, built with native web technologies rather than a UI framework. Its focus is creative frontend engineering: expressive motion, modular JavaScript, responsive media and interactive commerce flows.

> **Scope:** This is a conceptual restaurant storefront. Checkout is simulated; there is no backend, database, live payment processing or real order fulfillment. Product prices and location content are illustrative.

## The experience

### 01 / Born from fire

A full-screen, ten-second cooking film is driven by the visitor's scroll position instead of autoplay. Five synchronized editorial chapters follow the journey from the grill to the finished burger. Scrolling backward reverses the sequence; a Skip Intro link lets visitors bypass it.

<img src="docs/screenshots/cinematic-intro-desktop-opening.png" alt="The opening grill scene with the Born from Fire headline" width="100%" />

### 02 / Every layer matters

An independent Burger Scroll Journey reveals the burger's construction through a five-stage sequence, with progress indicators and synchronized video seeking. The desktop experience is complemented by source-derived storyboard frames for mobile devices.

<img src="assets/images/burger-assembly-poster.jpg" alt="Burger assembly cinematic poster" width="100%" />

### 03 / Built to be explored

The interactive menu supports search and category filtering, leading to product detail pages with customizable extras and quantities. A browser-persistent shopping cart connects product discovery to the checkout preview.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/final-menu-desktop.png" alt="Menu with burger product cards and category filters" /></td>
    <td width="50%"><img src="docs/screenshots/final-product-desktop.png" alt="Product detail with burger customization options" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Menu discovery</strong></td>
    <td align="center"><strong>Product customization</strong></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/final-realassets-checkout-1440.png" alt="Three-stage checkout and order summary" /></td>
    <td><img src="docs/screenshots/final-locations-desktop.png" alt="Restaurant entrance and location storytelling" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Checkout preview</strong></td>
    <td align="center"><strong>Cinematic walkthrough</strong></td>
  </tr>
</table>

### 04 / Designed for different screens

The mobile experience uses dedicated frame sequences, responsive layouts and reduced-motion alternatives rather than relying exclusively on desktop video behavior.

<div align="center">
  <img src="docs/screenshots/cinematic-intro-mobile-opening.png" alt="Mobile opening scene" width="29%" />
  <img src="docs/screenshots/cinematic-intro-mobile-final-composition.png" alt="Mobile cinematic finale" width="29%" />
  <img src="docs/screenshots/final-realassets-checkout-390.png" alt="Responsive checkout on mobile" width="29%" />
</div>

*Visual previews from the project's included screenshot archive. See the QA report for capture conditions and testing limitations.*

---

## Engineering

The frontend separates its commerce state, application rendering and animation controllers so the cinematic experience does not need to own the cart or checkout logic.

| Area | Implementation |
| :--- | :--- |
| **Motion system** | GSAP and ScrollTrigger for pinned scenes, scroll synchronization and reveal animations. |
| **Scroll resilience** | Native sticky-scroll driver when the animation CDN is unavailable. |
| **Video performance** | Seek-oriented H.264 encoding, poster images and dedicated mobile frame sequences. |
| **Responsive media** | 80 WebP frames for the opening film; 21 source-derived frames for the burger journey. |
| **Commerce state** | Vanilla JavaScript cart logic with browser `localStorage` persistence, extras and quantity calculations. |
| **Checkout flow** | Delivery/pickup details, mock payment selection, order review, field validation and a preview confirmation. |
| **Accessibility** | Keyboard-aware cart controls, focus styles, Skip Intro and reduced-motion alternatives. |
| **Media production** | AI-assisted cinematic footage integrated with custom scroll choreography and interface design. |

### Interaction architecture

```mermaid
flowchart TD
    A[Scroll position] --> B[Scroll driver]
    B --> C[GSAP ScrollTrigger]
    B --> D[Native sticky fallback]
    C --> E[Normalized scene progress]
    D --> E
    E --> F[Desktop video scrubber]
    E --> G[Mobile frame sequence]
    E --> H[Chapter and progress UI]
```

The shared scroll driver provides a normalized progress value for scene rendering. Individual motion modules decide how to represent that progress using video, frame sequences and chapter indicators.

### Technology stack

| Layer | Technologies |
| :--- | :--- |
| Structure | Semantic HTML5 |
| Styling | CSS3, responsive layouts, custom properties |
| Interaction | Vanilla JavaScript, ES Modules, Web APIs |
| Motion | GSAP 3.12.5, ScrollTrigger, native scroll fallback |
| State | Local Storage, Session Storage |
| Media | HTML5 video, H.264 MP4, WebP and JPEG |
| Testing | Node.js test runner and source checks |

## Application pages

| Page | Purpose |
| :--- | :--- |
| `index.html` | Cinematic opening, brand story, signature products and burger journey |
| `menu.html` | Searchable, filterable product catalog |
| `product.html` | Product details, extras and quantity controls |
| `cart.html` | Persistent cart and calculated order summary |
| `checkout.html` | Three-stage simulated checkout |
| `story.html` | Editorial brand and culinary storytelling |
| `locations.html` | Scroll-driven restaurant entrance and interior walkthrough |
| `success.html` | Demo confirmation — no real order is submitted |

## Project structure

```text
.
├── index.html
├── menu.html
├── product.html
├── cart.html
├── checkout.html
├── story.html
├── locations.html
├── success.html
├── assets/
│   ├── images/                # Product media, posters and frame sequences
│   └── videos/                # Cinematic films and seek-oriented encodes
├── css/
│   ├── styles.css
│   ├── v2.css
│   ├── v3.css
│   └── cinematic-intro.css
├── js/
│   ├── app.js                 # Page rendering and interactions
│   ├── catalog.js             # Illustrative product data
│   ├── cart.js                # Cart state and pricing
│   ├── checkout-validation.js
│   ├── motion.js              # Motion initialization
│   └── motion/
│       ├── cinematic-intro.js
│       ├── assembly.js
│       ├── walkthrough.js
│       ├── scroll-driver.js
│       ├── video-scrubber.js
│       └── scene-reveals.js
├── docs/screenshots/
├── scripts/
├── tests/
└── README.md
```

## Local setup

No package installation, database, PHP server or build step is required to preview the frontend.

**Option A — VS Code Live Server**

1. Download or clone this repository and open the folder containing `index.html`.
2. Install the Live Server extension in VS Code if it is not already installed.
3. Right-click `index.html` and select **Open with Live Server**.
4. Open the local address shown by the extension (typically `http://127.0.0.1:5500`).

**Option B — Python static server** (if Python is installed)

Run the following from the project root:

```bash
python -m http.server 8080
```

Visit `http://localhost:8080` in your browser.

Use an HTTP server instead of opening the HTML directly through `file://`, because the project uses ES Modules. Internet access is recommended for CDN-hosted GSAP and Google Fonts; the native scroll fallback is included for unavailable GSAP.

## Quality assurance

The repository contains automated domain tests for cart persistence, pricing, checkout progression and field validation. To run them with a modern Node.js version (for example, Node.js 22):

```bash
node --test tests/*.test.mjs
node scripts/check.mjs
```

| Check | Result / coverage |
| :--- | :--- |
| Automated cart and checkout tests | 5 passed, 0 failed on Node.js 22.16.0 during README preparation |
| Source validation script | Completed successfully |
| Native scroll fallback | Isolated Chromium DOM tests documented at desktop and mobile widths |
| CDN-hosted GSAP and video seeking | Full end-to-end playback on real devices remains to be verified |
| Live payment and server-side order processing | Outside the scope of this frontend demo |

For a detailed account of the browser checks, capture conditions and remaining validation work, see [QA Report](QA_REPORT.md), [Cinematic Intro Guide](CINEMATIC_INTRO_GUIDE.md) and [Change Log](CHANGES.md).

## Future direction

The current release deliberately focuses on the digital experience and frontend interaction. Potential extensions include a server-backed product catalog, real order management, inventory and payment integration, followed by comprehensive cross-device performance and accessibility validation. These are future possibilities, not implemented features.

---

## Project author

**Naser Bader** · Full-Stack Developer

Creative frontend development · Web applications · Cloud deployment

[GitHub](https://github.com/Naser-devops) · [LinkedIn](https://www.linkedin.com/in/naser-cloud)

<div align="center">

---

**STACK HOUSE**

*Born from fire. Built for the web.*

</div>
