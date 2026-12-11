import React, { useState } from 'react';
import { BRAND_ASSETS } from '../data/presentationData';

interface BrandMarkProps {
  variant?: 'medallion' | 'plaque' | 'compact';
  dark?: boolean;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'medallion',
  dark = true,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (variant === 'compact') {
    return (
      <div
        className={`inline-flex items-center justify-center px-2.5 py-1 rounded shrink-0 ${
          dark ? 'bg-[#F4F1EA]/90' : 'bg-transparent'
        } ${className}`}
      >
        {!imgFailed ? (
          <img
            src={BRAND_ASSETS.officialLogo}
            alt="شعار أسمنت الميزان الرسمي"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-8 w-auto object-contain select-none"
          />
        ) : (
          <span className="text-xs font-semibold text-[#0B2241]">
            أسمنت الميزان
          </span>
        )}
      </div>
    );
  }

  if (variant === 'plaque') {
    return (
      <div
        className={`relative rounded-xl p-3 flex items-center justify-center ${
          dark ? 'bg-[#F4F1EA]/92' : 'bg-transparent'
        } ${className}`}
      >
        {!imgFailed ? (
          <img
            src={BRAND_ASSETS.officialLogo}
            alt="شعار أسمنت الميزان الرسمي"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="max-h-full max-w-full object-contain select-none"
          />
        ) : (
          <div className="text-center text-[#0B2241] font-display text-xl font-bold">
            أسمنت الميزان
          </div>
        )}
      </div>
    );
  }

  // Medallion centerpiece: soft ambient radial light on dark navy so the transparent logo pops cleanly with no opaque white box
  return (
    <div
      className={`relative flex items-center justify-center p-6 ${className}`}
      style={{
        background: dark
          ? 'radial-gradient(circle, rgba(244,241,234,0.92) 0%, rgba(221,187,130,0.34) 50%, rgba(7,22,43,0) 72%)'
          : 'none',
      }}
    >
      {!imgFailed ? (
        <img
          src={BRAND_ASSETS.officialLogo}
          alt="شعار أسمنت الميزان الرسمي"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain select-none"
        />
      ) : (
        <div className="text-center">
          <div className="font-display text-2xl font-bold text-[#0B2241]">
            أسمنت الميزان
          </div>
        </div>
      )}
    </div>
  );
};
