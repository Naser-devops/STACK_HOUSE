/** V2 motion direction: cinematic but restrained, transform + opacity only. */
export function initSceneReveals(gsap, ScrollTrigger) {
  const targets = gsap.utils.toArray('[data-reveal]:not(.product-card)');
  targets.forEach((el, i) => {
    gsap.fromTo(el, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, duration: .9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 89%', once: true }
    });
  });

  // The introductory film is the full-screen hero. The manifesto is the
  // follow-up editorial chapter; its reveal is handled by [data-reveal].
  const storyVideo = document.querySelector('.story-strip__video');
  if (storyVideo) {
    gsap.fromTo(storyVideo, { scale: 1.07 }, {
      scale: 1, ease: 'none',
      scrollTrigger: { trigger: '.story-strip', start: 'top bottom', end: 'bottom top', scrub: true }
    });
  }
  // Card entrance in coherent groups: commerce event handlers remain in app.js.
  gsap.utils.toArray('.section--signature .product-card').forEach((card,i)=>{
    gsap.fromTo(card,{autoAlpha:0,y:34},{autoAlpha:1,y:0,duration:.8,delay:i*.09,ease:'power3.out',
      scrollTrigger:{trigger:card,start:'top 94%',once:true}});
  });
  const storyPanels = document.querySelectorAll('.editorial-grid img,.cinema-media');
  storyPanels.forEach(el => gsap.fromTo(el, { y: 25, scale: 1.015 }, {
    y: 0, scale: 1, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom center', scrub: .7 }
  }));
}
