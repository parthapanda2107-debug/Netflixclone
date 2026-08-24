import { Movie, Series, TMDBResponse, CastMember, VideoMedia } from '@/types/movie';
import { MOCK_MOVIES, MOCK_SERIES, ALL_MEDIA, GENRES } from './mockData';

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3';

async function fetchFromTMDB<T>(endpoint: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!TMDB_API_KEY) {
    return null;
  }

  const queryParams = new URLSearchParams({
    api_key: TMDB_API_KEY,
    language: 'en-US',
    ...params,
  });

  const url = `${TMDB_BASE_URL}${endpoint}${endpoint.includes('?') ? '&' : '?'}${queryParams.toString()}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 }, // Cache for 1 hour
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!res.ok) {
      console.warn(`TMDB fetch failed for ${endpoint} with status ${res.status}`);
      return null;
    }

    return (await res.json()) as T;
  } catch (error) {
    console.error(`Error fetching from TMDB ${endpoint}:`, error);
    return null;
  }
}

// Convert TMDB raw movie or tv object to our normalized Movie format
export function normalizeMovie(item: any, type: 'movie' | 'tv' = 'movie'): Movie {
  const isMovie = type === 'movie' || item.media_type === 'movie' || (!item.media_type && item.title !== undefined);
  return {
    id: item.id,
    title: item.title || item.name || 'Untitled',
    original_title: item.original_title || item.original_name,
    overview: item.overview || 'No description available.',
    poster_path: item.poster_path,
    backdrop_path: item.backdrop_path,
    release_date: item.release_date || item.first_air_date || '',
    first_air_date: item.first_air_date,
    vote_average: item.vote_average || 0,
    vote_count: item.vote_count || 0,
    genres: item.genres || (item.genre_ids ? item.genre_ids.map((id: number) => GENRES.find(g => g.id === id) || { id, name: 'General' }) : []),
    runtime: item.runtime || (item.episode_run_time ? item.episode_run_time[0] : 0),
    media_type: isMovie ? 'movie' : 'tv',
    name: item.name,
    original_name: item.original_name,
    number_of_seasons: item.number_of_seasons,
    number_of_episodes: item.number_of_episodes,
    tagline: item.tagline || '',
    status: item.status || 'Released',
    stream_url: item.stream_url || '/api/stream/demo',
  };
}

export async function getTrendingMovies(timeWindow: 'day' | 'week' = 'day'): Promise<Movie[]> {
  const data = await fetchFromTMDB<TMDBResponse<any>>(`/trending/movie/${timeWindow}`);
  if (data && data.results && data.results.length > 0) {
    return data.results.map((m) => normalizeMovie(m, 'movie'));
  }
  return MOCK_MOVIES;
}

export async function getTrendingAll(timeWindow: 'day' | 'week' = 'day'): Promise<Movie[]> {
  const data = await fetchFromTMDB<TMDBResponse<any>>(`/trending/all/${timeWindow}`);
  if (data && data.results && data.results.length > 0) {
    return data.results.map((m) => normalizeMovie(m, m.media_type === 'tv' ? 'tv' : 'movie'));
  }
  return ALL_MEDIA;
}

export async function getPopularMovies(page: number = 1): Promise<Movie[]> {
  const data = await fetchFromTMDB<TMDBResponse<any>>('/movie/popular', { page: String(page) });
  if (data && data.results && data.results.length > 0) {
    return data.results.map((m) => normalizeMovie(m, 'movie'));
  }
  return MOCK_MOVIES;
}

export async function getPopularSeries(page: number = 1): Promise<Series[]> {
  const data = await fetchFromTMDB<TMDBResponse<any>>('/tv/popular', { page: String(page) });
  if (data && data.results && data.results.length > 0) {
    return data.results.map((s) => ({ ...normalizeMovie(s, 'tv'), media_type: 'tv' }));
  }
  return MOCK_SERIES;
}

export async function getLatestMovies(page: number = 1): Promise<Movie[]> {
  const data = await fetchFromTMDB<TMDBResponse<any>>('/movie/now_playing', { page: String(page) });
  if (data && data.results && data.results.length > 0) {
    return data.results.map((m) => normalizeMovie(m, 'movie'));
  }
  return MOCK_MOVIES;
}

export async function getMoviesByGenre(genreId: number | string, page: number = 1): Promise<Movie[]> {
  const data = await fetchFromTMDB<TMDBResponse<any>>('/discover/movie', {
    with_genres: String(genreId),
    page: String(page),
    sort_by: 'popularity.desc',
  });
  if (data && data.results && data.results.length > 0) {
    return data.results.map((m) => normalizeMovie(m, 'movie'));
  }

  const numericId = typeof genreId === 'string' ? parseInt(genreId, 10) : genreId;
  const filtered = ALL_MEDIA.filter((m) => m.genres?.some((g) => g.id === numericId));
  return filtered.length > 0 ? filtered : MOCK_MOVIES;
}

export async function searchMovies(query: string, page: number = 1): Promise<Movie[]> {
  if (!query.trim()) return [];

  const data = await fetchFromTMDB<TMDBResponse<any>>('/search/multi', {
    query: encodeURIComponent(query),
    page: String(page),
  });

  if (data && data.results && data.results.length > 0) {
    return data.results
      .filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
      .map((item) => normalizeMovie(item, item.media_type));
  }

  const q = query.toLowerCase();
  return ALL_MEDIA.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      (m.name && m.name.toLowerCase().includes(q)) ||
      m.overview.toLowerCase().includes(q) ||
      m.genres?.some((g) => g.name.toLowerCase().includes(q))
  );
}

export async function getMovieDetails(id: string | number): Promise<Movie | null> {
  const data = await fetchFromTMDB<any>(`/movie/${id}`, {
    append_to_response: 'credits,videos,similar',
  });

  if (data) {
    const movie = normalizeMovie(data, 'movie');
    if (data.credits) {
      const directorObj = data.credits.crew?.find((c: any) => c.job === 'Director');
      movie.director = directorObj ? directorObj.name : undefined;
      movie.cast = (data.credits.cast || []).slice(0, 10).map((c: any) => ({
        id: c.id,
        name: c.name,
        character: c.character,
        profile_path: c.profile_path,
      }));
    }
    if (data.videos && data.videos.results) {
      movie.videos = data.videos.results.map((v: any) => ({
        id: v.id,
        key: v.key,
        name: v.name,
        site: v.site,
        type: v.type,
        official: v.official,
      }));
    }
    return movie;
  }

  // Fallback to mock media
  const mock = ALL_MEDIA.find((m) => String(m.id) === String(id));
  return mock || MOCK_MOVIES[0];
}

export async function getSeriesDetails(id: string | number): Promise<Series | null> {
  const data = await fetchFromTMDB<any>(`/tv/${id}`, {
    append_to_response: 'credits,videos,similar',
  });

  if (data) {
    const series = normalizeMovie(data, 'tv') as Series;
    if (data.credits) {
      const creator = data.created_by && data.created_by[0] ? data.created_by[0].name : undefined;
      series.director = creator;
      series.cast = (data.credits.cast || []).slice(0, 10).map((c: any) => ({
        id: c.id,
        name: c.name,
        character: c.character,
        profile_path: c.profile_path,
      }));
    }
    if (data.videos && data.videos.results) {
      series.videos = data.videos.results.map((v: any) => ({
        id: v.id,
        key: v.key,
        name: v.name,
        site: v.site,
        type: v.type,
        official: v.official,
      }));
    }
    if (data.seasons) {
      series.seasons = data.seasons;
    }
    return series;
  }

  const mock = MOCK_SERIES.find((s) => String(s.id) === String(id));
  return mock || MOCK_SERIES[0];
}

export async function getMovieCredits(id: string | number): Promise<CastMember[]> {
  const data = await fetchFromTMDB<any>(`/movie/${id}/credits`);
  if (data && data.cast) {
    return data.cast.slice(0, 10).map((c: any) => ({
      id: c.id,
      name: c.name,
      character: c.character,
      profile_path: c.profile_path,
    }));
  }
  const item = ALL_MEDIA.find((m) => String(m.id) === String(id));
  return item?.cast || [];
}

export async function getMovieVideos(id: string | number): Promise<VideoMedia[]> {
  const data = await fetchFromTMDB<any>(`/movie/${id}/videos`);
  if (data && data.results) {
    return data.results.map((v: any) => ({
      id: v.id,
      key: v.key,
      name: v.name,
      site: v.site,
      type: v.type,
      official: v.official,
    }));
  }
  const item = ALL_MEDIA.find((m) => String(m.id) === String(id));
  return item?.videos || [];
}
