'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { api, SearchResult } from '@/lib/api';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setQuery('');
      setResults([]);
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await api.search(query.trim());
        setResults(res.data || []);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setIsLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-2xl bg-white shadow-2xl border-2 border-[#0D0D0D] overflow-hidden z-10">
        {/* Search header bar */}
        <div className="flex items-center border-b-2 border-[#0D0D0D] px-6 py-4 bg-[#F8F7F4]">
          <svg className="w-6 h-6 text-[#087F7B] mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="square" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search countries, places, stories, videos..."
            className="w-full bg-transparent font-sans text-lg md:text-xl outline-none placeholder-[#717171] text-[#0D0D0D]"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs uppercase font-bold text-[#717171] hover:text-[#0D0D0D] px-2"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 ml-2 text-[#717171] hover:text-[#0D0D0D]"
            aria-label="Close search"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="square" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-6">
          {isLoading && (
            <div className="py-12 text-center text-[#717171] text-sm tracking-wider uppercase">
              Searching journal...
            </div>
          )}

          {!isLoading && query.length >= 2 && results.length === 0 && (
            <div className="py-12 text-center">
              <p className="font-serif text-xl text-[#0D0D0D]">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-sm text-[#717171] mt-2">Try searching for destinations like Dubrovnik, Croatia, Europe or keywords like food, walls.</p>
            </div>
          )}

          {!isLoading && query.length < 2 && (
            <div className="py-8">
              <p className="section-label mb-4">Suggested Discoveries</p>
              <div className="flex flex-wrap gap-2">
                {['Croatia', 'Dubrovnik', 'Dalmatian Coast', 'Europe', 'Old Town', 'Adriatic'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1.5 bg-[#F8F7F4] hover:bg-[#D0EEED] hover:text-[#087F7B] border border-[#E2E2E2] text-xs font-semibold uppercase tracking-wider text-[#3A3A3A] transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!isLoading && results.length > 0 && (
            <div className="space-y-4">
              <p className="section-label">{results.length} Journal Entries Found</p>
              <div className="divide-y divide-[#E2E2E2]">
                {results.map((item) => {
                  let href = '#';
                  if (item.type === 'country') href = `/destinations/europe/${item.slug}`;
                  else if (item.type === 'place') href = `/destinations/europe/croatia/${item.slug}`;
                  else if (item.type === 'story') href = `/stories/${item.slug}`;
                  else if (item.type === 'video') href = `/videos/${item.slug}`;

                  return (
                    <Link
                      key={`${item.type}-${item.id}`}
                      href={href}
                      onClick={onClose}
                      className="group flex items-center justify-between py-3.5 px-2 hover:bg-[#F8F7F4] transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <span className="badge text-[10px] uppercase font-bold shrink-0">
                          {item.type}
                        </span>
                        <div>
                          <h4 className="font-serif font-bold text-base md:text-lg text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors">
                            {item.title}
                          </h4>
                          {item.excerpt && (
                            <p className="text-xs text-[#717171] line-clamp-1 mt-0.5">
                              {item.excerpt}
                            </p>
                          )}
                        </div>
                      </div>

                      <span className="text-[#087F7B] opacity-0 group-hover:opacity-100 transition-opacity pl-2 shrink-0 font-bold text-xs uppercase tracking-wider">
                        Explore &rarr;
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
