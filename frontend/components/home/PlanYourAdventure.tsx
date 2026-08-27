'use client';

import Link from 'next/link';

interface AdventureCard {
  id: number;
  country: string;
  city: string;
  placesCount: number;
  storiesCount: number;
  slug: string;
  continentSlug: string;
  image: string;
}

const adventureDestinations: AdventureCard[] = [
  {
    id: 1,
    country: 'GERMANY',
    city: 'Berlin',
    placesCount: 173,
    storiesCount: 19,
    slug: 'berlin',
    continentSlug: 'europe',
    image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=1000&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    country: 'ITALY',
    city: 'Rome',
    placesCount: 159,
    storiesCount: 26,
    slug: 'rome',
    continentSlug: 'europe',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1000&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    country: 'QUÉBEC',
    city: 'Montreal',
    placesCount: 46,
    storiesCount: 8,
    slug: 'montreal',
    continentSlug: 'north-america',
    image: 'https://images.unsplash.com/photo-1519178173429-063fb55877c4?w=1000&auto=format&fit=crop&q=80',
  },
];

const topCountries = [
  ['United States', 'France'],
  ['United Kingdom', 'Canada'],
  ['Italy', 'Mexico'],
  ['Croatia', 'Japan'],
  ['Switzerland', 'Egypt'],
];

const topCities = [
  ['London', 'Paris', 'Madrid', 'Prague'],
  ['New York', 'Mexico City', 'Boston', 'Athens'],
  ['Brooklyn', 'Edinburgh', 'Seattle', 'Philadelphia'],
  ['Dubrovnik', 'Kyoto', 'Cairo', 'Zagreb'],
];

export default function PlanYourAdventure() {
  return (
    <section className="bg-[#FAF8F5] py-16 md:py-24 border-t border-[#EBE7DF]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Header (Reference Image 4) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-[#DDD7CD] gap-4">
          <div>
            <span className="text-[10.5px] font-sans font-bold uppercase tracking-[0.22em] text-[#717171] block">
              GUIDES, LISTS, AND ITINERARIES
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-black text-[#0D0D0D] tracking-tight mt-1">
              Plan Your Adventure
            </h2>
          </div>
          
          <Link
            href="/destinations"
            className="text-xs font-bold uppercase tracking-wider text-[#A66B38] hover:text-[#087F7B] transition-colors flex items-center gap-1.5 shrink-0"
          >
            <span>View all Destinations</span>
            <span>&rarr;</span>
          </Link>
        </div>

        {/* 3 Large Destination Cards (Reference Image 4) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {adventureDestinations.map((item) => (
            <Link
              key={item.id}
              href={`/destinations/${item.continentSlug}/${item.country.toLowerCase()}`}
              className="group block relative aspect-[4/3] md:aspect-[3/3] lg:aspect-[4/3] overflow-hidden bg-[#0D0D0D] border border-[#E2E2E2] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Photo */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${item.image})` }}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Card Footer with City & Stat Boxes (Reference Image 4) */}
              <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between">
                {/* Left: Country & City Name */}
                <div>
                  <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-white/80 block">
                    {item.country}
                  </span>
                  <h3 className="font-sans text-2xl md:text-3xl font-extrabold text-white leading-tight">
                    {item.city}
                  </h3>
                </div>

                {/* Right: Stat Boxes (Reference Image 4) */}
                <div className="flex items-center gap-1 bg-[#1A1A1A]/90 border border-white/20 p-1.5 backdrop-blur-xs text-white text-center">
                  <div className="px-2 py-0.5 border-r border-white/20">
                    <span className="text-[8px] uppercase tracking-wider block text-white/70">PLACES</span>
                    <span className="text-xs font-bold font-sans block">{item.placesCount}</span>
                  </div>
                  <div className="px-2 py-0.5">
                    <span className="text-[8px] uppercase tracking-wider block text-white/70">STORIES</span>
                    <span className="text-xs font-bold font-sans block">{item.storiesCount}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Top Countries & Top Cities Directory Columns (Reference Image 4) */}
        <div className="pt-12 border-t border-[#DDD7CD] grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Top Countries (Left) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#A66B38]">
              Top Countries
            </h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs md:text-sm font-medium text-[#1A1A1A]">
              {topCountries.map((pair, idx) => (
                <div key={idx} className="space-y-2">
                  <Link href={`/destinations/europe/${pair[0].toLowerCase().replace(/\s+/g, '-')}`} className="block hover:text-[#087F7B] transition-colors">
                    {pair[0]}
                  </Link>
                  <Link href={`/destinations/europe/${pair[1].toLowerCase().replace(/\s+/g, '-')}`} className="block hover:text-[#087F7B] transition-colors">
                    {pair[1]}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Top Cities (Right) */}
          <div className="lg:col-span-8 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#A66B38]">
              Top Cities
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2 text-xs md:text-sm font-medium text-[#1A1A1A]">
              {topCities.map((col, idx) => (
                <div key={idx} className="space-y-2">
                  {col.map((city) => (
                    <Link
                      key={city}
                      href={`/destinations/europe/croatia`}
                      className="block hover:text-[#087F7B] transition-colors"
                    >
                      {city}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
