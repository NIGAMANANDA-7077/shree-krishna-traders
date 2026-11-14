import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './HomeHeroMotion.css';

export default function HomeHero() {
  const imageClipId = `home-hero-${useId().replace(/:/g, '')}`;
  const heroRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const release = () => setReady(true);
    const loader = document.querySelector('[data-page-loader]');
    if (!loader || loader.dataset.pageLoader === 'exit' || loader.dataset.pageLoader === 'gone') {
      release();
      return;
    }

    window.addEventListener('skt:page-ready', release, { once: true });
    // Keep the hero accessible even if the loading curtain is interrupted.
    const fallback = window.setTimeout(release, 4200);
    return () => {
      window.removeEventListener('skt:page-ready', release);
      window.clearTimeout(fallback);
    };
  }, []);

  const discover = () => {
    heroRef.current?.nextElementSibling?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section ref={heroRef} className="industry-hero" aria-labelledby="home-hero-title" data-hero-ready={ready}>
      <div className="industry-hero__atmosphere" aria-hidden="true">
        <span className="industry-hero__orbit" />
        <span className="industry-hero__light" />
      </div>
      <svg className="industry-hero__corner" viewBox="0 0 80 190" aria-hidden="true">
        <path d="M0 0H45C83 24 85 50 72 82C57 121 27 160 0 190Z" fill="currentColor" />
      </svg>

      <div className="industry-hero__inner">
        <div className="industry-hero__copy">
          <h1 id="home-hero-title" className="industry-hero__title">
            <span className="industry-hero__title-line"><span className="industry-hero__line-text">Engineered to deliver</span></span>
            <strong className="industry-hero__title-line"><span className="industry-hero__line-text">Build to sustain</span></strong>
          </h1>
          <p className="industry-hero__description">
            Where we are for you everything
          </p>
          <Link to="/about" className="industry-hero__button">
            <span>Read more</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
          </Link>
        </div>
      </div>

      <div className="industry-hero__visual">
        <svg className="industry-hero__clip-defs" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id={imageClipId} clipPathUnits="objectBoundingBox">
              <path d="M.043.429C.069.246.148.087.288.026C.424-.035.487.019.576.091C.713.193.836.165 1 .222L1 .675C.938.883.802 1 .612 1C.409 1 .207.912.104.772C.026.665.01.54.043.429Z" />
            </clipPath>
          </defs>
        </svg>
        <div className="industry-hero__visual-enter">
          <div className="industry-hero__visual-motion">
            <svg className="industry-hero__image-backing" viewBox="0 0 1100 860" preserveAspectRatio="none" aria-hidden="true">
              <path d="M49 257C115 131 287 17 445 13C590-3 629 94 771 129C874 155 997 139 1100 179L1100 600C1080 743 1018 820 846 888C653 960 395 894 227 812C70 735-13 640 2 482C9 401 17 327 49 257Z" fill="currentColor" />
            </svg>
            <div className="industry-hero__image" style={{ clipPath: `url(#${imageClipId})` }}>
              <img
                src="/images/products/welding-cutting.jpg"
                alt="Welder working on a steel beam with industrial welding equipment and bright sparks"
                width="1200"
                height="896"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>

      <button type="button" className="industry-hero__scroll-cue" onClick={discover} aria-label="Scroll to the next section">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6" /></svg>
      </button>
    </section>
  );
}
