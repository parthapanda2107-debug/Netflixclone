import { Movie, Series } from '@/types/movie';
import { WatchlistItem, HistoryItem, User } from '@/types/user';

export async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`/api${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || data.message || 'Something went wrong');
  }

  return data;
}

// Watchlist API calls
export async function getWatchlist(): Promise<WatchlistItem[]> {
  const data = await fetchApi<{ items: WatchlistItem[] }>('/watchlist');
  return data.items || [];
}

export async function addToWatchlist(item: {
  mediaId: string | number;
  mediaType: 'movie' | 'tv';
  title: string;
  posterPath: string | null;
  backdropPath?: string | null;
  voteAverage: number;
  releaseDate?: string;
  overview?: string;
}): Promise<WatchlistItem> {
  const data = await fetchApi<{ item: WatchlistItem }>('/watchlist', {
    method: 'POST',
    body: JSON.stringify(item),
  });
  return data.item;
}

export async function removeFromWatchlist(mediaId: string | number, mediaType: 'movie' | 'tv'): Promise<void> {
  await fetchApi('/watchlist', {
    method: 'DELETE',
    body: JSON.stringify({ mediaId, mediaType }),
  });
}

// History API calls
export async function getHistory(): Promise<HistoryItem[]> {
  const data = await fetchApi<{ items: HistoryItem[] }>('/history');
  return data.items || [];
}

export async function saveHistory(entry: {
  mediaId: string | number;
  mediaType: 'movie' | 'tv';
  title: string;
  posterPath: string | null;
  backdropPath?: string | null;
  progressSeconds: number;
  durationSeconds: number;
  completed?: boolean;
}): Promise<HistoryItem> {
  const data = await fetchApi<{ item: HistoryItem }>('/history', {
    method: 'POST',
    body: JSON.stringify(entry),
  });
  return data.item;
}

export async function clearHistory(): Promise<void> {
  await fetchApi('/history', {
    method: 'DELETE',
  });
}

// Auth API calls
export async function getCurrentUser(): Promise<User | null> {
  try {
    const data = await fetchApi<{ user: User | null }>('/auth?action=me');
    return data.user;
  } catch {
    return null;
  }
}
