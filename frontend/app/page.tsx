import Link from 'next/link';
import { api } from '@/lib/api';
import HeroLuxurySplit from '@/components/home/HeroLuxurySplit';
import MissionStatement from '@/components/home/MissionStatement';
import TravelEditorialSpotlight from '@/components/home/TravelEditorialSpotlight';
import PopularDestinationsCards from '@/components/home/PopularDestinationsCards';
import RegionalSpotlight from '@/components/home/RegionalSpotlight';
import DestinationGuideSpotlight from '@/components/home/DestinationGuideSpotlight';
import PopularDestinationsCarousel from '@/components/home/PopularDestinationsCarousel';
import PlanYourAdventure from '@/components/home/PlanYourAdventure';
import StoryCard from '@/components/cards/StoryCard';
import VideoCard from '@/components/cards/VideoCard';
import AdBanner from '@/components/ui/AdBanner';
import { TOP10_LISTS } from '@/lib/top10Data';

export const revalidate = 60; // ISR 60s

export default async function HomePage() {
  let stories: any[] = [];
  let videos: any[] = [];

  try {
    const [storiesRes, videosRes] = await Promise.allSettled([
      api.getStories({ per_page: 3 }),
      api.getVideos({ per_page: 3 }),
    ]);

    if (storiesRes.status === 'fulfilled') stories = storiesRes.value.data || [];
    if (videosRes.status === 'fulfilled') videos = videosRes.value.data || [];
  } catch (err) {
    console.error('Error fetching homepage data:', err);
  }

  return (
    <div className="space-y-0 pb-0">
      
      {/* ─── 1. LUXURY ASYMMETRIC HERO SPLIT ───────────────────────────────── */}
      <HeroLuxurySplit />

      {/* ─── 2. TRAVEL EDITORIAL SPOTLIGHT (Reference Image 3) ─────────────── */}
      <TravelEditorialSpotlight />

      {/* ─── 3. MISSION STATEMENT — 3 PILLARS ─────────────────────────────── */}
      <MissionStatement />

      {/* ─── 4. POPULAR DESTINATIONS WHITE CARDS ──────────────────────────── */}
      <PopularDestinationsCards />

      {/* ─── 5. COUNTRIES IN AFRICA SPOTLIGHT ─────────────────────────────── */}
      <RegionalSpotlight />

      {/* ─── 6. CAIRO TRAVEL GUIDE SPOTLIGHT ──────────────────────────────── */}
      <DestinationGuideSpotlight />

      {/* ─── 7. POPULAR DESTINATIONS 3D COVERFLOW ─────────────────────────── */}
      <PopularDestinationsCarousel />

      {/* ─── 8. PLAN YOUR ADVENTURE & CITY DIRECTORY ──────────────────────── */}
      <PlanYourAdventure />

      {/* ─── 9. TOP 10 LISTS TEASER ────────────────────────────────────────── */}
      <section className="bg-[#0D0D0D] text-white py-20 md:py-24 border-t border-[#222]">
        <div className="container-editorial max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-[#2A2A2A] gap-4">
            <div>
              <span className="text-[10px] font-heading font-bold uppercase tracking-[0.3em] text-[#087F7B] block mb-1">
                EDITORIAL RANKINGS
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
                Top 10 Lists
              </h2>
              <p className="font-sans text-sm text-white/60 mt-2 max-w-lg leading-relaxed">
                The world's most extraordinary destinations, ranked and explored in depth. From mysterious ancient sites to the ocean's greatest wonders.
              </p>
            </div>
            <Link
              href="/top-10"
              className="font-heading text-xs font-bold uppercase tracking-wider text-[#087F7B] hover:text-white transition-colors flex items-center gap-1.5 shrink-0"
            >
              <span>View All Lists</span>
              <span>&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TOP10_LISTS.slice(0, 4).map((list) => (
              <Link
                key={list.slug}
                href={`/top-10/${list.slug}`}
                className="group relative aspect-[3/4] overflow-hidden bg-[#1A1A1A] block border border-white/5 hover:border-[#087F7B] transition-all"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-50 group-hover:opacity-75 transition-opacity duration-500"
                  style={{ backgroundImage: `url(${list.heroImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/90 via-[#0D0D0D]/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-[#087F7B] px-2 py-1">
                  <span className="font-heading text-[8px] font-bold uppercase tracking-[0.2em] text-white">
                    {list.category}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-heading font-black text-3xl text-[#087F7B]/50 leading-none mb-1">10</div>
                  <h3 className="font-heading font-black text-sm text-white leading-tight group-hover:text-[#0AA39E] transition-colors">
                    {list.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. THE JOURNAL & FIELD ESSAYS ───────────────────────────────────── */}
      <section className="bg-white py-20 md:py-28 border-t border-[#E5E5E5]">
        <div className="container-editorial">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b-2 border-[#0D0D0D] gap-4">
            <div>
              <span className="category-overline text-[#087F7B] mb-1">
                FIELD ARCHIVE
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D0D0D] tracking-tight">
                Dispatches & Longform Essays
              </h2>
            </div>
            <Link
              href="/stories"
              className="font-heading text-xs font-bold uppercase tracking-wider text-[#087F7B] hover:text-[#0D0D0D] transition-colors flex items-center gap-1.5 shrink-0"
            >
              <span>View All Essays ({stories.length})</span>
              <span>&rarr;</span>
            </Link>
          </div>

          {stories.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stories.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          )}

          {/* Inline Partner Dispatch */}
          <div className="mt-16">
            <AdBanner placement="banner" />
          </div>

        </div>
      </section>

      {/* ─── 8. CURATED 4K CINEMA & FILMS ────────────────────────────────────── */}
      <section className="bg-[#0D0D0D] text-white py-20 md:py-28 border-t border-[#222]">
        <div className="container-editorial">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-[#2A2A2A] gap-4">
            <div>
              <span className="text-[10.5px] font-heading font-bold uppercase tracking-[0.25em] text-[#087F7B] block mb-1">
                4K DOCUMENTARY CINEMA
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
                Curated Travel Films
              </h2>
            </div>
            <Link
              href="/videos"
              className="font-heading text-xs font-bold uppercase tracking-wider text-[#087F7B] hover:text-white transition-colors flex items-center gap-1.5 shrink-0"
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

    </div>
  );
}
