'use client';

import { useState } from 'react';
import Link from 'next/link';
import SearchModal from './SearchModal';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      {/* ─── Top Bar (Ivory / Warm White, Centered Circular Emblem) ─────────────── */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EBE7DF] transition-all duration-300">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20 md:h-24">
            
            {/* Left: Minimalist 2-line Hamburger (Reference Image 2) */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="group flex flex-col justify-center gap-1.5 w-8 h-8 focus:outline-none cursor-pointer"
              aria-label="Open Navigation Menu"
            >
              <span className="block w-6 h-[1.5px] bg-[#0D0D0D] group-hover:w-8 group-hover:bg-[#087F7B] transition-all duration-200" />
              <span className="block w-6 h-[1.5px] bg-[#0D0D0D] group-hover:w-8 group-hover:bg-[#087F7B] transition-all duration-200" />
            </button>

            {/* Center: Official Brand Logo with Soaring Bird & Tagline */}
            <div className="flex items-center justify-center">
              <Link href="/" className="group flex items-center gap-3">
                <div className="relative w-11 h-11 md:w-13 md:h-13 rounded-full bg-[#087F7B] group-hover:bg-[#065E5B] text-white flex items-center justify-center transition-all duration-300 shadow-sm p-1.5 flex-shrink-0">
                  <svg className="w-8 h-8 md:w-9 md:h-9 text-white group-hover:scale-105 transition-transform" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="50" r="30" stroke="#FAF8F5" strokeWidth="2" strokeDasharray="3 2" />
                    <path
                      d="M12,28 Q46,54 52,46 Q68,50 88,60 Q62,47 52,44 Q42,37 12,28 Z"
                      fill="#FAF8F5"
                    />
                    <path
                      d="M44,48 Q49,56 56,48 Q52,43 44,48 Z"
                      fill="#087F7B"
                    />
                  </svg>
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="font-heading font-black text-lg md:text-xl tracking-[0.25em] uppercase text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors leading-none">
                    ALBATROSS
                  </span>
                  <span className="text-[7.5px] font-heading font-bold tracking-[0.28em] text-[#087F7B] uppercase mt-1">
                    THE WORLD IS CLOSER THAN YOU THINK.
                  </span>
                </div>
              </Link>
            </div>

            {/* Right: Minimalist Search Glass (Reference Image 2) */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-[#0D0D0D] hover:text-[#087F7B] transition-colors p-2 focus:outline-none cursor-pointer"
              aria-label="Search"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" strokeLinecap="round" />
                <line x1="16.5" y1="16.5" x2="21.5" y2="21.5" strokeLinecap="round" />
              </svg>
            </button>

          </div>
        </div>
      </header>

      {/* ─── Full-Screen Editorial Menu Overlay (Reference Image 3) ─────────────── */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#FAF8F5] overflow-y-auto animate-fade-in text-[#0D0D0D]">
          {/* Top Bar inside Overlay */}
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="flex items-center justify-between h-20 md:h-24 border-b border-[#EBE7DF]">
              
              {/* Left: Close X Button */}
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 text-[#0D0D0D] hover:text-[#087F7B] transition-colors focus:outline-none cursor-pointer"
                aria-label="Close Menu"
              >
                <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Center: Circular Logo */}
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3">
                <div className="relative w-11 h-11 md:w-13 md:h-13 rounded-full bg-[#087F7B] text-white flex items-center justify-center shadow-sm p-1.5 flex-shrink-0">
                  <svg className="w-8 h-8 md:w-9 md:h-9 text-white" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="50" r="30" stroke="#FAF8F5" strokeWidth="2" strokeDasharray="3 2" />
                    <path
                      d="M12,28 Q46,54 52,46 Q68,50 88,60 Q62,47 52,44 Q42,37 12,28 Z"
                      fill="#FAF8F5"
                    />
                    <path
                      d="M44,48 Q49,56 56,48 Q52,43 44,48 Z"
                      fill="#087F7B"
                    />
                  </svg>
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="font-heading font-black text-base md:text-lg tracking-[0.25em] uppercase text-[#0D0D0D] leading-none">
                    ALBATROSS
                  </span>
                  <span className="text-[7px] font-heading font-bold tracking-[0.28em] text-[#087F7B] uppercase mt-1">
                    THE WORLD IS CLOSER THAN YOU THINK.
                  </span>
                </div>
              </Link>

              {/* Right: Search */}
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="text-[#0D0D0D] hover:text-[#087F7B] transition-colors p-2"
                aria-label="Search"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="7" strokeLinecap="round" />
                  <line x1="16.5" y1="16.5" x2="21.5" y2="21.5" strokeLinecap="round" />
                </svg>
              </button>

            </div>
          </div>

          {/* 3-Column Luxury Menu Content */}
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
              
              {/* Column 1: About ALBATROSS & Partner Badges */}
              <div className="md:col-span-4 space-y-6 md:pr-8">
                <span className="text-[11px] font-heading font-bold uppercase tracking-[0.25em] text-[#087F7B] block">
                  OUR MISSION &bull; ALBATROSS
                </span>
                <p className="text-sm md:text-base text-[#3A3A3A] font-light leading-relaxed">
                  An independent documentary journal and global expedition chronicle bringing the world&apos;s natural wonders, living cultures, and remote horizons to every curious mind. <strong>The world is closer than you think.</strong>
                </p>

                <div className="pt-2">
                  <Link
                    href="/about"
                    onClick={() => setIsMenuOpen(false)}
                    className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#087F7B] hover:text-[#0D0D0D] transition-colors"
                  >
                    <span>Read Our Full Mission</span>
                    <span>&rarr;</span>
                  </Link>
                </div>

                {/* Partner Badges (Reference Image 3) */}
                <div className="pt-6 border-t border-[#EBE7DF]">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-[#DDD7CD] bg-white p-4 flex flex-col items-center justify-center text-center">
                      <span className="text-[9px] uppercase font-bold tracking-widest text-[#999] mb-1.5">Archival Cinema</span>
                      <span className="font-heading font-black text-sm tracking-wider text-[#087F7B]">4K FILMS</span>
                    </div>
                    <div className="border border-[#DDD7CD] bg-white p-4 flex flex-col items-center justify-center text-center">
                      <span className="text-[9px] uppercase font-bold tracking-widest text-[#999] mb-1.5">Rankings</span>
                      <span className="font-heading font-black text-sm tracking-wider text-[#087F7B]">TOP 10 LISTS</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 2: EXPLORE (Large Typography Links) */}
              <div className="md:col-span-4 space-y-6">
                <span className="text-[11px] font-heading font-bold uppercase tracking-[0.25em] text-[#717171] block">
                  EXPLORE DESTINATIONS
                </span>
                <ul className="space-y-4 font-sans text-2xl md:text-3xl lg:text-4xl font-normal text-[#1A1A1A]">
                  <li>
                    <Link
                      href="/destinations"
                      onClick={() => setIsMenuOpen(false)}
                      className="hover:text-[#087F7B] hover:translate-x-2 transition-all inline-block"
                    >
                      All Continents
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/top-10"
                      onClick={() => setIsMenuOpen(false)}
                      className="hover:text-[#087F7B] hover:translate-x-2 transition-all inline-block font-semibold text-[#087F7B]"
                    >
                      Top 10 Rankings &rarr;
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/destinations/africa/egypt"
                      onClick={() => setIsMenuOpen(false)}
                      className="hover:text-[#087F7B] hover:translate-x-2 transition-all inline-block"
                    >
                      Egypt & Nile
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/destinations/asia/japan"
                      onClick={() => setIsMenuOpen(false)}
                      className="hover:text-[#087F7B] hover:translate-x-2 transition-all inline-block"
                    >
                      Living Heritage
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/destinations/europe/croatia"
                      onClick={() => setIsMenuOpen(false)}
                      className="hover:text-[#087F7B] hover:translate-x-2 transition-all inline-block"
                    >
                      Coastal Seas
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: THE JOURNAL & ATLAS */}
              <div className="md:col-span-4 space-y-6">
                <span className="text-[11px] font-heading font-bold uppercase tracking-[0.25em] text-[#717171] block">
                  THE ARCHIVE & ABOUT
                </span>
                <ul className="space-y-4 font-sans text-2xl md:text-3xl lg:text-4xl font-normal text-[#1A1A1A]">
                  <li>
                    <Link
                      href="/about"
                      onClick={() => setIsMenuOpen(false)}
                      className="hover:text-[#087F7B] hover:translate-x-2 transition-all inline-block text-[#087F7B]"
                    >
                      About Albatross
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/stories"
                      onClick={() => setIsMenuOpen(false)}
                      className="hover:text-[#087F7B] hover:translate-x-2 transition-all inline-block"
                    >
                      Dispatches & Essays
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/videos"
                      onClick={() => setIsMenuOpen(false)}
                      className="hover:text-[#087F7B] hover:translate-x-2 transition-all inline-block"
                    >
                      Curated 4K Films
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/destinations"
                      onClick={() => setIsMenuOpen(false)}
                      className="hover:text-[#087F7B] hover:translate-x-2 transition-all inline-block"
                    >
                      Explorable Globe
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/search"
                      onClick={() => setIsMenuOpen(false)}
                      className="hover:text-[#087F7B] hover:translate-x-2 transition-all inline-block"
                    >
                      Journal Search
                    </Link>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Global Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
