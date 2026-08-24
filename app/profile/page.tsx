'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  User as UserIcon,
  Bookmark,
  History,
  LogOut,
  Play,
  Trash2,
  Film,
  Tv,
  Star,
  CheckCircle,
} from 'lucide-react';
import { useAuth } from '@/components/AuthContext';
import { getHistory, clearHistory, getWatchlist, removeFromWatchlist } from '@/lib/api';
import { HistoryItem, WatchlistItem } from '@/types/user';
import { getTMDBImageUrl, formatRating, formatTime } from '@/lib/utils';

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'watchlist' | 'history'>('watchlist');

  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loadingItems, setLoadingItems] = useState(true);

  const loadUserData = async () => {
    setLoadingItems(true);
    try {
      const [wItems, hItems] = await Promise.all([getWatchlist(), getHistory()]);
      setWatchlist(wItems);
      setHistory(hItems);
    } catch (err) {
      console.error('Error fetching profile data:', err);
    } finally {
      setLoadingItems(false);
    }
  };

  useEffect(() => {
    loadUserData();
  }, [user]);

  const handleRemoveFromWatchlist = async (mediaId: string | number, mediaType: 'movie' | 'tv') => {
    setWatchlist((prev) => prev.filter((item) => !(String(item.mediaId) === String(mediaId) && item.mediaType === mediaType)));
    try {
      await removeFromWatchlist(mediaId, mediaType);
    } catch (err) {
      loadUserData();
    }
  };

  const handleClearHistory = async () => {
    setHistory([]);
    try {
      await clearHistory();
    } catch (err) {
      loadUserData();
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Profile Header */}
      <div className="bg-surface/80 border border-border rounded-3xl p-6 md:p-8 backdrop-blur-md mb-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-gradient-to-tr from-primary via-red-600 to-amber-500 flex items-center justify-center text-white text-3xl font-black shadow-glow">
            {user ? user.name.charAt(0).toUpperCase() : 'G'}
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl md:text-3xl font-black text-white">
                {user ? user.name : 'Guest Explorer'}
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Active VIP
              </span>
            </div>
            <p className="text-sm text-zinc-400">
              {user ? user.email : 'Sign in to sync your library across all devices'}
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-4 text-xs text-zinc-400 pt-2">
              <span>{watchlist.length} Saved in Watchlist</span>
              <span>•</span>
              <span>{history.length} Recently Watched</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-rose-400 hover:text-rose-300 text-xs font-bold border border-zinc-800 transition shadow-sm"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-glow-subtle transition"
            >
              Sign In to Account
            </Link>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-border mb-8 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('watchlist')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition ${
              activeTab === 'watchlist'
                ? 'bg-primary text-white shadow-glow-subtle'
                : 'text-zinc-400 hover:text-white bg-surface'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            My Watchlist ({watchlist.length})
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition ${
              activeTab === 'history'
                ? 'bg-primary text-white shadow-glow-subtle'
                : 'text-zinc-400 hover:text-white bg-surface'
            }`}
          >
            <History className="w-4 h-4" />
            Watch History ({history.length})
          </button>
        </div>

        {activeTab === 'history' && history.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-rose-400 transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear History
          </button>
        )}
      </div>

      {/* Tab Content */}
      {activeTab === 'watchlist' ? (
        <div>
          {watchlist.length === 0 ? (
            <div className="text-center py-20 bg-surface/40 rounded-3xl border border-border p-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-zinc-800/80 mx-auto flex items-center justify-center text-zinc-500">
                <Bookmark className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">Your Watchlist is Empty</h3>
              <p className="text-zinc-400 text-sm max-w-sm mx-auto">
                Add movies and series you want to watch later by clicking the + button on any title.
              </p>
              <Link
                href="/movies"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-xl shadow-glow-subtle mt-2"
              >
                Browse Movies
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
              {watchlist.map((item) => {
                const posterUrl = getTMDBImageUrl(item.posterPath, 'w500');
                const isTV = item.mediaType === 'tv';
                const watchUrl = `/watch/${item.mediaId}?type=${item.mediaType}`;
                const detailUrl = isTV ? `/series/${item.mediaId}` : `/movies/${item.mediaId}`;

                return (
                  <div
                    key={`${item.mediaId}-${item.mediaType}`}
                    className="group relative flex flex-col rounded-xl overflow-hidden bg-surface border border-border/60 hover:border-primary/50 transition-all hover:shadow-card hover:-translate-y-1"
                  >
                    <div className="relative aspect-[2/3] w-full bg-zinc-900">
                      <Image
                        src={posterUrl}
                        alt={item.title}
                        fill
                        className="object-cover"
                        unoptimized={posterUrl.startsWith('http') && !posterUrl.includes('image.tmdb.org')}
                      />
                      <div className="absolute top-2 right-2 z-10">
                        <button
                          onClick={() => handleRemoveFromWatchlist(item.mediaId, item.mediaType)}
                          title="Remove from Watchlist"
                          className="p-1.5 rounded-lg bg-black/70 hover:bg-rose-600 text-zinc-300 hover:text-white transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                        <Link
                          href={watchUrl}
                          className="w-full py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition shadow-glow-subtle"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          Watch Now
                        </Link>
                      </div>
                    </div>
                    <div className="p-3">
                      <Link href={detailUrl} className="hover:text-primary transition-colors">
                        <h4 className="font-semibold text-sm text-zinc-100 truncate">{item.title}</h4>
                      </Link>
                      <div className="flex items-center justify-between text-xs text-zinc-400 mt-1">
                        <span>{item.mediaType === 'tv' ? 'TV Series' : 'Movie'}</span>
                        <span className="flex items-center gap-1 text-amber-400 font-bold">
                          <Star className="w-3 h-3 fill-current" />
                          {formatRating(item.voteAverage)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div>
          {history.length === 0 ? (
            <div className="text-center py-20 bg-surface/40 rounded-3xl border border-border p-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-zinc-800/80 mx-auto flex items-center justify-center text-zinc-500">
                <History className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">No Watch History Yet</h3>
              <p className="text-zinc-400 text-sm max-w-sm mx-auto">
                Titles you start streaming will appear here with your watch progress saved automatically.
              </p>
              <Link
                href="/trending"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-xl shadow-glow-subtle mt-2"
              >
                Find Something to Watch
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {history.map((entry) => {
                const backdropUrl = getTMDBImageUrl(entry.backdropPath || entry.posterPath, 'w780');
                const progressPct = entry.durationSeconds > 0 ? (entry.progressSeconds / entry.durationSeconds) * 100 : 0;
                const watchUrl = `/watch/${entry.mediaId}?type=${entry.mediaType}`;

                return (
                  <Link
                    key={`${entry.mediaId}-${entry.mediaType}`}
                    href={watchUrl}
                    className="group bg-surface rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all hover:shadow-card"
                  >
                    <div className="relative aspect-video w-full bg-zinc-900">
                      <Image
                        src={backdropUrl}
                        alt={entry.title}
                        fill
                        className="object-cover"
                        unoptimized={backdropUrl.startsWith('http') && !backdropUrl.includes('image.tmdb.org')}
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-glow group-hover:scale-110 transition">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </div>
                      </div>
                      {/* Progress bar */}
                      <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-black/60">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${Math.min(100, Math.max(5, progressPct))}%` }}
                        />
                      </div>
                    </div>
                    <div className="p-4 space-y-1">
                      <h4 className="font-bold text-sm text-white truncate group-hover:text-primary transition-colors">
                        {entry.title}
                      </h4>
                      <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>{entry.mediaType === 'tv' ? 'TV Episode' : 'Movie'}</span>
                        <span>
                          {formatTime(entry.progressSeconds)} / {formatTime(entry.durationSeconds)}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
