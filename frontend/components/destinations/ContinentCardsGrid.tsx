'use client';

import Link from 'next/link';

interface ContinentItem {
  id: string;
  name: string;
  slug: string;
  image: string;
}

const continentsList: ContinentItem[] = [
  {
    id: 'africa',
    name: 'AFRICA',
    slug: 'africa',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=900&auto=format&fit=crop&q=85',
  },
  {
    id: 'antarctica',
    name: 'ANTARCTICA',
    slug: 'antarctica',
    image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=900&auto=format&fit=crop&q=85',
  },
  {
    id: 'asia',
    name: 'ASIA',
    slug: 'asia',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=900&auto=format&fit=crop&q=85',
  },
  {
    id: 'oceania',
    name: 'AUSTRALIA AND OCEANIA',
    slug: 'oceania',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&auto=format&fit=crop&q=85',
  },
  {
    id: 'europe',
    name: 'EUROPE',
    slug: 'europe',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=900&auto=format&fit=crop&q=85',
  },
  {
    id: 'north-america',
    name: 'NORTH AMERICA',
    slug: 'north-america',
    image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=900&auto=format&fit=crop&q=85',
  },
  {
    id: 'south-america',
    name: 'SOUTH AMERICA',
    slug: 'south-america',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=900&auto=format&fit=crop&q=85',
  },
];

export default function ContinentCardsGrid() {
  return (
    <section className="bg-[#F5F5F5] py-16 md:py-24 border-t border-[#E5E5E5]">
      <div className="container-editorial max-w-6xl mx-auto">
        
        {/* Header (Matching Reference Screenshots 2 & 3) */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1 h-3.5 bg-[#0D0D0D] inline-block" />
            <span className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#0D0D0D]">
              TRAVEL
            </span>
            <span className="w-1 h-3.5 bg-[#0D0D0D] inline-block" />
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D0D0D] tracking-tight mb-4">
            Destinations
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#3A3A3A] font-normal leading-relaxed max-w-3xl">
            Be confident exploring the world with our destination guides. Read about must-see attractions, hidden gems, and local experiences that make each destination unique. Learn the best times to visit, top restaurants to try, and the best places to stay in every corner of the world.
          </p>
        </div>

        {/* 3-Column Continent Cards with Centered Title & Yellow "SEE GUIDE" Button */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {continentsList.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-[3/4] sm:aspect-[4/5] overflow-hidden bg-[#0D0D0D] border border-[#E5E5E5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-end"
            >
              {/* Photo */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url(${item.image})` }}
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />

              {/* Centered Content: Name + Yellow SEE GUIDE Button */}
              <div className="relative z-10 p-6 flex flex-col items-center justify-center text-center my-auto">
                <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl font-extrabold text-white uppercase tracking-wider text-center leading-tight mb-6 px-4 drop-shadow-md">
                  {item.name}
                </h3>

                <Link
                  href={`/destinations/${item.slug}`}
                  className="inline-block bg-[#F5BD02] hover:bg-[#E0AB00] text-[#0D0D0D] font-heading font-extrabold text-xs tracking-[0.2em] uppercase px-6 py-2.5 shadow-md transition-all transform group-hover:scale-105"
                >
                  SEE GUIDE
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
