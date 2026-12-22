'use client';

import { useState } from 'react';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
}

/** A lazy image that holds its place with a spinner while loading and says so when it fails. */
export default function ResponsiveImage({ src, alt, className = '' }: ResponsiveImageProps) {
  const [state, setState] = useState<'loading' | 'loaded' | 'failed'>('loading');

  if (state === 'failed') {
    return (
      <div className={`flex items-center justify-center bg-subtle ${className}`}>
        <p className="p-4 text-sm text-muted">Failed to load image</p>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {state === 'loading' && (
        <div className="absolute inset-0 flex animate-pulse items-center justify-center bg-subtle">
          <svg className="h-8 w-8 animate-spin text-muted" fill="none" viewBox="0 0 24 24" aria-hidden>
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
      )}
      <img
        // An image that finished before hydration never fires onLoad.
        ref={(img) => {
          if (img?.complete && img.naturalWidth > 0) setState('loaded');
        }}
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setState('loaded')}
        onError={() => setState('failed')}
        className={`${state === 'loaded' ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
      />
    </div>
  );
}
