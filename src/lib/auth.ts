import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';
import { UserRole } from '@/types';

const AUTH_SECRET = process.env.AUTH_SECRET || 'smart-tech-shopping-super-secure-jwt-secret-2025-prod';
const TOKEN_COOKIE_NAME = 'sts_auth_token';

export interface TokenPayload {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
}

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(password, salt);
}

export async function verifyPassword(password: string, hashed: string): Promise<boolean> {
  return bcrypt.compare(password, hashed);
}

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, AUTH_SECRET, {
    expiresIn: '7d',
  });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, AUTH_SECRET) as TokenPayload;
  } catch (error) {
    return null;
  }
}

/**
 * Get current session user from Next.js server cookies or Bearer Authorization header
 */
export async function getSessionUser(request?: NextRequest): Promise<TokenPayload | null> {
  let token: string | undefined;

  if (request) {
    const authHeader = request.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    } else {
      token = request.cookies.get(TOKEN_COOKIE_NAME)?.value;
    }
  } else {
    try {
      const cookieStore = cookies();
      token = cookieStore.get(TOKEN_COOKIE_NAME)?.value;
    } catch {
      // Not in a server action/route handler context
    }
  }

  if (!token) return null;
  return verifyToken(token);
}

/**
 * Check if the user has required administrative permission
 */
export function hasAdminPermission(
  userRole: UserRole | undefined,
  requiredRoles: UserRole[] = ['Super Admin', 'Admin', 'Product Manager', 'Order Manager']
): boolean {
  if (!userRole) return false;
  if (userRole === 'Super Admin') return true;
  return requiredRoles.includes(userRole);
}

export { TOKEN_COOKIE_NAME };

