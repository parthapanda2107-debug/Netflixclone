import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import History from '@/models/History';
import { verifyToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const COOKIE_NAME = 'moviedhamaka_token';
let inMemoryHistory: any[] = [];

function getUserId(req: NextRequest): string {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (token) {
    const payload = verifyToken(token);
    if (payload?.userId) return payload.userId;
  }
  return 'guest_user';
}

export async function GET(req: NextRequest) {
  try {
    const userId = getUserId(req);
    const db = await connectToDatabase();

    if (db) {
      const items = await History.find({ userId }).sort({ updatedAt: -1 }).limit(20).lean();
      return NextResponse.json({ items });
    }

    const items = inMemoryHistory.filter((h) => h.userId === userId);
    return NextResponse.json({ items });
  } catch (error: any) {
    console.error('History GET Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch history' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = getUserId(req);
    const body = await req.json();
    const { mediaId, mediaType, title, posterPath, backdropPath, progressSeconds, durationSeconds, completed } = body;

    if (!mediaId || !title) {
      return NextResponse.json({ error: 'Missing required media info' }, { status: 400 });
    }

    const db = await connectToDatabase();

    if (db) {
      const item = await History.findOneAndUpdate(
        { userId, mediaId: String(mediaId), mediaType: mediaType || 'movie' },
        {
          userId,
          mediaId: String(mediaId),
          mediaType: mediaType || 'movie',
          title,
          posterPath: posterPath || null,
          backdropPath: backdropPath || null,
          progressSeconds: progressSeconds || 0,
          durationSeconds: durationSeconds || 0,
          completed: Boolean(completed),
        },
        { upsert: true, new: true }
      );
      return NextResponse.json({ item, message: 'History saved' });
    }

    // In-memory
    const existingIndex = inMemoryHistory.findIndex(
      (h) => h.userId === userId && String(h.mediaId) === String(mediaId) && h.mediaType === (mediaType || 'movie')
    );

    const record = {
      _id: `hist_${Date.now()}`,
      userId,
      mediaId: String(mediaId),
      mediaType: mediaType || 'movie',
      title,
      posterPath: posterPath || null,
      backdropPath: backdropPath || null,
      progressSeconds: progressSeconds || 0,
      durationSeconds: durationSeconds || 0,
      completed: Boolean(completed),
      watchedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      inMemoryHistory[existingIndex] = record;
    } else {
      inMemoryHistory.unshift(record);
    }

    return NextResponse.json({ item: record, message: 'History saved' });
  } catch (error: any) {
    console.error('History POST Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to save history' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const userId = getUserId(req);
    const db = await connectToDatabase();

    if (db) {
      await History.deleteMany({ userId });
      return NextResponse.json({ message: 'History cleared' });
    }

    inMemoryHistory = inMemoryHistory.filter((h) => h.userId !== userId);
    return NextResponse.json({ message: 'History cleared' });
  } catch (error: any) {
    console.error('History DELETE Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to clear history' }, { status: 500 });
  }
}
