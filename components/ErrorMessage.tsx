'use client';

import React from 'react';
import { AlertCircle, RefreshCw, Film } from 'lucide-react';
import Link from 'next/link';

interface ErrorMessageProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  showHomeButton?: boolean;
}

export default function ErrorMessage({
  title = 'Something went wrong',
  message = 'We could not load the requested content. Please try again.',
  onRetry,
  showHomeButton = true,
}: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto my-12 bg-surface/50 border border-border/80 rounded-2xl backdrop-blur-md">
      <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 text-primary">
        <AlertCircle className="w-7 h-7" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-zinc-400 text-sm mb-6 leading-relaxed">{message}</p>
      <div className="flex items-center gap-3">
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-lg transition shadow-glow-subtle"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        )}
        {showHomeButton && (
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-surface-hover hover:bg-zinc-700 text-zinc-200 text-sm font-semibold rounded-lg border border-border transition"
          >
            <Film className="w-4 h-4" />
            Back to Home
          </Link>
        )}
      </div>
    </div>
  );
}
