import { useEffect, useRef, useState } from 'react';

/**
 * Returns [ref, isVisible].
 * Apply ref to any element; isVisible becomes true when it enters viewport.
 */
export function useInView(options = {}) {
  const ref  = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let observer;
    let revealed = false;
    const observe = () => {
      observer?.disconnect();
      if (motion?.matches || !('IntersectionObserver' in window)) {
        setVisible(true);
        return;
      }
      if (revealed && options.once !== false) return;
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          revealed = true;
          if (options.once !== false) observer.unobserve(el);
        } else if (options.once === false) {
          setVisible(false);
        }
      }, {
        threshold: options.threshold ?? 0.12,
        rootMargin: options.rootMargin ?? '0px 0px -40px 0px',
      });
      observer.observe(el);
    };
    observe();
    motion?.addEventListener('change', observe);
    return () => {
      observer?.disconnect();
      motion?.removeEventListener('change', observe);
    };
  }, [options.once, options.threshold, options.rootMargin]);

  return [ref, visible];
}
