import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { api } from '@/lib/api';
import StoryCard from '@/components/cards/StoryCard';
import AdBanner from '@/components/ui/AdBanner';

interface StoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const res = await api.getStory(slug);
    const s = res.data;
    return {
      title: `${s.title} — ALBATROSS Journal`,
      description: s.excerpt || s.title,
      openGraph: {
        title: s.title,
        description: s.excerpt || undefined,
        images: s.hero_image ? [{ url: s.hero_image }] : undefined,
      },
    };
  } catch {
    return { title: 'Story — ALBATROSS' };
  }
}

export const revalidate = 60;

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;

  let story: any = null;
  let relatedStories: any[] = [];

  try {
    const res = await api.getStory(slug);
    story = res.data;

    // Fetch related stories from the same country or general
    const relatedRes = await api.getStories({
      country: story.country?.slug,
      per_page: 3,
    });
    relatedStories = (relatedRes.data || []).filter((s: any) => s.id !== story.id).slice(0, 2);
  } catch (err) {
    notFound();
  }

  const heroImage = story.hero_image || 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=2000&auto=format&fit=crop&q=85';
  const formattedDate = story.published_at
    ? new Date(story.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : 'Recently';

  return (
    <article className="pb-24">
      {/* ─── STORY HEADER ────────────────────────────────────────────────────── */}
      <header className="container-editorial pt-12 md:pt-16 pb-8 max-w-4xl">
        {/* Breadcrumb / Tags */}
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest font-bold mb-6">
          <Link href="/stories" className="text-[#087F7B] hover:underline">The Journal</Link>
          <span className="text-[#E2E2E2]">/</span>
          {story.country && (
            <>
              <Link
                href={`/destinations/${story.continent?.slug || 'europe'}/${story.country.slug}`}
                className="text-[#717171] hover:text-[#0D0D0D]"
              >
                {story.country.name}
              </Link>
              <span className="text-[#E2E2E2]">/</span>
            </>
          )}
          <span className="text-[#087F7B]">{story.category?.name || 'Essay'}</span>
        </div>

        {/* Title */}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#0D0D0D] leading-[1.12]">
          {story.title}
        </h1>

        {/* Excerpt / Subtitle */}
        {story.excerpt && (
          <p className="font-sans text-lg sm:text-xl text-[#717171] font-light leading-relaxed mt-6">
            {story.excerpt}
          </p>
        )}

        {/* Byline Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 mt-8 border-t-2 border-[#0D0D0D] text-xs font-semibold text-[#717171]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#087F7B] text-white flex items-center justify-center font-bold text-xs uppercase">
              {story.author?.name ? story.author.name[0] : 'A'}
            </div>
            <div>
              <span className="text-[#0D0D0D] block font-bold">
                {story.author?.name || 'ALBATROSS Editorial Team'}
              </span>
              <span className="text-[10px] uppercase tracking-wider font-normal">
                {formattedDate}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[11px] uppercase tracking-wider">
            <span>{story.read_time_minutes || 6} Min Read</span>
            <span>&bull;</span>
            <span>{story.view_count || 1} Views</span>
          </div>
        </div>
      </header>

      {/* ─── HERO PHOTO ──────────────────────────────────────────────────────── */}
      <div className="container-editorial max-w-5xl my-8">
        <div className="relative aspect-[16/9] overflow-hidden bg-black border border-[#E2E2E2]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
        </div>
        {story.hero_image_credit && (
          <p className="text-[11px] text-[#717171] mt-2 text-right italic">
            Photography: {story.hero_image_credit}
          </p>
        )}
      </div>

      {/* ─── STORY BODY (RICH EDITORIAL PROSE) ────────────────────────────────── */}
      <div className="container-editorial max-w-3xl">
        <div
          className="prose-editorial prose-lg my-12"
          dangerouslySetInnerHTML={{ __html: story.content || '' }}
        />

        {/* Tags */}
        {story.tags && story.tags.length > 0 && (
          <div className="pt-8 border-t border-[#E2E2E2] flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#717171] mr-2">
              Filed under:
            </span>
            {story.tags.map((tag: any) => (
              <span key={tag.slug} className="badge">
                #{tag.name}
              </span>
            ))}
          </div>
        )}

        {/* Inline Ad */}
        <div className="my-12">
          <AdBanner placement="inline" />
        </div>

        {/* Author Bio Box */}
        <div className="bg-[#F8F7F4] border border-[#E2E2E2] p-6 md:p-8 my-12 flex flex-col sm:flex-row items-start gap-5">
          <div className="w-14 h-14 bg-[#0D0D0D] text-white flex items-center justify-center font-serif text-xl font-bold shrink-0">
            {story.author?.name ? story.author.name[0] : 'A'}
          </div>
          <div>
            <span className="section-label text-[10px]">About the Author</span>
            <h4 className="font-serif font-bold text-lg text-[#0D0D0D] mt-0.5">
              {story.author?.name || 'ALBATROSS Editorial Team'}
            </h4>
            <p className="text-xs text-[#717171] mt-1.5 leading-relaxed">
              Contributing writer and regional specialist for ALBATROSS Journal, covering Mediterranean maritime history, geography, and culinary heritage.
            </p>
          </div>
        </div>
      </div>

      {/* ─── RELATED STORIES ─────────────────────────────────────────────────── */}
      {relatedStories.length > 0 && (
        <section className="container-editorial max-w-4xl pt-16 border-t-2 border-[#0D0D0D] mt-16">
          <div className="flex items-end justify-between mb-8 pb-3 border-b border-[#E2E2E2]">
            <div>
              <span className="section-label">Further Reading</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0D0D0D]">
                Related Dispatches
              </h2>
            </div>
            <Link href="/stories" className="text-xs font-bold uppercase tracking-wider text-[#087F7B]">
              All Stories &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedStories.map((s) => (
              <StoryCard key={s.id} story={s} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
