import React, { useEffect, useRef } from 'react';
import { LuX, LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import './ProductGallery.css';

export default function GalleryModal({ isOpen, onClose, items, currentIndex, onIndexChange }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !items?.length) return;
    const handleKeyDown = event => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') { event.preventDefault(); onIndexChange((currentIndex - 1 + items.length) % items.length); }
      if (event.key === 'ArrowRight') { event.preventDefault(); onIndexChange((currentIndex + 1) % items.length); }
      if (event.key === 'Tab') {
        const buttons = dialogRef.current?.querySelectorAll('button');
        const first = buttons?.[0];
        const last = buttons?.[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, items, onClose, onIndexChange]);

  if (!isOpen || !items?.length) return null;
  const item = items[currentIndex] || items[0];

  return (
    <div className="gallery-lightbox" onClick={onClose}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="gallery-photo-title" className="gallery-lightbox__dialog" onClick={event => event.stopPropagation()}>
        <header className="gallery-lightbox__header">
          <h2 id="gallery-photo-title">{item.title}</h2>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close photo"><LuX /></button>
        </header>
        <div className="gallery-lightbox__image">
          <img src={item.image} alt={item.title} />
        </div>
        {item.caption && <p className="gallery-lightbox__caption">{item.caption}</p>}
        <footer className="gallery-lightbox__footer">
          <button type="button" onClick={() => onIndexChange((currentIndex - 1 + items.length) % items.length)} aria-label="Previous photo"><LuChevronLeft /></button>
          <span>{currentIndex + 1} / {items.length}</span>
          <button type="button" onClick={() => onIndexChange((currentIndex + 1) % items.length)} aria-label="Next photo"><LuChevronRight /></button>
        </footer>
      </div>
    </div>
  );
}
