'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, WatchlistItem, HistoryItem } from '@/types/user';
import { getCurrentUser, getWatchlist, addToWatchlist, removeFromWatchlist } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  watchlist: WatchlistItem[];
  isInWatchlist: (mediaId: string | number, mediaType?: 'movie' | 'tv') => boolean;
  toggleWatchlist: (item: {
    mediaId: string | number;
    mediaType?: 'movie' | 'tv';
    title: string;
    posterPath: string | null;
    backdropPath?: string | null;
    voteAverage: number;
    releaseDate?: string;
    overview?: string;
  }) => Promise<boolean>;
  refreshAuth: () => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshAuth = async () => {
    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      const items = await getWatchlist();
      setWatchlist(items);
    } catch (err) {
      console.warn('Auth check error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshAuth();
  }, []);

  const isInWatchlist = (mediaId: string | number, mediaType: 'movie' | 'tv' = 'movie') => {
    return watchlist.some(
      (item) => String(item.mediaId) === String(mediaId) && (!mediaType || item.mediaType === mediaType)
    );
  };

  const toggleWatchlist = async (item: {
    mediaId: string | number;
    mediaType?: 'movie' | 'tv';
    title: string;
    posterPath: string | null;
    backdropPath?: string | null;
    voteAverage: number;
    releaseDate?: string;
    overview?: string;
  }): Promise<boolean> => {
    const type = item.mediaType || 'movie';
    const exists = isInWatchlist(item.mediaId, type);

    if (exists) {
      // Optimistic update
      setWatchlist((prev) => prev.filter((w) => !(String(w.mediaId) === String(item.mediaId) && w.mediaType === type)));
      try {
        await removeFromWatchlist(item.mediaId, type);
        return false;
      } catch (err) {
        // Rollback
        refreshAuth();
        return true;
      }
    } else {
      try {
        const added = await addToWatchlist({
          mediaId: item.mediaId,
          mediaType: type,
          title: item.title,
          posterPath: item.posterPath,
          backdropPath: item.backdropPath,
          voteAverage: item.voteAverage,
          releaseDate: item.releaseDate,
          overview: item.overview,
        });
        setWatchlist((prev) => [added, ...prev]);
        return true;
      } catch (err) {
        console.error('Failed to add to watchlist:', err);
        return false;
      }
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' }),
      });
      setUser(null);
      setWatchlist([]);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        watchlist,
        isInWatchlist,
        toggleWatchlist,
        refreshAuth,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
