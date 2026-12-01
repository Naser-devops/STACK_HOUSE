/**
 * Pinned scrub scene: prefers GSAP/ScrollTrigger, with a dependency-free native
 * sticky fallback. Core browsing must not silently lose scroll animation when
 * a CDN is blocked. Both drivers call exactly the same update(progress).
 */
export function driveScrollScene(section, stage, update, {gsap, ScrollTrigger, id, distance=2.8} = {}) {
  const clamp = n => Math.min(1, Math.max(0, n));
  if (gsap && ScrollTrigger) {
    let trigger;
    try {
      trigger = ScrollTrigger.create({
        id, trigger:section, start:'top top', end:()=>'+='+Math.max(1350,innerHeight*distance),
        pin:true, scrub:0.35, anticipatePin:1, invalidateOnRefresh:true,
        onUpdate:self=>update(clamp(self.progress)), onRefresh:self=>update(clamp(self.progress))
      });
      update(clamp(trigger.progress));
      return () => trigger.kill();
    } catch(error) { console.warn('[STACK HOUSE] ScrollTrigger unavailable; using sticky fallback.', error); }
  }
  section.classList.add('native-scroll-scene');
  section.style.setProperty('--scroll-extra', `${Math.max(1400, Math.round(innerHeight*distance))}px`);
  const onResize=()=>section.style.setProperty('--scroll-extra', `${Math.max(1400,Math.round(innerHeight*distance))}px`);
  let raf=0;
  const onScroll=()=>{
    if (raf) return;
    raf=requestAnimationFrame(()=>{
      raf=0;
      const box=section.getBoundingClientRect();
      const available=Math.max(1, section.offsetHeight - innerHeight);
      update(clamp(-box.top/available));
    });
  };
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onResize,{passive:true});
  window.addEventListener('resize',onScroll,{passive:true});
  onScroll();
  return ()=>{
    window.removeEventListener('scroll',onScroll);
    window.removeEventListener('resize',onScroll);
    window.removeEventListener('resize',onResize);
    if(raf)cancelAnimationFrame(raf);
  };
}
