import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { api } from '@/lib/api';
import VideoCard from '@/components/cards/VideoCard';
import AdBanner from '@/components/ui/AdBanner';

interface VideoPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: VideoPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const res = await api.getVideo(slug);
    const v = res.data;
    return {
      title: `${v.title} — Film Watch — ALBATROSS`,
      description: v.description || v.title,
    };
  } catch {
    return { title: 'Film Watch — ALBATROSS' };
  }
}

export const revalidate = 60;

export default async function VideoPage({ params }: VideoPageProps) {
  const { slug } = await params;

  let video: any = null;
  let relatedVideos: any[] = [];

  try {
    const res = await api.getVideo(slug);
    video = res.data;

    const relRes = await api.getVideos({ country: video.country?.slug });
    relatedVideos = (relRes.data || []).filter((v: any) => v.id !== video.id).slice(0, 3);
  } catch (err) {
    notFound();
  }

  return (
    <div className="bg-[#0D0D0D] text-white min-h-screen pb-24 space-y-12">
      {/* Top Breadcrumb */}
      <div className="container-editorial pt-8">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#087F7B] font-bold">
          <Link href="/videos" className="hover:text-white transition-colors">Cinema</Link>
          <span className="text-[#333]">/</span>
          {video.country && (
            <>
              <Link
                href={`/destinations/${video.continent?.slug || 'europe'}/${video.country.slug}`}
                className="text-[#999] hover:text-white"
              >
                {video.country.name}
              </Link>
              <span className="text-[#333]">/</span>
            </>
          )}
          <span className="text-white">Watch Film</span>
        </div>
      </div>

      {/* Cinema Player Container */}
      <div className="container-editorial max-w-5xl">
        <div className="relative aspect-video w-full bg-black border-2 border-[#2A2A2A] shadow-2xl overflow-hidden">
          <iframe
            src={`https://www.youtube.com/embed/${video.youtube_video_id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>

        {/* Video Info Header */}
        <div className="pt-8 space-y-4">
          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
            {video.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[#222] text-xs text-[#999]">
            <div className="flex items-center gap-3">
              <span className="font-bold text-white uppercase tracking-wider">
                Film by {video.creator || 'Documentary Filmmaker'}
              </span>
            </div>

            <div className="flex items-center gap-4">
              {video.country && (
                <Link
                  href={`/destinations/${video.continent?.slug || 'europe'}/${video.country.slug}`}
                  className="text-[#087F7B] hover:underline font-bold uppercase tracking-wider"
                >
                  Explore {video.country.name} &rarr;
                </Link>
              )}
            </div>
          </div>

          {video.description && (
            <div className="py-4 max-w-3xl">
              <p className="text-sm text-[#CCC] leading-relaxed font-light">
                {video.description}
              </p>
            </div>
          )}
        </div>

        {/* Ad */}
        <div className="my-10">
          <AdBanner placement="inline" />
        </div>
      </div>

      {/* Related Videos */}
      {relatedVideos.length > 0 && (
        <section className="container-editorial max-w-5xl pt-12 border-t border-[#222]">
          <div className="flex items-end justify-between mb-6 pb-2 border-b border-[#222]">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Related Films
            </h2>
            <Link href="/videos" className="text-xs font-bold uppercase tracking-wider text-[#087F7B]">
              All Films &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedVideos.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
