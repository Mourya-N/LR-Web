import React from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

const ORB_SIZES = {
  sm: 28,
  md: 36,
  lg: 48,
};

const WORDMARK_HEIGHTS = {
  sm: 18,
  md: 22,
  lg: 28,
};

export const BrandMark: React.FC<BrandMarkProps> = ({
  size = 'md',
  showWordmark = true,
  className = '',
}) => {
  const orbPx = ORB_SIZES[size];
  const wordmarkH = WORDMARK_HEIGHTS[size];

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'sm' ? '0.6rem' : '0.75rem',
      }}
    >
      <span
        className="lavray-orb-frame"
        style={{
          width: orbPx,
          height: orbPx,
          flexShrink: 0,
        }}
      >
        <img
          src="/assets/lavray-logo.jpg"
          alt="LAVRAY icon"
          width={orbPx}
          height={orbPx}
          loading="eager"
          decoding="async"
        />
      </span>
      {showWordmark && (
        <img
          src="/assets/lavray-wordmark.png"
          alt="LAVRAY"
          style={{
            height: wordmarkH,
            width: 'auto',
            objectFit: 'contain',
          }}
          loading="eager"
          decoding="async"
        />
      )}
    </span>
  );
};
