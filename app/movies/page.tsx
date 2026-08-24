import React from 'react';
import MovieGrid from '@/components/MovieGrid';
import { getPopularMovies, getMoviesByGenre } from '@/lib/tmdb';
import { GENRES } from '@/lib/mockData';
import Link from 'next/link';

interface MoviesPageProps {
  searchParams: {
    genre?: string;
    page?: string;
  };
}

export const revalidate = 3600;

export default async function MoviesPage({ searchParams }: MoviesPageProps) {
  const currentGenreId = searchParams.genre;
  const page = parseInt(searchParams.page || '1', 10);

  const movies = currentGenreId
    ? await getMoviesByGenre(currentGenreId, page)
    : await getPopularMovies(page);

  const activeGenre = GENRES.find((g) => String(g.id) === currentGenreId);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-border">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            {activeGenre ? `${activeGenre.name} Movies` : 'Explore All Movies'}
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Discover thousands of blockbuster movies, timeless classics, and hidden gems.
          </p>
        </div>
        <span className="text-xs text-zinc-400 bg-surface px-3 py-1.5 rounded-lg border border-border">
          Showing {movies.length} titles
        </span>
      </div>

      {/* Genre Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        <Link
          href="/movies"
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex-shrink-0 ${
            !currentGenreId
              ? 'bg-primary text-white shadow-glow-subtle'
              : 'bg-surface hover:bg-surface-hover text-zinc-300 border border-border'
          }`}
        >
          All Genres
        </Link>
        {GENRES.map((genre) => {
          const isSelected = String(genre.id) === currentGenreId;
          return (
            <Link
              key={genre.id}
              href={`/movies?genre=${genre.id}`}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex-shrink-0 ${
                isSelected
                  ? 'bg-primary text-white shadow-glow-subtle'
                  : 'bg-surface hover:bg-surface-hover text-zinc-300 border border-border'
              }`}
            >
              {genre.name}
            </Link>
          );
        })}
      </div>

      {/* Movie Grid */}
      <MovieGrid movies={movies} emptyMessage="No movies found for the selected filter." />
    </div>
  );
}
