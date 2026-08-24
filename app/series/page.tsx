import React from 'react';
import MovieGrid from '@/components/MovieGrid';
import { getPopularSeries } from '@/lib/tmdb';
import { GENRES } from '@/lib/mockData';
import Link from 'next/link';

interface SeriesPageProps {
  searchParams: {
    page?: string;
  };
}

export const revalidate = 3600;

export default async function SeriesPage({ searchParams }: SeriesPageProps) {
  const page = parseInt(searchParams.page || '1', 10);
  const series = await getPopularSeries(page);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-border">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            TV Shows & Series
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Stream acclaimed series, binge-worthy dramas, and seasonal releases.
          </p>
        </div>
        <span className="text-xs text-zinc-400 bg-surface px-3 py-1.5 rounded-lg border border-border">
          Showing {series.length} series
        </span>
      </div>

      {/* Series Grid */}
      <MovieGrid movies={series} emptyMessage="No series found." />
    </div>
  );
}
