import { useEffect } from 'react';

/**
 * Scroll-driven video scrubbing for the hero.
 *
 * How it works
 * ------------
 * - The hero section is tall (300vh) and its inner viewport is `position: sticky`,
 *   so the video stays pinned while the user scrolls through the section.
 * - A passive scroll listener only records the *target* progress. It never touches
 *   the video element, so a flood of scroll events costs almost nothing.
 * - A single requestAnimationFrame loop eases the rendered progress towards the
 *   target (exponential smoothing) and writes `video.currentTime` at most once per
 *   rendered frame, and only when the new time differs by at least one video frame.
 * - The video is never played: it stays paused and we only scrub its timeline, so
 *   scrolling down moves forward, scrolling up moves backward, and stopping leaves
 *   the exact frame on screen.
 * - The hero copy fades out over the first part of the scroll via direct style
 *   writes on a ref (no React state, no re-renders).
 *
 * Encoding notes (why the source files are re-encoded)
 * ----------------------------------------------------
 * Seeking a paused video is fast only when the browser can land on a nearby
 * keyframe and decode a few frames from there. The supplied master had sparse
 * keyframes and a high bitrate, which causes visible stalls while scrubbing.
 * `public/videos/hero-scrub.mp4` (1080p) and `hero-scrub-mobile.mp4` (720p) are
 * H.264 / yuv420p, 30fps, audio stripped, with a keyframe every 6 frames
 * (`-g 6 -keyint_min 6 -sc_threshold 0`), CRF 23/26 and `+faststart`, which keeps
 * random seeking cheap while staying visually high quality. Re-encode the same
 * way if the source clip changes.
 */

const SMOOTHING = 0.22; // easing per frame — high enough to feel directly attached
const MIN_TIME_STEP = 1 / 30; // one source frame at 30fps: skip smaller seeks
const TEXT_HOLD = 0.08; // hero copy stays fully visible for the first 8%
const TEXT_FADE_END = 0.45; // ...and is gone after 45% of the scroll distance

export default function useScrollScrub({ sectionRef, videoRef, contentRef, enabled }) {
  useEffect(() => {
    if (!enabled) return undefined;

    const section = sectionRef.current;
    const video = videoRef.current;
    const content = contentRef.current;
    if (!section || !video || !content) return undefined;

    const duration = video.duration;
    if (!Number.isFinite(duration) || duration <= 0) return undefined;

    let target = 0; // progress the scroll position asks for
    let current = 0; // progress actually rendered
    let lastSeek = -1;
    let frame = null;
    let sectionTop = 0;
    let scrollRange = 1;

    const measure = () => {
      sectionTop = section.getBoundingClientRect().top + window.scrollY;
      scrollRange = Math.max(1, section.offsetHeight - window.innerHeight);
    };

    const readProgress = () =>
      Math.min(1, Math.max(0, (window.scrollY - sectionTop) / scrollRange));

    const paint = () => {
      const time = current * duration;
      if (Math.abs(time - lastSeek) >= MIN_TIME_STEP) {
        video.currentTime = time;
        lastSeek = time;
      }

      const fade = Math.min(
        1,
        Math.max(0, 1 - (current - TEXT_HOLD) / (TEXT_FADE_END - TEXT_HOLD))
      );
      content.style.opacity = fade.toFixed(3);
      content.style.transform = `translate3d(0, ${(-current * 56).toFixed(1)}px, 0)`;
      content.style.pointerEvents = fade < 0.15 ? 'none' : '';
    };

    const tick = () => {
      frame = null;
      const diff = target - current;

      if (Math.abs(diff) > 0.0005) {
        current += diff * SMOOTHING;
        frame = requestAnimationFrame(tick);
      } else {
        current = target;
      }

      paint();
    };

    const kick = () => {
      if (frame === null) frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const next = readProgress();
      if (next === target) return;
      target = next;
      kick();
    };

    const onResize = () => {
      measure();
      target = readProgress();
      current = target;
      paint();
    };

    measure();
    target = readProgress();
    current = target;
    paint();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    window.addEventListener('load', onResize);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      window.removeEventListener('load', onResize);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [enabled, sectionRef, videoRef, contentRef]);
}
