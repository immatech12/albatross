'use client';

import Link from 'next/link';

export default function HeroLuxurySplit() {
  return (
    <section className="bg-[#FAF8F5] pt-12 pb-20 md:pt-20 md:pb-28 border-b border-[#EBE7DF]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Bold Luxury Typography (Reference Image 5) */}
          <div className="lg:col-span-6 space-y-8 pr-0 lg:pr-8">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#087F7B]" />
              <span className="text-[11px] font-heading font-bold uppercase tracking-[0.25em] text-[#087F7B]">
                THE WORLD IS CLOSER THAN YOU THINK.
              </span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[#0D0D0D] tracking-tight leading-[1.05] uppercase">
              Global Discovery for Every Curious Mind
            </h1>

            <p className="font-sans text-base sm:text-lg md:text-xl text-[#3A3A3A] font-light leading-relaxed max-w-xl">
              From deep on-location cultural intelligence to free immersive virtual expeditions — we chronicle the world&apos;s most extraordinary places so you can experience them anywhere.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/destinations"
                className="btn-teal text-xs py-3.5 px-8 tracking-widest"
              >
                Explore Destinations &rarr;
              </Link>
              <Link
                href="/stories"
                className="btn-outline text-xs py-3.5 px-8 tracking-widest bg-white"
              >
                Read Dispatches
              </Link>
            </div>
          </div>

          {/* Right Column: Asymmetric 4-Photo Luxury Collage (Reference Image 5) */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              
              {/* Left Photo Column */}
              <div className="col-span-6 space-y-4">
                {/* Top Landscape Photo */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0D0D0D] border border-[#E2E2E2] shadow-sm group">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&auto=format&fit=crop&q=80')` }}
                  />
                </div>

                {/* Bottom Portrait Photo (Tall) */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#0D0D0D] border border-[#E2E2E2] shadow-sm group">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop&q=80')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                    <span className="text-[10px] text-white font-bold tracking-widest uppercase bg-black/40 px-2 py-0.5 backdrop-blur-xs">
                      Grand Mosque, Abu Dhabi
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Photo Column */}
              <div className="col-span-6 space-y-4 pt-6 md:pt-10">
                {/* Top Tall Portrait Photo (Videographer / Traveler on Bus) */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#0D0D0D] border border-[#E2E2E2] shadow-sm group">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop&q=80')` }}
                  />
                  <div className="absolute top-3 right-3">
                    <span className="badge text-[9px]">4K Film</span>
                  </div>
                </div>

                {/* Bottom Landscape Photo (Cenote / Sea View) */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0D0D0D] border border-[#E2E2E2] shadow-sm group">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80')` }}
                  />
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
