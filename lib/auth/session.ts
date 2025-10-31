import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';
import { verifyToken, getUserById, AuthUser } from './index';

const SESSION_COOKIE_NAME = 'session_token';

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

    if (!token) {
      return null;
    }

    const payload = verifyToken(token);
    if (!payload) {
      return null;
    }

    // Verify user still exists in database
    const user = await getUserById(payload.id);
    if (!user) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      avatar: user.avatar || undefined,
    };
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}

export async function getCurrentUserFromRequest(req: NextRequest): Promise<AuthUser | null> {
  try {
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;

    if (!token) {
      return null;
    }

    const payload = verifyToken(token);
    if (!payload) {
      return null;
    }

    // Verify user still exists in database
    const user = await getUserById(payload.id);
    if (!user) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      avatar: user.avatar || undefined,
    };
  } catch (error) {
    console.error('Error getting current user from request:', error);
    return null;
  }
}

export function createSessionCookie(token: string): string {
  const maxAge = 7 * 24 * 60 * 60; // 7 days in seconds
  const isProduction = process.env.NODE_ENV === 'production';
  
  // Simple cookie for development - avoid HttpOnly and Secure for testing
  if (!isProduction) {
    return `${SESSION_COOKIE_NAME}=${token}; Path=/; Max-Age=${maxAge}; SameSite=Lax`;
  }
  
  // Production cookie with security flags
  return `${SESSION_COOKIE_NAME}=${token}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
}

export function clearSessionCookie(): string {
  const isProduction = process.env.NODE_ENV === 'production';
  
  if (!isProduction) {
    return `${SESSION_COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax`;
  }
  
  return `${SESSION_COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;
}