export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

export interface WatchlistItem {
  _id?: string;
  userId: string;
  mediaId: string | number;
  mediaType: 'movie' | 'tv';
  title: string;
  posterPath: string | null;
  backdropPath?: string | null;
  voteAverage: number;
  releaseDate?: string;
  overview?: string;
  addedAt: string;
}

export interface HistoryItem {
  _id?: string;
  userId: string;
  mediaId: string | number;
  mediaType: 'movie' | 'tv';
  title: string;
  posterPath: string | null;
  backdropPath?: string | null;
  progressSeconds: number;
  durationSeconds: number;
  completed: boolean;
  watchedAt: string;
}

export interface AuthResponse {
  user: User | null;
  token?: string;
  message?: string;
  error?: string;
}
