import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser, TOKEN_COOKIE_NAME } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import { User } from '@/models/User';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    const session = await getSessionUser(req);
    if (!session) {
      return NextResponse.json({ user: null });
    }

    const conn = await connectToDatabase();
    if (conn) {
      const user = await User.findById(session.userId).select('-password');
      if (user) {
        return NextResponse.json({ user });
      }
    }

    return NextResponse.json({
      user: {
        _id: session.userId,
        name: session.name,
        email: session.email,
        role: session.role,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ user: null });
  }
}

export async function POST() {
  const response = NextResponse.json({ success: true, message: 'Logged out successfully' });
  response.cookies.delete(TOKEN_COOKIE_NAME);
  return response;
}

