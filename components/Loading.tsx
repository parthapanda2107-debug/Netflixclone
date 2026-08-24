'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Spinner({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-center p-8', className)}>
      <Loader2 className="w-8 h-8 text-primary animate-spin" />
    </div>
  );
}

export function MovieCardSkeleton() {
  return (
    <div className="relative flex flex-col rounded-xl overflow-hidden bg-surface/50 border border-border/50 animate-pulse">
      <div className="aspect-[2/3] w-full bg-zinc-800/60" />
      <div className="p-3 space-y-2">
        <div className="h-4 bg-zinc-800 rounded w-3/4" />
        <div className="flex items-center justify-between">
          <div className="h-3 bg-zinc-800 rounded w-1/4" />
          <div className="h-3 bg-zinc-800 rounded w-1/4" />
        </div>
      </div>
    </div>
  );
}

export function MovieGridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="relative w-full h-[60vh] md:h-[80vh] bg-surface/40 animate-pulse flex items-end p-6 md:p-16">
      <div className="max-w-2xl w-full space-y-4">
        <div className="h-6 bg-zinc-800 rounded w-32" />
        <div className="h-12 bg-zinc-800 rounded w-3/4" />
        <div className="h-4 bg-zinc-800 rounded w-full" />
        <div className="h-4 bg-zinc-800 rounded w-4/5" />
        <div className="flex gap-4 pt-4">
          <div className="h-12 bg-zinc-800 rounded-lg w-36" />
          <div className="h-12 bg-zinc-800 rounded-lg w-40" />
        </div>
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <Loader2 className="w-10 h-10 text-primary animate-spin" />
      <p className="text-zinc-400 font-medium">Loading MovieDhamaka...</p>
    </div>
  );
}
