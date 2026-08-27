import Link from 'next/link';
import { Country } from '@/lib/api';

interface CountryCardProps {
  country: Country;
}

export default function CountryCard({ country }: CountryCardProps) {
  const imageUrl = country.hero_image || 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&auto=format&fit=crop&q=80';
  const continentSlug = country.continent?.slug || 'europe';

  return (
    <Link
      href={`/destinations/${continentSlug}/${country.slug}`}
      className="group flex flex-col bg-white border border-[#E2E2E2] overflow-hidden hover:border-[#087F7B] transition-all duration-200"
    >
      {/* Image container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F8F7F4]">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
        <div className="absolute top-3 left-3">
          <span className="badge text-[10px]">
            {country.continent?.name || 'Destination'}
          </span>
        </div>
        {country.is_featured && (
          <div className="absolute top-3 right-3 bg-[#087F7B] text-white text-[9px] font-bold tracking-widest uppercase px-2 py-0.5">
            Featured
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between mb-1">
            <h3 className="font-serif text-xl font-bold text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors">
              {country.name}
            </h3>
            {country.capital && (
              <span className="text-[11px] text-[#717171] uppercase tracking-wider font-semibold">
                Cap. {country.capital}
              </span>
            )}
          </div>
          {country.short_description && (
            <p className="text-xs text-[#3A3A3A] line-clamp-2 mt-2 leading-relaxed">
              {country.short_description}
            </p>
          )}
        </div>

        <div className="pt-4 mt-4 border-t border-[#F0F0F0] flex items-center justify-between text-[11px] text-[#717171] font-medium">
          <div className="flex gap-3">
            <span>{country.places_count || 0} Places</span>
            <span>&bull;</span>
            <span>{country.stories_count || 0} Stories</span>
          </div>
          <span className="text-[#087F7B] font-bold uppercase tracking-wider group-hover:translate-x-0.5 transition-transform">
            View &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
