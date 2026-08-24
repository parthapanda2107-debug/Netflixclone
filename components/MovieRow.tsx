'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Movie } from '@/types/movie';
import MovieCard from './MovieCard';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  viewAllHref?: string;
  subtitle?: string;
}

export default function MovieRow({ title, movies, viewAllHref, subtitle }: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollAmount = clientWidth * 0.75;
      rowRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (!movies || movies.length === 0) return null;

  return (
    <section className="relative py-6">
      {/* Header */}
      <div className="flex items-end justify-between mb-4 px-4 md:px-8">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-5 bg-primary rounded-full inline-block" />
            {title}
          </h2>
          {subtitle && <p className="text-xs md:text-sm text-zinc-400 mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="text-xs md:text-sm text-primary hover:text-primary-hover font-semibold transition mr-2"
            >
              See All &rarr;
            </Link>
          )}
          <button
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center text-zinc-300 hover:text-white hover:bg-surface-hover transition hidden md:flex"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center text-zinc-300 hover:text-white hover:bg-surface-hover transition hidden md:flex"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Container */}
      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto scrollbar-none px-4 md:px-8 py-2 snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {movies.map((movie, idx) => (
          <div
            key={`${movie.id}-${idx}`}
            className="flex-none w-[160px] sm:w-[190px] md:w-[220px] snap-start"
          >
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  );
}
