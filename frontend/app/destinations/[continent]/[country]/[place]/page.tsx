import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { api } from '@/lib/api';
import SocialShare from '@/components/place/SocialShare';
import YouMayAlsoLike from '@/components/place/YouMayAlsoLike';
import AdBanner from '@/components/ui/AdBanner';

interface PlacePageProps {
  params: Promise<{ continent: string; country: string; place: string }>;
}

export async function generateMetadata({ params }: PlacePageProps): Promise<Metadata> {
  const { place: slug } = await params;
  try {
    const res = await api.getPlace(slug);
    const p = res.data;
    return {
      title: `${p.name} — Complete Travel Guide`,
        description: p.short_description ?? `Discover ${p.name}: what to see, why visit, where to eat, and expert travel notes.`,
      openGraph: {
        title: `${p.name} — ALBATROSS`,
        description: p.short_description ?? undefined,
        images: p.hero_image ? [{ url: p.hero_image }] : [],
      },
    };
  } catch {
    return { title: 'Place Chronicle — ALBATROSS' };
  }
}

export const revalidate = 60;

// Default related topics per place type
const PLACE_TOPICS: Record<string, string[]> = {
  cairo: ['History', 'Architecture', 'Food & Markets', 'Archaeology', 'City Life'],
  luxor: ['Ancient Egypt', 'Archaeology', 'Deserts', 'Heritage', 'Adventure'],
  aswan: ['Nile River', 'Nubian Culture', 'History', 'Serene Escapes'],
  alexandria: ['Mediterranean', 'History', 'Seafood', 'Architecture'],
  'siwa-oasis': ['Deserts', 'Off the Beaten Path', 'Nature', 'Oases'],
  dahab: ['Diving', 'Red Sea', 'Adventure', 'Sinai', 'Beaches'],
};

function getTopics(slug: string): string[] {
  return PLACE_TOPICS[slug] || ['Travel', 'Exploration', 'Culture', 'Discovery'];
}

export default async function PlacePage({ params }: PlacePageProps) {
  const { continent: continentSlug, country: countrySlug, place: placeSlug } = await params;

  let place: any = null;
  let stories: any[] = [];

  try {
    const [pRes, sRes] = await Promise.allSettled([
      api.getPlace(placeSlug),
      api.getPlaceStories(placeSlug),
    ]);

    if (pRes.status === 'fulfilled') place = pRes.value.data;
    if (sRes.status === 'fulfilled') stories = sRes.value.data || [];
  } catch (err) {
    notFound();
  }

  if (!place) notFound();

  const heroImage = place.hero_image || 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=2000&auto=format&fit=crop&q=85';
  const topics = getTopics(placeSlug);
  const relatedStories = stories.slice(0, 3);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const pageUrl = `${siteUrl}/destinations/${continentSlug}/${countrySlug}/${placeSlug}`;

  return (
    <div className="pb-24">

      {/* ─── 1. LUXURY FULL-BLEED HERO ───────────────────────────────────────── */}
      <section className="relative bg-[#0D0D0D] text-white min-h-[65vh] md:min-h-[75vh] flex flex-col justify-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50 scale-105"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/55 to-black/20" />

        <div className="container-editorial relative z-10 py-14 md:py-20 max-w-5xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 font-heading text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A880] mb-5">
            <Link href="/destinations" className="hover:text-white transition-colors">Destinations</Link>
            <span className="text-white/30">/</span>
            <Link href={`/destinations/${continentSlug}`} className="hover:text-white transition-colors">
              {place.continent?.name || continentSlug}
            </Link>
            <span className="text-white/30">/</span>
            <Link href={`/destinations/${continentSlug}/${countrySlug}`} className="hover:text-white transition-colors">
              {place.country?.name || countrySlug}
            </Link>
          </nav>

          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight leading-none mb-4">
            {place.name}
          </h1>

          {place.short_description && (
            <p className="font-sans text-lg md:text-xl text-[#D0EEED] max-w-2xl font-light leading-relaxed">
              {place.short_description}
            </p>
          )}

          {/* Stats row */}
          <div className="pt-8 mt-8 border-t border-white/20 flex flex-wrap items-center gap-8 text-[10px] font-heading font-bold uppercase tracking-wider text-white/80">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#087F7B] inline-block" />
              <span>{place.country?.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#0AA39E] inline-block" />
              <span>Curated Editorial Guide</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-white/40 inline-block" />
              <span>Virtual & In-Person Travel</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. AUTHOR BYLINE + SOCIAL SHARE BAR ─────────────────────────────── */}
      <div className="bg-white border-b border-[#E5E5E5]">
        <div className="container-editorial max-w-5xl mx-auto py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-sans text-xs text-[#555]">
                <span className="font-heading font-bold text-[#0D0D0D] text-xs">By ALBATROSS Editorial</span>
                <span className="mx-2 text-[#CCC]">|</span>
                <span>TRAVEL & DESTINATION GUIDE</span>
              </p>
            </div>
            <SocialShare title={`${place.name} — ALBATROSS Travel Guide`} url={pageUrl} />
          </div>
        </div>
      </div>

      {/* ─── 3. MAIN EDITORIAL CONTENT + SIDEBAR ─────────────────────────────── */}
      <section className="bg-white py-12 md:py-16">
        <div className="container-editorial max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* ── Main Content Column ─────────────────────────────────────────── */}
            <div className="lg:col-span-8 space-y-10">

              {/* About */}
              {place.description && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-1 h-4 bg-[#087F7B] inline-block" />
                    <span className="font-heading text-[10px] font-bold uppercase tracking-[0.25em] text-[#087F7B]">
                      OVERVIEW
                    </span>
                  </div>
                  <div
                    className="prose-editorial text-[#2B2B2B] leading-[1.85] text-base"
                    dangerouslySetInnerHTML={{ __html: place.description }}
                  />
                </div>
              )}

              {/* Why Visit — styled as a pull-quote block */}
              {place.why_visit && (
                <div className="border-l-4 border-[#087F7B] bg-[#FAF8F5] pl-6 py-5 pr-6">
                  <span className="font-heading text-[10px] font-bold uppercase tracking-[0.25em] text-[#087F7B] block mb-2">
                    WHY VISIT
                  </span>
                  <div
                    className="text-[#0D0D0D] font-sans text-base leading-relaxed font-medium"
                    dangerouslySetInnerHTML={{ __html: place.why_visit }}
                  />
                </div>
              )}

              {/* What to See */}
              {place.what_to_see && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-1 h-4 bg-[#087F7B] inline-block" />
                    <span className="font-heading text-[10px] font-bold uppercase tracking-[0.25em] text-[#087F7B]">
                      WHAT TO SEE & EXPERIENCE
                    </span>
                  </div>
                  <div
                    className="prose-editorial"
                    dangerouslySetInnerHTML={{ __html: place.what_to_see }}
                  />
                </div>
              )}

              {/* Virtual Travel Note — for people who explore from home */}
              <div className="bg-[#0D0D0D] text-white p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#087F7B]/20" />
                <span className="font-heading text-[9px] font-bold uppercase tracking-[0.3em] text-[#0AA39E] block mb-2">
                  VIRTUAL JOURNEY
                </span>
                <h3 className="font-heading font-black text-xl md:text-2xl text-white mb-3">
                  Explore {place.name} from home
                </h3>
                <p className="font-sans text-sm text-white/75 leading-relaxed max-w-xl">
                  Can't travel right now? Our immersive written guides, curated photography, and embedded 4K films are crafted so you can experience the essence of {place.name} — from the warmth of home. ALBATROSS believes discovery belongs to everyone.
                </p>
                <div className="mt-4 flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#087F7B] inline-block" />
                  <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-white/60">
                    Real Places. Real Stories. No Passport Required.
  				</span>
                </div>
              </div>

              {/* Culinary */}
              {place.food && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-1 h-4 bg-[#087F7B] inline-block" />
                    <span className="font-heading text-[10px] font-bold uppercase tracking-[0.25em] text-[#087F7B]">
                      WHAT TO EAT
                    </span>
                  </div>
                  <div
                    className="prose-editorial"
                    dangerouslySetInnerHTML={{ __html: place.food }}
                  />
                </div>
              )}

              {/* Related Topics */}
              <div className="pt-6 border-t border-[#E5E5E5]">
                <span className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#555] block mb-3">
                  Related Topics
                </span>
                <div className="flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <span
                      key={topic}
                      className="inline-block border border-[#0D0D0D] px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white transition-colors cursor-pointer"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* ── Sidebar ──────────────────────────────────────────────────────── */}
            <div className="lg:col-span-4 space-y-8">

              {/* Travel Intelligence Card */}
              <div className="bg-[#F5F5F5] border border-[#E5E5E5] p-6 space-y-5">
                <span className="category-overline text-[#087F7B] pb-3 border-b border-[#E5E5E5] block">
                  DESTINATION NOTES
                </span>

                <div>
                  <h4 className="font-heading font-bold text-[11px] text-[#0D0D0D] uppercase tracking-wider mb-1.5">Country</h4>
                  <span className="text-sm font-medium text-[#333]">{place.country?.name}</span>
                </div>

                {place.best_time_to_visit && (
                  <div className="pt-4 border-t border-[#E5E5E5]">
                    <h4 className="font-heading font-bold text-[11px] text-[#0D0D0D] uppercase tracking-wider mb-1.5">Best Season</h4>
                    <div className="text-xs text-[#555] leading-relaxed" dangerouslySetInnerHTML={{ __html: place.best_time_to_visit }} />
                  </div>
                )}

                {place.travel_info && (
                  <div className="pt-4 border-t border-[#E5E5E5]">
                    <h4 className="font-heading font-bold text-[11px] text-[#0D0D0D] uppercase tracking-wider mb-1.5">Travel Advisory</h4>
                    <div className="text-xs text-[#555] leading-relaxed" dangerouslySetInnerHTML={{ __html: place.travel_info }} />
                  </div>
                )}

                {/* CTA */}
                <div className="pt-4 border-t border-[#E5E5E5]">
                  <Link
                    href={`/destinations/${continentSlug}/${countrySlug}`}
                    className="block w-full text-center bg-[#0D0D0D] text-white font-heading font-bold text-[10px] uppercase tracking-[0.2em] py-3 hover:bg-[#087F7B] transition-colors"
                  >
                    Full {place.country?.name} Guide →
                  </Link>
                </div>
              </div>

              {/* You May Also Like */}
              {relatedStories.length > 0 && (
                <YouMayAlsoLike stories={relatedStories} />
              )}

              <AdBanner placement="sidebar" />
            </div>

          </div>
        </div>
      </section>

      {/* ─── 4. RELATED DISPATCHES (Full Width) ──────────────────────────────── */}
      {stories.length > 0 && (
        <section className="bg-[#F5F5F5] py-16 border-t border-[#E5E5E5]">
          <div className="container-editorial max-w-5xl mx-auto">
            <div className="flex items-end justify-between mb-10 pb-4 border-b-2 border-[#0D0D0D]">
              <div>
                <span className="category-overline text-[#087F7B] mb-1">DISPATCHES & ESSAYS</span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0D0D0D]">
                  Stories from {place.name}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {stories.map((story) => (
                <Link key={story.id} href={`/stories/${story.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E5E5E5] mb-4">
                    {story.hero_image && (
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url(${story.hero_image})` }}
                      />
                    )}
                  </div>
                  {story.category && (
                    <span className="category-overline mb-1">{story.category.name}</span>
                  )}
                  <h3 className="font-heading font-bold text-base text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-snug line-clamp-2">
                    {story.title}
                  </h3>
                  {story.excerpt && (
                    <p className="text-xs text-[#666] mt-1.5 line-clamp-2 leading-relaxed">{story.excerpt}</p>
                  )}
                  {story.read_time_minutes && (
                    <span className="text-[10px] text-[#999] font-heading font-bold uppercase tracking-wider mt-2 block">
                      {story.read_time_minutes} min read
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
