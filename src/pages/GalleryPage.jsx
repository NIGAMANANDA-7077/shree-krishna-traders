import React, { useState } from 'react';
import { LuMaximize2, LuPlay } from 'react-icons/lu';
import { galleryVideos } from '../data/companyData';
import { useGalleryItems } from '../hooks/useGalleryItems';
import GalleryModal from '../components/GalleryModal';
import VideoModal from '../components/VideoModal';
import { PageMotion, MotionHeading } from '../components/PageMotion';
import '../components/ProductGallery.css';

const videoTitles = ['Warehouse Tour', 'Stock & Dispatch', 'Fasteners & Anchors', 'Site Delivery', 'Materials Check', 'Tools & Equipment'];
const videos = galleryVideos.map((video, index) => ({ ...video, title: videoTitles[index] || 'Workshop Video', description: '', tags: undefined }));

export default function GalleryPage() {
  const items = useGalleryItems();
  const [activeTab, setActiveTab] = useState('Photos');
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [photoSelection, setPhotoSelection] = useState(null);
  const [videoIndex, setVideoIndex] = useState(null);
  const categories = ['All Products', ...new Set(items.map(item => item.category))];
  const photos = activeCategory === 'All Products' ? items : items.filter(item => item.category === activeCategory);

  return (
    <PageMotion className="gallery-page" motionKey={`${activeTab}:${activeCategory}:${items.length}`}>
      <header className="gallery-page__hero">
        <div className="product-gallery__container">
          <MotionHeading className="product-gallery__title">Gallery</MotionHeading>
          <div data-page-reveal="rise" style={{ '--page-delay': '120ms' }} className="gallery-page__toolbar">
            <div className="gallery-page__tabs" role="group" aria-label="Gallery view">
              {['Photos', 'Videos', 'All'].map(tab => (
                <button key={tab} type="button" data-page-magnetic className={activeTab === tab ? 'is-active' : ''} aria-pressed={activeTab === tab} onClick={() => setActiveTab(tab)}>{tab}</button>
              ))}
            </div>
            {activeTab !== 'Videos' && (
              <select className="gallery-page__filter" aria-label="Filter photos by product category" value={activeCategory} onChange={event => setActiveCategory(event.target.value)}>
                {categories.map(category => <option key={category} value={category}>{category}</option>)}
              </select>
            )}
          </div>
        </div>
      </header>

      {activeTab !== 'Videos' && (
        <section className="gallery-page__section" aria-label="Product photos">
          <div className="product-gallery__container">
            {activeTab === 'All' && <MotionHeading as="h2" className="gallery-page__section-title">Photos</MotionHeading>}
            <div data-page-stagger className="product-gallery__grid">
              {photos.map((item, index) => (
                <div key={activeCategory + '-' + item.id} data-page-reveal="scale" className="h-full min-w-0">
                  <button
                    type="button"
                    className="media-card h-full"
                    onClick={() => setPhotoSelection({ items: photos, index })}
                    aria-label={'View photo: ' + item.title}
                  >
                    <span className="media-card__image"><img src={item.image} alt={item.title} loading="lazy" width="1200" height="896" onError={event => { event.currentTarget.style.visibility = 'hidden'; }} /></span>
                    <span className="media-card__footer">
                      <span className="media-card__title">{item.title}</span>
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

      {activeTab !== 'Photos' && (
        <section className="gallery-page__section" aria-label="Videos">
          <div className="product-gallery__container">
            {activeTab === 'All' && <MotionHeading as="h2" className="gallery-page__section-title">Videos</MotionHeading>}
            <div data-page-stagger className="product-gallery__grid">
              {videos.map((video, index) => (
                <div key={video.id} data-page-reveal="scale" className="h-full min-w-0">
                  <button type="button" className="media-card h-full" onClick={() => setVideoIndex(index)} aria-label={'Watch ' + video.title}>
                    <span className="gallery-video__image">
                      <video src={video.src} muted playsInline preload="metadata" aria-hidden="true" onLoadedMetadata={event => { const player = event.currentTarget; if (Number.isFinite(player.duration) && player.duration > 0) player.currentTime = Math.min(0.2, player.duration / 2); }} />
                      <span className="gallery-video__play" aria-hidden="true"><LuPlay /></span>
                    </span>
                    <span className="media-card__footer"><span className="media-card__title">{video.title}</span><span className="gallery-video__duration">{video.duration}</span></span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <GalleryModal isOpen={Boolean(photoSelection)} onClose={() => setPhotoSelection(null)} items={photoSelection?.items || []} currentIndex={photoSelection?.index || 0} onIndexChange={index => setPhotoSelection(current => current ? { ...current, index } : null)} />
      <VideoModal isOpen={videoIndex !== null} onClose={() => setVideoIndex(null)} videos={videos} currentIndex={videoIndex || 0} onIndexChange={setVideoIndex} />
    </PageMotion>
  );
}
