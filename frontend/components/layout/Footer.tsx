'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0D0D0D] text-white pt-16 pb-12 border-t-4 border-[#087F7B]">
      <div className="container-editorial">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-[#2A2A2A]">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-[#087F7B] text-white flex items-center justify-center p-1.5 flex-shrink-0">
                <svg className="w-7 h-7 text-white" viewBox="0 0 100 100" fill="none">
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
              <div className="flex flex-col">
                <span className="font-heading text-xl font-black tracking-[0.25em] text-white uppercase leading-none">
                  ALBATROSS
                </span>
                <span className="text-[7px] font-heading font-bold tracking-[0.28em] text-[#087F7B] uppercase mt-1">
                  THE WORLD IS CLOSER THAN YOU THINK.
                </span>
              </div>
            </Link>
            <p className="text-xs text-[#999] leading-relaxed max-w-xs pt-1">
              An independent documentary journal and global exploration archive celebrating geography, wildlife, and living cultures.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-[#087F7B] mb-4">
              Destinations
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/top-10" className="text-[#087F7B] hover:underline font-bold">★ Top 10 Global Rankings</Link></li>
              <li><Link href="/destinations/africa" className="footer-link">Africa & Nile Valley</Link></li>
              <li><Link href="/destinations/asia" className="footer-link">Asia & Middle East</Link></li>
              <li><Link href="/destinations/europe" className="footer-link">Europe & Mediterranean</Link></li>
              <li><Link href="/destinations/south-america" className="footer-link">South America & Andes</Link></li>
              <li><Link href="/destinations" className="text-[#087F7B] hover:underline font-semibold mt-1 inline-block">All 7 Continents &rarr;</Link></li>
            </ul>
          </div>

          {/* Editorial & About Links */}
          <div>
            <h4 className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-[#087F7B] mb-4">
              Journal & Mission
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/about" className="text-[#087F7B] hover:underline font-bold">About Our Global Mission</Link></li>
              <li><Link href="/stories" className="footer-link">All Stories & Essays</Link></li>
              <li><Link href="/videos" className="footer-link">4K Travel Films</Link></li>
              <li><Link href="/top-10/top-10-mysterious-places" className="footer-link">Top 10 Ancient Mysteries</Link></li>
              <li><Link href="/top-10/top-10-ocean-destinations" className="footer-link">Top 10 Ocean Wonders</Link></li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#087F7B]">
              The Dispatch
            </h4>
            <p className="text-xs text-[#999] leading-relaxed">
              Curated dispatches on extraordinary places, architectural heritage, and culinary lore sent once weekly.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2.5 bg-[#1A1A1A] border border-[#333] text-white text-xs outline-none focus:border-[#087F7B]"
              />
              <button
                type="submit"
                className="btn-teal w-full text-center justify-center text-xs py-2.5 font-bold tracking-wider uppercase"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#717171]">
          <p>&copy; {currentYear} ALBATROSS Editorial Publishing. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/editorial-standards" className="hover:text-white transition-colors">Editorial Guidelines</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
