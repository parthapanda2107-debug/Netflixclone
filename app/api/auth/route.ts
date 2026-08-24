import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';
import { hashPassword, comparePassword, signToken, verifyToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const COOKIE_NAME = 'moviedhamaka_token';

// In-memory fallback if MongoDB connection is not configured
let inMemoryUsers: any[] = [];

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get(COOKIE_NAME)?.value;
    if (!token) {
      return NextResponse.json({ user: null });
    }

    const payload = verifyToken(token);
    if (!payload) {
      const response = NextResponse.json({ user: null });
      response.cookies.delete(COOKIE_NAME);
      return response;
    }

    return NextResponse.json({
      user: {
        id: payload.userId,
        email: payload.email,
        name: payload.name,
      },
    });
  } catch (error) {
    console.error('Auth check error:', error);
    return NextResponse.json({ user: null });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, name, email, password } = body;

    // --- LOGOUT ACTION ---
    if (action === 'logout') {
      const response = NextResponse.json({ message: 'Logged out successfully' });
      response.cookies.delete(COOKIE_NAME);
      return response;
    }

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();
    const db = await connectToDatabase();

    // --- REGISTER ACTION ---
    if (action === 'register') {
      if (!name || name.trim().length < 2) {
        return NextResponse.json(
          { error: 'Please provide a valid name (at least 2 characters)' },
          { status: 400 }
        );
      }

      if (password.length < 6) {
        return NextResponse.json(
          { error: 'Password must be at least 6 characters long' },
          { status: 400 }
        );
      }

      const hashedPassword = await hashPassword(password);
      let userId: string;

      if (db) {
        const existing = await User.findOne({ email: normalizedEmail });
        if (existing) {
          return NextResponse.json(
            { error: 'An account with this email already exists' },
            { status: 409 }
          );
        }

        const newUser = await User.create({
          name: name.trim(),
          email: normalizedEmail,
          password: hashedPassword,
        });
        userId = newUser._id.toString();
      } else {
        // In-memory fallback
        const existing = inMemoryUsers.find((u) => u.email === normalizedEmail);
        if (existing) {
          return NextResponse.json(
            { error: 'An account with this email already exists' },
            { status: 409 }
          );
        }

        userId = `mem_${Date.now()}`;
        inMemoryUsers.push({
          id: userId,
          name: name.trim(),
          email: normalizedEmail,
          password: hashedPassword,
        });
      }

      const token = signToken({
        userId,
        email: normalizedEmail,
        name: name.trim(),
      });

      const response = NextResponse.json({
        user: {
          id: userId,
          name: name.trim(),
          email: normalizedEmail,
        },
        message: 'Account created successfully',
      });

      response.cookies.set({
        name: COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60, // 7 days
        path: '/',
      });

      return response;
    }

    // --- LOGIN ACTION ---
    if (action === 'login') {
      let userRecord: any = null;

      if (db) {
        userRecord = await User.findOne({ email: normalizedEmail });
      } else {
        userRecord = inMemoryUsers.find((u) => u.email === normalizedEmail);
      }

      // If user doesn't exist yet in fallback memory mode, create a friendly demo account
      if (!userRecord && !db && normalizedEmail) {
        const hashedPassword = await hashPassword(password);
        const demoId = `demo_${Date.now()}`;
        userRecord = {
          id: demoId,
          _id: demoId,
          name: normalizedEmail.split('@')[0],
          email: normalizedEmail,
          password: hashedPassword,
        };
        inMemoryUsers.push(userRecord);
      }

      if (!userRecord) {
        return NextResponse.json(
          { error: 'Invalid email or password' },
          { status: 401 }
        );
      }

      const isValid = await comparePassword(password, userRecord.password);
      if (!isValid) {
        return NextResponse.json(
          { error: 'Invalid email or password' },
          { status: 401 }
        );
      }

      const userId = userRecord._id ? userRecord._id.toString() : userRecord.id;
      const token = signToken({
        userId,
        email: userRecord.email,
        name: userRecord.name,
      });

      const response = NextResponse.json({
        user: {
          id: userId,
          name: userRecord.name,
          email: userRecord.email,
        },
        message: 'Logged in successfully',
      });

      response.cookies.set({
        name: COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60,
        path: '/',
      });

      return response;
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    console.error('Auth API Error:', error);
    return NextResponse.json(
      { error: error.message || 'An error occurred during authentication' },
      { status: 500 }
    );
  }
}
