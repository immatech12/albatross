import Link from 'next/link';
import { Story } from '@/lib/api';

interface StoryCardProps {
  story: Story;
  layout?: 'standard' | 'featured' | 'horizontal' | 'compact';
}

export default function StoryCard({ story, layout = 'standard' }: StoryCardProps) {
  const imageUrl = story.hero_image || 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200&auto=format&fit=crop&q=80';
  const formattedDate = story.published_at
    ? new Date(story.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : 'Recently';

  if (layout === 'featured') {
    return (
      <Link
        href={`/stories/${story.slug}`}
        className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F8F7F4] border border-[#E2E2E2] hover:border-[#087F7B] transition-all p-6 md:p-8"
      >
        <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-black">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
          <div className="absolute top-4 left-4">
            <span className="badge">{story.category?.name || 'Featured Story'}</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-3 text-xs text-[#717171] uppercase tracking-wider font-semibold">
            {story.country && <span>{story.country.name}</span>}
            {story.country && <span>&bull;</span>}
            <span>{story.read_time_minutes || 5} min read</span>
          </div>

          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-tight">
            {story.title}
          </h2>

          {story.excerpt && (
            <p className="text-sm md:text-base text-[#3A3A3A] leading-relaxed line-clamp-3">
              {story.excerpt}
            </p>
          )}

          <div className="pt-4 flex items-center justify-between border-t border-[#E2E2E2]">
            <span className="text-xs text-[#717171]">By {story.author?.name || 'ALBATROSS Editors'}</span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#087F7B] group-hover:translate-x-1 transition-transform">
              Read Essay &rarr;
            </span>
          </div>
        </div>
      </Link>
    );
  }

  if (layout === 'horizontal') {
    return (
      <Link
        href={`/stories/${story.slug}`}
        className="group flex flex-col sm:flex-row gap-5 bg-white border border-[#E2E2E2] p-4 hover:border-[#087F7B] transition-all"
      >
        <div className="sm:w-48 shrink-0 relative aspect-[16/10] sm:aspect-square overflow-hidden bg-[#F8F7F4]">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="badge text-[9px] py-0.5 px-1.5">{story.category?.name || 'Story'}</span>
              <span className="text-[10px] text-[#717171] uppercase tracking-wider font-semibold">
                {story.read_time_minutes || 4} min read
              </span>
            </div>
            <h3 className="font-serif text-lg font-bold text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors line-clamp-2">
              {story.title}
            </h3>
            {story.excerpt && (
              <p className="text-xs text-[#717171] line-clamp-2 mt-1">
                {story.excerpt}
              </p>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-[#717171] pt-2 border-t border-[#F0F0F0]">
            <span>{formattedDate}</span>
            <span className="text-[#087F7B] font-bold uppercase tracking-wider">Read &rarr;</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/stories/${story.slug}`}
      className="group flex flex-col bg-white border border-[#E2E2E2] overflow-hidden hover:border-[#087F7B] transition-all"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F8F7F4]">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
        <div className="absolute top-3 left-3">
          <span className="badge text-[10px]">
            {story.category?.name || 'Dispatch'}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-[11px] text-[#717171] uppercase tracking-wider font-semibold mb-2">
            {story.country && <span>{story.country.name}</span>}
            {story.country && <span>&bull;</span>}
            <span>{story.read_time_minutes || 5} min read</span>
          </div>

          <h3 className="font-serif text-xl font-bold text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-snug">
            {story.title}
          </h3>

          {story.excerpt && (
            <p className="text-xs text-[#3A3A3A] line-clamp-2 mt-2 leading-relaxed">
              {story.excerpt}
            </p>
          )}
        </div>

        <div className="pt-4 mt-4 border-t border-[#F0F0F0] flex items-center justify-between text-[11px] text-[#717171]">
          <span>By {story.author?.name || 'ALBATROSS'}</span>
          <span className="text-[#087F7B] font-bold uppercase tracking-wider group-hover:translate-x-0.5 transition-transform">
            Read Essay &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
