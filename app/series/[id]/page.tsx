import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Play, Calendar, Tv, Layers, ArrowLeft } from 'lucide-react';
import { getSeriesDetails } from '@/lib/tmdb';
import { getTMDBImageUrl, formatYear } from '@/lib/utils';
import Rating from '@/components/Rating';
import WatchlistButton from '@/components/WatchlistButton';

interface SeriesDetailsPageProps {
  params: {
    id: string;
  };
}

export const revalidate = 3600;

export default async function SeriesDetailsPage({ params }: SeriesDetailsPageProps) {
  const series = await getSeriesDetails(params.id);

  if (!series) {
    notFound();
  }

  const backdropUrl = getTMDBImageUrl(series.backdrop_path || series.poster_path, 'original');
  const posterUrl = getTMDBImageUrl(series.poster_path, 'w500');
  const title = series.name || series.title || 'Untitled Series';
  const year = formatYear(series.first_air_date || series.release_date);
  const trailer = series.videos?.find((v) => v.type === 'Trailer' && v.site === 'YouTube') || series.videos?.[0];

  return (
    <div className="min-h-screen bg-background text-white pb-20">
      {/* 1. Backdrop Banner with Gradient */}
      <div className="relative w-full h-[50vh] md:h-[65vh] overflow-hidden">
        <Image
          src={backdropUrl}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-top filter brightness-[0.6]"
          unoptimized={backdropUrl.startsWith('http') && !backdropUrl.includes('image.tmdb.org')}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent md:w-2/3" />

        <div className="absolute top-24 left-4 md:left-8 z-20">
          <Link
            href="/series"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black/60 hover:bg-black/80 backdrop-blur-md text-xs font-semibold text-zinc-300 hover:text-white border border-white/10 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Series
          </Link>
        </div>
      </div>

      {/* 2. Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-32 md:-mt-48 relative z-20">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
          {/* Poster */}
          <div className="flex-shrink-0 w-48 sm:w-60 md:w-72 rounded-2xl overflow-hidden shadow-2xl border border-border/80 bg-surface">
            <div className="relative aspect-[2/3] w-full">
              <Image
                src={posterUrl}
                alt={title}
                fill
                priority
                sizes="(max-width: 768px) 240px, 300px"
                className="object-cover"
                unoptimized={posterUrl.startsWith('http') && !posterUrl.includes('image.tmdb.org')}
              />
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-blue-500/20 text-blue-400 border border-blue-500/40">
                  TV Series
                </span>
                <Rating score={series.vote_average} size="md" showCount count={series.vote_count} />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
                {title}
              </h1>
              {series.tagline && (
                <p className="text-zinc-400 italic text-sm md:text-base mt-1.5">
                  &ldquo;{series.tagline}&rdquo;
                </p>
              )}
            </div>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-zinc-300 font-medium">
              <div className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-lg border border-border">
                <Calendar className="w-4 h-4 text-primary" />
                <span>{year}</span>
              </div>
              {series.number_of_seasons ? (
                <div className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-lg border border-border">
                  <Layers className="w-4 h-4 text-primary" />
                  <span>{series.number_of_seasons} Seasons ({series.number_of_episodes} Episodes)</span>
                </div>
              ) : null}
            </div>

            {/* Genres */}
            {series.genres && series.genres.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {series.genres.map((genre) => (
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

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 md:gap-4 pt-2">
              <Link
                href={`/watch/${series.id}?type=tv`}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-primary hover:bg-primary-hover text-white text-sm md:text-base font-bold rounded-xl shadow-glow transition-all hover:scale-105 active:scale-95"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Watch Episode 1</span>
              </Link>
              <WatchlistButton movie={series} />
            </div>

            {/* Overview */}
            <div className="space-y-2 pt-2">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Tv className="w-4 h-4 text-primary" />
                Overview
              </h3>
              <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                {series.overview || 'No description available for this series.'}
              </p>
            </div>
          </div>
        </div>

        {/* Trailer */}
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
