'use client';

import React from 'react';
import { Plus, Check } from 'lucide-react';
import { Movie } from '@/types/movie';
import { useAuth } from '@/components/AuthContext';

export default function WatchlistButton({
  movie,
  className = '',
}: {
  movie: Movie;
  className?: string;
}) {
  const { isInWatchlist, toggleWatchlist } = useAuth();
  const isTV = movie.media_type === 'tv' || (!movie.title && !!movie.name);
  const inWatchlist = isInWatchlist(movie.id, isTV ? 'tv' : 'movie');

  const handleClick = async () => {
    await toggleWatchlist({
      mediaId: movie.id,
      mediaType: isTV ? 'tv' : 'movie',
      title: movie.title || movie.name || 'Untitled',
      posterPath: movie.poster_path,
      backdropPath: movie.backdrop_path,
      voteAverage: movie.vote_average,
      releaseDate: movie.release_date || movie.first_air_date,
      overview: movie.overview,
    });
  };

  return (
    <button
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm md:text-base font-semibold border transition-all hover:scale-105 active:scale-95 ${
        inWatchlist
          ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/40 hover:bg-emerald-600/30'
          : 'bg-surface/80 hover:bg-surface-hover text-white border-border'
      } ${className}`}
    >
      {inWatchlist ? (
        <>
          <Check className="w-5 h-5 text-emerald-400" />
          <span>In Watchlist</span>
        </>
      ) : (
        <>
          <Plus className="w-5 h-5" />
          <span>Add to Watchlist</span>
        </>
      )}
    </button>
  );
}
