'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { api, SearchResult } from '@/lib/api';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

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
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="space-y-12 pb-24">
      <section className="bg-[#F8F7F4] border-b border-[#E2E2E2] py-16">
        <div className="container-editorial max-w-4xl space-y-6">
          <span className="section-label">Journal Archive Query</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#0D0D0D]">
            Search ALBATROSS
          </h1>

          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations, historical essays, food, cities..."
              className="search-input text-lg md:text-xl font-medium"
              autoFocus
            />
          </div>
        </div>
      </section>

      <section className="container-editorial max-w-4xl">
        {isLoading && (
          <div className="py-12 text-center text-[#717171] uppercase tracking-wider text-xs font-bold">
            Querying the journal index...
          </div>
        )}

        {!isLoading && query.length >= 2 && results.length === 0 && (
          <div className="py-16 text-center bg-[#F8F7F4] border border-[#E2E2E2] p-8">
            <p className="font-serif text-2xl text-[#0D0D0D]">No entries match &ldquo;{query}&rdquo;</p>
            <p className="text-xs text-[#717171] mt-2">
              Try searching for countries (e.g. Croatia), landmarks (e.g. Dubrovnik), or topics (e.g. culinary, walls).
            </p>
          </div>
        )}

        {!isLoading && results.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b-2 border-[#0D0D0D]">
              <span className="section-label">{results.length} Entries Found</span>
            </div>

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
                    className="group block py-6 px-4 hover:bg-[#F8F7F4] transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="badge text-[9px] uppercase font-bold">{item.type}</span>
                      {item.country && (
                        <span className="text-xs text-[#717171] font-semibold">{item.country}</span>
                      )}
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0D0D0D] group-hover:text-[#087F7B] transition-colors">
                      {item.title}
                    </h3>

                    {item.excerpt && (
                      <p className="text-sm text-[#717171] line-clamp-2 mt-2 leading-relaxed font-light">
                        {item.excerpt}
                      </p>
                    )}

                    <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#087F7B] mt-4">
                      Explore Entry &rarr;
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container-editorial py-16 text-center text-xs uppercase tracking-wider text-[#717171]">Loading Search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
