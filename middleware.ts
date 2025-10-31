// Simple middleware - no complex authentication
import { NextRequest, NextResponse } from 'next/server';

export default function middleware(request: NextRequest) {
  // Allow all requests to pass through
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};