'use client';

import { useState } from 'react';
import Link from 'next/link';

interface DestinationItem {
  id: number;
  country: string;
  category: string;
  slug: string;
  continentSlug: string;
  image: string;
}

const destinations: DestinationItem[] = [
  {
    id: 1,
    country: 'Italy',
    category: 'HERITAGE',
    slug: 'italy',
    continentSlug: 'europe',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1200&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    country: 'Croatia',
    category: 'MEDITERRANEAN',
    slug: 'croatia',
    continentSlug: 'europe',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    country: 'Switzerland',
    category: 'ALPINE',
    slug: 'switzerland',
    continentSlug: 'europe',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    country: 'Japan',
    category: 'TRADITION',
    slug: 'japan',
    continentSlug: 'asia',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&auto=format&fit=crop&q=80',
  },
  {
    id: 5,
    country: 'Egypt',
    category: 'ANTIQUITY',
    slug: 'egypt',
    continentSlug: 'africa',
    image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=1200&auto=format&fit=crop&q=80',
  },
];

export default function PopularDestinationsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((current) => (current === 0 ? destinations.length - 1 : current - 1));
  };

  const next = () => {
    setActiveIndex((current) => (current === destinations.length - 1 ? 0 : current + 1));
  };

  return (
    <section className="bg-[#0D0D0D] text-white py-20 md:py-28 overflow-hidden relative border-y-2 border-[#1A1A1A]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Centered Heading (Reference Image 1) */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-sans text-xs md:text-sm font-black uppercase tracking-[0.3em] text-white">
            POPULAR DESTINATIONS
          </h2>
        </div>

        {/* 3D / Perspective Card Deck */}
        <div className="relative flex items-center justify-center min-h-[380px] md:min-h-[460px]">
          
          {/* Left Arrow Button */}
          <button
            onClick={prev}
            className="absolute left-2 md:left-12 z-30 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
            aria-label="Previous Destination"
          >
            <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Cards Track */}
          <div className="relative w-full max-w-lg md:max-w-xl h-[360px] md:h-[440px] flex items-center justify-center">
            {destinations.map((dest, idx) => {
              const diff = (idx - activeIndex + destinations.length) % destinations.length;
              
              // Determine card offset & elevation for 3D coverflow effect
              let transform = 'scale(0.8) translateX(0) opacity-0 pointer-events-none';
              let zIndex = 0;

              if (diff === 0) {
                // Center active card
                transform = 'scale(1) translateX(0) opacity-100 z-20 shadow-2xl';
                zIndex = 20;
              } else if (diff === 1 || diff === -4) {
                // Right card
                transform = 'scale(0.85) translateX(55%) opacity-60 z-10';
                zIndex = 10;
              } else if (diff === destinations.length - 1 || diff === -1) {
                // Left card
                transform = 'scale(0.85) translateX(-55%) opacity-60 z-10';
                zIndex = 10;
              } else if (diff === 2) {
                // Far right
                transform = 'scale(0.7) translateX(105%) opacity-30 z-0';
                zIndex = 0;
              } else if (diff === destinations.length - 2) {
                // Far left
                transform = 'scale(0.7) translateX(-105%) opacity-30 z-0';
                zIndex = 0;
              }

              return (
                <div
                  key={dest.id}
                  className={`absolute inset-0 transition-all duration-500 ease-out flex items-center justify-center`}
                  style={{ zIndex }}
                >
                  <Link
                    href={`/destinations/${dest.continentSlug}/${dest.slug}`}
                    className={`block w-[280px] sm:w-[340px] md:w-[380px] h-[340px] md:h-[420px] relative overflow-hidden bg-[#1A1A1A] border border-[#333] transition-all duration-500 ${
                      diff === 0 ? 'ring-2 ring-[#087F7B]' : ''
                    }`}
                    style={{
                      transform: diff === 0 ? 'scale(1)' : diff === 1 ? 'scale(0.88) translateX(40%)' : diff === destinations.length - 1 ? 'scale(0.88) translateX(-40%)' : 'scale(0.7)',
                      opacity: diff === 0 ? 1 : 0.45,
                    }}
                  >
                    {/* Image */}
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${dest.image})` }}
                    />
                    
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />

                    {/* Centered Labels (Reference Image 1) */}
                    <div className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center">
                      <span className="text-[10px] md:text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-white/90">
                        {dest.category}
                      </span>
                      
                      {/* Yellow Accent Bar (Reference Image 1) */}
                      <span className="w-6 h-[3px] bg-[#E5A93C] my-2 block" />

                      <h3 className="font-sans text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                        {dest.country}
                      </h3>
                    </div>

                    {/* Bottom Prompt */}
                    <div className="absolute bottom-4 inset-x-0 text-center">
                      <span className="text-[10px] uppercase tracking-widest text-[#D0EEED] font-semibold">
                        Explore Chronicle &rarr;
                      </span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={next}
            className="absolute right-2 md:right-12 z-30 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
            aria-label="Next Destination"
          >
            <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

        </div>

        {/* Load More Button (Reference Image 1) */}
        <div className="text-center mt-12">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 border-2 border-white/80 text-white hover:bg-white hover:text-[#0D0D0D] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>LOAD MORE</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
