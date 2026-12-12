import React from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'nav' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  className?: string;
}

const ORB_SIZES = {
  sm: 28,
  nav: 34,
  md: 40,
  lg: 54,
  xl: 68,
};

const WORDMARK_HEIGHTS = {
  sm: 18,
  nav: 22,
  md: 25,
  lg: 34,
  xl: 44,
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
      className={`brand-mark brand-mark-${size} ${className}`.trim()}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'xl' ? '1.05rem' : size === 'lg' ? '0.9rem' : '0.7rem',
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
          className="brand-wordmark-img"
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
