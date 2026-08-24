import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Film, Info, Calendar, Clock, Star, Tv, Share2 } from 'lucide-react';
import VideoPlayer from '@/components/VideoPlayer';
import { getMovieDetails, getSeriesDetails, getPopularMovies } from '@/lib/tmdb';
import { getTMDBImageUrl, formatYear, formatRuntime } from '@/lib/utils';
import Rating from '@/components/Rating';
import MovieRow from '@/components/MovieRow';
import { DEMO_STREAM_URL, DEMO_STREAM_URL_2, DEMO_STREAM_URL_3 } from '@/lib/mockData';

interface WatchPageProps {
  params: {
    id: string;
  };
  searchParams: {
    type?: 'movie' | 'tv';
  };
}

export const revalidate = 3600;

export default async function WatchPage({ params, searchParams }: WatchPageProps) {
  const isTV = searchParams.type === 'tv';
  const media = isTV
    ? await getSeriesDetails(params.id)
    : await getMovieDetails(params.id);

  if (!media) {
    notFound();
  }

  const title = media.title || media.name || 'Now Playing';
  const year = formatYear(media.release_date || media.first_air_date);
  const posterUrl = getTMDBImageUrl(media.poster_path, 'w500');
  const backdropUrl = getTMDBImageUrl(media.backdrop_path, 'original');

  // Choose a clean royalty-free demo stream
  const sampleStreams = [DEMO_STREAM_URL, DEMO_STREAM_URL_2, DEMO_STREAM_URL_3];
  const streamIndex = Math.abs(typeof media.id === 'number' ? media.id : 0) % sampleStreams.length;
  const streamUrl = sampleStreams[streamIndex];

  // More like this
  const similarMovies = await getPopularMovies(1);

  return (
    <div className="min-h-screen bg-[#070709] text-white pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-8">
        {/* Back Link & Title Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href={isTV ? `/series/${media.id}` : `/movies/${media.id}`}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface hover:bg-surface-hover text-xs font-semibold text-zinc-300 hover:text-white border border-border transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Details
          </Link>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
              1080p Ultra HD
            </span>
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-zinc-800 text-zinc-300 border border-zinc-700">
              Stereo 5.1
            </span>
          </div>
        </div>

        {/* 1. Custom Video Player */}
        <div className="w-full">
          <VideoPlayer
            src={streamUrl}
            poster={backdropUrl}
            title={title}
            mediaId={media.id}
            mediaType={isTV ? 'tv' : 'movie'}
            backdropPath={media.backdrop_path}
            posterPath={media.poster_path}
          />
        </div>

        {/* 2. Movie Information Details below player */}
        <div className="bg-surface/60 border border-border/80 rounded-2xl p-6 md:p-8 backdrop-blur-md">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start justify-between">
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-primary/20 text-primary border border-primary/40">
                  {isTV ? 'TV Series' : 'Movie'}
                </span>
                <Rating score={media.vote_average} size="sm" showCount count={media.vote_count} />
                <span className="text-zinc-400 text-xs">{year}</span>
                {media.runtime ? (
                  <span className="text-zinc-400 text-xs">{formatRuntime(media.runtime)}</span>
                ) : null}
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {title}
              </h1>

              {media.tagline && (
                <p className="text-zinc-400 italic text-sm">
                  &ldquo;{media.tagline}&rdquo;
                </p>
              )}

              <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                {media.overview}
              </p>

              {/* Genres */}
              {media.genres && media.genres.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {media.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-900 text-zinc-300 border border-zinc-800"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Director / Cast Card */}
            <div className="w-full lg:w-72 bg-zinc-900/80 rounded-xl p-4 border border-zinc-800/80 space-y-3 flex-shrink-0">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Media Info</h4>
              {media.director && (
                <div>
                  <p className="text-[11px] text-zinc-500">Director / Creator</p>
                  <p className="text-xs font-semibold text-white">{media.director}</p>
                </div>
              )}
              {media.status && (
                <div>
                  <p className="text-[11px] text-zinc-500">Status</p>
                  <p className="text-xs font-semibold text-emerald-400">{media.status}</p>
                </div>
              )}
              {media.release_date && (
                <div>
                  <p className="text-[11px] text-zinc-500">Premiere Date</p>
                  <p className="text-xs font-semibold text-zinc-200">{media.release_date}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3. Recommended / More like this */}
        <div className="pt-4">
          <MovieRow
            title="You May Also Like"
            subtitle="Recommended based on your interest"
            movies={similarMovies.filter((m) => String(m.id) !== String(media.id))}
          />
        </div>
      </div>
    </div>
  );
}
