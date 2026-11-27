import { createClient } from '@supabase/supabase-js';
import {
  deleteLocalGalleryItem, getBrowserGalleryRemovals, getGalleryMediaBlob, getGalleryMediaType, getLocalGalleryItems,
  getUploadMediaType, notifyGalleryChange, removeGalleryItemInBrowser, saveLocalGalleryItem, validateGalleryFile,
} from './galleryStorage';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = (supabaseUrl && supabaseAnonKey) ? createClient(supabaseUrl, supabaseAnonKey) : null;
export const isSupabaseConfigured = () => Boolean(supabase);
export const isSharedGalleryAdmin = user => user?.app_metadata?.gallery_admin === true;

const sharedRemovals = new Set();

export async function getSharedGalleryState() {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('gallery_removed_items').select('id');
      if (!error && Array.isArray(data)) {
        data.forEach(({ id }) => sharedRemovals.add(id));
        return { available: true, removedIds: new Set(sharedRemovals) };
      }
    } catch { /* Keep previously confirmed removals while offline. */ }
  }
  return { available: false, removedIds: new Set(sharedRemovals) };
}

export async function getDynamicGalleryItems(onLocalItems) {
  const localPromise = getLocalGalleryItems().then(items => {
    onLocalItems?.(items);
    return items;
  });
  let remote = [];
  if (supabase) {
    try {
      const { data, error } = await supabase.from('gallery_items').select('*').order('created_at', { ascending: false });
      if (!error && Array.isArray(data)) remote = data.map(item => ({ ...item, media_type: getGalleryMediaType(item), storage: 'supabase' }));
    } catch { /* Browser uploads remain available when the connection fails. */ }
  }
  const local = await localPromise;
  const removed = getBrowserGalleryRemovals();
  return [...new Map([...local, ...remote].map(item => [item.id, item])).values()]
    .filter(item => !removed.has(item.id) && !sharedRemovals.has(item.id))
    .sort((a, b) => (b.created_at || '').localeCompare(a.created_at || ''));
}

export async function deleteGalleryItem(item, { shared = false } = {}) {
  if (!item?.id || !item.storage) throw new Error('Select a gallery item.');

  if (shared && item.storage !== 'local') {
    if (!supabase) throw new Error('The shared gallery is unavailable.');
    const { error } = await supabase.from('gallery_removed_items')
      .upsert({ id: item.id }, { onConflict: 'id', ignoreDuplicates: true });
    if (error) throw new Error('Could not remove this item from the shared gallery. Check your sign-in and try again.');
    sharedRemovals.add(item.id);
  } else if (item.storage === 'local') {
    await deleteLocalGalleryItem(item.id);
  } else {
    removeGalleryItemInBrowser(item.id);
  }

  notifyGalleryChange();
}

export async function saveGalleryItem({ title, category, caption = '', mediaFile, imageFile, imageUrl = '' }) {
  const file = mediaFile || imageFile;
  const cleanTitle = title?.trim();
  if (!cleanTitle) return { success: false, error: 'Enter a title.' };
  if (!file && !imageUrl) return { success: false, error: 'Choose a photo or video.' };
  const fileError = file ? validateGalleryFile(file) : '';
  if (fileError) return { success: false, error: fileError };
  const mediaBlob = file ? getGalleryMediaBlob(file) : undefined;

  const item = {
    id: 'custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9),
    title: cleanTitle,
    category: category?.trim() || 'General',
    caption: (caption || '').trim(),
    image: imageUrl,
    created_at: new Date().toISOString(),
  };
  const mediaType = file ? getUploadMediaType(file) : getGalleryMediaType(item);

  if (supabase) {
    try {
      if (file) {
        const extension = file.name.split('.').pop().toLowerCase();
        const path = 'uploads/' + item.id + '.' + extension;
        const { error } = await supabase.storage.from('gallery').upload(path, mediaBlob, {
          cacheControl: '3600', upsert: false, contentType: mediaBlob.type,
        });
        if (error) throw error;
        item.image = supabase.storage.from('gallery').getPublicUrl(path).data.publicUrl;
      }
      // The existing "image" column stores the file URL for both photos and videos.
      // Video URLs keep their extension, so the existing database needs no migration.
      const { data, error } = await supabase.from('gallery_items').insert([item]).select();
      if (error) throw error;
      const saved = { ...(data?.[0] || item), media_type: mediaType, storage: 'supabase' };
      notifyGalleryChange();
      return { success: true, item: saved, storage: 'supabase' };
    } catch { /* Save the original file locally and report its visibility to the uploader. */ }
  }

  try {
    const saved = await saveLocalGalleryItem({ ...item, media_type: mediaType }, mediaBlob);
    notifyGalleryChange();
    return { success: true, item: saved, storage: 'local' };
  } catch {
    return { success: false, error: 'This upload could not be saved. Check your connection or browser storage and try again.' };
  }
}
