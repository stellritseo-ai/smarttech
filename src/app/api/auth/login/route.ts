import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { User } from '@/models/User';
import { verifyPassword, signToken, TOKEN_COOKIE_NAME } from '@/lib/auth';

const ADMIN_ROLES = new Set(['Super Admin', 'Admin', 'Product Manager', 'Order Manager']);

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const { email, password, portal } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const isVisitorPortal = portal === 'visitor';

    const conn = await connectToDatabase();
    if (!conn) {
      // Dev fallback when MongoDB Atlas is not connected
      if (normalizedEmail === 'admin@smarttechshopping.com' && password === 'Admin@123456') {
        if (isVisitorPortal) {
          return NextResponse.json(
            {
              error:
                'Admin accounts cannot sign in on the customer login page. Please sign in with a visitor account.',
            },
            { status: 403 }
          );
        }

        const token = signToken({
          userId: 'mock_admin_1',
          email: normalizedEmail,
          name: 'Smart Tech Admin',
          role: 'Super Admin',
        });
        const response = NextResponse.json({
          success: true,
          user: {
            _id: 'mock_admin_1',
            name: 'Smart Tech Admin',
            email: normalizedEmail,
            role: 'Super Admin',
          },
          token,
        });
        response.cookies.set(TOKEN_COOKIE_NAME, token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 * 7,
          path: '/',
        });
        return response;
      }

      if (normalizedEmail === 'customer@smarttechshopping.com' && password === 'Customer@123456') {
        const token = signToken({
          userId: 'mock_cust_1',
          email: normalizedEmail,
          name: 'Alex Johnson',
          role: 'Customer',
        });
        const response = NextResponse.json({
          success: true,
          user: {
            _id: 'mock_cust_1',
            name: 'Alex Johnson',
            email: normalizedEmail,
            role: 'Customer',
          },
          token,
        });
        response.cookies.set(TOKEN_COOKIE_NAME, token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 * 7,
          path: '/',
        });
        return response;
      }

      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    if (!user || !user.password) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const isValid = await verifyPassword(password, user.password);
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    if (isVisitorPortal && ADMIN_ROLES.has(user.role)) {
      return NextResponse.json(
        {
          error:
            'Admin accounts cannot sign in on the customer login page. Please sign in with a visitor account.',
        },
        { status: 403 }
      );
    }

    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
    });

    const response = NextResponse.json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
      },
      token,
    });

    response.cookies.set(TOKEN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return response;
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
