import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getList, getAllListSlugs } from '@/lib/top10Data';

interface Top10ListPageProps {
  params: Promise<{ list: string }>;
}

export async function generateStaticParams() {
  return getAllListSlugs().map((slug) => ({ list: slug }));
}

export async function generateMetadata({ params }: Top10ListPageProps): Promise<Metadata> {
  const { list: slug } = await params;
  const list = getList(slug);
  if (!list) return { title: 'Top 10 — ALBATROSS' };

  return {
    title: `${list.title} — ALBATROSS`,
    description: list.metaDescription,
    openGraph: {
      title: `${list.title} — ALBATROSS`,
      description: list.metaDescription,
      images: [{ url: list.heroImage }],
    },
    alternates: {
      canonical: `/top-10/${slug}`,
    },
  };
}

export default async function Top10ListPage({ params }: Top10ListPageProps) {
  const { list: slug } = await params;
  const list = getList(slug);
  if (!list) notFound();

  return (
    <div className="pb-24">

      {/* ─── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative bg-[#0D0D0D] text-white min-h-[50vh] flex flex-col justify-end overflow-hidden border-b-4 border-[#087F7B]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${list.heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/60 to-transparent" />

        <div className="container-editorial relative z-10 py-14 md:py-20 max-w-5xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 font-heading text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A880] mb-4">
            <Link href="/top-10" className="hover:text-white transition-colors">Top 10 Lists</Link>
            <span className="text-white/30">/</span>
            <span className="text-white">{list.category}</span>
          </nav>

          <div className="inline-block bg-[#087F7B] px-3 py-1 mb-4">
            <span className="font-heading text-[9px] font-bold uppercase tracking-[0.3em] text-white">
              EDITORIAL RANKING
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight leading-none mb-4">
            {list.title}
          </h1>
          <p className="font-sans text-base md:text-lg text-white/70 max-w-2xl leading-relaxed">
            {list.subtitle}
          </p>
        </div>
      </section>

      {/* ─── RANKED LIST ───────────────────────────────────────────────────── */}
      <section className="bg-white py-12 md:py-20">
        <div className="container-editorial max-w-5xl mx-auto">

          <div className="space-y-0">
            {list.items.map((item, idx) => (
              <article
                key={item.rank}
                className={`group grid grid-cols-1 md:grid-cols-12 gap-0 border-b border-[#E5E5E5] ${idx === 0 ? 'border-t border-[#E5E5E5]' : ''}`}
              >
                {/* Rank Number */}
                <div className="md:col-span-1 flex md:flex-col items-center md:justify-center bg-[#0D0D0D] px-4 md:px-0 py-3 md:py-0 gap-3 md:gap-0">
                  <span className="font-heading font-black text-3xl md:text-5xl text-white/20 group-hover:text-[#087F7B] transition-colors duration-300 leading-none">
                    {String(item.rank).padStart(2, '0')}
                  </span>
                </div>

                {/* Image */}
                <div className="md:col-span-4 relative aspect-[16/10] md:aspect-auto md:h-full min-h-[180px] overflow-hidden bg-[#E5E5E5]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                </div>

                {/* Content */}
                <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-center">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block border border-[#E5E5E5] px-2 py-0.5 font-heading text-[9px] font-bold uppercase tracking-wider text-[#666]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-heading font-black text-xl md:text-2xl text-[#0D0D0D] mb-3 leading-tight group-hover:text-[#087F7B] transition-colors">
                    {item.name}
                  </h2>

                  <p className="font-sans text-sm text-[#444] leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {/* Why Visit Pull-Quote */}
                  <div className="border-l-3 border-[#087F7B] pl-4 py-1 bg-[#FAF8F5]">
                    <span className="font-heading text-[9px] font-bold uppercase tracking-wider text-[#087F7B] block mb-0.5">
                      WHY IT RANKS
                    </span>
                    <p className="font-sans text-sm text-[#333] italic leading-relaxed">
                      "{item.why}"
                    </p>
                  </div>

                  {/* Explore Link */}
                  <div className="mt-5">
                    <Link
                      href={`/destinations/${item.continentSlug}`}
                      className="inline-flex items-center gap-2 font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#087F7B] hover:text-[#0D0D0D] transition-colors"
                    >
                      <span>Explore this region</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Nav — other lists */}
          <div className="mt-16 pt-8 border-t border-[#E5E5E5]">
            <div className="flex items-center justify-between mb-6">
              <span className="font-heading text-[10px] font-bold uppercase tracking-[0.25em] text-[#555]">
                MORE TOP 10 LISTS
              </span>
              <Link
                href="/top-10"
                className="font-heading text-[10px] font-bold uppercase tracking-wider text-[#087F7B] hover:text-[#0D0D0D] transition-colors"
              >
                View All Lists →
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
