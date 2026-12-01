/**
 * STACK HOUSE LOCATIONS — exterior-to-interior walkthrough (scroll driven).
 * p=0..0.47: entrance clip; p=.47..55: intentional dark chapter bridge;
 * p=.55..90: interior clip; p=.90..1: final text and CTA reveal.
 * We deliberately do NOT claim the 2 AI clips are a seamless camera shot.
 * Mobile uses real extracted keyframes to avoid fragile MP4 seeking on touch.
 */
import { createVideoScrubber } from './video-scrubber.js';
import { driveScrollScene } from './scroll-driver.js';
const clamp = n => Math.max(0, Math.min(1, n));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const imageFrames = [
  {p:0,src:'assets/images/storyboard/entrance-0.jpg'},
  {p:.12,src:'assets/images/storyboard/entrance-2_5.jpg'},
  {p:.24,src:'assets/images/storyboard/entrance-5.jpg'},
  {p:.37,src:'assets/images/storyboard/entrance-8.jpg'},
  {p:.47,src:'assets/images/storyboard/entrance-10.jpg'},
  {p:.56,src:'assets/images/storyboard/interior-0.jpg'},
  {p:.65,src:'assets/images/storyboard/interior-1_8.jpg'},
  {p:.74,src:'assets/images/storyboard/interior-3_7.jpg'},
  {p:.84,src:'assets/images/storyboard/interior-5_5.jpg'},
  {p:.92,src:'assets/images/storyboard/interior-7.jpg'}
];
export function initWalkthrough(gsap, ScrollTrigger) {
  const section = document.querySelector('[data-walkthrough]');
  if (!section) return;
  const stage = section.querySelector('[data-walk-stage]');
  const entranceVideo = section.querySelector('[data-walk-video="entrance"]');
  const interiorVideo = section.querySelector('[data-walk-video="interior"]');
  const image = section.querySelector('[data-walk-mobile-image]');
  const chapter = section.querySelector('[data-walk-chapter]');
  const interlude = section.querySelector('[data-walk-transition]');
  const title = section.querySelector('[data-walk-title]');
  const progressBar = section.querySelector('[data-walk-progress]');
  const touch = matchMedia('(pointer:coarse), (max-width: 670px)').matches;
  const entrance = touch ? null : createVideoScrubber(entranceVideo);
  const interior = touch ? null : createVideoScrubber(interiorVideo);
  let activeImage = -1;
  if (touch) {
    section.classList.add('is-image-mode');
    const preload = [];
    imageFrames.forEach(frame => {
      const img = new Image(); img.decoding = 'async'; img.src = frame.src; preload.push(img);
    });
  }
  const setProgress = p => {
    const x = clamp(p);
    if (entrance && interior) {
      entrance.seek(clamp(x / .48));
      interior.seek(clamp((x - .54) / .37));
      entranceVideo.style.opacity = String(1 - smooth(.465, .50, x));
      interiorVideo.style.opacity = String(smooth(.54, .575, x));
    } else if (image) {
      let next = 0;
      for (let i = 0; i < imageFrames.length; i++) if (x >= imageFrames[i].p) next = i;
      if (next !== activeImage) {
        activeImage = next;
        image.src = imageFrames[next].src;
      }
    }
    // Opaque title bridge hides an unavoidable discontinuity between the AI clips.
    const fadeIn = smooth(.466, .502, x);
    const fadeOut = 1 - smooth(.516, .561, x);
    interlude.style.opacity = String(Math.min(fadeIn, fadeOut));
    chapter.style.opacity = String(1 - smooth(.38, .48, x));
    if (x >= .565 && x < .89) {
      chapter.querySelector('p').textContent = 'THE HEART OF THE HOUSE';
      chapter.querySelector('.eyebrow').textContent = 'THE EXPERIENCE • 02';
      chapter.style.opacity = String(smooth(.56, .60, x) * (1 - smooth(.85, .9, x)));
    } else if (x < .38) {
      chapter.querySelector('p').textContent = 'FROM THE STREET';
      chapter.querySelector('.eyebrow').textContent = 'THE EXPERIENCE • 01';
    }
    const finalOpacity = smooth(.89, .985, x);
    title.style.opacity = String(finalOpacity);
    title.style.transform = `translateY(${(1 - finalOpacity) * 24}px)`;
    title.classList.toggle('is-visible',x > .94);
    title.setAttribute('aria-hidden', String(x < .90));
    if (progressBar) progressBar.style.transform = `scaleX(${x})`;
  };
  setProgress(0);
  const cleanup = driveScrollScene(section, stage, setProgress, {
    gsap, ScrollTrigger, id:'stack-restaurant-walkthrough', distance:touch?2.5:4.0
  });
  addEventListener('pagehide', () => { cleanup(); entrance?.destroy(); interior?.destroy(); }, { once:true });
}
