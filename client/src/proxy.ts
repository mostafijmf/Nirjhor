import { NextResponse, NextRequest } from 'next/server'
import { validateAuth } from './fetch-api/auth';
import { ROUTES } from './lib/routes';

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  // console.log("pathname :", pathname);
  const accessToken = request.cookies.get("accessToken");
  const refreshToken = request.cookies.get("refreshToken");


  if (pathname.startsWith("/dashboard")) {
    if (!accessToken && !refreshToken)
      return NextResponse.redirect(new URL(ROUTES.login, request.nextUrl));
    else if (!accessToken && refreshToken) {
      const res = await validateAuth();
      if (!res.success)
        return NextResponse.redirect(new URL(ROUTES.login, request.nextUrl));
    }
  }

  if (!accessToken && refreshToken) {
    await validateAuth()
  }

  if ((pathname === '/login' || pathname === '/signup') && refreshToken)
    return NextResponse.redirect(new URL(ROUTES.dashboard.profile, request.nextUrl))

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - .well-known
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.well-known).*)",
    "/dashboard",
    "/dashboard/:path*",
  ],
}