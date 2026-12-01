/** BURGER SCROLL JOURNEY: original full-frame food video retained.
 * A vignette softens only the outer perimeter; no segmentation, crop or altered
 * ingredient geometry. Motion stays isolated from commerce and LocalStorage.
 */
import {createVideoScrubber} from './video-scrubber.js';
import {driveScrollScene} from './scroll-driver.js';
export function initAssembly(gsap, ScrollTrigger) {
  const section=document.querySelector('[data-assembly-stage]');
  const video=section?.querySelector('[data-assembly-video]');
  if(!section||!video)return;
  const image=section.querySelector('[data-assembly-image]');
  const useFrames=matchMedia('(pointer:coarse), (max-width:670px)').matches;
  if(useFrames)section.classList.add('is-frame-mode');
  const media=useFrames?{seek(){},destroy(){}}:createVideoScrubber(video);
  let lastFrame=-1;
  const label=section.querySelector('[data-scroll-progress]');
  const bar=section.querySelector('[data-assembly-bar]');
  const steps=[...section.querySelectorAll('[data-assembly-step]')];
  let chapter=-1;
  function update(progress){
    const p=Math.max(0,Math.min(1,progress));
    media.seek(p);
    if(useFrames && image){
      const index=Math.min(20,Math.max(0,Math.round(p*20)));
      if(index!==lastFrame){lastFrame=index;image.src=`assets/images/assembly-frames/frame-${String(index).padStart(2,'0')}.jpg`;}
    }
    if(label)label.textContent=`${String(Math.round(p*100)).padStart(2,'0')}%`;
    if(bar)bar.style.transform=`scaleX(${p})`;
    const current=Math.min(4,Math.floor(p*5));
    if(current!==chapter){
      chapter=current;
      steps.forEach((step,i)=>{
        step.classList.toggle('is-active',i===current);
        if(i===current)step.setAttribute('aria-current','step');
        else step.removeAttribute('aria-current');
      });
    }
  }
  update(0);
  const destroyDriver=driveScrollScene(section,section.querySelector('.assembly-section__inner'),update,
    {gsap,ScrollTrigger,id:'stack-burger-assembly',distance:3.2});
  window.addEventListener('pagehide',()=>{destroyDriver();media.destroy();},{once:true});
}
