import React, { useId } from 'react';
import { MotionHeading } from './PageMotion';
import './HomeHeroMotion.css';

export default function PageHero({ eyebrow, title, description, image, imageAlt = '', children }) {
  const imageClipId = `page-hero-${useId().replace(/:/g, '')}`;

  return (
    <section className={`page-hero ${image ? 'page-hero--with-image' : ''}`}>
      <div className="industry-hero__atmosphere" aria-hidden="true">
        <span className="industry-hero__orbit" />
        <span className="industry-hero__light" />
      </div>
      <div className="page-hero__inner">
        <div className="page-hero__copy">
          {eyebrow && <p className="page-hero__eyebrow" data-page-reveal="rise">{eyebrow}</p>}
          <MotionHeading className="page-hero__title">{title}</MotionHeading>
          {description && <p className="page-hero__description" data-page-reveal="rise" style={{ '--page-delay': '140ms' }}>{description}</p>}
          {children && <div className="page-hero__actions" data-page-reveal="rise" style={{ '--page-delay': '220ms' }}>{children}</div>}
        </div>
        {image && (
          <div className="page-hero__visual" data-page-reveal="right" style={{ '--page-delay': '120ms' }}>
            <svg className="industry-hero__clip-defs" aria-hidden="true" focusable="false">
              <defs>
                <clipPath id={imageClipId} clipPathUnits="objectBoundingBox">
                  <path d="M.043.429C.069.246.148.087.288.026C.424-.035.487.019.576.091C.713.193.836.165 1 .222L1 .675C.938.883.802 1 .612 1C.409 1 .207.912.104.772C.026.665.01.54.043.429Z" />
                </clipPath>
              </defs>
            </svg>
            <div className="page-hero__image-backing" style={{ clipPath: `url(#${imageClipId})` }} aria-hidden="true" />
            <div className="page-hero__image" style={{ clipPath: `url(#${imageClipId})` }}>
              <img src={image} alt={imageAlt} width="1200" height="896" data-page-parallax="24" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
