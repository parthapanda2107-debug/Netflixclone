import React from 'react';
import MovieGrid from '@/components/MovieGrid';
import { getMoviesByGenre } from '@/lib/tmdb';
import { GENRES } from '@/lib/mockData';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';

interface GenrePageProps {
  params: {
    genre: string;
  };
  searchParams: {
    page?: string;
  };
}

export const revalidate = 3600;

export default async function GenrePage({ params, searchParams }: GenrePageProps) {
  const genreParam = params.genre;
  const page = parseInt(searchParams.page || '1', 10);

  // Match by id or slug/name
  const matchedGenre = GENRES.find(
    (g) =>
      String(g.id) === genreParam ||
      g.name.toLowerCase() === genreParam.toLowerCase() ||
      g.slug === genreParam.toLowerCase()
  ) || { id: parseInt(genreParam, 10) || 28, name: genreParam };

  const movies = await getMoviesByGenre(matchedGenre.id, page);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Back Button */}
      <div className="mb-6">
        <Link
          href="/movies"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all categories
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            Genre Spotlight
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            {matchedGenre.name} Movies
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Handpicked popular titles and all-time favorites in {matchedGenre.name}.
          </p>
        </div>
        <span className="text-xs text-zinc-400 bg-surface px-3 py-1.5 rounded-lg border border-border">
          {movies.length} titles
        </span>
      </div>

      {/* Grid */}
      <MovieGrid movies={movies} emptyMessage={`No movies found for ${matchedGenre.name}.`} />
    </div>
  );
}
