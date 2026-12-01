/**
 * STACK HOUSE V2 / MOTION ORCHESTRATOR
 * Deliberate separation: import GSAP visual effects only here.
 * Cart, pricing, search and checkout live independently in app.js + cart.js.
 * Future Claude improvements should modify js/motion/* and css/v2.css first.
 */
import { initSceneReveals } from './motion/scene-reveals.js';
import { initWalkthrough } from './motion/walkthrough.js';
import { initAssembly } from './motion/assembly.js';
import { initCinematicIntro } from './motion/cinematic-intro.js';
let gsapInstance = null;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export function initMotion(page) {
  const gsap=window.gsap;
  const ScrollTrigger=window.ScrollTrigger;
  if (reduced()) {
    if(page==='home') initCinematicIntro(null,null,{reduced:true});
    document.documentElement.classList.add('motion-reduced');
    const walk=document.querySelector('[data-walkthrough]');
    if(walk){
      walk.classList.add('is-image-mode','is-static-mode');
      const img=walk.querySelector('[data-walk-mobile-image]');
      if(img)img.src='assets/images/location-finale.jpg';
      const title=walk.querySelector('[data-walk-title]');
      if(title){title.style.opacity='1';title.style.transform='none';title.classList.add('is-visible');title.setAttribute('aria-hidden','false');}
    }
    return;
  }
  if(!gsap||!ScrollTrigger){
    document.documentElement.classList.add('motion-native');
    if(page==='home')initCinematicIntro(null,null);
    // Native IntersectionObserver animates editorial reveals; scroll-scrubbers
    // below continue to work without externally hosted libraries.
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
        if(e.isIntersecting){ e.target.classList.add('is-revealed');observer.unobserve(e.target); }
      }),{threshold:.09,rootMargin:'0px 0px -35px 0px'});
      document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
    }
  }else{
    gsap.registerPlugin(ScrollTrigger);
    gsapInstance=gsap;
    // Register the first pinned scene before below-the-fold ScrollTriggers.
    if(page==='home')initCinematicIntro(gsap,ScrollTrigger);
    initSceneReveals(gsap,ScrollTrigger);
    document.fonts?.ready?.then(()=>ScrollTrigger.refresh());
    window.addEventListener('load',()=>ScrollTrigger.refresh(),{once:true});
  }
  // Explicitly preserve the original, lower-page Burger Assembly as requested.
  // It has an independent ID, pinned scroll distance and scrub timeline.
  if(page==='home')initAssembly(gsap,ScrollTrigger);
  if(page==='locations')initWalkthrough(gsap,ScrollTrigger);
}
export function animateCartButton(el){
 if(!el || reduced())return;
 const cart=document.querySelector('[data-open-cart]');
 const a=el.getBoundingClientRect?.(),b=cart?.getBoundingClientRect?.();
 if(gsapInstance)gsapInstance.fromTo(el,{scale:.92},{scale:1,duration:.42,ease:'back.out(2)'});
 if(!a||!b||!document.body)return;
 const spark=document.createElement('span');
 spark.className='cart-fly-spark';spark.setAttribute('aria-hidden','true');
 spark.style.left=`${a.left+a.width/2}px`;spark.style.top=`${a.top+a.height/2}px`;
 document.body.appendChild(spark);
 const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
 const animation=spark.animate?.([
  {transform:'translate(-50%,-50%) scale(.65)',opacity:1,offset:0},
  {transform:`translate(calc(-50% + ${dx*.35}px), calc(-50% + ${dy*.25-50}px)) scale(1.2)`,opacity:1,offset:.45},
  {transform:`translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.25)`,opacity:0,offset:1}
 ],{duration:660,easing:'cubic-bezier(.25,.8,.2,1)',fill:'forwards'});
 if(animation)animation.onfinish=()=>spark.remove();else spark.remove();
}
