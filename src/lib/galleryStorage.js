export const GALLERY_UPDATED_EVENT = 'skt:gallery-updated';
export const GALLERY_UPDATED_KEY = 'skt_gallery_updated';
export const MAX_GALLERY_FILE_SIZE = 50 * 1024 * 1024;

export const LEGACY_STORAGE_KEY = 'skt_custom_gallery_items';
const REMOVED_ITEM_PREFIX = 'skt_gallery_removed:';
const DATABASE_NAME = 'skt_gallery_media';
const STORE_NAME = 'uploads';
const fileTypes = new Map([
  ['jpg', 'image/jpeg'], ['jpeg', 'image/jpeg'], ['png', 'image/png'],
  ['webp', 'image/webp'], ['gif', 'image/gif'], ['avif', 'image/avif'],
  ['mp4', 'video/mp4'], ['webm', 'video/webm'], ['mov', 'video/quicktime'],
  ['m4v', 'video/mp4'], ['ogv', 'video/ogg'],
]);
export const GALLERY_FILE_ACCEPT = [...fileTypes.keys()].map(extension => '.' + extension).join(',');
const objectUrls = new Map();
let databasePromise;

export function getUploadMediaType(file) {
  const expectedMime = fileTypes.get(file?.name?.split('.').pop()?.toLowerCase());
  if (!expectedMime) return null;
  const mime = file?.type?.toLowerCase();
  const kind = expectedMime.split('/')[0];
  if (!mime || mime === 'application/octet-stream' || mime.startsWith(`${kind}/`)) return kind;
  if (mime === 'application/mp4' && expectedMime === 'video/mp4') return kind;
  if (mime === 'application/ogg' && expectedMime === 'video/ogg') return kind;
  return null;
}

export function getGalleryMediaBlob(file) {
  const expectedMime = fileTypes.get(file?.name?.split('.').pop()?.toLowerCase());
  if (!expectedMime || /^(image|video)\//i.test(file.type)) return file;
  return file.slice(0, file.size, expectedMime);
}

export function validateGalleryFile(file) {
  if (!file) return 'Choose a photo or video.';
  if (!getUploadMediaType(file)) return 'Choose a JPG, PNG, WebP, GIF, AVIF, MP4, WebM, MOV, M4V or OGV file.';
  if (!file.size) return 'This file is empty. Choose another file.';
  if (file.size > MAX_GALLERY_FILE_SIZE) return 'Choose a file smaller than 50 MB.';
  return '';
}

export function getGalleryMediaType(item) {
  if (item?.media_type === 'video' || item?.file?.type?.startsWith('video/') || getUploadMediaType(item?.file) === 'video') return 'video';
  const url = item?.src || item?.image || '';
  return /^data:video\//i.test(url) || /\.(mp4|webm|mov|m4v|ogv)(?:$|[?#])/i.test(url) ? 'video' : 'image';
}

function openDatabase() {
  if (!databasePromise) {
    databasePromise = new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('Browser storage is unavailable.'));
        return;
      }
      const request = indexedDB.open(DATABASE_NAME, 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(STORE_NAME)) request.result.createObjectStore(STORE_NAME, { keyPath: 'id' });
      };
      request.onsuccess = () => {
        const database = request.result;
        database.onversionchange = () => { database.close(); databasePromise = null; };
        resolve(database);
      };
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('Close other upload tabs and try again.'));
    }).catch(error => { databasePromise = null; throw error; });
  }
  return databasePromise;
}

function displayItem(record) {
  const { file, ...item } = record;
  const mediaType = getGalleryMediaType(record);
  if (file) {
    if (!objectUrls.has(item.id)) objectUrls.set(item.id, URL.createObjectURL(file));
    item.image = objectUrls.get(item.id);
  }
  return { ...item, media_type: mediaType, storage: 'local' };
}

function legacyItems() {
  try {
    const items = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY) || '[]');
    return Array.isArray(items) ? items.filter(item => item?.image) : [];
  } catch { return []; }
}

export function getBrowserGalleryRemovals() {
  const ids = new Set();
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (key?.startsWith(REMOVED_ITEM_PREFIX)) ids.add(key.slice(REMOVED_ITEM_PREFIX.length));
    }
  } catch { /* The gallery can still show shared items. */ }
  return ids;
}

export function removeGalleryItemInBrowser(id) {
  localStorage.setItem(REMOVED_ITEM_PREFIX + id, '1');
}

export async function getLocalGalleryItems() {
  let stored = [];
  try {
    const database = await openDatabase();
    stored = await new Promise((resolve, reject) => {
      const request = database.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).getAll();
      request.onsuccess = () => resolve(request.result.map(displayItem));
      request.onerror = () => reject(request.error);
    });
  } catch {
    // Existing photo uploads remain readable if IndexedDB is unavailable.
  }
  const removed = getBrowserGalleryRemovals();
  const combined = [...legacyItems().map(displayItem), ...stored].filter(item => !removed.has(item.id));
  return [...new Map(combined.map(item => [item.id, item])).values()];
}

export async function saveLocalGalleryItem(item, file) {
  const database = await openDatabase();
  const record = { ...item, file };
  await new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, 'readwrite');
    transaction.objectStore(STORE_NAME).put(record);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error || new Error('Upload could not be saved.'));
  });
  return displayItem(record);
}

export async function deleteLocalGalleryItem(id) {
  const database = await openDatabase().catch(error => {
    if (!legacyItems().some(item => item.id === id)) throw error;
    return null;
  });
  if (database) {
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, 'readwrite');
      transaction.objectStore(STORE_NAME).delete(id);
      transaction.oncomplete = resolve;
      transaction.onabort = () => reject(transaction.error || new Error('Upload could not be deleted.'));
    });
  }

  const legacy = legacyItems();
  const remaining = legacy.filter(item => item.id !== id);
  if (remaining.length !== legacy.length) localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(remaining));

  const url = objectUrls.get(id);
  if (url) URL.revokeObjectURL(url);
  objectUrls.delete(id);
}

export function notifyGalleryChange() {
  if (typeof window !== 'undefined') window.dispatchEvent(new window.Event(GALLERY_UPDATED_EVENT));
  try { localStorage.setItem(GALLERY_UPDATED_KEY, Date.now() + '-' + Math.random()); } catch { /* Same-tab updates still work. */ }
}
