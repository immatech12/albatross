import Link from 'next/link';
import { Video } from '@/lib/api';

interface VideoCardProps {
  video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
  const thumbnail = video.thumbnail_url || `https://img.youtube.com/vi/${video.youtube_video_id}/maxresdefault.jpg`;
  const formatDuration = (seconds?: number | null) => {
    if (!seconds) return 'HD';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <Link
      href={`/videos/${video.slug}`}
      className="group flex flex-col bg-[#0D0D0D] text-white border border-[#2A2A2A] overflow-hidden hover:border-[#087F7B] transition-all"
    >
      {/* Video Thumbnail with Play Button */}
      <div className="relative aspect-video overflow-hidden bg-black">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 opacity-90"
          style={{ backgroundImage: `url(${thumbnail})` }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />

        {/* Play Icon Badge */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-[#087F7B] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-white transition-all">
            <svg className="w-5 h-5 text-white group-hover:text-[#087F7B] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {video.country && (
            <span className="bg-black/80 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 backdrop-blur-xs">
              {video.country.name}
            </span>
          )}
        </div>

        {/* Duration */}
        <div className="absolute bottom-2 right-2 bg-black/90 text-white text-[10px] font-bold px-1.5 py-0.5">
          {formatDuration(video.duration_seconds)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="font-serif font-bold text-base md:text-lg text-white group-hover:text-[#D0EEED] transition-colors line-clamp-2">
            {video.title}
          </h4>
          {video.description && (
            <p className="text-xs text-[#999] line-clamp-2 mt-1.5 leading-relaxed">
              {video.description}
            </p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-[#222] flex items-center justify-between text-[11px] text-[#717171]">
          <span>{video.creator || 'Curated Film'}</span>
          <span className="text-[#087F7B] font-bold uppercase tracking-wider flex items-center gap-1 group-hover:text-white transition-colors">
            Watch Film &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
