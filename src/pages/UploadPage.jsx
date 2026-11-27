import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LuChevronDown, LuCloudUpload, LuLock } from 'react-icons/lu';
import { saveGalleryItem, isSupabaseConfigured, isSharedGalleryAdmin, supabase } from '../lib/supabase';
import { GALLERY_FILE_ACCEPT, getGalleryMediaBlob, getGalleryMediaType, getUploadMediaType, validateGalleryFile } from '../lib/galleryStorage';
import { useGalleryMedia } from '../hooks/useGalleryItems';
import GalleryLibrary from '../components/GalleryLibrary';
import SharedGalleryAccess from '../components/SharedGalleryAccess';
import { PageMotion } from '../components/PageMotion';
import PageHero from '../components/PageHero';

const GALLERY_CATEGORIES = ['General', 'Anchoring Systems', 'Construction Chemicals', 'Waterproofing Solutions', 'Industrial Fasteners', 'Welding & Cutting', 'Surface Finishing', 'Power Tools', 'Hand Tools', 'Safety Products', 'Project Supply'];
const inputClass = 'w-full rounded-lg border border-[#cbd5e1] bg-white px-4 py-3 text-[#001134] focus:border-[#ff571d] focus:outline-none';
const labelClass = 'mb-2 block text-sm font-medium text-[#475569]';

export default function UploadPage() {
  const formId = 'upload-' + useId().replace(/:/g, '');
  const fileInputRef = useRef(null);
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('General');
  const [customCategory, setCustomCategory] = useState('');
  const [caption, setCaption] = useState('');
  const [mediaFile, setMediaFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const [libraryTab, setLibraryTab] = useState('photos');
  const [sharedAdmin, setSharedAdmin] = useState(false);
  const library = useGalleryMedia({ enabled: isAuthenticated });
  const sharedAvailable = library.sharedAvailable;
  const categoryOptions = [...new Set([
    ...GALLERY_CATEGORIES,
    ...[...library.photos, ...library.videos].map(item => item.category),
    category,
  ].filter(Boolean))];
  const mediaType = mediaFile ? getUploadMediaType(mediaFile) : null;
  const previewUrl = preview?.file === mediaFile ? preview.url : '';

  useEffect(() => {
    try { setIsAuthenticated(sessionStorage.getItem('skt_upload_auth') === 'true'); } catch { /* Keep sign-in available. */ }
  }, []);

  useEffect(() => {
    if (!mediaFile) { setPreview(null); return; }
    const url = URL.createObjectURL(getGalleryMediaBlob(mediaFile));
    setPreview({ file: mediaFile, url });
    return () => URL.revokeObjectURL(url);
  }, [mediaFile]);

  useEffect(() => {
    if (!isAuthenticated || !sharedAvailable || !supabase) return;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setSharedAdmin(isSharedGalleryAdmin(session?.user));
    });
    return () => subscription.unsubscribe();
  }, [isAuthenticated, sharedAvailable]);

  const handleLogin = event => {
    event.preventDefault();
    if (password === 'admin123' || password === 'skt2026') {
      setIsAuthenticated(true);
      setLoginError('');
      setPassword('');
      try { sessionStorage.setItem('skt_upload_auth', 'true'); } catch { /* This sign-in still lasts for the open page. */ }
    } else setLoginError('Incorrect passkey. Please try again.');
  };

  const chooseFile = file => {
    if (!file) return;
    const error = validateGalleryFile(file);
    setMessage(error ? { kind: 'error', text: error } : null);
    setMediaFile(error ? null : file);
    if (error && fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleUpload = async event => {
    event.preventDefault();
    const fileError = validateGalleryFile(mediaFile);
    if (fileError || !title.trim()) {
      setMessage({ kind: 'error', text: fileError || 'Enter a title.' });
      return;
    }
    const selectedCategory = category || customCategory.trim();
    if (!selectedCategory) {
      setMessage({ kind: 'error', text: 'Enter a category name.' });
      return;
    }
    setIsSubmitting(true);
    setMessage(null);
    try {
      const result = await saveGalleryItem({ title, category: selectedCategory, caption, mediaFile });
      if (!result.success) {
        setMessage({ kind: 'error', text: result.error || 'Upload could not be saved.' });
        return;
      }
      const uploadedType = getGalleryMediaType(result.item) === 'video' ? 'videos' : 'photos';
      setLibraryTab(uploadedType);
      setMessage({
        kind: 'success',
        text: result.storage === 'supabase' ? `Added to ${uploadedType}.` : `Added to ${uploadedType} in this browser.`,
        galleryTab: uploadedType,
      });
      setTitle('');
      setCaption('');
      setCategory(selectedCategory);
      setCustomCategory('');
      setMediaFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch {
      setMessage({ kind: 'error', text: 'Upload could not be saved. Please try again.' });
    } finally { setIsSubmitting(false); }
  };

  if (!isAuthenticated) {
    return (
      <PageMotion className="min-h-screen">
        <PageHero title="Gallery upload" />
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="s-card mx-auto max-w-md bg-white p-6 sm:p-8" data-page-reveal="rise">
            <LuLock className="mb-4 h-7 w-7 text-[#ff571d]" aria-hidden="true" />
            <h2 className="mb-3">Administrator access</h2>
            <p className="mb-6 text-[#64748b]">Sign in to upload photos or videos.</p>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor={formId + '-passkey'} className={labelClass}>Passkey</label>
                <input id={formId + '-passkey'} type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} required className={inputClass} />
              </div>
              {loginError && <p role="alert" className="text-red-700">{loginError}</p>}
              <button type="submit" className="page-button w-full">Sign in</button>
            </form>
          </div>
        </section>
      </PageMotion>
    );
  }

  return (
    <PageMotion className="min-h-screen">
      <PageHero title="Gallery upload" />
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[#475569]">Upload a photo or video and add your own text.</p>
            <div className="flex flex-wrap gap-3">
              <Link to={`/gallery?tab=${libraryTab}`} target="_blank" rel="noopener noreferrer" className="page-button page-button--outline">View gallery</Link>
              <button type="button" className="page-button page-button--outline" disabled={isSubmitting} onClick={() => {
                try { sessionStorage.removeItem('skt_upload_auth'); } catch { /* Lock the open page too. */ }
                setIsAuthenticated(false);
                setSharedAdmin(false);
                if (supabase) supabase.auth.signOut({ scope: 'local' }).catch(() => {});
              }}>Lock</button>
            </div>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-2">
            <form onSubmit={handleUpload} className="s-card space-y-5 bg-white p-5 sm:p-7" aria-label="Upload photo or video">
              <h2 className="!text-2xl">New upload</h2>
              {!isSupabaseConfigured() && <p className="text-[#64748b]">Uploads are saved only in this browser.</p>}
              {message && (
                <p role={message.kind === 'error' ? 'alert' : 'status'} className={message.kind === 'error' ? 'rounded-lg bg-red-50 p-3 text-red-700' : 'rounded-lg bg-emerald-50 p-3 text-emerald-800'}>
                  {message.text}
                  {message.galleryTab && <Link to={`/gallery?tab=${message.galleryTab}`} className="ml-2 underline underline-offset-4">View in gallery</Link>}
                </p>
              )}

              <div>
                <label htmlFor={formId + '-file'} className={labelClass}>Photo or video</label>
                <div className="rounded-xl border-2 border-dashed border-[#cbd5e1] bg-[#f4f7fc] p-5 text-center" onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); if (!isSubmitting) chooseFile(event.dataTransfer.files?.[0]); }}>
                  <input ref={fileInputRef} id={formId + '-file'} type="file" accept={GALLERY_FILE_ACCEPT} disabled={isSubmitting} onChange={event => chooseFile(event.target.files?.[0])} className="sr-only" />
                  {previewUrl ? (
                    <div className="mb-4">
                      {mediaType === 'video'
                        ? <video src={previewUrl} controls playsInline preload="metadata" aria-label="Video preview" className="mx-auto max-h-64 w-full rounded-lg bg-[#031230] object-contain" />
                        : <img src={previewUrl} alt="Photo preview" className="mx-auto max-h-64 w-full rounded-lg object-contain" />}
                      <p className="mt-3 break-all text-sm text-[#475569]">{mediaFile.name}</p>
                    </div>
                  ) : <LuCloudUpload className="mx-auto mb-4 h-9 w-9 text-[#ff571d]" aria-hidden="true" />}
                  <button type="button" disabled={isSubmitting} className="page-button page-button--outline" onClick={() => fileInputRef.current?.click()}>{mediaFile ? 'Change file' : 'Choose file'}</button>
                  <p className="mt-3 text-[#64748b]">Photo or video, up to 50 MB.</p>
                </div>
              </div>

              <div>
                <label htmlFor={formId + '-title'} className={labelClass}>Title</label>
                <input id={formId + '-title'} name="title" value={title} onChange={event => setTitle(event.target.value)} required maxLength={160} placeholder="Enter your title" className={inputClass} disabled={isSubmitting} />
              </div>
              <div>
                <label htmlFor={formId + '-caption'} className={labelClass}>Caption (optional)</label>
                <textarea id={formId + '-caption'} name="caption" rows={4} value={caption} onChange={event => setCaption(event.target.value)} maxLength={4000} placeholder="Write the text you want to show" className={inputClass + ' resize-y'} disabled={isSubmitting} />
              </div>
              <div>
                <label htmlFor={formId + '-category'} className={labelClass}>Category</label>
                <div className="relative">
                  <select id={formId + '-category'} name="category" value={category} onChange={event => setCategory(event.target.value)} className={inputClass + ' appearance-none pr-10'} disabled={isSubmitting}>
                    {categoryOptions.map(value => <option key={value} value={value}>{value}</option>)}
                    <option value="">Add a category…</option>
                  </select>
                  <LuChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]" />
                </div>
                {category === '' && (
                  <div className="mt-3">
                    <label htmlFor={formId + '-custom-category'} className={labelClass}>Category name</label>
                    <input id={formId + '-custom-category'} name="customCategory" value={customCategory} onChange={event => setCustomCategory(event.target.value)} required className={inputClass} disabled={isSubmitting} />
                  </div>
                )}
              </div>
              <button type="submit" disabled={isSubmitting} className="page-button w-full disabled:cursor-wait disabled:opacity-60">{isSubmitting ? 'Uploading…' : 'Upload'}</button>
            </form>

            <div className="min-w-0">
              <GalleryLibrary {...library} tab={libraryTab} onTabChange={setLibraryTab} sharedAdmin={sharedAvailable && sharedAdmin} />
              {sharedAvailable && <SharedGalleryAccess isAdmin={sharedAdmin} />}
            </div>
          </div>
        </div>
      </section>
    </PageMotion>
  );
}
