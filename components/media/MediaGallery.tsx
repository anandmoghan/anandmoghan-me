'use client';

import { useEffect, useState } from 'react';
import type { MediaAsset } from '@/lib/types';
import ResponsiveImage from './ResponsiveImage';

/** A grid of images; each opens full size over the page. */
export default function MediaGallery({ images }: { images: MediaAsset[] }) {
  const [selected, setSelected] = useState<MediaAsset | null>(null);
  const close = () => setSelected(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image) => (
          <button
            key={image.path}
            type="button"
            className="group relative block overflow-hidden rounded-lg bg-subtle text-left transition-transform hover:scale-105"
            onClick={() => setSelected(image)}
          >
            <ResponsiveImage src={image.publicUrl} alt={image.filename} className="h-64 w-full object-cover" />
            <span className="absolute inset-0 flex items-end bg-black bg-opacity-0 transition-opacity group-hover:bg-opacity-30">
              <span className="truncate p-4 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                {image.filename}
              </span>
            </span>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selected.filename}
          onClick={close}
        >
          <div className="relative max-h-full max-w-7xl">
            <button
              type="button"
              autoFocus
              className="absolute right-4 top-4 text-white transition-colors hover:text-gray-300"
              onClick={close}
              aria-label="Close"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img src={selected.publicUrl} alt={selected.filename} className="max-h-[90vh] max-w-full object-contain" />
            <p className="mt-4 text-center font-medium text-white">{selected.filename}</p>
          </div>
        </div>
      )}
    </>
  );
}
