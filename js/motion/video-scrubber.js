/**
 * STACK HOUSE V2 / VIDEO SCRUBBER
 * Independent of cart and checkout. A media.currentTime coordinator that
 * tracks a 0..1 target; seeked/loadedmetadata recover delayed browser seeks.
 * The encoder uses 12-frame GOP segments to improve seeking.
 * Not all browsers guarantee perfectly fluid MP4 seeking; never busy-loop.
 */
export function createVideoScrubber(video) {
  if (!video) return {seek(){},destroy(){}};
  video.muted = true;
  video.playsInline = true;
  video.pause();
  let duration = 0;
  let progress = 0;
  let destroyed = false;
  let raf = 0;
  let needs = true;
  const clamp = n => Math.min(1, Math.max(0, Number(n) || 0));
  const ready = () => {
    duration = video.duration;
    needs = true;
    request();
  };
  const request = () => {
    if (!destroyed && !raf) raf = requestAnimationFrame(pump);
  };
  const pump = () => {
    raf = 0;
    if (!Number.isFinite(duration) || duration <= 0 || destroyed || video.seeking) return;
    const next = Math.min(Math.max(progress * duration, 0), Math.max(0, duration - .034));
    if (needs && Math.abs(video.currentTime - next) > .028) {
      needs = false;
      try { video.currentTime = next; } catch { /* wait for metadata */ }
    }
  };
  const seeked = () => {
    needs = true;
    request();
  };
  video.addEventListener('loadedmetadata', ready);
  video.addEventListener('seeked', seeked);
  if (video.readyState >= 1) ready();
  else video.load();
  return {
    seek(next) {
      const n = clamp(next);
      if (Math.abs(n - progress) > .0004 || needs) {
        progress = n;
        needs = true;
        request();
      }
    },
    destroy() {
      destroyed = true;
      if (raf) cancelAnimationFrame(raf);
      video.removeEventListener('loadedmetadata', ready);
      video.removeEventListener('seeked', seeked);
    }
  };
}
