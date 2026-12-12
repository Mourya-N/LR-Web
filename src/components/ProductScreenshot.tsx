import React from 'react';
import manifest from '../../public/images/product/manifest.json';

export interface ScreenshotEntry {
  id: string;
  category: string;
  targetPath: string;
  publicUrl: string;
  title: string;
  caption: string;
  alt: string;
  aspectRatio: string;
  section: string;
  status: 'captured' | 'pending-capture';
  authenticity: 'verified-electron-capture' | 'not-yet-captured';
}

interface ProductScreenshotProps {
  slotId: string;
  fallback: React.ReactNode;
  priority?: boolean;
  className?: string;
}

export const ProductScreenshot: React.FC<ProductScreenshotProps> = ({
  slotId,
  fallback,
  priority = false,
  className = '',
}) => {
  const entry = (manifest.screenshots as ScreenshotEntry[]).find((s) => s.id === slotId);

  if (entry && entry.status === 'captured' && entry.authenticity === 'verified-electron-capture') {
    return (
      <figure
        className={`product-screenshot-figure ${className}`.trim()}
        data-screenshot-slot={slotId}
        data-authenticity={entry.authenticity}
      >
        <div
          className="product-screenshot-frame"
          style={{ aspectRatio: entry.aspectRatio }}
        >
          <img
            src={entry.publicUrl}
            alt={entry.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="product-screenshot-img"
          />
        </div>
        <figcaption className="preview-disclaimer">{entry.caption}</figcaption>
      </figure>
    );
  }

  return (
    <div data-screenshot-slot={slotId} data-authenticity="illustrative-fallback" className={className}>
      {fallback}
    </div>
  );
};
