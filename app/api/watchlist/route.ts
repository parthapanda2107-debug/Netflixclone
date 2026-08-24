import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Watchlist from '@/models/Watchlist';
import { verifyToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const COOKIE_NAME = 'moviedhamaka_token';
let inMemoryWatchlist: any[] = [];

function getUserId(req: NextRequest): string {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (token) {
    const payload = verifyToken(token);
    if (payload?.userId) return payload.userId;
  }
  // Fallback guest user id for unauthenticated demo mode
  return 'guest_user';
}

export async function GET(req: NextRequest) {
  try {
    const userId = getUserId(req);
    const db = await connectToDatabase();

    if (db) {
      const items = await Watchlist.find({ userId }).sort({ createdAt: -1 }).lean();
      return NextResponse.json({ items });
    }

    const items = inMemoryWatchlist.filter((w) => w.userId === userId);
    return NextResponse.json({ items });
  } catch (error: any) {
    console.error('Watchlist GET Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch watchlist' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = getUserId(req);
    const body = await req.json();
    const { mediaId, mediaType, title, posterPath, backdropPath, voteAverage, releaseDate, overview } = body;

    if (!mediaId || !title) {
      return NextResponse.json({ error: 'Missing required media information' }, { status: 400 });
    }

    const db = await connectToDatabase();

    if (db) {
      const existing = await Watchlist.findOne({ userId, mediaId: String(mediaId), mediaType: mediaType || 'movie' });
      if (existing) {
        return NextResponse.json({ item: existing, message: 'Already in watchlist' });
      }

      const newItem = await Watchlist.create({
        userId,
        mediaId: String(mediaId),
        mediaType: mediaType || 'movie',
        title,
        posterPath: posterPath || null,
        backdropPath: backdropPath || null,
        voteAverage: voteAverage || 0,
        releaseDate: releaseDate || '',
        overview: overview || '',
      });

      return NextResponse.json({ item: newItem, message: 'Added to watchlist' }, { status: 201 });
    }

    // In-memory
    const existing = inMemoryWatchlist.find(
      (w) => w.userId === userId && String(w.mediaId) === String(mediaId) && w.mediaType === (mediaType || 'movie')
    );
    if (existing) {
      return NextResponse.json({ item: existing, message: 'Already in watchlist' });
    }

    const newItem = {
      _id: `wl_${Date.now()}`,
      userId,
      mediaId: String(mediaId),
      mediaType: mediaType || 'movie',
      title,
      posterPath: posterPath || null,
      backdropPath: backdropPath || null,
      voteAverage: voteAverage || 0,
      releaseDate: releaseDate || '',
      overview: overview || '',
      addedAt: new Date().toISOString(),
    };

    inMemoryWatchlist.unshift(newItem);
    return NextResponse.json({ item: newItem, message: 'Added to watchlist' }, { status: 201 });
  } catch (error: any) {
    console.error('Watchlist POST Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to update watchlist' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const userId = getUserId(req);
    const body = await req.json();
    const { mediaId, mediaType } = body;

    if (!mediaId) {
      return NextResponse.json({ error: 'Missing mediaId' }, { status: 400 });
    }

    const db = await connectToDatabase();

    if (db) {
      await Watchlist.deleteOne({
        userId,
        mediaId: String(mediaId),
        ...(mediaType ? { mediaType } : {}),
      });
      return NextResponse.json({ message: 'Removed from watchlist' });
    }

    inMemoryWatchlist = inMemoryWatchlist.filter(
      (w) => !(w.userId === userId && String(w.mediaId) === String(mediaId) && (!mediaType || w.mediaType === mediaType))
    );

    return NextResponse.json({ message: 'Removed from watchlist' });
  } catch (error: any) {
    console.error('Watchlist DELETE Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to remove from watchlist' }, { status: 500 });
  }
}
