import Link from 'next/link';

interface StoryItem {
  id: number;
  title: string;
  slug: string;
  category: string;
  thumbnail: string;
}

const LATEST_STORIES: StoryItem[] = [
  {
    id: 1,
    title: "How to Explore Cartagena's Secret Islands & Hidden Coral Reefs",
    slug: 'cartagena-secret-islands',
    category: 'TRAVEL',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    title: 'Why Farm Hotels are Trending in the U.K. and Why You Should Visit',
    slug: 'uk-farm-hotels',
    category: 'TRAVEL',
    thumbnail: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    title: "Inside the World's Most Intricate Heritage Railway Archives",
    slug: 'heritage-railway-archives',
    category: 'TRAVEL & HISTORY',
    thumbnail: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    title: 'The Oldest Spice & Farmers Markets You Can Still Experience Today',
    slug: 'oldest-farmers-markets',
    category: 'CULINARY',
    thumbnail: 'https://images.unsplash.com/photo-1539020140153-e479b8c1e7e6?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 5,
    title: "Follow Ancient Cider and Olive Trails Through Mediterranean Groves",
    slug: 'ancient-mediterranean-trails',
    category: 'DISCOVERY',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&auto=format&fit=crop&q=80',
  },
];

export default function TravelEditorialSpotlight() {
  return (
    <section className="relative bg-[#081826] text-white py-16 md:py-24 overflow-hidden border-t border-b border-[#1A2E3D]">
      
      {/* Background Atmospheric Texture (Reference Image 3) */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=2000&auto=format&fit=crop&q=80')`,
          filter: 'hue-rotate(180deg) saturate(200%)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#081826]/90 via-[#081826]/75 to-[#081826]/95 pointer-events-none" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-black tracking-wider text-white uppercase leading-none">
            TRAVEL
          </h2>
          <div className="w-16 h-1 bg-[#087F7B] mx-auto mt-4" />
        </div>

        {/* Main 2-Column Grid (Reference Image 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Left Column: Big Feature Card + 2 Photo Cards Below */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Top Big Feature Card */}
            <Link
              href="/top-10/top-10-places-in-the-world"
              className="group relative block aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#0D0D0D] border border-white/10 shadow-2xl"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1400&auto=format&fit=crop&q=85')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-heading font-black tracking-[0.25em] text-[#0AA39E] uppercase">
                    TRAVEL
                  </span>
                  <span className="text-white/40 text-xs">&bull;</span>
                  <span className="text-[10px] font-heading font-bold tracking-[0.25em] text-white/80 uppercase">
                    BEST OF THE WORLD
                  </span>
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white group-hover:text-[#0AA39E] transition-colors leading-tight max-w-2xl">
                  The Best Places in the World to Travel to in 2026
                </h3>
              </div>
            </Link>

            {/* Bottom Row: 2 Wide Photo Cards Side-by-Side */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Card 1: Wildlife / Expedition */}
              <Link
                href="/top-10/top-10-ocean-destinations"
                className="group relative aspect-[4/3] overflow-hidden bg-[#0D0D0D] border border-white/10"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=80')`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-[9px] font-heading font-bold tracking-[0.2em] text-[#0AA39E] uppercase block mb-1">
                    WILDLIFE &bull; OCEANS
                  </span>
                  <h4 className="font-heading font-bold text-base text-white group-hover:text-[#0AA39E] transition-colors leading-snug">
                    Voyages into the World&apos;s Pristine Marine Corridors
                  </h4>
                </div>
              </Link>

              {/* Card 2: Nature / Wilderness */}
              <Link
                href="/top-10/top-10-hidden-gems"
                className="group relative aspect-[4/3] overflow-hidden bg-[#0D0D0D] border border-white/10"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&auto=format&fit=crop&q=80')`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-[9px] font-heading font-bold tracking-[0.2em] text-[#0AA39E] uppercase block mb-1">
                    EXPEDITIONS &bull; WILDERNESS
                  </span>
                  <h4 className="font-heading font-bold text-base text-white group-hover:text-[#0AA39E] transition-colors leading-snug">
                    Tracking Rare Wildlife Across Untouched Frontiers
                  </h4>
                </div>
              </Link>

            </div>

          </div>

          {/* Right Column: LATEST STORIES (Reference Image 3) */}
          <div className="lg:col-span-4 bg-[#0A1F30]/80 backdrop-blur-md border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Header with vertical brand bar */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="w-1 h-6 bg-[#087F7B]" />
                <h3 className="font-heading text-lg sm:text-xl font-black uppercase tracking-wider text-white">
                  LATEST STORIES
                </h3>
              </div>

              {/* 5 Stacked Story Items */}
              <div className="space-y-5">
                {LATEST_STORIES.map((story) => (
                  <Link
                    key={story.id}
                    href="/stories"
                    className="flex items-center gap-4 group"
                  >
                    <div className="relative w-16 h-16 sm:w-18 sm:h-18 flex-shrink-0 overflow-hidden bg-black/40 border border-white/10">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url(${story.thumbnail})` }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[8.5px] font-heading font-bold uppercase tracking-[0.2em] text-[#0AA39E] block mb-0.5">
                        {story.category}
                      </span>
                      <h4 className="font-heading font-bold text-xs sm:text-sm text-white group-hover:text-[#0AA39E] transition-colors leading-snug line-clamp-2">
                        {story.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="pt-6 mt-6 border-t border-white/10">
              <Link
                href="/stories"
                className="w-full text-center block bg-[#087F7B] hover:bg-[#065E5B] text-white font-heading font-bold text-[10px] uppercase tracking-[0.25em] py-3 transition-colors shadow-sm"
              >
                Explore All Stories &rarr;
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
