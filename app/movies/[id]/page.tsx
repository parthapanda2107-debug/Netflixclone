import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Play, Plus, Clock, Calendar, Film, User, Star, ArrowLeft } from 'lucide-react';
import { getMovieDetails } from '@/lib/tmdb';
import { getTMDBImageUrl, formatYear, formatRuntime, formatRating } from '@/lib/utils';
import Rating from '@/components/Rating';
import WatchlistButton from '@/components/WatchlistButton';

interface MovieDetailsPageProps {
  params: {
    id: string;
  };
}

export const revalidate = 3600;

export default async function MovieDetailsPage({ params }: MovieDetailsPageProps) {
  const movie = await getMovieDetails(params.id);

  if (!movie) {
    notFound();
  }

  const backdropUrl = getTMDBImageUrl(movie.backdrop_path || movie.poster_path, 'original');
  const posterUrl = getTMDBImageUrl(movie.poster_path, 'w500');
  const year = formatYear(movie.release_date);
  const trailer = movie.videos?.find((v) => v.type === 'Trailer' && v.site === 'YouTube') || movie.videos?.[0];

  return (
    <div className="min-h-screen bg-background text-white pb-20">
      {/* 1. Backdrop Banner with Gradient */}
      <div className="relative w-full h-[50vh] md:h-[65vh] overflow-hidden">
        <Image
          src={backdropUrl}
          alt={movie.title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-top filter brightness-[0.6]"
          unoptimized={backdropUrl.startsWith('http') && !backdropUrl.includes('image.tmdb.org')}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent md:w-2/3" />

        {/* Back navigation */}
        <div className="absolute top-24 left-4 md:left-8 z-20">
          <Link
            href="/movies"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black/60 hover:bg-black/80 backdrop-blur-md text-xs font-semibold text-zinc-300 hover:text-white border border-white/10 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Movies
          </Link>
        </div>
      </div>

      {/* 2. Main Content Card */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-32 md:-mt-48 relative z-20">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
          {/* Poster Card */}
          <div className="flex-shrink-0 w-48 sm:w-60 md:w-72 rounded-2xl overflow-hidden shadow-2xl border border-border/80 bg-surface">
            <div className="relative aspect-[2/3] w-full">
              <Image
                src={posterUrl}
                alt={movie.title}
                fill
                priority
                sizes="(max-width: 768px) 240px, 300px"
                className="object-cover"
                unoptimized={posterUrl.startsWith('http') && !posterUrl.includes('image.tmdb.org')}
              />
            </div>
          </div>

          {/* Details Column */}
          <div className="flex-1 space-y-6">
            {/* Title & Tagline */}
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-primary/20 text-primary border border-primary/40">
                  Movie
                </span>
                <Rating score={movie.vote_average} size="md" showCount count={movie.vote_count} />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-zinc-400 italic text-sm md:text-base mt-1.5">
                  &ldquo;{movie.tagline}&rdquo;
                </p>
              )}
            </div>

            {/* Quick Meta Row */}
            <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-zinc-300 font-medium">
              <div className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-lg border border-border">
                <Calendar className="w-4 h-4 text-primary" />
                <span>{movie.release_date || year}</span>
              </div>
              {movie.runtime ? (
                <div className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-lg border border-border">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{formatRuntime(movie.runtime)}</span>
                </div>
              ) : null}
              {movie.director && (
                <div className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-lg border border-border">
                  <User className="w-4 h-4 text-primary" />
                  <span>Dir. {movie.director}</span>
                </div>
              )}
            </div>

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {movie.genres.map((genre) => (
                  <Link
                    key={genre.id}
                    href={`/genre/${genre.id}`}
                    className="px-3 py-1 bg-surface hover:bg-surface-hover text-zinc-300 hover:text-white rounded-lg text-xs font-semibold border border-border transition"
                  >
                    {genre.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 md:gap-4 pt-2">
              <Link
                href={`/watch/${movie.id}?type=movie`}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-primary hover:bg-primary-hover text-white text-sm md:text-base font-bold rounded-xl shadow-glow transition-all hover:scale-105 active:scale-95"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Watch Movie</span>
              </Link>
              <WatchlistButton movie={movie} />
            </div>

            {/* Overview */}
            <div className="space-y-2 pt-2">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Film className="w-4 h-4 text-primary" />
                Storyline
              </h3>
              <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                {movie.overview || 'No storyline synopsis available for this title.'}
              </p>
            </div>
          </div>
        </div>

        {/* 3. Cast Section */}
        {movie.cast && movie.cast.length > 0 && (
          <div className="mt-16">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-1.5 h-5 bg-primary rounded-full inline-block" />
              Top Billed Cast
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {movie.cast.slice(0, 6).map((actor) => {
                const profileImg = getTMDBImageUrl(actor.profile_path, 'w300');
                return (
                  <div
                    key={actor.id}
                    className="bg-surface rounded-xl p-3 border border-border flex flex-col items-center text-center space-y-2"
                  >
                    <div className="relative w-20 h-20 rounded-full overflow-hidden bg-zinc-800 border border-zinc-700">
                      <Image
                        src={profileImg}
                        alt={actor.name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white line-clamp-1">{actor.name}</h4>
                      <p className="text-[11px] text-zinc-400 line-clamp-1">{actor.character}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. Trailer Video Section */}
        {trailer && (
          <div className="mt-16">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-1.5 h-5 bg-primary rounded-full inline-block" />
              Official Trailer
            </h3>
            <div className="relative aspect-video w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-border shadow-2xl bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${trailer.key}`}
                title={trailer.name || 'Official Trailer'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
