import { useEffect, useRef } from 'react';

const revealSelector = '.reveal, .reveal-left, .reveal-right, .reveal-scale, [data-motion-reveal]';
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function useHomeMotion() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let dispose = () => {};

    const setup = () => {
      dispose();
      const reduced = preference.matches;
      root.dataset.motionReduced = String(reduced);
      const candidates = [...root.querySelectorAll(revealSelector)];
      const targets = candidates.filter(element => {
        if (element.hasAttribute('data-motion-reveal')) return true;
        const parent = element.parentElement?.closest(revealSelector);
        return !parent || !root.contains(parent);
      });
      const sections = [...root.querySelectorAll(':scope > section')];
      const hero = root.querySelector('.industry-hero');
      const images = [...root.querySelectorAll('[data-motion-parallax]')];
      const initialRects = targets.map(element => element.getBoundingClientRect());
      const viewportHeight = window.innerHeight;

      targets.forEach((element, index) => {
        if (!element.dataset.motionReveal) {
          element.dataset.motionReveal = element.classList.contains('reveal-left') ? 'left'
            : element.classList.contains('reveal-right') ? 'right'
            : element.classList.contains('reveal-scale') ? 'scale' : 'rise';
        }
        const rect = initialRects[index];
        // Content already on screen (including browser back navigation) stays readable.
        if (reduced || (rect.top < viewportHeight * 0.92 && rect.bottom > 0)) {
          element.dataset.motionVisible = 'true';
        }
      });

      if (reduced || !('IntersectionObserver' in window)) {
        targets.forEach(element => { element.dataset.motionVisible = 'true'; });
        hero?.style.removeProperty('--hero-scroll');
        images.forEach(image => image.style.removeProperty('--image-y'));
        root.dataset.motionReady = 'true';
        dispose = () => {};
        return;
      }

      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.motionVisible = 'true';
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -7% 0px' });
      targets.forEach(element => {
        if (element.dataset.motionVisible !== 'true') revealObserver.observe(element);
      });

      const activeImages = new Set();
      let heroActive = true;
      let scrollFrame = 0;
      let pointerFrame = 0;
      let pointerSample = null;
      let activePointerTarget = null;

      const paintScroll = () => {
        scrollFrame = 0;
        const height = window.innerHeight;
        const range = document.documentElement.scrollHeight - height;
        const progress = range > 0 ? clamp(window.scrollY / range, 0, 1) : 0;
        // Read every visible image first, then apply transforms together.
        const imageUpdates = [...activeImages].map(image => {
          const rect = image.parentElement.getBoundingClientRect();
          const position = clamp((height / 2 - rect.top - rect.height / 2) / height, -1, 1);
          // Keep movement within the image's scaled overscan, including short screens.
          const distance = Math.min(Number(image.dataset.motionParallax) || 24, rect.height * 0.055);
          return [image, position * distance];
        });
        const heroRect = heroActive && hero ? hero.getBoundingClientRect() : null;
        root.style.setProperty('--home-scroll-progress', progress.toFixed(4));
        if (heroRect) hero.style.setProperty('--hero-scroll', clamp(-heroRect.top / heroRect.height, 0, 1).toFixed(4));
        imageUpdates.forEach(([image, y]) => image.style.setProperty('--image-y', `${y.toFixed(2)}px`));
      };
      const scheduleScroll = () => {
        if (!scrollFrame) scrollFrame = requestAnimationFrame(paintScroll);
      };
      const visibilityObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const element = entry.target;
          if (element === hero) heroActive = entry.isIntersecting;
          if (element.hasAttribute('data-motion-parallax')) {
            if (entry.isIntersecting) activeImages.add(element);
            else activeImages.delete(element);
          } else {
            element.dataset.sectionActive = String(entry.isIntersecting);
            if (entry.isIntersecting) element.dataset.sectionSeen = 'true';
          }
        });
        scheduleScroll();
      }, { rootMargin: '80px 0px', threshold: 0 });
      [...sections, ...images].forEach(element => visibilityObserver.observe(element));

      const resetPointer = () => {
        if (!activePointerTarget) return;
        ['--tilt-x', '--tilt-y', '--magnet-x', '--magnet-y'].forEach(name => activePointerTarget.style.removeProperty(name));
        activePointerTarget = null;
      };
      const paintPointer = () => {
        pointerFrame = 0;
        if (!pointerSample || !finePointer.matches) return;
        const { target, x, y } = pointerSample;
        const rect = target.getBoundingClientRect();
        const relativeX = clamp((x - rect.left) / rect.width, 0, 1);
        const relativeY = clamp((y - rect.top) / rect.height, 0, 1);
        if (activePointerTarget !== target) resetPointer();
        activePointerTarget = target;
        if (target.hasAttribute('data-motion-tilt')) {
          target.style.setProperty('--tilt-x', `${((0.5 - relativeY) * 5).toFixed(2)}deg`);
          target.style.setProperty('--tilt-y', `${((relativeX - 0.5) * 7).toFixed(2)}deg`);
          target.style.setProperty('--glow-x', `${(relativeX * 100).toFixed(1)}%`);
          target.style.setProperty('--glow-y', `${(relativeY * 100).toFixed(1)}%`);
        } else {
          target.style.setProperty('--magnet-x', `${((relativeX - 0.5) * 8).toFixed(2)}px`);
          target.style.setProperty('--magnet-y', `${((relativeY - 0.5) * 6).toFixed(2)}px`);
        }
      };
      const onPointerMove = event => {
        if (event.pointerType !== 'mouse' || !finePointer.matches) return;
        const target = event.target.closest('[data-motion-tilt], [data-motion-magnetic]');
        if (!target || !root.contains(target)) {
          pointerSample = null;
          resetPointer();
          return;
        }
        pointerSample = { target, x: event.clientX, y: event.clientY };
        if (!pointerFrame) pointerFrame = requestAnimationFrame(paintPointer);
      };
      const onPointerLeave = () => { pointerSample = null; resetPointer(); };

      root.dataset.motionReady = 'true';
      window.addEventListener('scroll', scheduleScroll, { passive: true });
      window.addEventListener('resize', scheduleScroll, { passive: true });
      root.addEventListener('pointermove', onPointerMove, { passive: true });
      root.addEventListener('pointerleave', onPointerLeave);
      scheduleScroll();

      dispose = () => {
        revealObserver.disconnect();
        visibilityObserver.disconnect();
        window.removeEventListener('scroll', scheduleScroll);
        window.removeEventListener('resize', scheduleScroll);
        root.removeEventListener('pointermove', onPointerMove);
        root.removeEventListener('pointerleave', onPointerLeave);
        cancelAnimationFrame(scrollFrame);
        cancelAnimationFrame(pointerFrame);
        resetPointer();
      };
    };

    setup();
    preference.addEventListener('change', setup);
    return () => {
      dispose();
      preference.removeEventListener('change', setup);
      delete root.dataset.motionReady;
    };
  }, []);

  return ref;
}
