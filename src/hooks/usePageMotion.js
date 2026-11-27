import { useLayoutEffect, useRef } from 'react';

const reveals = '[data-page-reveal], .reveal, .reveal-left, .reveal-right, .reveal-scale';
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function usePageMotion(motionKey, pathname) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)');
    let dispose = () => {};

    const setup = () => {
      dispose();
      let disposed = false;
      let active = false;
      let scrollFrame = 0;
      let pointerFrame = 0;
      let enrollFrame = 0;
      let fallback = 0;
      let pointerSample = null;
      let pointerTarget = null;
      const enrolled = new Set();
      const sectionSet = new Set();
      const imageSet = new Set();
      const activeImages = new Set();
      const pending = new Set();
      const reduced = Boolean(preference?.matches);
      const supported = !reduced && typeof IntersectionObserver !== 'undefined';
      root.dataset.pageReduced = String(reduced);

      const show = element => {
        if (disposed || !root.contains(element)) return;
        element.dataset.pageShown = 'true';
        revealObserver?.unobserve(element);
      };
      const revealObserver = supported ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          if (active) show(entry.target);
          else pending.add(entry.target);
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -5% 0px' }) : null;

      const visibilityObserver = supported ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const element = entry.target;
          if (element.hasAttribute('data-page-parallax')) {
            if (entry.isIntersecting) activeImages.add(element);
            else activeImages.delete(element);
          } else if (entry.isIntersecting) {
            element.dataset.pageSeen = 'true';
            visibilityObserver.unobserve(element);
          }
        });
        scheduleScroll();
      }, { threshold: 0, rootMargin: '80px 0px' }) : null;

      function paintScroll() {
        scrollFrame = 0;
        if (disposed || !active) return;
        const updates = [...activeImages].filter(image => root.contains(image)).map(image => {
          const rect = image.parentElement.getBoundingClientRect();
          const position = clamp((window.innerHeight / 2 - rect.top - rect.height / 2) / window.innerHeight, -1, 1);
          const distance = Math.min(Number(image.dataset.pageParallax) || 18, rect.height * 0.045);
          return [image, position * distance];
        });
        updates.forEach(([image, distance]) => image.style.setProperty('--page-image-y', `${distance.toFixed(2)}px`));
      }
      function scheduleScroll() {
        if (supported && activeImages.size && !scrollFrame && !disposed) scrollFrame = requestAnimationFrame(paintScroll);
      }

      const enroll = () => {
        enrollFrame = 0;
        if (disposed) return;
        root.querySelectorAll('[data-page-stagger]').forEach(grid => {
          [...grid.children].forEach((child, index) => {
            if (!child.style.getPropertyValue('--page-delay')) {
              child.style.setProperty('--page-delay', `${(index % 3) * 75}ms`);
            }
          });
        });
        root.querySelectorAll(reveals).forEach(element => {
          if (enrolled.has(element)) return;
          if (!element.hasAttribute('data-page-reveal')) {
            if (element.parentElement?.closest(reveals)) return;
            element.dataset.pageReveal = element.classList.contains('reveal-left') ? 'left'
              : element.classList.contains('reveal-right') ? 'right'
              : element.classList.contains('reveal-scale') ? 'scale' : 'rise';
          }
          enrolled.add(element);
          if (!supported || element.dataset.pageShown === 'true') show(element);
          else revealObserver.observe(element);
        });
        root.querySelectorAll(':scope > section').forEach(section => {
          if (sectionSet.has(section)) return;
          sectionSet.add(section);
          if (supported) visibilityObserver.observe(section);
          else section.dataset.pageSeen = 'true';
        });
        root.querySelectorAll('[data-page-parallax]').forEach(image => {
          if (imageSet.has(image)) return;
          imageSet.add(image);
          image.style.removeProperty('--page-image-y');
          if (supported) visibilityObserver.observe(image);
        });
        // Filtering can remove an already observed card before it enters the viewport.
        for (const element of enrolled) {
          if (!root.contains(element)) {
            revealObserver?.unobserve(element);
            pending.delete(element);
            enrolled.delete(element);
          }
        }
        for (const image of imageSet) {
          if (!root.contains(image)) {
            visibilityObserver?.unobserve(image);
            activeImages.delete(image);
            imageSet.delete(image);
          }
        }
      };

      const release = () => {
        if (disposed || active) return;
        active = true;
        window.clearTimeout(fallback);
        window.removeEventListener('skt:page-ready', release);
        root.dataset.pageIntro = 'ready';
        pending.forEach(show);
        pending.clear();
        scheduleScroll();
      };
      const resetPointer = () => {
        if (!pointerTarget) return;
        ['--page-tilt-x', '--page-tilt-y', '--page-magnet-x', '--page-magnet-y'].forEach(name => pointerTarget.style.removeProperty(name));
        pointerTarget = null;
      };
      const paintPointer = () => {
        pointerFrame = 0;
        if (!pointerSample || !finePointer?.matches || disposed) return;
        const { element, x, y } = pointerSample;
        if (!root.contains(element)) return;
        if (pointerTarget !== element) resetPointer();
        pointerTarget = element;
        const rect = element.getBoundingClientRect();
        const dx = clamp((x - rect.left) / Math.max(rect.width, 1), 0, 1) - 0.5;
        const dy = clamp((y - rect.top) / Math.max(rect.height, 1), 0, 1) - 0.5;
        if (element.hasAttribute('data-page-hover')) {
          element.style.setProperty('--page-tilt-x', `${(-dy * 5).toFixed(2)}deg`);
          element.style.setProperty('--page-tilt-y', `${(dx * 7).toFixed(2)}deg`);
        } else {
          element.style.setProperty('--page-magnet-x', `${(dx * 8).toFixed(2)}px`);
          element.style.setProperty('--page-magnet-y', `${(dy * 6).toFixed(2)}px`);
        }
      };
      const onPointer = event => {
        if (event.pointerType !== 'mouse' || !finePointer?.matches) return;
        const element = event.target.closest?.('[data-page-magnetic], [data-page-hover]');
        if (!element || !root.contains(element)) {
          pointerSample = null;
          resetPointer();
          return;
        }
        pointerSample = { element, x: event.clientX, y: event.clientY };
        if (!pointerFrame) pointerFrame = requestAnimationFrame(paintPointer);
      };
      const onLeave = () => { pointerSample = null; resetPointer(); };
      const onPointerPreference = () => {
        pointerSample = null;
        cancelAnimationFrame(pointerFrame);
        pointerFrame = 0;
        resetPointer();
      };
      const onFocus = event => {
        let element = event.target.closest?.('[data-page-reveal]');
        while (element && root.contains(element)) {
          show(element);
          element = element.parentElement?.closest('[data-page-reveal]');
        }
      };

      enroll();
      root.dataset.pageMotion = 'ready';
      const mutationObserver = typeof MutationObserver !== 'undefined' ? new MutationObserver(() => {
        if (!enrollFrame) enrollFrame = requestAnimationFrame(enroll);
      }) : null;
      mutationObserver?.observe(root, { childList: true, subtree: true });
      root.addEventListener('focusin', onFocus);

      if (supported) {
        finePointer?.addEventListener('change', onPointerPreference);
        root.addEventListener('pointermove', onPointer, { passive: true });
        root.addEventListener('pointerleave', onLeave);
        window.addEventListener('scroll', scheduleScroll, { passive: true });
        window.addEventListener('resize', scheduleScroll, { passive: true });
        const loader = document.querySelector('[data-page-loader]');
        if (loader && loader.dataset.pageLoader !== 'exit' && loader.dataset.pageLoader !== 'gone') {
          window.addEventListener('skt:page-ready', release, { once: true });
          fallback = window.setTimeout(release, 2600);
        } else release();
      } else release();

      dispose = () => {
        disposed = true;
        revealObserver?.disconnect();
        visibilityObserver?.disconnect();
        mutationObserver?.disconnect();
        window.clearTimeout(fallback);
        window.removeEventListener('skt:page-ready', release);
        window.removeEventListener('scroll', scheduleScroll);
        window.removeEventListener('resize', scheduleScroll);
        root.removeEventListener('pointermove', onPointer);
        root.removeEventListener('pointerleave', onLeave);
        root.removeEventListener('focusin', onFocus);
        finePointer?.removeEventListener('change', onPointerPreference);
        [scrollFrame, pointerFrame, enrollFrame].forEach(cancelAnimationFrame);
        resetPointer();
        imageSet.forEach(image => image.style.removeProperty('--page-image-y'));
        delete root.dataset.pageMotion;
        delete root.dataset.pageIntro;
      };
    };

    setup();
    preference?.addEventListener('change', setup);
    return () => {
      dispose();
      preference?.removeEventListener('change', setup);
    };
  }, [motionKey, pathname]);

  return ref;
}
