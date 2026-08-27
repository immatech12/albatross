import { Metadata } from 'next';
import Link from 'next/link';
import { api } from '@/lib/api';
import VideoCard from '@/components/cards/VideoCard';
import AdBanner from '@/components/ui/AdBanner';

export const metadata: Metadata = {
  title: 'Curated Travel Films & Cinema',
  description: 'A cinematic gallery of visual documentaries, architectural films, and regional journeys.',
};

export const revalidate = 60;

interface VideosPageProps {
  searchParams: Promise<{ category?: string; country?: string }>;
}

export default async function VideosPage({ searchParams }: VideosPageProps) {
  const params = await searchParams;

  let videos: any[] = [];

  try {
    const res = await api.getVideos({
      category: params.category,
      country: params.country,
    });
    videos = res.data || [];
  } catch (err) {
    console.error('Error fetching videos:', err);
  }

  return (
    <div className="bg-[#0D0D0D] text-white min-h-screen pb-24 space-y-16">
      {/* Dark Cinema Header */}
      <section className="border-b border-[#2A2A2A] py-16 md:py-20 bg-black">
        <div className="container-editorial">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#087F7B]">
              Visual Dispatches
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white">
              Curated Travel Films
            </h1>
            <p className="font-sans text-base sm:text-lg text-[#999] font-light leading-relaxed">
              Experience the atmosphere, soundscapes, and architectural beauty of the world through curated 4K cinematography and documentaries.
            </p>
          </div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="container-editorial">
        <div className="flex items-end justify-between mb-8 pb-3 border-b border-[#2A2A2A]">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087F7B]">
              The Film Archive
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              All Documentaries ({videos.length})
            </h2>
          </div>
        </div>

        {videos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <div className="bg-[#1A1A1A] p-16 text-center border border-[#333]">
            <p className="font-serif text-xl text-white">No films available in this selection.</p>
          </div>
        )}

        <div className="mt-16">
          <AdBanner placement="inline" />
        </div>
      </section>
    </div>
  );
}
