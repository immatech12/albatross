import Link from 'next/link';
import { Place } from '@/lib/api';

interface PlaceCardProps {
  place: Place;
  continentSlug?: string;
  countrySlug?: string;
}

export default function PlaceCard({ place, continentSlug = 'europe', countrySlug = 'croatia' }: PlaceCardProps) {
  const imageUrl = place.hero_image || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80';
  const cSlug = place.country?.slug || countrySlug;
  const contSlug = place.continent?.slug || continentSlug;

  return (
    <Link
      href={`/destinations/${contSlug}/${cSlug}/${place.slug}`}
      className="group flex flex-col bg-white border border-[#E2E2E2] overflow-hidden hover:border-[#087F7B] transition-all"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F8F7F4]">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
        <div className="absolute bottom-2 left-2">
          <span className="bg-black/70 text-white text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 backdrop-blur-xs">
            {place.country?.name || 'Place'}
          </span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="font-serif text-lg font-bold text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-snug">
            {place.name}
          </h4>
          {place.short_description && (
            <p className="text-xs text-[#3A3A3A] line-clamp-2 mt-1.5 leading-relaxed">
              {place.short_description}
            </p>
          )}
        </div>

        <div className="mt-3 pt-3 border-t border-[#F0F0F0] flex items-center justify-between text-[11px]">
          <span className="text-[#717171]">{place.stories_count || 0} Stories</span>
          <span className="text-[#087F7B] font-bold uppercase tracking-wider">Explore &rarr;</span>
        </div>
      </div>
    </Link>
  );
}
