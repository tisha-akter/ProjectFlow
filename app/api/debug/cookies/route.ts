import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const cookies = req.cookies.getAll();
  const sessionToken = req.cookies.get('session_token');
  
  console.log('Debug - All cookies:', cookies);
  console.log('Debug - Session token:', sessionToken);
  
  return NextResponse.json({
    allCookies: cookies,
    sessionToken: sessionToken?.value || null,
    headers: Object.fromEntries(req.headers.entries())
  });
}

export async function POST(req: NextRequest) {
  const response = NextResponse.json({ message: 'Test cookie set' });
  
  response.cookies.set({
    name: 'test_cookie',
    value: 'test_value_123',
    httpOnly: false,
    secure: false,
    sameSite: 'lax',
    maxAge: 3600
  });
  
  return response;
}