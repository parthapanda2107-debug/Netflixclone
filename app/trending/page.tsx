import React from 'react';
import MovieGrid from '@/components/MovieGrid';
import { getTrendingMovies, getTrendingAll, getPopularSeries } from '@/lib/tmdb';
import Link from 'next/link';
import { Flame, Calendar, Clock, Film, Tv } from 'lucide-react';

interface TrendingPageProps {
  searchParams: {
    time?: 'day' | 'week';
    type?: 'all' | 'movie' | 'tv';
  };
}

export const revalidate = 3600;

export default async function TrendingPage({ searchParams }: TrendingPageProps) {
  const timeWindow = searchParams.time === 'week' ? 'week' : 'day';
  const mediaType = searchParams.type || 'all';

  let items = [];
  if (mediaType === 'movie') {
    items = await getTrendingMovies(timeWindow);
  } else if (mediaType === 'tv') {
    items = await getPopularSeries(1);
  } else {
    items = await getTrendingAll(timeWindow);
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-2">
            <Flame className="w-4 h-4 fill-primary" />
            Top Charting Content
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Trending {timeWindow === 'day' ? 'Today' : 'This Week'}
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Real-time viral sensations, high-demand cinema, and trending television.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Time Filter */}
          <div className="flex items-center bg-surface p-1 rounded-xl border border-border">
            <Link
              href={`/trending?time=day&type=${mediaType}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                timeWindow === 'day'
                  ? 'bg-primary text-white shadow-glow-subtle'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              Today
            </Link>
            <Link
              href={`/trending?time=week&type=${mediaType}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                timeWindow === 'week'
                  ? 'bg-primary text-white shadow-glow-subtle'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              This Week
            </Link>
          </div>

          {/* Type Filter */}
          <div className="flex items-center bg-surface p-1 rounded-xl border border-border">
            <Link
              href={`/trending?time=${timeWindow}&type=all`}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                mediaType === 'all'
                  ? 'bg-primary text-white shadow-glow-subtle'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              All
            </Link>
            <Link
              href={`/trending?time=${timeWindow}&type=movie`}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                mediaType === 'movie'
                  ? 'bg-primary text-white shadow-glow-subtle'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Movies
            </Link>
            <Link
              href={`/trending?time=${timeWindow}&type=tv`}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                mediaType === 'tv'
                  ? 'bg-primary text-white shadow-glow-subtle'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Tv className="w-3.5 h-3.5" />
              Series
            </Link>
          </div>
        </div>
      </div>

      {/* Grid */}
      <MovieGrid movies={items} emptyMessage="No trending content available for the selected filters." />
    </div>
  );
}
