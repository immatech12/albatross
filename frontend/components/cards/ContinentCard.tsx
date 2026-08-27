import Link from 'next/link';
import { Continent } from '@/lib/api';

interface ContinentCardProps {
  continent: Continent;
}

export default function ContinentCard({ continent }: ContinentCardProps) {
  const imageUrl = continent.hero_image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&auto=format&fit=crop&q=80';

  return (
    <Link
      href={`/destinations/${continent.slug}`}
      className="group relative block aspect-[4/5] sm:aspect-[3/4] overflow-hidden bg-[#0D0D0D] border border-[#E2E2E2]"
    >
      {/* Background Image with Zoom */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <span className="text-[10px] font-sans font-bold tracking-[0.2em] uppercase text-white/80 bg-black/40 px-2 py-1 backdrop-blur-xs">
            Continent
          </span>
          <span className="text-xs font-semibold text-white/90 bg-[#087F7B] px-2 py-0.5">
            {continent.countries_count} {continent.countries_count === 1 ? 'Country' : 'Countries'}
          </span>
        </div>

        <div>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-white group-hover:text-[#D0EEED] transition-colors leading-tight">
            {continent.name}
          </h3>
          {continent.short_description && (
            <p className="text-xs text-white/80 mt-2 line-clamp-2 leading-relaxed">
              {continent.short_description}
            </p>
          )}
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087F7B] group-hover:text-white mt-4 transition-colors">
            Explore Region &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
