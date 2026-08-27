'use client';

import { useEffect, useState } from 'react';
import { api, Advertisement } from '@/lib/api';

interface AdBannerProps {
  placement: 'banner' | 'sidebar' | 'inline' | 'footer';
  className?: string;
}

export default function AdBanner({ placement, className = '' }: AdBannerProps) {
  const [ad, setAd] = useState<Advertisement | null>(null);
  const [hasTrackedImpression, setHasTrackedImpression] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadAd() {
      try {
        const res = await api.getAd(placement);
        if (isMounted && res.data) {
          setAd(res.data);
        }
      } catch {
        // Silent catch for ad failures so UI never breaks
      }
    }

    loadAd();
    return () => {
      isMounted = false;
    };
  }, [placement]);

  useEffect(() => {
    if (ad && !hasTrackedImpression) {
      api.trackImpression(ad.id, window.location.href);
      setHasTrackedImpression(true);
    }
  }, [ad, hasTrackedImpression]);

  if (!ad) return null;

  const handleClick = () => {
    api.trackClick(ad.id, window.location.href);
  };

  return (
    <div className={`border border-[#E2E2E2] bg-[#F8F7F4] p-3 text-center overflow-hidden ${className}`}>
      <div className="flex items-center justify-between mb-1.5 px-1">
        <span className="text-[9px] font-sans font-bold uppercase tracking-[0.2em] text-[#717171]">
          Partner Dispatch
        </span>
        <span className="text-[9px] text-[#717171] uppercase tracking-wider">
          Sponsored
        </span>
      </div>

      <a
        href={ad.destination_url}
        target="_blank"
        rel="noopener noreferrer sponsored"
        onClick={handleClick}
        className="group block relative overflow-hidden bg-black aspect-[21/9] sm:aspect-[4/1] max-h-40"
      >
        <div
          className="absolute inset-0 bg-cover bg-center group-hover:scale-102 transition-transform duration-500"
          style={{ backgroundImage: `url(${ad.image_url})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex items-center p-4 sm:p-6 text-left">
          <div className="max-w-md">
            <p className="font-serif text-white font-bold text-sm sm:text-lg group-hover:text-[#D0EEED] transition-colors leading-tight">
              {ad.title}
            </p>
            <span className="inline-block mt-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#087F7B] bg-white px-2.5 py-1 group-hover:bg-[#087F7B] group-hover:text-white transition-colors">
              Discover &rarr;
            </span>
          </div>
        </div>
      </a>
    </div>
  );
}
