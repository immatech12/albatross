import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { api } from '@/lib/api';
import StoryCard from '@/components/cards/StoryCard';
import VideoCard from '@/components/cards/VideoCard';
import AdBanner from '@/components/ui/AdBanner';

interface CountryPageProps {
  params: Promise<{ continent: string; country: string }>;
}

export async function generateMetadata({ params }: CountryPageProps): Promise<Metadata> {
  const { country: slug } = await params;
  try {
    const res = await api.getCountry(slug);
    const c = res.data;
    return {
      title: `${c.name} — Travel Guide & Cultural Chronicle`,
      description: c.short_description || `Complete guide to ${c.name}: history, landmarks, culinary lore, and practical travel advisories.`,
    };
  } catch {
    return { title: 'Country Guide — ALBATROSS' };
  }
}

export const revalidate = 60;

export default async function CountryPage({ params }: CountryPageProps) {
  const { continent: continentSlug, country: countrySlug } = await params;

  let country: any = null;
  let places: any[] = [];
  let stories: any[] = [];
  let videos: any[] = [];

  try {
    const [cRes, pRes, sRes, vRes] = await Promise.allSettled([
      api.getCountry(countrySlug),
      api.getCountryPlaces(countrySlug),
      api.getCountryStories(countrySlug),
      api.getCountryVideos(countrySlug),
    ]);

    if (cRes.status === 'fulfilled') country = cRes.value.data;
    if (pRes.status === 'fulfilled') places = pRes.value.data || [];
    if (sRes.status === 'fulfilled') stories = sRes.value.data || [];
    if (vRes.status === 'fulfilled') videos = vRes.value.data || [];
  } catch (err) {
    notFound();
  }

  if (!country) {
    notFound();
  }

  const heroImage = country.hero_image || 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=2000&auto=format&fit=crop&q=85';

  return (
    <div className="space-y-0 pb-20">
      
      {/* ─── 1. LUXURY IMMERSIVE HERO ────────────────────────────────────────── */}
      <section className="relative bg-[#0D0D0D] text-white min-h-[65vh] md:min-h-[75vh] flex flex-col justify-end border-b-4 border-[#087F7B] overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45 scale-105"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/60 to-black/30" />

        <div className="container-editorial relative z-10 py-16 md:py-24 max-w-6xl">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#C5A880] mb-4">
            <Link href="/destinations" className="hover:text-white transition-colors">
              DESTINATIONS
            </Link>
            <span className="text-white/40">/</span>
            <Link href={`/destinations/${continentSlug}`} className="hover:text-white transition-colors">
              {country.continent?.name?.toUpperCase() || continentSlug.toUpperCase()}
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white">COUNTRY GUIDE</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight leading-[1.02]">
            {country.name}
          </h1>

          {country.short_description && (
            <p className="font-sans text-base sm:text-lg md:text-xl text-[#D0EEED] max-w-3xl mt-6 font-light leading-relaxed">
              {country.short_description}
            </p>
          )}

          {/* Stats Bar */}
          <div className="pt-8 mt-8 border-t border-white/20 flex flex-wrap items-center gap-8 text-xs font-heading font-bold uppercase tracking-wider text-white/90">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#F5BD02] inline-block" />
              <span>{places.length} Key Landmarks & Cities</span>
            </div>
            {country.capital && (
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#087F7B] inline-block" />
                <span>Capital: {country.capital}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─── 2. FAST FACTS BAR (Clean, Crisp Typography) ────────────────────── */}
      <section className="bg-white border-b border-[#E5E5E5] py-8">
        <div className="container-editorial max-w-6xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
            <div>
              <span className="category-overline text-[10px] mb-1">CAPITAL</span>
              <span className="font-heading font-bold text-base text-[#0D0D0D] block">{country.capital || 'N/A'}</span>
            </div>
            <div>
              <span className="category-overline text-[10px] mb-1">CURRENCY</span>
              <span className="font-heading font-bold text-base text-[#0D0D0D] block">{country.currency_code || country.currency || 'N/A'}</span>
            </div>
            <div>
              <span className="category-overline text-[10px] mb-1">LANGUAGES</span>
              <span className="font-heading font-bold text-base text-[#0D0D0D] block line-clamp-1">
                {country.languages?.join(', ') || 'N/A'}
              </span>
            </div>
            <div>
              <span className="category-overline text-[10px] mb-1">POPULATION</span>
              <span className="font-heading font-bold text-base text-[#0D0D0D] block">
                {country.population ? (country.population / 1000000).toFixed(1) + 'M' : 'N/A'}
              </span>
            </div>
            <div>
              <span className="category-overline text-[10px] mb-1">TERRITORY</span>
              <span className="font-heading font-bold text-base text-[#0D0D0D] block">
                {country.area_km2 ? country.area_km2.toLocaleString() + ' km²' : 'N/A'}
              </span>
            </div>
            <div>
              <span className="category-overline text-[10px] mb-1 text-[#087F7B]">DOCUMENTED</span>
              <span className="font-heading font-bold text-base text-[#087F7B] block">{places.length} Places</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. PLACES & CITIES IN COUNTRY (Matching White Card UI) ─────────── */}
      <section className="bg-[#F5F5F5] py-16 md:py-24">
        <div className="container-editorial max-w-6xl mx-auto">
          
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1 h-3.5 bg-[#0D0D0D] inline-block" />
              <span className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#0D0D0D]">
                LANDMARKS & REGIONS
              </span>
              <span className="w-1 h-3.5 bg-[#0D0D0D] inline-block" />
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D0D0D] tracking-tight mb-2">
              Key Places in {country.name}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#666] font-normal">
              Explore essential cities, archaeological wonders, and natural sanctuaries across {country.name}.
            </p>
          </div>

          {places.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {places.map((place) => (
                <div
                  key={place.id}
                  className="destination-card-white group"
                >
                  {/* Photo */}
                  <Link
                    href={`/destinations/${continentSlug}/${countrySlug}/${place.slug}`}
                    className="relative aspect-[4/3] overflow-hidden bg-[#E5E5E5] block"
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{
                        backgroundImage: `url(${place.hero_image || 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=900&auto=format&fit=crop&q=85'})`,
                      }}
                    />
                  </Link>

                  {/* Info Container */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <span className="category-overline mb-2">
                        {country.name}
                      </span>
                      
                      <Link
                        href={`/destinations/${continentSlug}/${countrySlug}/${place.slug}`}
                        className="block"
                      >
                        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-tight">
                          {place.name}
                        </h3>
                      </Link>

                      {place.short_description && (
                        <p className="text-xs text-[#666] font-normal line-clamp-2 mt-2 leading-relaxed">
                          {place.short_description}
                        </p>
                      )}
                    </div>

                    <div className="pt-6 mt-4">
                      <Link
                        href={`/destinations/${continentSlug}/${countrySlug}/${place.slug}`}
                        className="see-guide-link"
                      >
                        SEE GUIDE
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 text-center border border-[#E5E5E5]">
              <p className="text-sm text-[#717171]">No specific landmarks documented yet.</p>
            </div>
          )}

        </div>
      </section>

      {/* ─── 4. DEEP EDITORIAL CHRONICLES & ADVISORIES ──────────────────────── */}
      <section className="bg-white py-16 md:py-24 border-t border-[#E5E5E5]">
        <div className="container-editorial max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Main Editorial Articles */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Territorial Overview */}
              {country.description && (
                <div>
                  <span className="category-overline text-[#087F7B] mb-2">OVERVIEW</span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0D0D0D] mb-4">
                    Territorial Introduction
                  </h3>
                  <div
                    className="prose-editorial"
                    dangerouslySetInnerHTML={{ __html: country.description }}
                  />
                </div>
              )}

              {/* History */}
              {country.history && (
                <div className="pt-8 border-t border-[#E5E5E5]">
                  <span className="category-overline text-[#087F7B] mb-2">ANTIQUITY & HERITAGE</span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0D0D0D] mb-4">
                    Historical Chronicle
                  </h3>
                  <div
                    className="prose-editorial"
                    dangerouslySetInnerHTML={{ __html: country.history }}
                  />
                </div>
              )}

              {/* Culture */}
              {country.culture && (
                <div className="pt-8 border-t border-[#E5E5E5]">
                  <span className="category-overline text-[#087F7B] mb-2">LIVING TRADITIONS</span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0D0D0D] mb-4">
                    Culture & Society
                  </h3>
                  <div
                    className="prose-editorial"
                    dangerouslySetInnerHTML={{ __html: country.culture }}
                  />
                </div>
              )}

              {/* Gastronomy */}
              {country.food && (
                <div className="pt-8 border-t border-[#E5E5E5]">
                  <span className="category-overline text-[#087F7B] mb-2">GASTRONOMY</span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0D0D0D] mb-4">
                    Culinary Lore
                  </h3>
                  <div
                    className="prose-editorial"
                    dangerouslySetInnerHTML={{ __html: country.food }}
                  />
                </div>
              )}

            </div>

            {/* Sidebar: Practical Travel Intelligence */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-[#F5F5F5] border border-[#E5E5E5] p-6 sm:p-8 space-y-6">
                <span className="category-overline text-[#087F7B] pb-3 border-b border-[#E5E5E5] block">
                  TRAVEL INTELLIGENCE
                </span>

                {country.climate && (
                  <div>
                    <h4 className="font-heading font-bold text-sm text-[#0D0D0D] uppercase tracking-wider mb-2">
                      Climate & Weather
                    </h4>
                    <p className="text-xs text-[#555] leading-relaxed">
                      {country.climate}
                    </p>
                  </div>
                )}

                {country.best_time_to_visit && (
                  <div className="pt-4 border-t border-[#E5E5E5]">
                    <h4 className="font-heading font-bold text-sm text-[#0D0D0D] uppercase tracking-wider mb-2">
                      Best Time to Visit
                    </h4>
                    <div
                      className="text-xs text-[#555] leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: country.best_time_to_visit }}
                    />
                  </div>
                )}

                {country.travel_info && (
                  <div className="pt-4 border-t border-[#E5E5E5]">
                    <h4 className="font-heading font-bold text-sm text-[#0D0D0D] uppercase tracking-wider mb-2">
                      Practical Advisories
                    </h4>
                    <div
                      className="text-xs text-[#555] leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: country.travel_info }}
                    />
                  </div>
                )}
              </div>

              <AdBanner placement="sidebar" />
            </div>

          </div>
        </div>
      </section>

      {/* ─── 5. STORIES FROM THIS COUNTRY ────────────────────────────────────── */}
      {stories.length > 0 && (
        <section className="bg-[#F5F5F5] py-16 md:py-24 border-t border-[#E5E5E5]">
          <div className="container-editorial max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b-2 border-[#0D0D0D] gap-4">
              <div>
                <span className="category-overline text-[#087F7B] mb-1">
                  JOURNAL DISPATCHES
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0D0D0D] tracking-tight">
                  Stories from {country.name}
                </h2>
              </div>
              <Link
                href={`/stories?country=${countrySlug}`}
                className="font-heading text-xs font-bold uppercase tracking-wider text-[#087F7B] hover:text-[#0D0D0D] transition-colors"
              >
                All Stories &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {stories.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── 6. CURATED 4K FILMS ─────────────────────────────────────────────── */}
      {videos.length > 0 && (
        <section className="bg-[#0D0D0D] text-white py-16 md:py-24 border-t border-[#222]">
          <div className="container-editorial max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-[#2A2A2A] gap-4">
              <div>
                <span className="text-[10.5px] font-heading font-bold uppercase tracking-[0.25em] text-[#087F7B] block mb-1">
                  CURATED CINEMA
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
                  Films of {country.name}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
