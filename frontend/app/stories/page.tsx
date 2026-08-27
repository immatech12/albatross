import { Metadata } from 'next';
import Link from 'next/link';
import { api } from '@/lib/api';
import StoryCard from '@/components/cards/StoryCard';
import AdBanner from '@/components/ui/AdBanner';

export const metadata: Metadata = {
  title: 'The Journal — Dispatches, Essays & Chronicles',
  description: 'Longform travel essays, cultural histories, and culinary chronicles from writers around the globe.',
};

export const revalidate = 60;

interface StoriesPageProps {
  searchParams: Promise<{ category?: string; country?: string; continent?: string; page?: string }>;
}

export default async function StoriesPage({ searchParams }: StoriesPageProps) {
  const params = await searchParams;
  const currentPage = Number(params.page || 1);

  let stories: any[] = [];
  let meta: any = null;

  try {
    const res = await api.getStories({
      category: params.category,
      country: params.country,
      continent: params.continent,
      page: currentPage,
      per_page: 9,
    });
    stories = res.data || [];
    meta = res.meta || null;
  } catch (err) {
    console.error('Error fetching stories:', err);
  }

  const categories = [
    { name: 'All Essays', slug: '' },
    { name: 'Culture & History', slug: 'culture' },
    { name: 'Culinary Lore', slug: 'culinary' },
    { name: 'Architecture', slug: 'architecture' },
    { name: 'Seafaring & Coasts', slug: 'coastal' },
  ];

  return (
    <div className="space-y-16 pb-24">
      {/* Header */}
      <section className="bg-[#F8F7F4] border-b border-[#E2E2E2] py-16 md:py-20">
        <div className="container-editorial">
          <div className="max-w-3xl space-y-4">
            <span className="section-label">Editorial Archive</span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#0D0D0D]">
              The Journal
            </h1>
            <p className="font-sans text-base sm:text-lg text-[#3A3A3A] font-light leading-relaxed">
              In-depth essays, architectural studies, and gastronomic chronicles from every corner of the world.
            </p>
          </div>
        </div>
      </section>

      <section className="container-editorial">
        {/* Category Filters Bar */}
        <div className="flex flex-wrap items-center gap-2 pb-6 mb-10 border-b border-[#E2E2E2]">
          <span className="text-xs uppercase font-bold text-[#717171] tracking-wider mr-2">
            Categories:
          </span>
          {categories.map((cat) => {
            const isActive = (!params.category && !cat.slug) || params.category === cat.slug;
            return (
              <Link
                key={cat.name}
                href={cat.slug ? `/stories?category=${cat.slug}` : '/stories'}
                className={`px-3 py-1.5 text-xs uppercase tracking-wider font-semibold border transition-colors ${
                  isActive
                    ? 'bg-[#087F7B] text-white border-[#087F7B]'
                    : 'bg-white text-[#3A3A3A] border-[#E2E2E2] hover:border-[#087F7B]'
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>

        {/* Stories Grid */}
        {stories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        ) : (
          <div className="bg-[#F8F7F4] p-16 text-center border border-[#E2E2E2]">
            <p className="font-serif text-xl text-[#0D0D0D]">No stories found in this category.</p>
            <Link href="/stories" className="btn-teal text-xs mt-4 inline-block">
              View All Stories
            </Link>
          </div>
        )}

        {/* Ad Placement */}
        <div className="mt-16">
          <AdBanner placement="inline" />
        </div>
      </section>
    </div>
  );
}
