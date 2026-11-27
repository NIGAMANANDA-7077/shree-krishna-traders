import React, { useState } from 'react';
import { LuMaximize2 } from 'react-icons/lu';
import { useSearchParams } from 'react-router-dom';
import { useGalleryMedia } from '../hooks/useGalleryItems';
import GalleryModal from '../components/GalleryModal';
import VideoShowcase from '../components/VideoShowcase';
import { PageMotion, MotionHeading } from '../components/PageMotion';
import PageHero from '../components/PageHero';
import '../components/ProductGallery.css';

const galleryTabs = [['photos', 'Photos'], ['videos', 'Videos'], ['all', 'All']];

export default function GalleryPage() {
  const { photos: items, videos } = useGalleryMedia();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTab = searchParams.get('tab');
  const activeTab = galleryTabs.some(([value]) => value === requestedTab) ? requestedTab : 'photos';
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [activePhotoId, setActivePhotoId] = useState(null);
  const categories = ['All Products', ...new Set(items.map(item => item.category))];
  const visibleCategory = categories.includes(activeCategory) ? activeCategory : 'All Products';
  const photos = visibleCategory === 'All Products' ? items : items.filter(item => item.category === visibleCategory);
  const activePhotoIndex = photos.findIndex(item => item.id === activePhotoId);

  const changeTab = tab => {
    const next = new URLSearchParams(searchParams);
    next.set('tab', tab);
    setSearchParams(next);
    setActivePhotoId(null);
  };

  return (
    <PageMotion className="gallery-page" motionKey={`${activeTab}:${visibleCategory}:${items.length}:${videos.length}`}>
      <PageHero
        eyebrow="From our warehouse"
        title="Gallery"
        description="Take a closer look at our products, warehouse stock and supply operations through photographs and videos."
      />
      <section className="inner-page__toolbar gallery-page__controls" aria-label="Gallery filters">
        <div className="product-gallery__container">
          <div data-page-reveal="rise" style={{ '--page-delay': '120ms' }} className="gallery-page__toolbar">
            <div className="gallery-page__tabs" role="group" aria-label="Gallery view">
              {galleryTabs.map(([value, label]) => (
                <button key={value} type="button" data-page-magnetic className={activeTab === value ? 'is-active' : ''} aria-pressed={activeTab === value} onClick={() => changeTab(value)}>{label}</button>
              ))}
            </div>
            {activeTab !== 'videos' && (
              <select className="gallery-page__filter" aria-label="Filter photos by product category" value={visibleCategory} onChange={event => setActiveCategory(event.target.value)}>
                {categories.map(category => <option key={category} value={category}>{category}</option>)}
              </select>
            )}
          </div>
        </div>
      </section>

      {activeTab !== 'videos' && (
        <section className="gallery-page__section" aria-label="Product photos">
          <div className="product-gallery__container">
            {activeTab === 'all' && <MotionHeading as="h2" className="gallery-page__section-title">Photos</MotionHeading>}
            <div data-page-stagger className="product-gallery__grid">
              {photos.map(item => (
                <div key={visibleCategory + '-' + item.id} data-page-reveal="scale" className="h-full min-w-0">
                  <button
                    type="button"
                    className="media-card h-full"
                    onClick={() => setActivePhotoId(item.id)}
                    aria-label={'View photo: ' + item.title}
                  >
                    <span className="media-card__image"><img src={item.image} alt={item.title} loading="lazy" width="1200" height="896" onError={event => { event.currentTarget.style.visibility = 'hidden'; }} /></span>
                    <span className="media-card__footer">
                      <span className="media-card__text">
                        <span className="media-card__title">{item.title}</span>
                        {item.caption && <span className="media-card__caption">{item.caption}</span>}
                      </span>
                      <span className="media-card__action" aria-hidden="true"><LuMaximize2 /></span>
                    </span>
                  </button>
                </div>
              ))}
            </div>
            {!photos.length && <p data-page-reveal="rise" className="gallery-page__empty">No photos in this category.</p>}
          </div>
        </section>
      )}

      {activeTab !== 'photos' && <VideoShowcase videos={videos} />}

      <GalleryModal
        isOpen={activeTab !== 'videos' && activePhotoIndex >= 0}
        onClose={() => setActivePhotoId(null)}
        items={photos}
        currentIndex={Math.max(activePhotoIndex, 0)}
        onIndexChange={index => setActivePhotoId(photos[index]?.id ?? null)}
      />
    </PageMotion>
  );
}
