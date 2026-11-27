import React, { useCallback, useId, useState } from 'react';
import { LuPlay } from 'react-icons/lu';
import { useInView } from '../hooks/useInView';
import VideoModal from './VideoModal';
import './VideoShowcase.css';

const formatDuration = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');

const showFirstFrame = event => {
  const player = event.currentTarget;
  if (Number.isFinite(player.duration) && player.duration > 0 && player.currentTime === 0) {
    player.currentTime = Math.min(0.2, player.duration / 2);
  }
};

export default function VideoShowcase({ videos }) {
  const headingId = useId();
  const [sectionRef, inView] = useInView({ threshold: 0.06 });
  const [activeId, setActiveId] = useState(null);
  const activeIndex = videos.findIndex(video => video.id === activeId);
  const [durations, setDurations] = useState({});
  const closeVideo = useCallback(() => setActiveId(null), []);

  return (
    <section ref={sectionRef} className="gallery-page__section video-gallery" aria-labelledby={headingId}>
      <div className="product-gallery__container">
        <h2 id={headingId} className="video-gallery__heading" data-page-reveal="rise">Videos</h2>
        <div className="video-gallery__grid" data-page-stagger>
          {videos.map(video => (
            <div key={video.id} data-page-reveal="rise">
              <button
                type="button"
                className="video-gallery__card"
                aria-label={'Play ' + video.title}
                onClick={() => setActiveId(video.id)}
              >
                <span className="video-gallery__preview" aria-hidden="true">
                  <video
                    src={inView ? video.src : undefined}
                    muted
                    playsInline
                    preload="metadata"
                    tabIndex={-1}
                    onLoadedMetadata={event => {
                      const duration = event.currentTarget.duration;
                      if (Number.isFinite(duration) && duration > 0) setDurations(current => ({ ...current, [video.id]: formatDuration(duration) }));
                      showFirstFrame(event);
                    }}
                  />
                  <span className="video-gallery__play"><LuPlay /></span>
                </span>
                <span className="video-gallery__caption">
                  <span className="video-gallery__text">
                    <span className="video-gallery__name">{video.title}</span>
                    {video.caption && <span className="video-gallery__description">{video.caption}</span>}
                  </span>
                  {(durations[video.id] || video.duration) && <span className="video-gallery__duration">{durations[video.id] || video.duration}</span>}
                </span>
              </button>
            </div>
          ))}
        </div>
        {!videos.length && <p className="gallery-page__empty">No videos yet.</p>}
      </div>
      <VideoModal
        isOpen={activeIndex >= 0}
        onClose={closeVideo}
        videos={videos}
        currentIndex={Math.max(activeIndex, 0)}
        onIndexChange={index => setActiveId(videos[index]?.id ?? null)}
      />
    </section>
  );
}
