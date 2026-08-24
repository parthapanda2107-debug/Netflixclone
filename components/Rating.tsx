'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { cn, formatRating } from '@/lib/utils';

interface RatingProps {
  score: number;
  showCount?: boolean;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Rating({ score, showCount = false, count, size = 'sm', className }: RatingProps) {
  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base font-semibold',
  };

  const formattedScore = formatRating(score);
  const numericScore = parseFloat(formattedScore);

  // Badge color based on score
  const getBadgeColor = (val: number) => {
    if (val >= 8.0) return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    if (val >= 6.5) return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    if (val > 0) return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
    return 'text-zinc-400 bg-zinc-800 border-zinc-700';
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border backdrop-blur-md',
        getBadgeColor(numericScore),
        className
      )}
    >
      <Star className={cn(iconSizes[size], 'fill-current')} />
      <span className={cn('font-bold', textSizes[size])}>{formattedScore}</span>
      {showCount && count !== undefined && count > 0 && (
        <span className="text-zinc-400 text-xs font-normal">
          ({count > 1000 ? `${(count / 1000).toFixed(1)}k` : count})
        </span>
      )}
    </div>
  );
}
