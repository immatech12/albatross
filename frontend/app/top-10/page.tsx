import { Metadata } from 'next';
import Link from 'next/link';
import { TOP10_LISTS } from '@/lib/top10Data';

export const metadata: Metadata = {
  title: 'Top 10 Travel Lists — ALBATROSS',
  description: 'Curated Top 10 lists of the world\'s most extraordinary destinations — from hidden gems to ocean wonders. ALBATROSS editorial rankings for the curious traveller.',
  openGraph: {
    title: 'Top 10 Travel Lists — ALBATROSS',
    description: 'Discover the world\'s most extraordinary destinations through ALBATROSS curated Top 10 editorial rankings.',
  },
};

export default function Top10HubPage() {
  return (
    <div className="pb-24">

      {/* ─── HERO ──────────────────────────────────────────────────────────── */}
      <section className="bg-[#0D0D0D] text-white py-20 md:py-28 border-b-4 border-[#087F7B]">
        <div className="container-editorial max-w-5xl mx-auto text-center">
          <span className="font-heading text-[10px] font-bold uppercase tracking-[0.35em] text-[#087F7B] block mb-4">
            EDITORIAL RANKINGS
          </span>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight leading-none mb-6">
            Top 10 Lists
          </h1>
          <p className="font-sans text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Curated editorial rankings of the world's most extraordinary destinations. Whether you're planning a journey or exploring the world from home — these are the places every curious mind should know.
          </p>
        </div>
      </section>

      {/* ─── LIST GRID ─────────────────────────────────────────────────────── */}
      <section className="bg-[#F5F5F5] py-16 md:py-24">
        <div className="container-editorial max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {TOP10_LISTS.map((list) => (
              <Link
                key={list.slug}
                href={`/top-10/${list.slug}`}
                className="group block bg-white border border-[#E5E5E5] hover:border-[#0D0D0D] hover:shadow-xl transition-all duration-300"
              >
                {/* Card Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E5E5E5]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 opacity-80"
                    style={{ backgroundImage: `url(${list.heroImage})` }}
                  />
                  {/* Category badge */}
                  <div className="absolute top-0 left-0 bg-[#087F7B] px-3 py-1.5">
                    <span className="font-heading text-[9px] font-bold uppercase tracking-[0.25em] text-white">
                      {list.category}
                    </span>
                  </div>
                  {/* Rank badge */}
                  <div className="absolute bottom-3 right-3 bg-[#087F7B] px-2 py-1">
                    <span className="font-heading text-[10px] font-black text-white tracking-wider">
                      TOP 10
                    </span>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-6">
                  <h2 className="font-heading font-extrabold text-lg text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-tight mb-2">
                    {list.title}
                  </h2>
                  <p className="font-sans text-xs text-[#666] leading-relaxed line-clamp-2">
                    {list.subtitle}
                  </p>
                  <div className="mt-4 flex items-center gap-1 font-heading text-[10px] font-bold uppercase tracking-wider text-[#087F7B] group-hover:text-[#0D0D0D] transition-colors">
                    <span>READ LIST</span>
                    <span>&rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
