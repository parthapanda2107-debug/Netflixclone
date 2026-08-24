'use client';

import React from 'react';
import { Movie } from '@/types/movie';
import MovieCard from './MovieCard';
import { MovieGridSkeleton } from './Loading';

interface MovieGridProps {
  movies: Movie[];
  loading?: boolean;
  emptyMessage?: string;
}

export default function MovieGrid({
  movies,
  loading = false,
  emptyMessage = 'No movies found.',
}: MovieGridProps) {
  if (loading) {
    return <MovieGridSkeleton count={12} />;
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="text-center py-16 bg-surface/30 rounded-2xl border border-border/50 p-8 my-6">
        <p className="text-zinc-400 text-base">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
      {movies.map((movie, index) => (
        <MovieCard key={`${movie.id}-${index}`} movie={movie} priority={index < 4} />
      ))}
    </div>
  );
}
