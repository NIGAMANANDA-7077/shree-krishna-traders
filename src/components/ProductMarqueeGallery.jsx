import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LuArrowUpRight, LuChevronLeft, LuChevronRight, LuPause, LuPlay } from 'react-icons/lu';
import { useInView } from '../hooks/useInView';
import { useGalleryItems } from '../hooks/useGalleryItems';
import './ProductGallery.css';

const PAGE_SIZE = 6;

export default function ProductMarqueeGallery({ onOpenQuote }) {
  const items = useGalleryItems();
  const [sectionRef, inView] = useInView({ threshold: 0.08, once: false });
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE));

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => { setPage(0); }, [items]);

  useEffect(() => {
    if (paused || interacting || reducedMotion || !inView || pageCount < 2) return;
    const timer = window.setInterval(() => setPage(current => (current + 1) % pageCount), 6500);
    return () => window.clearInterval(timer);
  }, [paused, interacting, reducedMotion, inView, pageCount]);

  const changePage = nextPage => {
    setPage((nextPage + pageCount) % pageCount);
    setPaused(true);
  };
  const enquire = title => {
    setPaused(true);
    onOpenQuote?.(title);
  };
  const visibleItems = items.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <section ref={sectionRef} className="gallery-preview" aria-labelledby="home-gallery-title" aria-roledescription="carousel">
      <div className="product-gallery__container">
        <header className="product-gallery__header" data-motion-reveal="rise">
          <h2 id="home-gallery-title" className="product-gallery__title">Product Gallery</h2>
          <div className="product-gallery__header-actions">
            <Link to="/gallery" className="product-gallery__view-link">View Gallery <LuArrowUpRight aria-hidden="true" /></Link>
            <div className="product-gallery__controls" aria-label="Gallery controls">
              <button type="button" onClick={() => changePage(page - 1)} aria-label="Previous products" disabled={pageCount < 2}><LuChevronLeft /></button>
              {!reducedMotion && <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play gallery slideshow' : 'Pause gallery slideshow'} aria-pressed={paused}>{paused ? <LuPlay /> : <LuPause />}</button>}
              <button type="button" onClick={() => changePage(page + 1)} aria-label="Next products" disabled={pageCount < 2}><LuChevronRight /></button>
            </div>
          </div>
        </header>
        <div
          className="product-gallery__grid"
          onPointerEnter={event => { if (event.pointerType === 'mouse') setInteracting(true); }}
          onPointerLeave={() => setInteracting(false)}
          onFocusCapture={() => setInteracting(true)}
          onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}
        >
          {visibleItems.map((item, index) => (
            <button
              key={page + '-' + item.id}
              type="button"
              className={'media-card ' + (inView ? 'media-card--enter' : '')}
              style={{ '--card-index': index }}
              onClick={() => enquire(item.title)}
              aria-label={'Enquire about ' + item.title}
            >
              <span className="media-card__image">
                <img src={item.image} alt={item.title} loading="lazy" width="1200" height="896" onError={event => { event.currentTarget.style.visibility = 'hidden'; }} />
              </span>
              <span className="media-card__footer">
                <span className="media-card__title">{item.title}</span>
                <span className="media-card__action" aria-hidden="true"><LuArrowUpRight /></span>
              </span>
            </button>
          ))}
        </div>
        <div className="product-gallery__pagination" aria-label="Gallery pages">
          {Array.from({ length: pageCount }, (_, index) => (
            <button key={index} type="button" onClick={() => changePage(index)} aria-label={'Show gallery page ' + (index + 1)} aria-current={page === index ? 'true' : undefined} className={page === index ? 'is-active' : ''}><span /></button>
          ))}
        </div>
      </div>
    </section>
  );
}
