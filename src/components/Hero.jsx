import { useEffect, useRef, useState } from 'react';
import useScrollScrub from '../hooks/useScrollScrub.js';

const DESKTOP_VIDEO = '/videos/hero-scrub.mp4';
const MOBILE_VIDEO = '/videos/hero-scrub-mobile.mp4';
const POSTER_IMAGE = '/images/hero.jpg';

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const contentRef = useRef(null);

  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [videoSrc] = useState(() =>
    window.matchMedia('(max-width: 860px)').matches ? MOBILE_VIDEO : DESKTOP_VIDEO
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setReduced(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // Reduced motion or a video failure falls back to the static hero image.
  const scrollDriven = !reduced && !failed;

  useScrollScrub({
    sectionRef,
    videoRef,
    contentRef,
    enabled: scrollDriven && ready,
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`hero-scroll${scrollDriven ? '' : ' hero-scroll--static'}`}
      aria-labelledby="hero-title"
    >
      <div className="hero-sticky">
        <img
          className="hero-poster"
          src={POSTER_IMAGE}
          alt="Barber trimming a client’s beard with scissors"
          fetchpriority="high"
          decoding="async"
        />

        {scrollDriven && (
          <video
            ref={videoRef}
            className={`hero-media${ready ? ' is-ready' : ''}`}
            src={videoSrc}
            preload="auto"
            muted
            playsInline
            disablePictureInPicture
            aria-hidden="true"
            tabIndex={-1}
            onLoadedData={() => setReady(true)}
            onCanPlay={() => setReady(true)}
            onError={() => setFailed(true)}
          />
        )}

        <div className="hero-overlay" aria-hidden="true" />

        <div className="container hero-content" ref={contentRef}>
          <h1 id="hero-title" className="hero-title">
            Real men go to
            <br />
            real barbers
          </h1>
          <p className="hero-text">
            Precision cuts. Classic styles. Modern grooming. Experience professional
            barbering tailored to you.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#services">
              Pricing
            </a>
            <a className="btn btn-outline" href="#contact">
              Contact
            </a>
          </div>
        </div>

        {scrollDriven && !ready && <div className="hero-loading" aria-hidden="true" />}
      </div>
    </section>
  );
}
