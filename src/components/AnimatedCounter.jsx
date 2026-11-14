import React, { useEffect, useRef } from 'react';

export default function AnimatedCounter({ target, suffix = '', prefix = '', duration = 1500 }) {
  const ref = useRef(null);
  const end = parseInt(target, 10) || 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let observer;
    let frame = null;
    let cancelled = false;
    let started = false;
    const show = value => { el.textContent = `${prefix}${value}${suffix}`; };
    const finish = () => {
      started = true;
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      observer?.disconnect();
      show(end);
    };
    const onMotionChange = () => {
      if (motion.matches) finish();
    };
    motion?.addEventListener('change', onMotionChange);

    const start = () => {
      if (started || cancelled) return;
      started = true;
      observer?.disconnect();
      const t0 = performance.now();
      const tick = now => {
        if (cancelled) return;
        const progress = Math.min((now - t0) / duration, 1);
        show(Math.floor((1 - Math.pow(1 - progress, 4)) * end));
        if (progress < 1) frame = requestAnimationFrame(tick);
        else frame = null;
      };
      frame = requestAnimationFrame(tick);
    };

    if (motion?.matches || duration <= 0 || !('IntersectionObserver' in window)) {
      finish();
    } else {
      show(0);
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) start();
      }, { threshold: 0.4 });
      observer.observe(el);
    }
    return () => {
      cancelled = true;
      if (frame !== null) cancelAnimationFrame(frame);
      observer?.disconnect();
      motion?.removeEventListener('change', onMotionChange);
    };
  }, [end, duration, prefix, suffix]);

  return (
    <span className="tabular-nums">
      <span ref={ref} aria-hidden="true">{prefix}0{suffix}</span>
      <span className="sr-only">{prefix}{end}{suffix}</span>
    </span>
  );
}
