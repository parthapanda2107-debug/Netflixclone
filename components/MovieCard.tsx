'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Play, Plus, Check, Star } from 'lucide-react';
import { Movie } from '@/types/movie';
import { getTMDBImageUrl, formatYear, formatRating } from '@/lib/utils';
import { useAuth } from '@/components/AuthContext';

interface MovieCardProps {
  movie: Movie;
  priority?: boolean;
}

export default function MovieCard({ movie, priority = false }: MovieCardProps) {
  const { isInWatchlist, toggleWatchlist } = useAuth();
  const isTV = movie.media_type === 'tv' || (!movie.title && !!movie.name);
  const title = movie.title || movie.name || 'Untitled';
  const releaseDate = movie.release_date || movie.first_air_date;
  const year = formatYear(releaseDate);
  const rating = formatRating(movie.vote_average);
  const detailUrl = isTV ? `/series/${movie.id}` : `/movies/${movie.id}`;
  const watchUrl = `/watch/${movie.id}?type=${isTV ? 'tv' : 'movie'}`;
  
  const posterUrl = getTMDBImageUrl(movie.poster_path, 'w500');
  const inWatchlist = isInWatchlist(movie.id, isTV ? 'tv' : 'movie');

  const handleWatchlistClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await toggleWatchlist({
      mediaId: movie.id,
      mediaType: isTV ? 'tv' : 'movie',
      title,
      posterPath: movie.poster_path,
      backdropPath: movie.backdrop_path,
      voteAverage: movie.vote_average,
      releaseDate,
      overview: movie.overview,
    });
  };

  return (
    <div className="group relative flex flex-col rounded-xl overflow-hidden bg-surface border border-border/40 hover:border-primary/50 transition-all duration-300 hover:shadow-card hover:-translate-y-1.5">
      <Link href={detailUrl} className="block relative aspect-[2/3] w-full overflow-hidden bg-zinc-900">
        <Image
          src={posterUrl}
          alt={title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          unoptimized={posterUrl.startsWith('http') && !posterUrl.includes('image.tmdb.org')}
        />

        {/* Media type badge */}
        <div className="absolute top-2 left-2 z-10">
          <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase bg-black/60 backdrop-blur-md text-zinc-300 border border-white/10">
            {isTV ? 'TV Series' : 'Movie'}
          </span>
        </div>

        {/* Rating badge */}
        <div className="absolute top-2 right-2 z-10 flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-md border border-amber-500/20 text-amber-400 text-xs font-bold">
          <Star className="w-3 h-3 fill-amber-400" />
          <span>{rating}</span>
        </div>

        {/* Hover Overlay with Quick Actions */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 z-20">
          <div className="flex items-center gap-2 mb-2">
            <Link
              href={watchUrl}
              onClick={(e) => e.stopPropagation()}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 bg-primary hover:bg-primary-hover text-white rounded-lg text-xs font-bold transition shadow-glow-subtle"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Watch</span>
            </Link>
            <button
              onClick={handleWatchlistClick}
              title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
              className="p-1.5 rounded-lg bg-surface/80 hover:bg-surface-hover text-zinc-200 border border-border transition"
            >
              {inWatchlist ? <Check className="w-4 h-4 text-emerald-400" /> : <Plus className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </Link>

      <div className="p-3 flex flex-col justify-between flex-1">
        <Link href={detailUrl} className="group-hover:text-primary transition-colors">
          <h4 className="font-semibold text-sm text-zinc-100 line-clamp-1">{title}</h4>
        </Link>
        <div className="flex items-center justify-between mt-1 text-xs text-zinc-400">
          <span>{year}</span>
          {movie.genres && movie.genres.length > 0 && (
            <span className="truncate max-w-[90px]">{movie.genres[0].name}</span>
          )}
        </div>
      </div>
    </div>
  );
}
