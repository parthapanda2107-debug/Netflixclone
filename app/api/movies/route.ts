import { NextRequest, NextResponse } from 'next/server';
import {
  getTrendingMovies,
  getPopularMovies,
  getPopularSeries,
  getLatestMovies,
  getMoviesByGenre,
  getMovieDetails,
} from '@/lib/tmdb';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || 'popular';
    const genre = searchParams.get('genre');
    const type = searchParams.get('type') || 'movie';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const id = searchParams.get('id');

    if (id) {
      const movie = await getMovieDetails(id);
      return NextResponse.json({ result: movie });
    }

    if (genre) {
      const movies = await getMoviesByGenre(genre, page);
      return NextResponse.json({ results: movies, page });
    }

    let results = [];
    switch (category) {
      case 'trending':
        results = await getTrendingMovies('week');
        break;
      case 'latest':
      case 'now_playing':
        results = await getLatestMovies(page);
        break;
      case 'series':
        results = await getPopularSeries(page);
        break;
      case 'popular':
      default:
        results = type === 'tv' ? await getPopularSeries(page) : await getPopularMovies(page);
        break;
    }

    return NextResponse.json({ results, page });
  } catch (error: any) {
    console.error('Movies API Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch movies' }, { status: 500 });
  }
}
