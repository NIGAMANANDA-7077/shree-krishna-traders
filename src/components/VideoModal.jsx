import React, { useEffect, useId, useRef, useState } from 'react';
import { LuX, LuChevronLeft, LuChevronRight } from 'react-icons/lu';

export default function VideoModal({ isOpen, onClose, videos, currentIndex, onIndexChange }) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const videoRef = useRef(null);
  const [loadError, setLoadError] = useState(false);
  const video = videos?.[currentIndex] || videos?.[0];

  useEffect(() => setLoadError(false), [isOpen, video?.src]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      videoRef.current?.pause();
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !videos?.length) return;
    const handleKeyDown = event => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); }
      // Leave native video controls' seek and volume shortcuts intact.
      if (event.target?.tagName !== 'VIDEO') {
        if (event.key === 'ArrowLeft') { event.preventDefault(); onIndexChange((currentIndex - 1 + videos.length) % videos.length); }
        if (event.key === 'ArrowRight') { event.preventDefault(); onIndexChange((currentIndex + 1) % videos.length); }
      }
      if (event.key === 'Tab') {
        const controls = dialogRef.current?.querySelectorAll('button:not([disabled]), video[controls], a[href]');
        const first = controls?.[0];
        const last = controls?.[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, videos, onClose, onIndexChange]);

  if (!isOpen || !video) return null;

  return (
    <div className="gallery-lightbox video-lightbox" onClick={onClose}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={titleId} className="gallery-lightbox__dialog" onClick={event => event.stopPropagation()}>
        <header className="gallery-lightbox__header">
          <h2 id={titleId}>{video.title}</h2>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close video"><LuX /></button>
        </header>
        <div className="video-lightbox__player">
          <video ref={videoRef} key={video.src} src={video.src} controls autoPlay playsInline aria-label={video.title} onError={() => setLoadError(true)} />
          {loadError && (
            <div className="video-lightbox__error" role="status">
              <p>Unable to load this video.</p>
              <a href={video.src} target="_blank" rel="noopener noreferrer">Open video</a>
            </div>
          )}
        </div>
        {video.caption && <p className="gallery-lightbox__caption">{video.caption}</p>}
        <footer className="gallery-lightbox__footer">
          <button type="button" onClick={() => onIndexChange((currentIndex - 1 + videos.length) % videos.length)} aria-label="Previous video"><LuChevronLeft /></button>
          <span aria-live="polite">{currentIndex + 1} / {videos.length}</span>
          <button type="button" onClick={() => onIndexChange((currentIndex + 1) % videos.length)} aria-label="Next video"><LuChevronRight /></button>
        </footer>
      </div>
    </div>
  );
}
