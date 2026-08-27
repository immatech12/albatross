import { Metadata } from 'next';
import Link from 'next/link';
import { api } from '@/lib/api';
import ContinentCardsGrid from '@/components/destinations/ContinentCardsGrid';
import FeaturedCitiesGrid from '@/components/destinations/FeaturedCitiesGrid';
import StoryCard from '@/components/cards/StoryCard';
import AdBanner from '@/components/ui/AdBanner';

export const metadata: Metadata = {
  title: 'Destinations & Regional Atlases',
  description: 'Explore the world\'s 7 continents, sovereign nations, featured cities, and regional chronicles.',
};

export const revalidate = 60;

export default async function DestinationsPage() {
  let stories: any[] = [];

  try {
    const storiesRes = await api.getStories({ per_page: 3 });
    stories = storiesRes.data || [];
  } catch (err) {
    console.error('Error fetching stories for destinations:', err);
  }

  return (
    <div className="space-y-0 pb-20">
      
      {/* ─── 1. DESTINATIONS & 7 CONTINENT CARDS (Screenshots 2 & 3) ──────────── */}
      <ContinentCardsGrid />

      {/* ─── 2. FEATURED / POPULAR CITIES (Screenshot 1) ─────────────────────── */}
      <FeaturedCitiesGrid
        title="FEATURED CITIES"
        cities={[
          {
            id: 1,
            name: 'CAIRO',
            country: 'Egypt',
            slug: 'cairo',
            countrySlug: 'egypt',
            continentSlug: 'africa',
            image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=900&auto=format&fit=crop&q=85',
          },
          {
            id: 2,
            name: 'CAPE TOWN',
            country: 'South Africa',
            slug: 'cape-town',
            countrySlug: 'south-africa',
            continentSlug: 'africa',
            image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=900&auto=format&fit=crop&q=85',
          },
          {
            id: 3,
            name: 'DURBAN',
            country: 'South Africa',
            slug: 'durban',
            countrySlug: 'south-africa',
            continentSlug: 'africa',
            image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&auto=format&fit=crop&q=85',
          },
        ]}
      />

      {/* ─── 3. POPULAR STORIES & CHRONICLES ─────────────────────────────────── */}
      <section className="bg-white py-16 md:py-24 border-t border-[#E5E5E5]">
        <div className="container-editorial max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b-2 border-[#0D0D0D] gap-4">
            <div>
              <span className="category-overline text-[#087F7B] mb-1">
                JOURNAL
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0D0D0D] tracking-tight">
                Popular Stories & Field Essays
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

    </div>
  );
}
