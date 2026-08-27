'use client';

import Link from 'next/link';

interface CityItem {
  id: number;
  name: string;
  country: string;
  slug: string;
  countrySlug: string;
  continentSlug: string;
  image: string;
}

const defaultCities: CityItem[] = [
  {
    id: 1,
    name: 'CAIRO',
    country: 'Egypt',
    slug: 'cairo',
    countrySlug: 'egypt',
    continentSlug: 'africa',
    image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=900&auto=format&fit=crop&q=85',
  },
  {
    id: 2,
    name: 'CAPE TOWN',
    country: 'South Africa',
    slug: 'cape-town',
    countrySlug: 'south-africa',
    continentSlug: 'africa',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=900&auto=format&fit=crop&q=85',
  },
  {
    id: 3,
    name: 'DURBAN',
    country: 'South Africa',
    slug: 'durban',
    countrySlug: 'south-africa',
    continentSlug: 'africa',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&auto=format&fit=crop&q=85',
  },
];

interface FeaturedCitiesGridProps {
  title?: string;
  cities?: CityItem[];
}

export default function FeaturedCitiesGrid({ title = 'FEATURED CITIES', cities = defaultCities }: FeaturedCitiesGridProps) {
  return (
    <section className="bg-[#F5F5F5] py-16 md:py-24 border-t border-[#E5E5E5]">
      <div className="container-editorial max-w-6xl mx-auto">
        
        {/* Centered Heading (Reference Screenshot 1) */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title-bold text-2xl sm:text-3xl md:text-4xl text-[#0D0D0D]">
            {title}
          </h2>
        </div>

        {/* 3-Column City Cards with Centered City Name & Yellow SEE GUIDE Button */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {cities.map((city) => (
            <div
              key={city.id}
              className="group relative aspect-[3/4] sm:aspect-[4/5] overflow-hidden bg-[#0D0D0D] border border-[#E5E5E5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-end"
            >
              {/* Photo */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url(${city.image})` }}
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />

              {/* Centered Content: Name + Yellow SEE GUIDE Button */}
              <div className="relative z-10 p-6 flex flex-col items-center justify-center text-center my-auto">
                <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl font-extrabold text-white uppercase tracking-wider text-center leading-tight mb-6 px-4 drop-shadow-md">
                  {city.name}
                </h3>

                <Link
                  href={`/destinations/${city.continentSlug}/${city.countrySlug}`}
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
