import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { productGalleryItems } from '../data/productGalleryData';
import { galleryVideos } from '../data/companyData';
import { getDynamicGalleryItems, getSharedGalleryState } from '../lib/supabase';
import {
  GALLERY_UPDATED_EVENT, GALLERY_UPDATED_KEY, LEGACY_STORAGE_KEY, getBrowserGalleryRemovals, getGalleryMediaType,
} from '../lib/galleryStorage';

const defaultPhotos = productGalleryItems.map(photo => ({ ...photo, storage: 'built-in', media_type: 'image' }));
const defaultVideos = galleryVideos.map(video => ({ ...video, title: video.category, caption: '', storage: 'built-in', media_type: 'video' }));

export function useGalleryMedia({ enabled = true } = {}) {
  const [uploaded, setUploaded] = useState([]);
  const [browserRemovals, setBrowserRemovals] = useState(getBrowserGalleryRemovals);
  const [shared, setShared] = useState(() => ({ available: false, removedIds: new Set() }));
  const [loading, setLoading] = useState(enabled);
  const requestId = useRef(0);

  const refresh = useCallback(async () => {
    if (!enabled) return;
    const currentRequest = ++requestId.current;
    setBrowserRemovals(getBrowserGalleryRemovals());
    setLoading(true);
    try {
      const uploads = getDynamicGalleryItems(localItems => {
        if (requestId.current === currentRequest) {
          const localIds = new Set(localItems.map(item => item.id));
          setUploaded(current => [...localItems, ...current.filter(item => item.storage === 'supabase' && !localIds.has(item.id))]);
        }
      });
      const [items, sharedState] = await Promise.all([uploads, getSharedGalleryState()]);
      if (requestId.current === currentRequest) {
        setUploaded(items);
        setShared(sharedState);
      }
    } catch { /* Keep the last gallery visible if loading fails. */ } finally {
      if (requestId.current === currentRequest) setLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const onStorage = event => {
      if (event.key === GALLERY_UPDATED_KEY || event.key === LEGACY_STORAGE_KEY) refresh();
    };
    refresh();
    window.addEventListener(GALLERY_UPDATED_EVENT, refresh);
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', refresh);
    return () => {
      requestId.current++;
      window.removeEventListener(GALLERY_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', refresh);
    };
  }, [enabled, refresh]);

  const library = useMemo(() => {
    const isVisible = item => !browserRemovals.has(item.id) && !shared.removedIds.has(item.id);
    const photos = [];
    const videos = [];
    uploaded.forEach((item, index) => {
      if (!item?.image || !isVisible(item)) return;
      const common = {
        id: item.id || 'uploaded-' + index,
        title: item.title?.trim() || 'Untitled',
        caption: item.caption || '',
        category: item.category || 'General',
        storage: item.storage,
      };
      if (getGalleryMediaType(item) === 'video') videos.push({ ...common, src: item.image, media_type: 'video' });
      else photos.push({ ...common, image: item.image, media_type: 'image' });
    });
    return {
      photos: [...photos, ...defaultPhotos.filter(isVisible)],
      videos: [...videos, ...defaultVideos.filter(isVisible)],
    };
  }, [uploaded, browserRemovals, shared.removedIds]);

  return { ...library, loading, refresh, sharedAvailable: shared.available };
}

export function useGalleryItems() {
  return useGalleryMedia().photos;
}
