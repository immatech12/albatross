'use client';

import Link from 'next/link';

export default function DestinationGuideSpotlight() {
  return (
    <section className="bg-[#F5F5F5] py-16 md:py-24 border-t border-[#E5E5E5]">
      <div className="container-editorial max-w-6xl mx-auto">
        
        {/* Header (Reference Image 4) */}
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1 h-3.5 bg-[#0D0D0D] inline-block" />
            <span className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#0D0D0D]">
              TRAVEL
            </span>
            <span className="w-1 h-3.5 bg-[#0D0D0D] inline-block" />
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D0D0D] tracking-tight">
            Cairo Travel Guide
          </h2>
        </div>

        {/* 2-Story Editorial Split Grid (Reference Image 4) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* Left Lead Story Card (Wide Full-Bleed with Bottom Overlay) */}
          <div className="lg:col-span-8 group relative aspect-[16/11] sm:aspect-[16/10] overflow-hidden bg-[#0D0D0D] border border-[#E5E5E5] shadow-sm">
            <Link href="/stories/salt-fire-and-stone-the-culinary-soul-of-the-dalmatian-coast" className="block w-full h-full">
              {/* Photo: Atmospheric Historic Market / Khan el-Khalili */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=1400&auto=format&fit=crop&q=85')` }}
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

              {/* Text Container (Matching Reference Image 4) */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10">
                <span className="text-[10px] sm:text-[11px] font-heading font-bold uppercase tracking-[0.22em] text-white/90 block mb-2">
                  TRAVEL
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
                  The essential guide to visiting Cairo&apos;s historic quarters
                </h3>
              </div>
            </Link>
          </div>

          {/* Right Secondary Story Card (White Box with Heading) */}
          <div className="lg:col-span-4 destination-card-white group">
            {/* Top Photo */}
            <Link
              href="/stories/walking-the-stone-sentinel-the-untold-story-of-dubrovniks-city-walls"
              className="relative aspect-[4/3] overflow-hidden bg-[#E5E5E5] block"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=900&auto=format&fit=crop&q=85')` }}
              />
            </Link>

            {/* Bottom White Container (Matching Reference Image 4) */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white">
              <div>
                <span className="category-overline mb-2">
                  TRAVEL
                </span>
                
                <Link
                  href="/stories/walking-the-stone-sentinel-the-untold-story-of-dubrovniks-city-walls"
                  className="block"
                >
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-snug">
                    The Grand Egyptian Museum is opening in full—here&apos;s what to know
                  </h3>
                </Link>
              </div>

              <div className="pt-6 mt-4">
                <Link
                  href="/stories/walking-the-stone-sentinel-the-untold-story-of-dubrovniks-city-walls"
                  className="see-guide-link"
                >
                  READ STORY
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
