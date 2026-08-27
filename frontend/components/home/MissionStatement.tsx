import Link from 'next/link';

export default function MissionStatement() {
  return (
    <section className="bg-white py-20 md:py-28 border-t border-b border-[#E5E5E5]">
      <div className="container-editorial max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-heading text-[10px] font-bold uppercase tracking-[0.35em] text-[#087F7B] block mb-3">
            WHY ALBATROSS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-[#0D0D0D] uppercase tracking-tight leading-tight">
            Discovery Belongs to Everyone
          </h2>
          <div className="w-12 h-0.5 bg-[#087F7B] mx-auto mt-6" />
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#E5E5E5]">

          {/* Pillar 1 — Destination Guides */}
          <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-[#E5E5E5] group hover:bg-[#0D0D0D] transition-colors duration-300">
            <div className="w-10 h-10 bg-[#087F7B] flex items-center justify-center mb-6 group-hover:bg-[#065E5B] transition-colors">
              <svg className="w-5 h-5 text-white transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
              </svg>
            </div>
            <span className="font-heading text-[9px] font-bold uppercase tracking-[0.3em] text-[#087F7B] group-hover:text-[#0AA39E] block mb-3 transition-colors">
              01 — DESTINATION INTELLIGENCE
            </span>
            <h3 className="font-heading font-black text-xl text-[#0D0D0D] group-hover:text-white transition-colors mb-4 leading-tight">
              Plan Your Perfect Journey
            </h3>
            <p className="font-sans text-sm text-[#555] group-hover:text-white/70 transition-colors leading-relaxed mb-6">
              Deep, authoritative country and city guides written by editorial experts — covering history, culture, gastronomy, timing, and logistics for travelers who want to go beyond the surface.
            </p>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1.5 font-heading text-[10px] font-bold uppercase tracking-wider text-[#087F7B] group-hover:text-[#0AA39E] transition-colors"
            >
              <span>Explore Destinations</span>
              <span>&rarr;</span>
            </Link>
          </div>

          {/* Pillar 2 — Virtual Travel */}
          <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-[#E5E5E5] group hover:bg-[#0D0D0D] transition-colors duration-300">
            <div className="w-10 h-10 bg-[#087F7B] flex items-center justify-center mb-6 group-hover:bg-[#065E5B] transition-colors">
              <svg className="w-5 h-5 text-white transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.951V18a1 1 0 01-1.447.894L15 17M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="font-heading text-[9px] font-bold uppercase tracking-[0.3em] text-[#087F7B] group-hover:text-[#0AA39E] block mb-3 transition-colors">
              02 — VIRTUAL TRAVEL
            </span>
            <h3 className="font-heading font-black text-xl text-[#0D0D0D] group-hover:text-white transition-colors mb-4 leading-tight">
              See the World from Home
            </h3>
            <p className="font-sans text-sm text-[#555] group-hover:text-white/70 transition-colors leading-relaxed mb-6">
              Immersive writing, curated photography, and embedded 4K films crafted so you can experience the essence of the world's most extraordinary places — no passport, no budget required. Travel is a feeling. We deliver it.
            </p>
            <Link
              href="/videos"
              className="inline-flex items-center gap-1.5 font-heading text-[10px] font-bold uppercase tracking-wider text-[#087F7B] group-hover:text-[#0AA39E] transition-colors"
            >
              <span>Watch Films</span>
              <span>&rarr;</span>
            </Link>
          </div>

          {/* Pillar 3 — Top 10 Lists */}
          <div className="p-8 md:p-10 group hover:bg-[#0D0D0D] transition-colors duration-300">
            <div className="w-10 h-10 bg-[#087F7B] flex items-center justify-center mb-6 group-hover:bg-[#065E5B] transition-colors">
              <svg className="w-5 h-5 text-white transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span className="font-heading text-[9px] font-bold uppercase tracking-[0.3em] text-[#087F7B] group-hover:text-[#0AA39E] block mb-3 transition-colors">
              03 — EDITORIAL RANKINGS
            </span>
            <h3 className="font-heading font-black text-xl text-[#0D0D0D] group-hover:text-white transition-colors mb-4 leading-tight">
              Top 10 Lists & Curated Rankings
            </h3>
            <p className="font-sans text-sm text-[#555] group-hover:text-white/70 transition-colors leading-relaxed mb-6">
              Curated editorial rankings of the world's most extraordinary destinations — Top 10 Places in the World, Top 10 Mysteries, Top 10 Ocean Wonders, Hidden Gems, and more. The internet's best-researched travel lists.
            </p>
            <Link
              href="/top-10"
              className="inline-flex items-center gap-1.5 font-heading text-[10px] font-bold uppercase tracking-wider text-[#087F7B] group-hover:text-[#0AA39E] transition-colors"
            >
              <span>Browse Top 10 Lists</span>
              <span>&rarr;</span>
            </Link>
          </div>

        </div>

        {/* Bottom Quote */}
        <div className="text-center mt-12">
          <p className="font-sans text-sm text-[#888] max-w-xl mx-auto leading-relaxed italic">
            "Real places. Real stories. No passport required — but a curious mind is essential."
          </p>
        </div>

      </div>
    </section>
  );
}
