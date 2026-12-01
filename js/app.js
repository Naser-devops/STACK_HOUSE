/** STACK HOUSE frontend application.
 * Template and interaction layer.
 * Animation code is isolated in motion.js for a later Claude handoff.
 */
import {PRODUCTS,CATEGORIES,EXTRAS,findProduct,money,imagePath,VIDEOS} from './catalog.js';
import {getCart,addToCart,updateQty,removeItem,clearCart,cartCount,itemKey,itemUnitPrice,totals} from './cart.js';
import {initMotion,animateCartButton} from './motion.js';
import {validateCheckoutDetails} from './checkout-validation.js';

const page=document.body.dataset.page||'home';
const app=document.getElementById('app');
const icon=(name,size=22)=>{
 const paths={
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M2 3h2l3.3 13h13l2-10H5"/>',
  arrow:'<path d="M5 12h14m-7-7 7 7-7 7"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>',
  flame:'<path d="M12 22c-5 0-8-4-8-9 0-4 3-7 4-9 .3 3 2 4 3 5 1-3 3-6 5-8 0 6 5 8 5 13 0 4-3 8-9 8Z"/><path d="M12 22c-3 0-4-2-4-5 0-2 2-3 3-5 0 2 3 3 4 5s-1 5-3 5Z"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  crown:'<path d="m2 7 5 4 5-7 5 7 5-4-2 12H4L2 7Z"/>',
  leaf:'<path d="M21 3C9 3 3 9 3 16a5 5 0 0 0 5 5c7 0 13-6 13-18Z"/><path d="M3 21c4-6 7-9 12-12"/>',
  play:'<path d="m8 5 12 7-12 7V5Z"/>',
  plus:'<path d="M12 5v14m-7-7h14"/>',
  minus:'<path d="M5 12h14"/>',
  trash:'<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6M10 10v8m4-8v8"/>',
  check:'<path d="m5 12 5 5L20 7"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
  truck:'<path d="M2 7h12v11H2zM14 10h4l4 4v4h-8z"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',
  bag:'<path d="M4 8h16l-1 13H5L4 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
  heart:'<path d="M20 4c-3-2-6 0-8 2-2-2-5-4-8-2-4 3-2 8 0 10l8 8 8-8c2-2 4-7 0-10Z"/>',
  spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1"/>'
 };
 return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.spark}</svg>`;
};
const urlFor=p=>`product.html?id=${encodeURIComponent(p.id)}`;
const categoryLabel=id=>CATEGORIES.find(c=>c[0]===id)?.[1]||'Menu';
function header(){
 const active=(n)=>page===n?'aria-current="page"':'';
 return `<header class="site-header" id="top"><div class="header-inner container">
 <a class="brand" href="index.html" aria-label="STACK HOUSE home"><span>STACK</span><strong>HOUSE</strong></a>
 <nav class="site-nav" aria-label="Main navigation">
 <a href="index.html" ${active('home')}>Home</a><a href="menu.html" ${active('menu')}>Menu</a>
 <a href="story.html" ${active('story')}>Our Story</a><a href="locations.html" ${active('locations')}>Locations</a>
 </nav><div class="header-actions">
 <button class="icon-button" type="button" data-open-search aria-label="Search menu">${icon('search')}</button>
 <button class="icon-button cart-trigger" type="button" data-open-cart aria-label="Open shopping cart">${icon('cart',24)}<span class="cart-badge" data-cart-count>0</span></button>
 <a class="button button--gold header-order" href="menu.html">Order Now ${icon('arrow',17)}</a>
 <button class="icon-button mobile-menu-toggle" type="button" data-toggle-menu aria-label="Open navigation" aria-expanded="false">${icon('menu')}</button>
 </div></div></header>`;
}
function footer(){return `<footer class="footer"><div class="container footer__grid"><div><a class="brand brand--footer" href="index.html"><span>STACK</span><strong>HOUSE</strong></a><p>Built layer by layer. Served with fire.</p></div><div><strong>EXPLORE</strong><a href="menu.html">Our Menu</a><a href="story.html">Our Story</a><a href="locations.html">Locations</a></div><div><strong>ORDER</strong><a href="cart.html">Your Cart</a><a href="checkout.html">Checkout</a><a href="menu.html?category=combos">Combo Meals</a></div><div><strong>STAY HUNGRY.</strong><p>Premium burgers. Bold flavors.<br>Zero compromise.</p><span class="footer__small">Online ordering is not yet available.</span></div></div><div class="container footer__bottom"><span>© ${new Date().getFullYear()} STACK HOUSE.</span><a href="#top">Back to top ↑</a></div></footer>`;}
function shell(content){return `${header()}<main id="main">${content}</main>${footer()}
 <div class="overlay" data-overlay hidden></div><aside class="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart" aria-hidden="true" tabindex="-1" data-cart-drawer><div class="drawer__heading"><h2>Your Cart <span data-cart-count>0</span></h2><button class="icon-button" type="button" data-close-panel aria-label="Close cart">${icon('close')}</button></div><div class="drawer__content" data-drawer-content></div></aside>
 <div class="search-modal" role="dialog" aria-modal="true" aria-label="Search menu" aria-hidden="true" tabindex="-1" data-search-modal><div class="search-modal__head"><h2>Find your next favorite.</h2><button class="icon-button" type="button" data-close-panel aria-label="Close search">${icon('close')}</button></div><label class="visually-hidden" for="global-search">Search menu</label><input id="global-search" type="search" autocomplete="off" placeholder="Try 'truffle', 'fries', 'cola'..." data-global-search><div data-search-results></div></div>
 <div class="toast" role="status" aria-live="polite" data-toast></div>`;}
function pill(label,text){return `<span class="eyebrow">${icon('crown',17)} ${label}${text?` — ${text}`:''}</span>`;}
function productCard(p,index=0){return `<article class="product-card" data-reveal style="--card-index:${index}"><a class="product-card__media" href="${urlFor(p)}" aria-label="View ${p.name}"><img loading="lazy" src="${imagePath(p.image)}" alt="${p.name}" width="600" height="600"><span class="product-card__glow"></span></a><div class="product-card__info"><span class="product-card__tag">${p.tag}</span><a class="product-card__name" href="${urlFor(p)}">${p.name}</a><p>${p.description}</p><div class="product-card__foot"><span class="price">${money(p.price)}</span><button class="add-icon" type="button" data-add="${p.id}" aria-label="Add ${p.name} to cart">${icon('plus',20)}</button></div></div></article>`;}
function sectionHead(kicker,title,subtitle=''){return `<div class="section-heading" data-reveal><span class="eyebrow">${icon('spark',16)} ${kicker}</span><h2>${title}</h2>${subtitle?`<p>${subtitle}</p>`:''}</div>`;}
/**
 * STACK HOUSE CINEMATIC OPENING — separate from the original homepage.
 * Scroll-scrubbed food film, then the untouched V3 hero and storefront follow.
 * Business logic and the existing Burger Assembly Journey stay unchanged.
 */
function cinematicOpening(){
 const chapters=[
  ['01 / THE FIRE','BORN FROM <em>FIRE.</em>','Every great stack begins with a spark.'],
  ['02 / THE SMASH','PRESSED WITH <em>PURPOSE.</em>','The perfect sear. No shortcuts.'],
  ['03 / THE MELT','MADE TO <em>MELT.</em>','Golden cheddar meets the heat.'],
  ['04 / THE BUILD','LAYER BY <em>LAYER.</em>','Every ingredient earns its place.'],
  ['05 / THE REVEAL','STACKED<br>RIGHT.<br><em>SERVED HOT.</em>','The wait was worth it.']
 ];
 return `<section id="cinematic-intro" class="cinematic-intro" data-cinematic-intro aria-label="Scroll-driven burger preparation film">
  <div class="cinematic-intro__stage">
   <div class="cinematic-intro__media" aria-hidden="true">
    <video data-intro-video muted playsinline preload="auto" poster="assets/images/grill-intro-poster.jpg" tabindex="-1"><source src="assets/videos/grill-intro-scrub.mp4" type="video/mp4"></video>
    <img data-intro-frame class="cinematic-intro__frames" src="assets/images/grill-intro-poster.jpg" alt="" decoding="async">
   </div>
   <div class="cinematic-intro__shade" aria-hidden="true"></div>
   <div class="cinematic-intro__texture" aria-hidden="true"></div>
   <div class="cinematic-intro__outro" aria-hidden="true"></div>
   <div class="cinematic-intro__topline"><span class="cinematic-intro__brand-mark">SH<span>.</span></span><span>THE ART OF THE STACK</span><span class="cinematic-intro__topline-tail">AN IMMERSIVE EXPERIENCE / 001</span></div>
   <div class="cinematic-intro__chapters" aria-label="From the grill to the final burger">
    ${chapters.map(([kicker,title,subtitle],i)=>`<div class="cinematic-intro__chapter ${i===0?'is-active':''} ${i===4?'cinematic-intro__chapter--final':''}" data-intro-chapter="${i}" aria-hidden="${i===0?'false':'true'}">
     <span class="cinematic-intro__eyebrow"><span class="cinematic-intro__tiny-line"></span>${kicker}</span>
     <h2>${title}</h2><p>${subtitle}</p>
     ${i===4?`<div class="cinematic-intro__actions"><a href="menu.html" class="cinematic-intro__cta">ORDER NOW ${icon('arrow',19)}</a><a href="#home-hero" class="cinematic-intro__ghost" data-intro-continue>EXPLORE THE EXPERIENCE ↓</a></div>`:''}
    </div>`).join('')}
   </div>
   <div class="cinematic-intro__bottom">
    <div class="cinematic-intro__progress" aria-hidden="true"><span class="cinematic-intro__progress-label">THE JOURNEY</span><span class="cinematic-intro__progress-track"><span data-intro-progress-bar></span></span><b data-intro-progress>00%</b></div>
    <div class="cinematic-intro__scroll-cue" aria-hidden="true"><span class="cinematic-intro__scroll-mouse"><span></span></span><span>SCROLL TO CREATE</span></div>
    <a class="cinematic-intro__skip" href="#home-hero" data-skip-intro>SKIP INTRO <span aria-hidden="true">↗</span></a>
   </div>
   <span class="cinematic-intro__side-index" aria-hidden="true">FROM THE FLAME TO THE FINAL LAYER</span>
  </div>
 </section>`;
}

function home(){
 const featured=PRODUCTS.filter(p=>p.featured).slice(0,4);
 return `${cinematicOpening()}
 <!-- The opening film now owns the full burger reveal; this next chapter intentionally
      contains no duplicate burger photograph or repeated STACKED RIGHT headline. -->
 <section class="house-manifesto" id="home-hero" aria-labelledby="hero-heading">
   <div class="house-manifesto__halo" aria-hidden="true"></div>
   <div class="container house-manifesto__layout">
     <div class="house-manifesto__main" data-reveal>
       <span class="eyebrow">${icon('crown',17)} THE HOUSE STANDARD</span>
       <h1 id="hero-heading">NOT JUST A BURGER.<br><em>AN OBSESSION.</em></h1>
       <p>From the first sear to the final stack, every layer has a purpose. Discover your next favorite at STACK HOUSE.</p>
       <div class="button-row">
         <a class="button button--gold" href="menu.html">Explore the Menu ${icon('arrow',18)}</a>
         <a class="button button--outline" href="story.html">Our Story ${icon('arrow',18)}</a>
       </div>
     </div>
     <div class="house-manifesto__aside" data-reveal aria-label="The STACK HOUSE philosophy">
       <span class="house-manifesto__seal" aria-hidden="true">SH<span>.</span></span>
       <div><span class="house-manifesto__index">01 / FIRE</span><strong>THE SEAR</strong><small>It starts on the grill.</small></div>
       <div><span class="house-manifesto__index">02 / CRAFT</span><strong>THE LAYERS</strong><small>Every ingredient counts.</small></div>
       <div><span class="house-manifesto__index">03 / FLAVOR</span><strong>THE FINISH</strong><small>Built to be remembered.</small></div>
     </div>
   </div>
   <div class="house-manifesto__lower" aria-hidden="true"><span>THE FIRE IS ONLY THE BEGINNING</span><span>SCROLL TO EXPLORE ↓</span></div>
 </section>
 <div class="trust-strip"><div class="container trust-strip__inner"><div>${icon('bag',30)}<span><strong>Made to order</strong><small>Built fresh</small></span></div><div>${icon('leaf',30)}<span><strong>Premium</strong><small>Quality ingredients</small></span></div><div>${icon('flame',30)}<span><strong>Flame-grilled</strong><small>Crafted with fire</small></span></div><div>${icon('truck',30)}<span><strong>Delivery & pickup</strong><small>Choose at checkout</small></span></div></div></div>
 <section class="story-strip" id="story-strip"><div class="story-strip__media"><video class="story-strip__video" autoplay muted loop playsinline preload="metadata" poster="${imagePath('fire-grill-poster.jpg')}"><source src="${VIDEOS}fire-grill.mp4" type="video/mp4"></video></div><div class="story-strip__copy" data-reveal>${pill('OUR STORY')}<h2>CRAFTED<br><em>WITH FIRE.</em></h2><p>We believe a great burger is a craft — from hand-selected ingredients to the perfect flame-grill.</p><a class="button button--gold" href="story.html">Our Story ${icon('arrow',17)}</a></div></section>
 <section class="section section--signature" id="signature"><div class="container">${sectionHead('THE HOUSE FAVORITES','SIGNATURE BURGERS','The stacks that made us who we are.')}<div class="product-grid product-grid--four">${featured.map(productCard).join('')}</div><div class="centered-action"><a class="button button--outline" href="menu.html">Explore Full Menu ${icon('arrow',18)}</a></div></div></section>
 <!-- PRESERVED BY USER REQUEST: the lower-page burger assembly scroll experience remains a separate signature scene. -->
 <section class="assembly-section" id="scroll-journey" data-assembly-stage aria-labelledby="assembly-title">
  <div class="assembly-section__backdrop" aria-hidden="true"></div>
  <div class="assembly-section__inner container">
   <div class="assembly-section__copy">
    <span class="eyebrow">${icon('spark',16)} THE STACK EXPERIENCE</span>
    <h2 id="assembly-title">EVERY<br><span class="text-gold">LAYER</span><br>MATTERS.</h2>
    <p>One build. Every ingredient. Scroll to watch the signature STACK HOUSE burger come together.</p>
    <div class="assembly-stepper" aria-label="Assembly chapters">
     ${['BUN DROP','FRESH LAYERS','THE MELT','THE PATTY','THE REVEAL'].map((label,i)=>`<div class="assembly-step ${i===0?'is-active':''}" data-assembly-step="${i}"><b>${String(i+1).padStart(2,'0')}</b><span>${label}</span></div>`).join('')}
    </div>
    <div class="assembly-section__counter"><span>ASSEMBLY PROGRESS</span><strong data-scroll-progress>00%</strong></div>
    <div class="assembly-section__line"><span data-assembly-bar></span></div>
   </div>
   <div class="assembly-section__visual">
    <div class="assembly-stage" data-assembly-visual>
     <div class="assembly-stage__glow" aria-hidden="true"></div>
     <img class="assembly-stage__mobile-sequence" data-assembly-image src="assets/images/assembly-frames/frame-00.jpg" alt="Burger ingredients gradually assemble as the page scrolls" loading="lazy">
     <video data-assembly-video muted playsinline preload="auto" poster="${imagePath('burger-cinema-000.jpg')}" aria-label="Watch ingredients assemble into a burger as you scroll">
      <source src="${VIDEOS}burger-assembly-cinematic.mp4" type="video/mp4">
     </video>
     <p class="assembly-stage__caption">BUILT WITH INTENTION. <span>SCROLL ↓</span></p>
    </div>
   </div>
  </div>
 </section>
 <section class="section menu-preview"><div class="container">${sectionHead('MORE TO LOVE','HUNGRY FOR MORE?','From the first bite to the final sweet note.')}<div class="preview-grid">${['stack-combo','classic-fries','milkshake','lava-cake'].map((name,i)=>{const p=PRODUCTS.find(p=>p.id===name);return `<a href="${urlFor(p)}" class="preview-tile" data-reveal><img loading="lazy" src="${imagePath(p.image)}" alt="${p.name}"><span>${p.category}</span><strong>${p.name}</strong></a>`}).join('')}</div></div></section>
 <section class="visit-banner visit-banner--v2"><img loading="lazy" src="${imagePath('location-outside.jpg')}" alt="STACK HOUSE inspired nighttime storefront"><div class="visit-banner__shade"></div><div class="container visit-banner__content" data-reveal><span class="eyebrow">${icon('pin',18)} FIND YOUR PLACE</span><h2>STEP INSIDE.</h2><p>Your seat is waiting. Take a cinematic walk from the street into STACK HOUSE.</p><a class="button button--gold" href="locations.html#walkthrough">Experience the Walkthrough ${icon('arrow',18)}</a></div></section>
 <section class="final-cta"><div class="container final-cta__inner"><div><span>YOUR NEXT OBSESSION STARTS HERE</span><h2>HUNGRY? <em>ORDER NOW.</em></h2></div><a class="button button--dark" href="menu.html">Explore the Menu ${icon('arrow',22)}</a></div></section>`;
}
function menu(){return `<section class="page-banner"><div class="container"><span class="eyebrow">${icon('bag',18)} CURATED FOR THE CRAVING</span><h1>OUR <span class="text-gold">MENU.</span></h1><p>Every burger is a masterpiece. Explore our premium collection.</p></div></section>
 <section class="section section--menu"><div class="container"><div class="menu-tools"><div class="category-list" aria-label="Menu categories" data-categories>${CATEGORIES.map(([id,label])=>`<button class="category-tab ${id==='all'?'is-active':''}" data-category="${id}" type="button" aria-pressed="${id==='all'?'true':'false'}">${label}</button>`).join('')}</div><div class="menu-search"><label class="visually-hidden" for="menu-query">Search menu</label>${icon('search',18)}<input id="menu-query" type="search" placeholder="Search flavors..." data-menu-query></div></div><div class="menu-result-head"><h2 data-menu-heading>THE COMPLETE MENU</h2><span data-menu-count>${PRODUCTS.length} creations</span></div><div class="product-grid product-grid--menu" data-count="${PRODUCTS.length}" data-menu-grid>${PRODUCTS.map(productCard).join('')}</div><div class="empty-results" data-menu-empty hidden><h3>No matches this time.</h3><p>Try searching for another stack or choosing a different category.</p></div></div></section>`;}
function product(){const query=new URLSearchParams(location.search);const p=findProduct(query.get('id'))||PRODUCTS[0];const recommended=PRODUCTS.filter(x=>x.id!==p.id).slice(0,3);
 const gallery=[p.image]; // V2: never present another product as a fake camera angle.
 return `<section class="product-page section"><div class="container"><div class="breadcrumbs"><a href="menu.html">Menu</a> / <a href="menu.html?category=${p.category}">${categoryLabel(p.category)}</a> / <span>${p.name}</span></div><div class="product-layout"><div class="product-gallery" data-reveal><div class="product-gallery__main"><img data-product-main src="${imagePath(p.image)}" alt="${p.name}"></div><div class="product-gallery__thumbs" ${gallery.length<2?'hidden':''}>${gallery.map((img,i)=>`<button class="gallery-thumb ${i===0?'is-selected':''}" data-gallery-image="${img}" aria-label="View photo ${i+1}" aria-pressed="${i===0?'true':'false'}"><img src="${imagePath(img)}" alt="Product photography ${i+1}"></button>`).join('')}</div></div><div class="product-config" data-reveal><span class="product-pill">${icon('crown',16)} ${p.tag}</span><h1>${p.name.toUpperCase()}</h1><p class="product-config__description">${p.description}</p><p class="product-config__ingredients">${p.ingredients}</p><span class="product-config__price" data-product-price>${money(p.price)}</span>${p.category==='burgers'?`<div class="extras"><div class="extras__heading"><h2>CUSTOMIZE YOUR BURGER</h2><span>Optional extras</span></div>${EXTRAS.map(e=>`<label class="extra-row"><input type="checkbox" name="extra" value="${e.id}"><span>${e.name}</span><strong>+${money(e.price)}</strong></label>`).join('')}</div>`:''}<div class="buy-controls"><div class="quantity-control"><button type="button" data-product-qty="-1" aria-label="Decrease quantity">${icon('minus',18)}</button><output data-product-qty-display>1</output><button type="button" data-product-qty="1" aria-label="Increase quantity">${icon('plus',18)}</button></div><button type="button" class="button button--gold" data-product-add="${p.id}">${icon('cart',19)} Add to Cart</button></div><div class="product-config__hint">${icon('check',18)} Made for your cravings. Customize your stack.</div></div></div></div></section><section class="section section--related"><div class="container">${sectionHead('MADE TO MATCH','YOU MIGHT ALSO LOVE')}<div class="product-grid product-grid--three">${recommended.map(productCard).join('')}</div></div></section>`;
}
function lineItem(row,dense=false){const p=findProduct(row.id),key=itemKey(row),addons=row.extras.map(e=>EXTRAS.find(x=>x.id===e)?.name).filter(Boolean);return `<article class="cart-item ${dense?'cart-item--dense':''}"><a class="cart-item__image" href="${urlFor(p)}"><img src="${imagePath(p.image)}" alt="${p.name}"></a><div class="cart-item__body"><a class="cart-item__title" href="${urlFor(p)}">${p.name}</a>${addons.length?`<small>${addons.join(' • ')}</small>`:''}<div class="cart-item__controls"><div class="quantity-control quantity-control--small"><button type="button" data-cart-qty="-1" data-key="${key}" aria-label="Remove one ${p.name}">${icon('minus',15)}</button><span>${row.qty}</span><button type="button" data-cart-qty="1" data-key="${key}" aria-label="Add one ${p.name}">${icon('plus',15)}</button></div><button class="cart-item__remove" data-cart-remove="${key}" aria-label="Remove ${p.name}" type="button">${icon('trash',18)}</button></div></div><strong>${money(itemUnitPrice(row)*row.qty)}</strong></article>`;}
function orderSummary(mode='delivery',checkout=false){const t=totals(mode);const lines=checkout?getCart().map(r=>{const p=findProduct(r.id);if(!p)return '';const ex=r.extras.map(id=>EXTRAS.find(e=>e.id===id)).filter(Boolean);
  return `<li class="summary-line"><img src="${imagePath(p.image)}" alt="" width="56" height="56" loading="lazy"><div class="summary-line__info"><strong>${escapeText(p.name)}</strong>${ex.length?`<small>${ex.map(e=>escapeText(e.name)+' +'+money(e.price)).join(', ')}</small>`:''}<small>${r.qty} × ${money(itemUnitPrice(r))}</small></div><b>${money(itemUnitPrice(r)*r.qty)}</b></li>`}).join(''):'';
 return `<div class="order-summary"><h2>ORDER SUMMARY</h2>${lines?`<ul class="summary-lines" aria-label="Items in your order">${lines}</ul>`:''}<div><span>Subtotal</span><strong>${money(t.subtotal)}</strong></div><div><span>${mode==='delivery'?'Delivery':'Pickup'}</span><strong>${money(t.delivery)}</strong></div><div class="order-summary__total"><span>Estimated total</span><strong>${money(t.total)}</strong></div><small>Prices in USD. Online ordering is not yet available. This checkout is a preview.</small>${!checkout?`<a class="button button--gold button--wide" href="checkout.html">Proceed to Checkout ${icon('arrow',18)}</a>`:''}</div>`;}
function cart(){const rows=getCart();return `<section class="page-banner page-banner--small"><div class="container"><span class="eyebrow">${icon('bag',17)} YOUR SELECTION</span><h1>YOUR <span class="text-gold">CART.</span></h1><p>Almost ready for the first bite.</p></div></section><section class="section cart-page"><div class="container cart-layout" data-cart-page>${rows.length?`<div class="cart-list"><div class="cart-list__heading"><h2>Your Cart <span>(${cartCount()})</span></h2><a href="menu.html">Continue shopping ${icon('arrow',15)}</a></div>${rows.map(r=>lineItem(r)).join('')}</div>${orderSummary()}`:emptyCart()}</div></section>`;}
function emptyCart(){return `<div class="cart-empty"><div class="cart-empty__icon">${icon('bag',52)}</div><h2>YOUR BAG IS WAITING.</h2><p>Good things come to those who stack. Find your new favorite.</p><a class="button button--gold" href="menu.html">Explore Menu ${icon('arrow',18)}</a></div>`;}
function checkout(){return `<section class="page-banner page-banner--small"><div class="container"><span class="eyebrow">${icon('check',17)} ALMOST THERE</span><h1>CHECK<span class="text-gold">OUT.</span></h1><p>Your stack. Your way. Confirm your details below.</p></div></section><section class="section checkout-page"><div class="container checkout-layout"><div class="checkout-flow"><div class="checkout-steps" data-checkout-steps aria-label="Checkout progress"><span class="is-active" aria-current="step"><i>01</i><b>DELIVERY</b></span><span><i>02</i><b>PAYMENT</b></span><span><i>03</i><b>CONFIRM</b></span></div><div data-checkout-flow></div></div><div class="checkout-sidebar" data-checkout-sidebar>${orderSummary('delivery',true)}</div></div></section>`;}
function story(){return `<section class="story-hero"><video autoplay muted loop playsinline preload="metadata" poster="${imagePath('fire-grill-poster.jpg')}"><source src="${VIDEOS}fire-grill.mp4" type="video/mp4"></video><div class="story-hero__shade"></div><div class="container story-hero__body"><span class="eyebrow">${icon('flame',18)} OUR PHILOSOPHY</span><h1>CRAFTED<br><span class="text-gold">WITH FIRE.</span></h1><p>Every great stack starts with a simple obsession: flavor without compromise.</p></div></section><section class="section"><div class="container editorial-grid"><div data-reveal>${pill('THE STACK HOUSE WAY')}<h2>MORE THAN<br>A BURGER.</h2><p>From rich seared beef to golden brioche and carefully balanced toppings, every layer has a reason to be there.</p><p>We take the joy of a classic burger and give it the attention of a signature dish.</p><a class="button button--gold" href="menu.html">Taste the Difference ${icon('arrow',18)}</a></div><img data-reveal src="${imagePath('grill.webp')}" loading="lazy" alt="A juicy beef patty cooking over flames"></div></section><section class="section story-cheese"><div class="container editorial-grid editorial-grid--reverse"><div class="cinema-media" data-reveal><video autoplay muted loop playsinline preload="metadata" poster="${imagePath('cheese-melt-poster.jpg')}"><source src="${VIDEOS}cheese-melt.mp4" type="video/mp4"></video></div><div data-reveal>${pill('THE DETAILS MATTER')}<h2>THE PERFECT<br><span class="text-gold">MELT.</span></h2><p>That irresistible moment when rich cheese meets flame-grilled beef is what STACK HOUSE is all about.</p><a href="menu.html" class="text-link">Explore the menu ${icon('arrow',18)}</a></div></div></section><section class="final-cta"><div class="container final-cta__inner"><div><span>FIRE. FLAVOR. FEELING.</span><h2>THE STACK STARTS HERE.</h2></div><a class="button button--dark" href="menu.html">Order Now ${icon('arrow',20)}</a></div></section>`;}
function locations(){return `<section class="locations-hero locations-hero--v2"><img src="${imagePath('location-outside.jpg')}" alt="STACK HOUSE restaurant exterior at night"><div class="locations-hero__shade"></div><div class="container locations-hero__copy" data-reveal><span class="eyebrow">${icon('pin',18)} BEYOND THE BURGER</span><h1>COME ON <span class="text-gold">IN.</span></h1><p>From the glow of the street to the warmth of the dining room. Walk in at your own pace.</p><a href="#walkthrough" class="button button--gold">Step Inside ${icon('arrow',18)}</a></div><div class="locations-hero__scroll">SCROLL TO ENTER ↓</div></section>
<section id="walkthrough" class="walkthrough" data-walkthrough aria-label="Interactive cinematic restaurant walkthrough">
 <div class="walkthrough__stage" data-walk-stage>
  <div class="walkthrough__media" aria-hidden="true">
   <video data-walk-video="entrance" muted playsinline preload="auto" poster="${imagePath('location-outside.jpg')}"><source src="${VIDEOS}location-entrance.mp4" type="video/mp4"></video>
   <video data-walk-video="interior" muted playsinline preload="auto" poster="${imagePath('location-inside.jpg')}"><source src="${VIDEOS}location-interior.mp4" type="video/mp4"></video>
   <img data-walk-mobile-image src="${imagePath('location-outside.jpg')}" alt="Progression from outside the restaurant into the dining room">
  </div>
  <div class="walkthrough__vignette" aria-hidden="true"></div>
  <div class="walkthrough__chapter" data-walk-chapter><span class="eyebrow">THE EXPERIENCE • 01</span><p>FROM THE STREET</p></div>
  <div class="walkthrough__interlude" data-walk-transition><span>BEYOND THE DOORS</span><div class="walkthrough__interlude-line"></div><p>THE ATMOSPHERE AWAITS</p></div>
  <div class="walkthrough__final" data-walk-title><span class="eyebrow">DISCOVER THE ATMOSPHERE</span><h2>STEP INSIDE<br><em>STACK HOUSE.</em></h2><p>Premium surroundings. Unforgettable flavor.</p><a class="button button--gold" href="#visit-details">Explore Visit Details ${icon('arrow',18)}</a></div>
  <div class="walkthrough__progress"><span>EXTERIOR</span><div><i data-walk-progress></i></div><span>INTERIOR</span></div>
  <div class="walkthrough__hint">SCROLL TO EXPLORE • SCROLL UP TO EXIT</div>
 </div>
</section>
<section class="section visit-details" id="visit-details"><div class="container location-body"><div data-reveal><span class="eyebrow">PLAN YOUR VISIT</span><h2>FIND YOUR<br><span class="text-gold">STACK HOUSE.</span></h2><p>Branch details are on the way. Until then, browse the menu and build your stack.</p><div class="visit-details__actions"><a href="menu.html" class="button button--gold">Browse Our Menu ${icon('arrow',18)}</a></div></div><div class="location-info" data-reveal>${icon('pin',36)}<span class="eyebrow">COMING SOON</span><h3>YOUR NEXT FAVORITE PLACE.</h3><div class="location-info__line"><span>Branch address</span><strong>Coming soon</strong></div><div class="location-info__line"><span>Opening hours</span><strong>Coming soon</strong></div><div class="location-info__line"><span>Table bookings</span><strong>Coming soon</strong></div><div class="location-info__line"><span>Online ordering</span><strong>Not yet available</strong></div></div></div></section>`;}
function success(){const ok=sessionStorage.getItem('stack-house-demo-success')==='1';sessionStorage.removeItem('stack-house-demo-success');return `<section class="success-page"><div class="container"><div class="success-card">${icon('check',64)}<span class="eyebrow">CHECKOUT PREVIEW</span><h1>${ok?'PREVIEW COMPLETE.':'NO ORDER PLACED.'}</h1><p>Online ordering is not yet available. This checkout is a preview.</p><div class="notice-box">No order was sent to the restaurant, nothing was charged and no payment details were collected. Your cart is still saved.</div><div class="button-row"><a class="button button--gold" href="cart.html">Back to Cart ${icon('arrow',18)}</a><a class="button button--outline" href="menu.html">Browse the Menu</a></div></div></div></section>`;}
const pages={home,menu,product,cart,checkout,story,locations,success};
app.innerHTML=shell((pages[page]||home)());

// ---------- Shared interactive behavior ----------
let toastTimer;
let lastPanelTrigger=null;
function toast(text){const box=document.querySelector('[data-toast]');box.textContent=text;box.classList.add('is-visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('is-visible'),2800);}
function updateBadge(){document.querySelectorAll('[data-cart-count]').forEach(el=>el.textContent=cartCount());}
function setPanel(which){
 const overlay=document.querySelector('[data-overlay]'),drawer=document.querySelector('[data-cart-drawer]'),search=document.querySelector('[data-search-modal]');
 const open=which!=='none';
 if(open&&!document.body.classList.contains('panel-open'))lastPanelTrigger=document.activeElement;
 overlay.hidden=!open;
 drawer.classList.toggle('is-open',which==='cart');drawer.setAttribute('aria-hidden',String(which!=='cart'));
 search.classList.toggle('is-open',which==='search');search.setAttribute('aria-hidden',String(which!=='search'));
 document.body.classList.toggle('panel-open',open);
 if(which==='cart'){renderDrawer();drawer.focus?.();}
 if(which==='search')setTimeout(()=>document.querySelector('[data-global-search]')?.focus(),90);
 if(!open){lastPanelTrigger?.focus?.();lastPanelTrigger=null;}
}
function renderDrawer(){const rows=getCart(),target=document.querySelector('[data-drawer-content]');target.innerHTML=rows.length?`${rows.map(r=>lineItem(r,true)).join('')}<div class="drawer__totals"><span>Subtotal</span><strong>${money(totals().subtotal)}</strong></div><a href="cart.html" class="button button--outline button--wide">View Cart</a><a href="checkout.html" class="button button--gold button--wide">Checkout ${icon('arrow',17)}</a>`:`${emptyCart()}`;}
function refreshCartViews(){updateBadge();if(document.querySelector('[data-cart-drawer]').classList.contains('is-open'))renderDrawer();if(page==='cart'){document.querySelector('[data-cart-page]').innerHTML=getCart().length?`<div class="cart-list"><div class="cart-list__heading"><h2>Your Cart <span>(${cartCount()})</span></h2><a href="menu.html">Continue shopping ${icon('arrow',15)}</a></div>${getCart().map(r=>lineItem(r)).join('')}</div>${orderSummary()}`:emptyCart();}if(page==='checkout')renderCheckout();}
window.addEventListener('cart:updated',refreshCartViews);
window.addEventListener('cart:storage-error',()=>toast('Browser storage is unavailable; cart persistence may be limited.'));
window.addEventListener('storage',refreshCartViews);
updateBadge();
function globalResults(term){const q=term.toLowerCase().trim();const found=q?PRODUCTS.filter(p=>(p.name+' '+p.description+' '+p.category).toLowerCase().includes(q)).slice(0,6):PRODUCTS.slice(0,4);return `<div class="search-results">${found.map(p=>`<a href="${urlFor(p)}"><img src="${imagePath(p.image)}" alt=""><span>${p.name}<small>${categoryLabel(p.category)}</small></span><strong>${money(p.price)}</strong></a>`).join('')||'<p>No products found.</p>'}</div>`;}
document.querySelector('[data-search-results]').innerHTML=globalResults('');
let productQty=1,checkoutStep=1,checkoutMode='delivery',checkoutMethod='cash',checkoutForm={};
function productPrice(){const p=findProduct(new URLSearchParams(location.search).get('id'))||PRODUCTS[0];const extras=[...document.querySelectorAll('input[name="extra"]:checked')].map(n=>n.value);const price=p.price+extras.reduce((s,e)=>s+(EXTRAS.find(x=>x.id===e)?.price||0),0);const out=document.querySelector('[data-product-price]');if(out)out.textContent=money(price*productQty);}
function filterMenu(){const selected=document.querySelector('.category-tab.is-active')?.dataset.category||'all';const q=document.querySelector('[data-menu-query]')?.value.toLowerCase().trim()||'';const found=PRODUCTS.filter(p=>(selected==='all'||p.category===selected)&&(p.name+' '+p.description+' '+p.ingredients).toLowerCase().includes(q));const grid=document.querySelector('[data-menu-grid]');grid.innerHTML=found.map(productCard).join('');grid.dataset.count=String(found.length);
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  grid.querySelectorAll('.product-card').forEach((card,i)=>{
   card.animate?.([{opacity:.35,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:Math.min(500,280+i*40),easing:'cubic-bezier(.2,.75,.2,1)',fill:'both'});
  });
 }document.querySelector('[data-menu-heading]').textContent=selected==='all'?'THE COMPLETE MENU':categoryLabel(selected).toUpperCase();document.querySelector('[data-menu-count]').textContent=`${found.length} creation${found.length===1?'':'s'}`;document.querySelector('[data-menu-empty]').hidden=found.length>0;}
function checkoutSteps(){
 const stages=document.querySelectorAll('[data-checkout-steps] span');
 stages.forEach((el,i)=>{
  const active=i+1===checkoutStep, done=i+1<checkoutStep;
  el.classList.toggle('is-active',active);
  el.classList.toggle('is-done',done);
  if(active)el.setAttribute('aria-current','step');
  else el.removeAttribute('aria-current');
  const mark=el.querySelector('i');
  if(mark)mark.textContent=done?'✓':String(i+1).padStart(2,'0');
 });
}
function checkoutField({name,title,type='text',value='',max=80,extra=''}){
 const id='checkout-'+name;
 return `<label class="floating-field ${extra}" for="${id}">
   <input id="${id}" name="${name}" type="${type}" maxlength="${max}" required aria-required="true" placeholder=" " value="${escapeText(value)}" aria-describedby="${id}-error" autocomplete="${({fullname:'name',phone:'tel',address:'street-address'})[name]||'off'}">
   <span>${title}</span>
   <small id="${id}-error" class="field-error" data-error-for="${name}" aria-live="polite"></small>
  </label>`;
}
function orderReviewDetails(){
 const f=checkoutForm;
 return `<section class="review-details" aria-label="Your order details">
  <h3>YOUR DETAILS</h3>
  <dl><div><dt>Name</dt><dd>${escapeText(f.fullname||'')}</dd></div>
  <div><dt>Phone</dt><dd>${escapeText(f.phone||'')}</dd></div>
  <div><dt>Fulfillment</dt><dd>${checkoutMode==='delivery'?'Delivery':'Pickup'}</dd></div>
  ${checkoutMode==='delivery'?`<div><dt>Address</dt><dd>${escapeText(f.address||'')}</dd></div>`:''}
  ${f.notes?`<div><dt>Notes</dt><dd>${escapeText(f.notes)}</dd></div>`:''}
  </dl><button type="button" class="text-link" data-checkout-edit>EDIT DETAILS ↗</button>
 </section>`;
}
function renderCheckout(){
 if(page!=='checkout')return;
 const el=document.querySelector('[data-checkout-flow]');if(!el)return;
 const rows=getCart();
 if(!rows.length){el.innerHTML=emptyCart();document.querySelector('[data-checkout-sidebar]').innerHTML='';return;}
 checkoutSteps();
 document.querySelector('[data-checkout-sidebar]').innerHTML=orderSummary(checkoutMode,true);
 if(checkoutStep===1){
  el.innerHTML=`<form id="checkout-details" class="checkout-form" novalidate>
   <div class="checkout-form__heading"><span class="eyebrow">01 / YOUR DETAILS</span><h2>DELIVERY DETAILS</h2><p>Choose how you want to enjoy your stack.</p></div>
   <div class="order-mode" role="radiogroup" aria-label="Fulfillment method">
    <label class="order-mode__option ${checkoutMode==='delivery'?'is-selected':''}"><input type="radio" name="orderMode" value="delivery" ${checkoutMode==='delivery'?'checked':''}>${icon('truck',23)}<span><strong>Delivery</strong><small>Bring the stack to you</small></span></label>
    <label class="order-mode__option ${checkoutMode==='pickup'?'is-selected':''}"><input type="radio" name="orderMode" value="pickup" ${checkoutMode==='pickup'?'checked':''}>${icon('bag',23)}<span><strong>Pickup</strong><small>Collect at the restaurant</small></span></label>
   </div>
   <div class="form-grid">
    ${checkoutField({name:'fullname',title:'Full name',value:checkoutForm.fullname||''})}
    ${checkoutField({name:'phone',title:'Phone number',type:'tel',value:checkoutForm.phone||'',max:22})}
    ${checkoutMode==='delivery'?checkoutField({name:'address',title:'Delivery address',value:checkoutForm.address||'',max:150,extra:'form-grid__full'}):''}
    <label class="floating-field form-grid__full floating-field--notes" for="checkout-notes"><textarea id="checkout-notes" name="notes" maxlength="250" placeholder=" ">${escapeText(checkoutForm.notes||'')}</textarea><span>Order notes (optional)</span><small class="field-error" data-error-for="notes" aria-live="polite"></small></label>
   </div>
   <button type="submit" class="button button--gold button--wide">Continue to Payment ${icon('arrow',19)}</button>
   <p class="form-disclaimer">Preview only — no details are sent to the restaurant.</p>
  </form>`;
 }else if(checkoutStep===2){
  el.innerHTML=`<section class="checkout-form" aria-label="Payment method">
   <div class="checkout-form__heading"><span class="eyebrow">02 / PAYMENT</span><h2>PAYMENT METHOD</h2><p>Choose a display option for the order preview. Online payment is not available.</p></div>
   <div class="demo-methods"><label class="demo-method is-selected"><input type="radio" name="paymentMethod" value="cash" checked><span>${icon('bag',24)}<strong>Pay at handover</strong><small>Preview method only — no order will be placed</small></span></label>
   <label class="demo-method is-unavailable"><input type="radio" name="paymentMethod" disabled><span>${icon('check',24)}<strong>Card payment</strong><small>Coming soon</small></span></label></div>
   <div class="checkout-form__actions"><button class="button button--outline" data-checkout-back type="button">← Back</button><button class="button button--gold" data-checkout-next type="button">Review Your Order ${icon('arrow',18)}</button></div>
  </section>`;
 }else{
  el.innerHTML=`<section class="checkout-form" aria-label="Order review"><div class="checkout-form__heading"><span class="eyebrow">03 / REVIEW</span><h2>REVIEW YOUR STACK</h2><p>Everything in one place, before the final preview.</p></div>
   ${orderReviewDetails()}
   <div class="review-list" aria-label="Items to review">${rows.map(r=>{const p=findProduct(r.id);const extras=r.extras.map(id=>EXTRAS.find(e=>e.id===id)).filter(Boolean);return `<div><span>${r.qty} × ${escapeText(p.name)}${extras.length?` <small>(${extras.map(e=>escapeText(e.name)).join(', ')})</small>`:''}</span><strong>${money(itemUnitPrice(r)*r.qty)}</strong></div>`}).join('')}</div>
   <div class="review-list review-list--total"><div><span>Subtotal</span><strong>${money(totals(checkoutMode).subtotal)}</strong></div><div><span>${checkoutMode==='delivery'?'Delivery':'Pickup'}</span><strong>${money(totals(checkoutMode).delivery)}</strong></div><div><span>Estimated total</span><strong>${money(totals(checkoutMode).total)}</strong></div></div>
   <div class="notice-box"><strong>Online ordering is not yet available.</strong> This checkout is a preview. Nothing will be sent, charged or confirmed.</div>
   <div class="checkout-form__actions"><button type="button" class="button button--outline" data-checkout-back>← Back</button><button type="button" class="button button--gold" data-checkout-finish>Finish Preview ${icon('check',18)}</button></div>
  </section>`;
 }
}
function applyCheckoutErrors(form, errors){
 form.querySelectorAll('[aria-invalid="true"]').forEach(el=>el.removeAttribute('aria-invalid'));
 form.querySelectorAll('[data-error-for]').forEach(el=>el.textContent='');
 for(const [field,message] of Object.entries(errors)){
  const input=form.elements?.namedItem?.(field)||form.querySelector(`[name="${field}"]`);
  if(input?.setAttribute)input.setAttribute('aria-invalid','true');
  const label=form.querySelector(`[data-error-for="${field}"]`);
  if(label)label.textContent=message;
 }
 const first=Object.keys(errors)[0];
 if(first){const el=form.elements?.namedItem?.(first)||form.querySelector(`[name="${first}"]`);el?.focus?.();}
}
function escapeText(str){return String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

document.addEventListener('click',event=>{
 const btn=event.target.closest('button,a');if(!btn)return;
 if(btn.matches('[data-open-cart]')){setPanel('cart');return;}
 if(btn.matches('[data-open-search]')){setPanel('search');return;}
 if(btn.matches('[data-close-panel]')){setPanel('none');return;}
 if(btn.matches('[data-toggle-menu]')){const h=document.querySelector('.site-header');const open=h.classList.toggle('nav-open');btn.setAttribute('aria-expanded',String(open));return;}
 if(btn.matches('[data-add]')){const p=findProduct(btn.dataset.add);addToCart(p.id);animateCartButton(btn);toast(`${p.name} added to cart`);return;}
 if(btn.matches('[data-cart-qty]')){updateQty(btn.dataset.key,Number(btn.dataset.cartQty));return;}
 if(btn.matches('[data-cart-remove]')){const row=btn.closest('.cart-item');row?.classList.add('is-removing');btn.disabled=true;setTimeout(()=>{removeItem(btn.dataset.cartRemove);toast('Item removed');},160);return;}
 if(btn.matches('[data-category]')){document.querySelectorAll('.category-tab').forEach(n=>{n.classList.toggle('is-active',n===btn);n.setAttribute('aria-pressed',String(n===btn));});filterMenu();return;}
 if(btn.matches('[data-gallery-image]')){const main=document.querySelector('[data-product-main]');if(main){main.src=imagePath(btn.dataset.galleryImage);document.querySelectorAll('.gallery-thumb').forEach(n=>{n.classList.toggle('is-selected',n===btn);n.setAttribute('aria-pressed',String(n===btn));});}return;}
 if(btn.matches('[data-product-qty]')){productQty=Math.max(1,Math.min(99,productQty+Number(btn.dataset.productQty)));document.querySelector('[data-product-qty-display]').textContent=productQty;productPrice();return;}
 if(btn.matches('[data-product-add]')){animateCartButton(btn);const extras=[...document.querySelectorAll('input[name="extra"]:checked')].map(n=>n.value);addToCart(btn.dataset.productAdd,productQty,extras);toast('Your custom stack was added!');setPanel('cart');return;}
 if(btn.matches('[data-checkout-edit]')){checkoutStep=1;renderCheckout();return;}
 if(btn.matches('[data-checkout-back]')){checkoutStep=Math.max(1,checkoutStep-1);renderCheckout();return;}
 if(btn.matches('[data-checkout-next]')){if(getCart().length){checkoutStep=3;renderCheckout();}return;}
 if(btn.matches('[data-checkout-finish]')){if(checkoutStep===3&&getCart().length){sessionStorage.setItem('stack-house-demo-success','1');location.href='success.html';}return;}
});
document.addEventListener('input',event=>{
 if(event.target.closest?.('#checkout-details')&&event.target.name){
  checkoutForm[event.target.name]=event.target.value;
  if(event.target.hasAttribute?.('aria-invalid')){
   event.target.removeAttribute('aria-invalid');
   const error=event.target.closest('.floating-field')?.querySelector('[data-error-for]');
   if(error)error.textContent='';
  }
 }
 if(event.target.matches('[data-menu-query]'))filterMenu();
 if(event.target.matches('[data-global-search]'))document.querySelector('[data-search-results]').innerHTML=globalResults(event.target.value);
 if(event.target.matches('input[name="extra"]'))productPrice();
});
document.addEventListener('change',event=>{
 if(event.target.matches('input[name="orderMode"]')){const f=document.querySelector('#checkout-details');if(f){const form=new FormData(f);checkoutForm={fullname:form.get('fullname')||'',phone:form.get('phone')||'',address:form.get('address')||'',notes:form.get('notes')||''};}checkoutMode=event.target.value;renderCheckout();}
 if(event.target.matches('input[name="paymentMethod"]')){checkoutMethod=event.target.value;renderCheckout();}
});
document.addEventListener('submit',event=>{
 if(event.target.id!=='checkout-details')return;
 event.preventDefault();
 const data=new FormData(event.target);
 const outcome=validateCheckoutDetails({fullname:data.get('fullname'),phone:data.get('phone'),address:data.get('address'),notes:data.get('notes')},checkoutMode);
 checkoutForm=outcome.values;
 if(!outcome.valid){applyCheckoutErrors(event.target,outcome.errors);return;}
 checkoutStep=2;renderCheckout();
});
document.querySelector('[data-overlay]').addEventListener('click',()=>setPanel('none'));
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'){
  setPanel('none');
  document.querySelector('.site-header')?.classList.remove('nav-open');
  document.querySelector('[data-toggle-menu]')?.setAttribute('aria-expanded','false');
 }
 if(event.key==='Tab'&&document.body.classList.contains('panel-open')){
  const dialog=document.querySelector('[data-cart-drawer].is-open, [data-search-modal].is-open');
  if(!dialog)return;
  const items=[...dialog.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled])')].filter(el=>el.getClientRects().length);
  if(!items.length)return;
  const first=items[0],last=items[items.length-1];
  if(event.shiftKey&&(document.activeElement===first||document.activeElement===dialog)){
   event.preventDefault();last.focus();
  }else if(!event.shiftKey&&(document.activeElement===last||document.activeElement===dialog)){
   event.preventDefault();first.focus();
  }
 }
});
if(page==='menu'){
 const q=new URLSearchParams(location.search),initial=q.get('category');
 if(initial&&CATEGORIES.some(([id])=>id===initial)){
  const button=document.querySelector(`.category-tab[data-category="${initial}"]`);if(button){document.querySelectorAll('.category-tab').forEach(n=>{n.classList.toggle('is-active',n===button);n.setAttribute('aria-pressed',String(n===button));});filterMenu();}
 }
}
if(page==='checkout')renderCheckout();
// Keep fixed navigation legible without covering the cinema hero.
const updateHeader=()=>document.querySelector('.site-header')?.classList.toggle('is-scrolled',window.scrollY>32);
window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
initMotion(page);
