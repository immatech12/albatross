import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { api } from '@/lib/api';
import ContinentHeroScroll from '@/components/destinations/ContinentHeroScroll';
import FeaturedCitiesGrid from '@/components/destinations/FeaturedCitiesGrid';
import StoryCard from '@/components/cards/StoryCard';
import VideoCard from '@/components/cards/VideoCard';
import AdBanner from '@/components/ui/AdBanner';

interface ContinentPageProps {
  params: Promise<{ continent: string }>;
}

export async function generateMetadata({ params }: ContinentPageProps): Promise<Metadata> {
  const { continent: slug } = await params;
  try {
    const res = await api.getContinent(slug);
    const c = res.data;
    return {
      title: `${c.name} — Regional Atlas & Travel Guide`,
      description: c.short_description || `Explore destinations, countries, stories, and films from across ${c.name}.`,
    };
  } catch {
    return { title: 'Continent — ALBATROSS' };
  }
}

export const revalidate = 60;

export default async function ContinentPage({ params }: ContinentPageProps) {
  const { continent: slug } = await params;

  let continent: any = null;
  let countries: any[] = [];
  let stories: any[] = [];
  let videos: any[] = [];

  try {
    const [cRes, countRes, sRes, vRes] = await Promise.allSettled([
      api.getContinent(slug),
      api.getContinentCountries(slug),
      api.getStories({ continent: slug, per_page: 3 }),
      api.getVideos({ per_page: 3 }),
    ]);

    if (cRes.status === 'fulfilled') continent = cRes.value.data;
    if (countRes.status === 'fulfilled') countries = countRes.value.data || [];
    if (sRes.status === 'fulfilled') stories = sRes.value.data || [];
    if (vRes.status === 'fulfilled') videos = vRes.value.data || [];
  } catch (err) {
    notFound();
  }

  if (!continent) {
    notFound();
  }

  const heroImage = continent.hero_image || 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1800&auto=format&fit=crop&q=85';

  return (
    <div className="space-y-0 pb-20">
      
      {/* ─── 1. BEAUTIFUL SCROLLTRIGGER PARALLAX HERO ────────────────────────── */}
      <ContinentHeroScroll
        name={continent.name}
        shortDescription={continent.short_description}
        heroImage={heroImage}
        countriesCount={countries.length}
      />

      {/* ─── 2. COUNTRIES IN THIS CONTINENT (Matching Reference Style) ───────── */}
      <section className="bg-[#F5F5F5] py-16 md:py-24 border-t border-[#E5E5E5]">
        <div className="container-editorial max-w-6xl mx-auto">
          
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1 h-3.5 bg-[#0D0D0D] inline-block" />
              <span className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#0D0D0D]">
                TERRITORIAL ATLAS
              </span>
              <span className="w-1 h-3.5 bg-[#0D0D0D] inline-block" />
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D0D0D] tracking-tight mb-2">
              Countries in {continent.name}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#666] font-normal">
              Select a sovereign nation to explore architectural heritage, landmarks, and regional intelligence.
            </p>
          </div>

          {countries.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {countries.map((country) => (
                <div
                  key={country.id}
                  className="destination-card-white group"
                >
                  {/* Country Photo */}
                  <Link
                    href={`/destinations/${slug}/${country.slug}`}
                    className="relative aspect-[4/3] overflow-hidden bg-[#E5E5E5] block"
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{
                        backgroundImage: `url(${country.hero_image || 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900&auto=format&fit=crop&q=85'})`,
                      }}
                    />
                  </Link>

                  {/* Info Container */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <span className="category-overline mb-2">
                        {continent.name}
                      </span>
                      
                      <Link
                        href={`/destinations/${slug}/${country.slug}`}
                        className="block"
                      >
                        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-tight">
                          {country.name}
                        </h3>
                      </Link>
                    </div>

                    <div className="pt-6 mt-4">
                      <Link
                        href={`/destinations/${slug}/${country.slug}`}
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
              <p className="font-heading text-xl font-bold text-[#0D0D0D]">
                Regional Chronicles in Preparation
              </p>
              <p className="text-sm text-[#717171] mt-2">
                Our editorial guild is actively documenting nations within {continent.name}.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* ─── 3. FEATURED / POPULAR CITIES (Screenshot 1) ─────────────────────── */}
      <FeaturedCitiesGrid
        title={`FEATURED CITIES IN ${continent.name.toUpperCase()}`}
        cities={[
          {
            id: 1,
            name: slug === 'europe' ? 'DUBROVNIK' : slug === 'asia' ? 'KYOTO' : 'CAIRO',
            country: slug === 'europe' ? 'Croatia' : slug === 'asia' ? 'Japan' : 'Egypt',
            slug: slug === 'europe' ? 'dubrovnik' : slug === 'asia' ? 'kyoto' : 'cairo',
            countrySlug: slug === 'europe' ? 'croatia' : slug === 'asia' ? 'japan' : 'egypt',
            continentSlug: slug,
            image: slug === 'europe'
              ? 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900&auto=format&fit=crop&q=85'
              : slug === 'asia'
              ? 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900&auto=format&fit=crop&q=85'
              : 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=900&auto=format&fit=crop&q=85',
          },
          {
            id: 2,
            name: slug === 'europe' ? 'SPLIT' : slug === 'asia' ? 'TOKYO' : 'CAPE TOWN',
            country: slug === 'europe' ? 'Croatia' : slug === 'asia' ? 'Japan' : 'South Africa',
            slug: slug === 'europe' ? 'split' : slug === 'asia' ? 'tokyo' : 'cape-town',
            countrySlug: slug === 'europe' ? 'croatia' : slug === 'asia' ? 'japan' : 'south-africa',
            continentSlug: slug,
            image: slug === 'europe'
              ? 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=900&auto=format&fit=crop&q=85'
              : slug === 'asia'
              ? 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=900&auto=format&fit=crop&q=85'
              : 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=900&auto=format&fit=crop&q=85',
          },
          {
            id: 3,
            name: slug === 'europe' ? 'HVAR' : slug === 'asia' ? 'OSAKA' : 'DURBAN',
            country: slug === 'europe' ? 'Croatia' : slug === 'asia' ? 'Japan' : 'South Africa',
            slug: slug === 'europe' ? 'hvar' : slug === 'asia' ? 'osaka' : 'durban',
            countrySlug: slug === 'europe' ? 'croatia' : slug === 'asia' ? 'japan' : 'south-africa',
            continentSlug: slug,
            image: slug === 'europe'
              ? 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&auto=format&fit=crop&q=85'
              : slug === 'asia'
              ? 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=900&auto=format&fit=crop&q=85'
              : 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&auto=format&fit=crop&q=85',
          },
        ]}
      />

      {/* ─── 4. POPULAR STORIES FROM THIS REGION ─────────────────────────────── */}
      <section className="bg-white py-16 md:py-24 border-t border-[#E5E5E5]">
        <div className="container-editorial max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b-2 border-[#0D0D0D] gap-4">
            <div>
              <span className="category-overline text-[#087F7B] mb-1">
                JOURNAL
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0D0D0D] tracking-tight">
                Essays & Dispatches from {continent.name}
              </h2>
            </div>
            <Link
              href="/stories"
              className="font-heading text-xs font-bold uppercase tracking-wider text-[#087F7B] hover:text-[#0D0D0D] transition-colors flex items-center gap-1"
            >
              <span>All Stories</span>
              <span>&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>

          <div className="mt-16">
            <AdBanner placement="banner" />
          </div>
        </div>
      </section>

      {/* ─── 5. CURATED 4K FILMS ─────────────────────────────────────────────── */}
      {videos.length > 0 && (
        <section className="bg-[#0D0D0D] text-white py-16 md:py-24 border-t border-[#222]">
          <div className="container-editorial max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-[#2A2A2A] gap-4">
              <div>
                <span className="text-[10.5px] font-heading font-bold uppercase tracking-[0.25em] text-[#087F7B] block mb-1">
                  CURATED CINEMA
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
                  Films of {continent.name}
                </h2>
              </div>
              <Link
                href="/videos"
                className="font-heading text-xs font-bold uppercase tracking-wider text-[#087F7B] hover:text-white transition-colors flex items-center gap-1"
              >
                <span>Watch All Films</span>
                <span>&rarr;</span>
              </Link>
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
