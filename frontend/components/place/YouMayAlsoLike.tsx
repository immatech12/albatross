import Link from 'next/link';

interface Story {
  id: number;
  title: string;
  slug: string;
  excerpt?: string;
  hero_image?: string;
  category?: { name: string; slug: string };
  read_time_minutes?: number;
  published_at?: string;
}

interface YouMayAlsoLikeProps {
  stories: Story[];
}

export default function YouMayAlsoLike({ stories }: YouMayAlsoLikeProps) {
  if (!stories || stories.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="font-heading font-extrabold text-sm uppercase tracking-[0.2em] text-[#0D0D0D] pb-3 border-b-2 border-[#0D0D0D]">
        You May Also Like
      </h3>

      <div className="space-y-5">
        {stories.slice(0, 3).map((story) => (
          <Link
            key={story.id}
            href={`/stories/${story.slug}`}
            className="flex gap-3 group"
          >
            {/* Thumbnail */}
            <div className="relative w-20 h-16 flex-shrink-0 overflow-hidden bg-[#E5E5E5]">
              {story.hero_image && (
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${story.hero_image})` }}
                />
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              {story.category && (
                <span className="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-[#087F7B] block mb-0.5">
                  {story.category.name}
                </span>
              )}
              <p className="font-heading font-bold text-xs text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-snug line-clamp-2">
                {story.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
