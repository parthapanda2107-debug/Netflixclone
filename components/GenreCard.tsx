'use client';

import React from 'react';
import Link from 'next/link';
import {
  Flame,
  Compass,
  Smile,
  ShieldAlert,
  Heart,
  Skull,
  Zap,
  Swords,
  Sparkles,
  Search,
} from 'lucide-react';
import { Genre } from '@/types/movie';

interface GenreCardProps {
  genre: Genre;
}

const GENRE_ICONS: Record<string, any> = {
  action: Flame,
  adventure: Compass,
  animation: Sparkles,
  comedy: Smile,
  drama: Heart,
  horror: Skull,
  romance: Heart,
  thriller: ShieldAlert,
  'sci-fi': Zap,
  crime: Search,
  fantasy: Swords,
};

const GENRE_GRADIENTS: Record<string, string> = {
  action: 'from-red-600/30 to-orange-600/10 hover:border-red-500/50',
  adventure: 'from-emerald-600/30 to-teal-600/10 hover:border-emerald-500/50',
  animation: 'from-pink-600/30 to-purple-600/10 hover:border-pink-500/50',
  comedy: 'from-amber-500/30 to-yellow-600/10 hover:border-amber-500/50',
  drama: 'from-blue-600/30 to-indigo-600/10 hover:border-blue-500/50',
  horror: 'from-purple-900/40 to-black hover:border-purple-600/50',
  romance: 'from-rose-600/30 to-pink-600/10 hover:border-rose-500/50',
  thriller: 'from-cyan-600/30 to-blue-900/20 hover:border-cyan-500/50',
  'sci-fi': 'from-violet-600/30 to-cyan-600/10 hover:border-violet-500/50',
  crime: 'from-zinc-700/40 to-zinc-900/20 hover:border-zinc-500/50',
  fantasy: 'from-indigo-600/30 to-purple-600/10 hover:border-indigo-500/50',
};

export default function GenreCard({ genre }: GenreCardProps) {
  const slug = (genre.slug || genre.name.toLowerCase().replace(/\s+/g, '-'));
  const IconComponent = GENRE_ICONS[slug] || Sparkles;
  const gradientClass = GENRE_GRADIENTS[slug] || 'from-zinc-800/50 to-zinc-900/50 hover:border-primary/50';

  return (
    <Link
      href={`/genre/${genre.id}`}
      className={`group relative flex items-center gap-3 p-4 rounded-xl bg-gradient-to-br ${gradientClass} bg-surface border border-border transition-all duration-300 hover:-translate-y-1 hover:shadow-card`}
    >
      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:scale-110 transition-all">
        <IconComponent className="w-5 h-5" />
      </div>
      <div>
        <h4 className="font-bold text-sm text-zinc-200 group-hover:text-white transition-colors">
          {genre.name}
        </h4>
        <span className="text-[11px] text-zinc-400">Explore &rarr;</span>
      </div>
    </Link>
  );
}
