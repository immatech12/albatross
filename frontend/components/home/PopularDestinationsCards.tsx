'use client';

import Link from 'next/link';

interface DestinationItem {
  id: number;
  country: string;
  category: string;
  slug: string;
  continentSlug: string;
  image: string;
}

const destinations: DestinationItem[] = [
  {
    id: 1,
    country: 'Switzerland',
    category: 'TRAVEL',
    slug: 'switzerland',
    continentSlug: 'europe',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=1000&auto=format&fit=crop&q=85',
  },
  {
    id: 2,
    country: 'Japan',
    category: 'TRAVEL',
    slug: 'japan',
    continentSlug: 'asia',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1000&auto=format&fit=crop&q=85',
  },
  {
    id: 3,
    country: 'Jordan',
    category: 'TRAVEL',
    slug: 'jordan',
    continentSlug: 'asia',
    image: 'https://images.unsplash.com/photo-1579606032822-1d54f595b128?w=1000&auto=format&fit=crop&q=85',
  },
];

export default function PopularDestinationsCards() {
  return (
    <section className="bg-[#F5F5F5] py-16 md:py-24 border-t border-[#E5E5E5]">
      <div className="container-editorial">
        
        {/* Centered Heading (Reference Image 1 & 3) */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title-bold text-2xl sm:text-3xl md:text-4xl text-[#0D0D0D]">
            POPULAR DESTINATIONS
          </h2>
        </div>

        {/* 3-Column White Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="destination-card-white group"
            >
              {/* Photo */}
              <Link
                href={`/destinations/${dest.continentSlug}/${dest.slug}`}
                className="relative aspect-[4/3] overflow-hidden bg-[#E5E5E5] block"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${dest.image})` }}
                />
              </Link>

              {/* Lower Info Container (Matching Reference UI) */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <span className="category-overline mb-2">
                    {dest.category}
                  </span>
                  
                  <Link
                    href={`/destinations/${dest.continentSlug}/${dest.slug}`}
                    className="block"
                  >
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-tight">
                      {dest.country}
                    </h3>
                  </Link>
                </div>

                {/* SEE GUIDE Link (Matching Reference UI) */}
                <div className="pt-6 mt-4">
                  <Link
                    href={`/destinations/${dest.continentSlug}/${dest.slug}`}
                    className="see-guide-link"
                  >
                    SEE GUIDE
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
