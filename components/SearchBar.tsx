'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, Film, Tv, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '@/types/movie';
import { getTMDBImageUrl, formatYear } from '@/lib/utils';

interface SearchBarProps {
  initialQuery?: string;
  autoFocus?: boolean;
  onSearchSubmit?: (q: string) => void;
  inline?: boolean;
}

export default function SearchBar({
  initialQuery = '',
  autoFocus = false,
  onSearchSubmit,
  inline = false,
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Debounce search suggestions
  useEffect(() => {
    if (!query.trim() || inline) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
        const data = await res.json();
        if (data.results) {
          setSuggestions(data.results.slice(0, 5));
          setIsOpen(true);
        }
      } catch (err) {
        console.error('Search suggestion error:', err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, inline]);

  // Handle click outside to close suggestion dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsOpen(false);
    if (onSearchSubmit) {
      onSearchSubmit(query.trim());
    } else {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="relative w-full max-w-2xl" ref={dropdownRef}>
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <div className="absolute left-3.5 pointer-events-none text-zinc-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => suggestions.length > 0 && setIsOpen(true)}
          placeholder="Search movies, TV shows, actors, genres..."
          autoFocus={autoFocus}
          className="w-full pl-10 pr-10 py-2.5 bg-surface/90 hover:bg-surface border border-border focus:border-primary rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-primary transition shadow-inner"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSuggestions([]);
            }}
            className="absolute right-3 text-zinc-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {/* Suggestion Dropdown */}
      {!inline && isOpen && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-surface border border-border rounded-xl shadow-2xl overflow-hidden z-50 divide-y divide-border/50">
          {suggestions.map((item) => {
            const isTV = item.media_type === 'tv';
            const title = item.title || item.name || '';
            const year = formatYear(item.release_date || item.first_air_date);
            const targetUrl = isTV ? `/series/${item.id}` : `/movies/${item.id}`;

            return (
              <Link
                key={item.id}
                href={targetUrl}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 hover:bg-surface-hover transition"
              >
                <div className="relative w-10 h-14 rounded overflow-hidden flex-shrink-0 bg-zinc-800">
                  <Image
                    src={getTMDBImageUrl(item.poster_path, 'w300')}
                    alt={title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h5 className="text-sm font-semibold text-white truncate">{title}</h5>
                  <div className="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
                    <span className="flex items-center gap-1">
                      {isTV ? <Tv className="w-3 h-3 text-blue-400" /> : <Film className="w-3 h-3 text-red-400" />}
                      {isTV ? 'TV Series' : 'Movie'}
                    </span>
                    <span>•</span>
                    <span>{year}</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 mr-2" />
              </Link>
            );
          })}
          <button
            onClick={handleSubmit}
            className="w-full py-2.5 px-4 text-xs font-semibold text-center text-primary hover:bg-primary/10 transition"
          >
            See all results for &quot;{query}&quot; &rarr;
          </button>
        </div>
      )}
    </div>
  );
}
