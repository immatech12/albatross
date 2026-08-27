import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Our Mission — ALBATROSS',
  description: 'The world is closer than you think. Learn about ALBATROSS — an independent global exploration archive and virtual travel journal dedicated to making world discovery accessible to all.',
  openGraph: {
    title: 'About Our Mission — ALBATROSS',
    description: 'The world is closer than you think. Discover the mission behind ALBATROSS.',
  },
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8F5] pb-24 text-[#0D0D0D]">

      {/* ─── 1. TOP HEADER & BRAND ACCENT ────────────────────────────────────── */}
      <section className="pt-16 pb-12 text-center">
        <div className="container-editorial max-w-5xl mx-auto px-6">
          <span className="text-[10px] font-heading font-bold uppercase tracking-[0.35em] text-[#087F7B] block mb-3">
            OUR PURPOSE &bull; ALBATROSS JOURNAL
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#0D0D0D] uppercase tracking-tight leading-tight">
            ALBATROSS GLOBAL MISSION
          </h1>
          {/* Brand Accent Bar */}
          <div className="w-16 h-1 bg-[#087F7B] mx-auto mt-6" />
        </div>
      </section>

      {/* ─── 2. TWO-COLUMN FEATURED MISSION HERO (Reference Image 2) ─────────── */}
      <section className="py-8 md:py-12">
        <div className="max-w-[1320px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center bg-white border border-[#EBE7DF] p-6 sm:p-10 md:p-14 shadow-sm">
            
            {/* Left Column: Big Impact Photograph */}
            <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden bg-[#0D0D0D] border border-[#E2E2E2]">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1200&auto=format&fit=crop&q=85')`,
                }}
              />
              <div className="absolute top-4 left-4 bg-[#087F7B] text-white px-3 py-1 text-[9px] font-heading font-bold tracking-[0.25em] uppercase">
                EXPEDITION ARCHIVE
              </div>
            </div>

            {/* Right Column: Mission Editorial Copy */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#087F7B] block">
                THE WORLD IS CLOSER THAN YOU THINK.
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0D0D0D] leading-tight tracking-tight">
                Albatross&apos;s global exploration &amp; storytelling initiative
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#3A3A3A] font-light leading-relaxed">
                <p>
                  ALBATROSS was founded on a simple, enduring belief: <strong>geographic and cultural discovery belongs to all humankind</strong>. While traditional travel publications cater exclusively to luxury jetsetters, our mission is fundamentally different.
                </p>
                <p>
                  We chronicle the planet for both travelers on the road and dreamers at home. If you have the means to travel, we give you the most rigorous, authoritatively researched cultural guides on earth. But if you cannot afford to leave your home, ALBATROSS is designed so that stepping onto our platform feels like stepping onto a plane.
                </p>
                <p>
                  Through longform documentary prose, 4K on-location cinematography, and meticulously verified historical archives, we bring the smell of spice markets in Cairo, the silent chill of Patagonian glaciers, and the sacred echoes of ancient temples directly to you.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/destinations"
                  className="btn-teal text-xs py-3 px-6 tracking-widest uppercase font-bold"
                >
                  Explore The Globe &rarr;
                </Link>
                <Link
                  href="/top-10"
                  className="btn-outline text-xs py-3 px-6 tracking-widest uppercase font-bold bg-white"
                >
                  View Top 10 Lists
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 3. THREE IMPACT CARDS (Reference Image 2) ────────────────────────── */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6 md:px-12">
          
          <div className="mb-10 pb-4 border-b border-[#DDD7CD]">
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#087F7B] block mb-1">
              PILLARS OF IMPACT
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0D0D0D]">
              How ALBATROSS serves the curious mind
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Impact Card 1: Virtual Travel */}
            <div className="group bg-white border border-[#EBE7DF] overflow-hidden hover:border-[#087F7B] transition-all duration-300">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0D0D0D]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=80')`,
                  }}
                />
              </div>
              <div className="p-6 space-y-3">
                <span className="text-[9px] font-heading font-bold uppercase tracking-[0.25em] text-[#087F7B] block">
                  IMPACT &bull; VIRTUAL EXPEDITIONS
                </span>
                <h4 className="font-heading font-black text-base text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-snug">
                  Democratizing world exploration for anyone without a travel budget
                </h4>
                <p className="text-xs text-[#666] leading-relaxed">
                  Immersive sensory writing and curated documentary films that transport readers to the farthest corners of the earth for free.
                </p>
              </div>
            </div>

            {/* Impact Card 2: Cultural Preservation */}
            <div className="group bg-white border border-[#EBE7DF] overflow-hidden hover:border-[#087F7B] transition-all duration-300">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0D0D0D]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1539020140153-e479b8c1e7e6?w=800&auto=format&fit=crop&q=80')`,
                  }}
                />
              </div>
              <div className="p-6 space-y-3">
                <span className="text-[9px] font-heading font-bold uppercase tracking-[0.25em] text-[#087F7B] block">
                  IMPACT &bull; LIVING HERITAGE
                </span>
                <h4 className="font-heading font-black text-base text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-snug">
                  Preserving indigenous architectural wisdom and culinary folklore
                </h4>
                <p className="text-xs text-[#666] leading-relaxed">
                  Deep-dive field essays documenting century-old traditions, crafts, and foodways that risk being lost to hyper-modernization.
                </p>
              </div>
            </div>

            {/* Impact Card 3: Conservation & Wildlife */}
            <div className="group bg-white border border-[#EBE7DF] overflow-hidden hover:border-[#087F7B] transition-all duration-300">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0D0D0D]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&auto=format&fit=crop&q=80')`,
                  }}
                />
              </div>
              <div className="p-6 space-y-3">
                <span className="text-[9px] font-heading font-bold uppercase tracking-[0.25em] text-[#087F7B] block">
                  IMPACT &bull; CONSERVATION
                </span>
                <h4 className="font-heading font-black text-base text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-snug">
                  Illuminating Earth&apos;s wildlife frontiers and fragile ecosystems
                </h4>
                <p className="text-xs text-[#666] leading-relaxed">
                  Supporting ethical travel intelligence and raising awareness for national parks, marine reserves, and wilderness corridors.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─── 4. QUOTE BANNER ─────────────────────────────────────────────────── */}
      <section className="bg-[#087F7B] text-white py-16">
        <div className="container-editorial max-w-4xl mx-auto text-center px-6">
          <p className="font-heading text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight leading-relaxed mb-4">
            &ldquo;The world is closer than you think.&rdquo;
          </p>
          <span className="text-xs font-heading font-bold tracking-[0.3em] uppercase text-white/80">
            &bull; ALBATROSS JOURNAL OF GLOBAL DISCOVERY &bull;
          </span>
        </div>
      </section>

    </div>
  );
}
