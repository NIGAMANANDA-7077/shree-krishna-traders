import React, { useEffect, useState } from 'react';
import './PageLoader.css';

const MINIMUM_VISIBLE_MS = 900;
const MAXIMUM_WAIT_MS = 1800;
const EXIT_DURATION_MS = 650;

export default function PageLoader() {
  const [phase, setPhase] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ? 'gone'
      : 'loading'
  ));

  useEffect(() => {
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const startedAt = performance.now();
    const timers = new Set();
    let disposed = false;
    let exitQueued = false;
    let ready = false;

    const clearTimers = () => {
      timers.forEach(clearTimeout);
      timers.clear();
    };
    const schedule = (callback, delay) => {
      const timer = setTimeout(() => {
        timers.delete(timer);
        if (!disposed) callback();
      }, delay);
      timers.add(timer);
    };
    const notifyReady = () => {
      if (ready || disposed) return;
      ready = true;
      window.dispatchEvent(new Event('skt:page-ready'));
    };
    const skipAnimation = () => {
      exitQueued = true;
      clearTimers();
      window.removeEventListener('load', finishLoading);
      setPhase('gone');
      notifyReady();
    };
    function finishLoading() {
      if (exitQueued || disposed) return;
      exitQueued = true;
      clearTimers();
      window.removeEventListener('load', finishLoading);
      const remaining = Math.max(0, MINIMUM_VISIBLE_MS - (performance.now() - startedAt));

      schedule(() => {
        setPhase('exit');
        notifyReady();
        schedule(() => setPhase('gone'), EXIT_DURATION_MS);
      }, remaining);
    }
    const onMotionChange = () => {
      if (motion?.matches) skipAnimation();
    };

    motion?.addEventListener('change', onMotionChange);
    if (motion?.matches) {
      skipAnimation();
    } else {
      window.addEventListener('load', finishLoading, { once: true });
      if (document.readyState === 'complete') {
        finishLoading();
      } else {
        // Third-party maps or images must never keep the introduction on screen.
        schedule(finishLoading, MAXIMUM_WAIT_MS);
      }
    }

    return () => {
      disposed = true;
      clearTimers();
      window.removeEventListener('load', finishLoading);
      motion?.removeEventListener('change', onMotionChange);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div
      className="page-loader"
      data-page-loader={phase}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      aria-hidden={phase === 'exit'}
    >
      <span className="sr-only">Loading Shree Krishna Traders</span>
      <div className="page-loader__grid" aria-hidden="true" />

      <div className="page-loader__content" aria-hidden="true">
        <div className="page-loader__emblem">
          <svg className="page-loader__outline" viewBox="0 0 120 120" fill="none">
            <path
              className="page-loader__outline-track"
              d="M30 8H90L112 30V90L90 112H30L8 90V30Z"
              pathLength="100"
            />
            <path
              className="page-loader__outline-trace"
              d="M30 8H90L112 30V90L90 112H30L8 90V30Z"
              pathLength="100"
            />
          </svg>
          <img
            src="/images/logo/skt-monogram-emblem.png"
            alt=""
            width="80"
            height="80"
            fetchpriority="high"
            className="page-loader__logo"
          />
        </div>

        <div className="page-loader__brand">
          <p className="page-loader__name">Shree Krishna</p>
          <p className="page-loader__trade">Traders</p>
        </div>

        <div className="page-loader__activity">
          <div className="page-loader__rail"><span /></div>
          <div className="page-loader__caption">
            <span>Loading</span>
            <span className="page-loader__dots"><i /><i /><i /></span>
          </div>
        </div>
      </div>
    </div>
  );
}
