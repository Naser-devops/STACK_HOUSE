/**
 * STACK HOUSE / THE FIRE-TO-STACK INTRO
 * The ten-second film is a narrative controlled by scroll, NEVER autoplay.
 * This module has no imports from catalog/cart/checkout and does not touch
 * the post-intro manifesto, Locations, or storefront commerce code.
 *
 * Desktop: seekable MP4 (short-GOP, muted/paused).
 * Touch/mobile or video decode failure: lightweight WebP scroll sequence.
 * GSAP ScrollTrigger pin when available; independent native sticky fallback.
 * Reduced-motion: static final frame + links, with no mandatory scroll journey.
 */
import {createVideoScrubber} from './video-scrubber.js';
import {driveScrollScene} from './scroll-driver.js';

const CHAPTER_BREAKS = [0, 0.17, 0.39, 0.60, 0.84];
const FRAME_COUNT = 80;
const clamp = value => Math.max(0, Math.min(1, Number(value) || 0));
const frameUrl = index => `assets/images/grill-intro-frames/frame-${String(index).padStart(3,'0')}.webp`;
const prefersFrames = () => matchMedia('(pointer:coarse), (max-width: 700px)').matches;

function makeFramePlayer(img) {
  const cached = new Map();
  let current = -1, requested = 0, disposed = false;
  const load = index => {
    if (index < 0 || index >= FRAME_COUNT || cached.has(index)) return;
    const image = new Image();
    cached.set(index, image);
    image.decoding = 'async';
    image.onload = () => {
      if (!disposed && index === requested) img.src = image.src;
    };
    image.onerror = () => cached.delete(index);
    image.src = frameUrl(index);
  };
  const seek = progress => {
    const index = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(clamp(progress) * (FRAME_COUNT - 1))));
    requested = index;
    if (index !== current) {
      current = index;
      const frame = cached.get(index);
      if (frame?.complete && frame.naturalWidth) img.src = frame.src;
    }
    // Decode neighboring frames opportunistically instead of downloading all 80
    // frames at once. This prevents large data spikes on mobile networks.
    for (const neighbor of [index,index+1,index+2,index-1,index-2]) load(neighbor);
  };
  return {seek,destroy(){disposed=true;cached.clear();}};
}

/** Locate the real V3 hero, accounting for either a native or GSAP pin. */
function skipToOriginalHero(event) {
  event.preventDefault();
  const hero = document.getElementById('home-hero');
  if (!hero) return;
  const headerH = document.querySelector('.site-header')?.offsetHeight || 0;
  const target = window.scrollY + hero.getBoundingClientRect().top - headerH;
  window.scrollTo({top:Math.max(0,target),behavior:'instant'});
  // Preserve a real navigation target and support keyboard visitors.
  history.replaceState(null,'','#home-hero');
  const heading = hero.querySelector('h1');
  if (heading) {heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
}

export function initCinematicIntro(gsap,ScrollTrigger,{reduced=false}={}) {
  const section=document.querySelector('[data-cinematic-intro]');
  const video=section?.querySelector('[data-intro-video]');
  if(!section||!video) return;
  const frame=section.querySelector('[data-intro-frame]');
  const chapters=[...section.querySelectorAll('[data-intro-chapter]')];
  const finalChapter=chapters.at(-1);
  const progressLabel=section.querySelector('[data-intro-progress]');
  const progressBar=section.querySelector('[data-intro-progress-bar]');
  const controls=[...section.querySelectorAll('[data-skip-intro],[data-intro-continue]')];
  controls.forEach(link=>link.addEventListener('click',skipToOriginalHero));
  let lastChapter=-1;
  function paint(progress) {
    const p=clamp(progress);
    const active=CHAPTER_BREAKS.reduce((acc,threshold,index)=>(p>=threshold?index:acc),0);
    if(active!==lastChapter){
      lastChapter=active;
      chapters.forEach((chapter,index)=>{
        const selected=index===active;
        chapter.classList.toggle('is-active',selected);
        chapter.setAttribute('aria-hidden',String(!selected));
        if(index===chapters.length-1) chapter.inert=!selected;
      });
      section.dataset.introStage=String(active);
    }
    progressLabel.textContent=String(Math.round(p*100)).padStart(2,'0')+'%';
    progressBar.style.transform=`scaleX(${p})`;
    section.style.setProperty('--intro-scene-progress',p.toFixed(4));
    // The final 5% dissolves into the next dark editorial chapter; no hard seam.
    section.style.setProperty('--intro-outro', String(Math.max(0,Math.min(1,(p-.95)/.05)).toFixed(4)));
    section.classList.toggle('is-intro-complete',p>.84);
  }

  if(reduced){
    section.classList.add('is-intro-static');
    frame.src='assets/images/grill-intro-final.jpg';
    section.classList.add('is-frame-mode');
    paint(1);
    video.preload='none';
    return;
  }

  let player;
  const shouldUseFrames=prefersFrames();
  if(shouldUseFrames){
    section.classList.add('is-frame-mode');
    video.preload='none';
    player=makeFramePlayer(frame);
  }else{
    video.muted=true;
    video.playsInline=true;
    video.pause();
    player=createVideoScrubber(video);
    const handleError=()=>{
      if(section.classList.contains('is-frame-mode'))return;
      player.destroy();
      section.classList.add('is-frame-mode');
      player=makeFramePlayer(frame);
      player.seek(Number(section.dataset.progress)||0);
    };
    video.addEventListener('error',handleError);
    video.querySelector('source')?.addEventListener('error',handleError);
  }
  function update(progress){
    const p=clamp(progress);
    section.dataset.progress=String(p);
    player.seek(p);
    paint(p);
  }
  paint(0);
  update(0);
  const destroyDriver=driveScrollScene(section,section.querySelector('.cinematic-intro__stage'),update,
    {gsap,ScrollTrigger,id:'stack-house-cinematic-opening',distance:4.4});
  window.addEventListener('pagehide',()=>{destroyDriver();player.destroy();},{once:true});
}
