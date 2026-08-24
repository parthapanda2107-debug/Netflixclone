'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Film, Tv, Sparkles, Filter } from 'lucide-react';
import MovieGrid from '@/components/MovieGrid';
import { Movie } from '@/types/movie';
import ErrorMessage from '@/components/ErrorMessage';
import { Spinner } from '@/components/Loading';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Movie[]>([]);
  const [filterType, setFilterType] = useState<'all' | 'movie' | 'tv'>('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const performSearch = async (searchTerm: string) => {
    if (!searchTerm.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }

    setLoading(true);
    setError(null);
    setSearched(true);

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(searchTerm.trim())}`);
      if (!res.ok) throw new Error('Failed to fetch search results');
      const data = await res.json();
      setResults(data.results || []);
    } catch (err: any) {
      setError(err.message || 'An error occurred while searching');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      performSearch(initialQuery);
    }
  }, [initialQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };

  const filteredResults = results.filter((item) => {
    if (filterType === 'all') return true;
    if (filterType === 'tv') return item.media_type === 'tv';
    return item.media_type === 'movie' || !item.media_type;
  });

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header & Big Search Input */}
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Search Movies & TV Shows
        </h1>
        <p className="text-zinc-400 text-sm">
          Find your next favorite film, bingeable series, or trending blockbuster.
        </p>

        <form onSubmit={handleSubmit} className="relative flex items-center mt-6">
          <div className="absolute left-4 text-zinc-400 pointer-events-none">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a title, actor, director, keyword..."
            className="w-full pl-12 pr-28 py-4 bg-surface hover:bg-surface-hover border border-border focus:border-primary rounded-2xl text-base text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition shadow-2xl"
          />
          <button
            type="submit"
            className="absolute right-2 px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-xl shadow-glow-subtle transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* Filter Tabs & Count */}
      {searched && !error && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b border-border">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilterType('all')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                filterType === 'all'
                  ? 'bg-primary text-white shadow-glow-subtle'
                  : 'bg-surface text-zinc-400 hover:text-white border border-border'
              }`}
            >
              All ({results.length})
            </button>
            <button
              onClick={() => setFilterType('movie')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                filterType === 'movie'
                  ? 'bg-primary text-white shadow-glow-subtle'
                  : 'bg-surface text-zinc-400 hover:text-white border border-border'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Movies ({results.filter((r) => r.media_type !== 'tv').length})
            </button>
            <button
              onClick={() => setFilterType('tv')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                filterType === 'tv'
                  ? 'bg-primary text-white shadow-glow-subtle'
                  : 'bg-surface text-zinc-400 hover:text-white border border-border'
              }`}
            >
              <Tv className="w-3.5 h-3.5" />
              TV Series ({results.filter((r) => r.media_type === 'tv').length})
            </button>
          </div>

          <span className="text-xs text-zinc-400">
            Found {filteredResults.length} {filteredResults.length === 1 ? 'match' : 'matches'} for &ldquo;{query}&rdquo;
          </span>
        </div>
      )}

      {/* Results / Error / Loading */}
      {error ? (
        <ErrorMessage
          title="Search Failed"
          message={error}
          onRetry={() => performSearch(query)}
        />
      ) : (
        <MovieGrid
          movies={filteredResults}
          loading={loading}
          emptyMessage={
            searched
              ? `No results found for "${query}". Try different keywords or check spelling.`
              : 'Search for any movie or series to see results.'
          }
        />
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<Spinner className="min-h-[60vh]" />}>
      <SearchContent />
    </Suspense>
  );
}
