'use client';

import Link from 'next/link';

export default function RegionalSpotlight() {
  return (
    <section className="bg-[#F5F5F5] py-16 md:py-24 border-t border-[#E5E5E5]">
      <div className="container-editorial">
        
        {/* Centered Heading (Reference Image 2) */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title-bold text-2xl sm:text-3xl md:text-4xl text-[#0D0D0D]">
            COUNTRIES IN AFRICA
          </h2>
        </div>

        {/* Asymmetric 2-Card Layout (Reference Image 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 max-w-6xl mx-auto items-stretch">
          
          {/* Left Card: Large Full-Bleed Featured Card (Algeria) */}
          <div className="lg:col-span-8 group relative aspect-[16/11] sm:aspect-[16/10] overflow-hidden bg-[#0D0D0D] border border-[#E5E5E5] shadow-sm">
            <Link href="/destinations/africa/egypt" className="block w-full h-full">
              {/* Photo */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1400&auto=format&fit=crop&q=85')` }}
              />

              {/* Dark Gradient Overlay for bottom text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Bottom Text (Matching Reference Image 2) */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10">
                <span className="text-[10px] sm:text-[11px] font-heading font-bold uppercase tracking-[0.22em] text-white/90 block mb-1">
                  TRAVEL
                </span>
                <h3 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
                  Algeria
                </h3>
              </div>
            </Link>
          </div>

          {/* Right Card: Standard Card (Angola) */}
          <div className="lg:col-span-4 destination-card-white group">
            {/* Top Photo */}
            <Link
              href="/destinations/africa/egypt"
              className="relative aspect-[4/3] overflow-hidden bg-[#E5E5E5] block"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900&auto=format&fit=crop&q=85')` }}
              />
            </Link>

            {/* Bottom White Container (Matching Reference Image 2) */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white">
              <div>
                <span className="category-overline mb-2">
                  TRAVEL
                </span>
                <Link href="/destinations/africa/egypt" className="block">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-tight">
                    Angola
                  </h3>
                </Link>
              </div>

              <div className="pt-6 mt-4">
                <Link
                  href="/destinations/africa/egypt"
                  className="see-guide-link"
                >
                  SEE GUIDE
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
