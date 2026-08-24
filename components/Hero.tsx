'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Play, Plus, Check, Info, Film } from 'lucide-react';
import { Movie } from '@/types/movie';
import { getTMDBImageUrl, formatYear, formatRuntime, truncateText } from '@/lib/utils';
import Rating from './Rating';
import { useAuth } from './AuthContext';

interface HeroProps {
  movie: Movie;
}

export default function Hero({ movie }: HeroProps) {
  const { isInWatchlist, toggleWatchlist } = useAuth();
  if (!movie) return null;

  const isTV = movie.media_type === 'tv' || (!movie.title && !!movie.name);
  const title = movie.title || movie.name || 'Featured Movie';
  const year = formatYear(movie.release_date || movie.first_air_date);
  const backdropUrl = getTMDBImageUrl(movie.backdrop_path || movie.poster_path, 'original');
  const inWatchlist = isInWatchlist(movie.id, isTV ? 'tv' : 'movie');
  const watchUrl = `/watch/${movie.id}?type=${isTV ? 'tv' : 'movie'}`;
  const detailUrl = isTV ? `/series/${movie.id}` : `/movies/${movie.id}`;

  const handleWatchlist = async () => {
    await toggleWatchlist({
      mediaId: movie.id,
      mediaType: isTV ? 'tv' : 'movie',
      title,
      posterPath: movie.poster_path,
      backdropPath: movie.backdrop_path,
      voteAverage: movie.vote_average,
      releaseDate: movie.release_date || movie.first_air_date,
      overview: movie.overview,
    });
  };

  return (
    <section className="relative w-full min-h-[75vh] md:min-h-[85vh] flex items-center justify-start overflow-hidden pt-20 pb-16 px-4 md:px-12">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backdropUrl}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-50 filter brightness-90 transform scale-105 transition-transform duration-1000"
          unoptimized={backdropUrl.startsWith('http') && !backdropUrl.includes('image.tmdb.org')}
        />
        {/* Cinematic Vignette & Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent md:w-3/4" />
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-2xl md:max-w-3xl space-y-4 md:space-y-6">
        {/* Media Type & Trending Badge */}
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <span className="px-3 py-1 rounded-full bg-primary/20 border border-primary/40 text-primary text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-glow-subtle">
            <Film className="w-3 h-3" />
            #1 Trending Now
          </span>
          <Rating score={movie.vote_average} size="sm" showCount count={movie.vote_count} />
          <span className="text-zinc-300 text-xs font-semibold px-2 py-0.5 rounded bg-zinc-800/80 border border-zinc-700">
            {year}
          </span>
          {movie.runtime ? (
            <span className="text-zinc-400 text-xs">{formatRuntime(movie.runtime)}</span>
          ) : null}
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-none drop-shadow-lg">
          {title}
        </h1>

        {/* Tagline */}
        {movie.tagline && (
          <p className="text-sm md:text-base italic text-zinc-300 font-medium tracking-wide">
            &ldquo;{movie.tagline}&rdquo;
          </p>
        )}

        {/* Overview */}
        <p className="text-sm sm:text-base text-zinc-300 line-clamp-3 md:line-clamp-4 leading-relaxed max-w-2xl drop-shadow">
          {truncateText(movie.overview, 280)}
        </p>

        {/* Genres */}
        {movie.genres && movie.genres.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {movie.genres.slice(0, 4).map((genre) => (
              <Link
                key={genre.id}
                href={`/genre/${genre.id}`}
                className="px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 border border-zinc-700/60 transition"
              >
                {genre.name}
              </Link>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 md:gap-4 pt-4">
          <Link
            href={watchUrl}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-primary hover:bg-primary-hover text-white text-sm md:text-base font-bold rounded-xl shadow-glow transition-all hover:scale-105 active:scale-95"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Watch Now</span>
          </Link>

          <button
            onClick={handleWatchlist}
            className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm md:text-base font-semibold border transition-all hover:scale-105 active:scale-95 ${
              inWatchlist
                ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/40 hover:bg-emerald-600/30'
                : 'bg-surface/80 hover:bg-surface-hover text-white border-border'
            }`}
          >
            {inWatchlist ? (
              <>
                <Check className="w-5 h-5 text-emerald-400" />
                <span>In Watchlist</span>
              </>
            ) : (
              <>
                <Plus className="w-5 h-5" />
                <span>Watchlist</span>
              </>
            )}
          </button>

          <Link
            href={detailUrl}
            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-sm md:text-base font-semibold bg-zinc-900/60 hover:bg-zinc-800/80 text-zinc-300 border border-zinc-700/60 transition"
          >
            <Info className="w-5 h-5" />
            <span className="hidden sm:inline">Details</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
