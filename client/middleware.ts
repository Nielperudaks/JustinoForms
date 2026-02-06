import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const userSession = request.cookies.get('user_session');

  // Protected routes that require authentication
  const protectedRoutes = ['/dashboard', '/profile'];
  const isProtectedRoute = protectedRoutes.some(route => 
    request.nextUrl.pathname.startsWith(route)
  );

  if (isProtectedRoute && !userSession) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Redirect authenticated users away from login/signup pages
  const publicRoutes = ['/', '/signup'];
  const isPublicRoute = publicRoutes.includes(request.nextUrl.pathname);

  if (isPublicRoute && userSession) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
