import React, { useState } from 'react';
import { LuTrash2, LuVideo } from 'react-icons/lu';
import { deleteGalleryItem } from '../lib/supabase';

export default function GalleryLibrary({ photos, videos, tab, onTabChange, loading, refresh, sharedAdmin }) {
  const [pendingRemoval, setPendingRemoval] = useState(null);
  const [removing, setRemoving] = useState(false);
  const [notice, setNotice] = useState(null);
  const items = tab === 'videos' ? videos : photos;

  const confirmRemoval = async () => {
    const { item, shared } = pendingRemoval;
    setRemoving(true);
    setNotice(null);
    try {
      await deleteGalleryItem(item, { shared });
      setPendingRemoval(null);
      setNotice({ text: shared ? 'Removed from the gallery.' : 'Removed in this browser.' });
    } catch (error) {
      setNotice({ error: true, text: error.message || 'Could not remove this item. Try again.' });
    } finally {
      setRemoving(false);
    }
  };

  return (
    <div className="s-card min-w-0 bg-white p-5 sm:p-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="!text-2xl">Gallery library</h2>
        <button type="button" onClick={refresh} disabled={loading || removing} className="text-[#a8350d] underline underline-offset-4 disabled:opacity-60">Refresh</button>
      </div>

      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Media type">
        {[['photos', 'Photos', photos.length], ['videos', 'Videos', videos.length]].map(([value, label, count]) => (
          <button
            key={value}
            type="button"
            aria-pressed={tab === value}
            disabled={removing}
            onClick={() => { setPendingRemoval(null); onTabChange(value); }}
            className={`min-h-11 rounded-lg border px-4 py-2 ${tab === value ? 'border-[#001134] bg-[#001134] text-white' : 'border-[#cbd5e1] text-[#001134] hover:border-[#ff571d]'}`}
          >
            {label} ({count})
          </button>
        ))}
      </div>

      {notice && <p role={notice.error ? 'alert' : 'status'} className={`mb-4 ${notice.error ? 'text-red-700' : 'text-emerald-700'}`}>{notice.text}</p>}

      {items.length ? (
        <ul className="max-h-[700px] space-y-3 overflow-y-auto">
          {items.map(item => (
            <li key={item.id} className="rounded-lg border border-[#e2e8f0] p-3">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
                {item.media_type === 'video' ? (
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded bg-[#031230] sm:h-20 sm:w-24">
                    <video src={item.src} muted playsInline preload="metadata" aria-hidden="true" className="h-full w-full object-cover" />
                    <LuVideo className="absolute bottom-1 right-1 h-4 w-4 text-white" aria-hidden="true" />
                  </div>
                ) : <img src={item.image} alt="" loading="lazy" className="h-16 w-20 shrink-0 rounded bg-[#f4f6f9] object-cover sm:h-20 sm:w-24" />}

                <div className="min-w-0 flex-1">
                  <h3 className="!text-base break-words">{item.title}</h3>
                  {item.caption && <p className="mt-1 line-clamp-2 whitespace-pre-wrap break-words !text-sm text-[#64748b]">{item.caption}</p>}
                  {item.storage === 'local' && <span className="text-sm text-[#64748b]">This browser</span>}
                </div>

                <button
                  type="button"
                  aria-label={`Delete ${item.title}`}
                  title="Delete"
                  disabled={removing}
                  onClick={() => { setNotice(null); setPendingRemoval({ item, shared: sharedAdmin && item.storage !== 'local' }); }}
                  className="col-start-2 inline-flex min-h-11 items-center gap-2 justify-self-start rounded-lg px-2 text-red-700 hover:bg-red-50 disabled:opacity-60 sm:col-start-3 sm:justify-self-end"
                >
                  <LuTrash2 className="h-4 w-4" aria-hidden="true" />
                  Delete
                </button>
              </div>

              {pendingRemoval?.item.id === item.id && (
                <div className="mt-3 rounded-lg bg-[#f4f6f9] p-3">
                  <p className="!text-sm">{pendingRemoval.shared ? 'Remove this item from the gallery for all visitors?' : 'Remove this item from the gallery in this browser?'}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button type="button" disabled={removing} onClick={() => setPendingRemoval(null)} className="min-h-11 rounded border border-[#cbd5e1] px-3">Cancel</button>
                    <button type="button" disabled={removing} onClick={confirmRemoval} className="min-h-11 rounded bg-red-700 px-3 text-white hover:bg-red-800">{removing ? 'Deleting…' : 'Confirm delete'}</button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : <p className="text-[#64748b]">{loading ? 'Loading gallery…' : `No ${tab} yet.`}</p>}
    </div>
  );
}
