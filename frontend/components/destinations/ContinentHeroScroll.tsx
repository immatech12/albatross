'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface ContinentHeroScrollProps {
  name: string;
  shortDescription: string | null;
  heroImage: string;
  countriesCount: number;
}

export default function ContinentHeroScroll({
  name,
  shortDescription,
  heroImage,
  countriesCount,
}: ContinentHeroScrollProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative bg-[#0D0D0D] text-white overflow-hidden min-h-[65vh] md:min-h-[75vh] flex flex-col justify-end border-b-4 border-[#087F7B]">
      {/* Parallax Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-100 ease-out opacity-45 scale-105"
        style={{
          backgroundImage: `url(${heroImage})`,
          transform: `translateY(${scrollY * 0.18}px) scale(1.05)`,
        }}
      />

      {/* Dark Luxury Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/60 to-black/30" />

      {/* Content Container */}
      <div className="container-editorial relative z-10 py-16 md:py-24 max-w-6xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#C5A880] mb-4">
          <Link href="/destinations" className="hover:text-white transition-colors">
            DESTINATIONS
          </Link>
          <span className="text-white/40">/</span>
          <span className="text-white">CONTINENT</span>
        </div>

        {/* Big Bold Headline */}
        <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight leading-[1.02]">
          {name}
        </h1>

        {/* Short Editorial Description */}
        {shortDescription && (
          <p className="font-sans text-base sm:text-lg md:text-xl text-[#D0EEED] max-w-2xl mt-6 font-light leading-relaxed">
            {shortDescription}
          </p>
        )}

        {/* Statistics Bar */}
        <div className="pt-8 mt-8 border-t border-white/20 flex flex-wrap items-center gap-8 text-xs font-heading font-bold uppercase tracking-wider text-white/90">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#F5BD02] inline-block" />
            <span>{countriesCount} Sovereign Nations</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#087F7B] inline-block" />
            <span>Curated Travel Chronicles</span>
          </div>
        </div>
      </div>
    </section>
  );
}
