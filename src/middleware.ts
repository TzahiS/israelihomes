import { NextRequest, NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/edge-auth'

// Protected routes that require authentication
const protectedRoutes = [
  '/dashboard',
  '/profile',
  '/listings/new',
  '/messages',
]

// Public routes that don't require authentication
const publicRoutes = [
  '/',
  '/register',
  '/login',
  '/verify-email',
  '/listings',
  '/auth/callback',
]

// API routes that don't require authentication
const publicApiRoutes = [
  '/api/auth/login',
  '/api/auth/register',
  '/api/auth/verify-email',
  '/api/auth/oauth/session',
  '/api/auth/signin',
  '/api/auth/signout',
  '/api/auth/callback',
  '/api/auth/session',
  '/api/auth/csrf',
  '/api/auth/providers',
]

/**
 * Check if a path matches any route pattern
 * @param pathname - Current request pathname
 * @param routes - Array of route patterns to check
 * @returns True if path matches any route pattern
 */
function matchesRoute(pathname: string, routes: string[]): boolean {
  return routes.some(route => {
    // Exact match
    if (pathname === route) return true

    // Prefix match for nested routes (e.g., /dashboard/* matches /dashboard)
    if (pathname.startsWith(route + '/')) return true

    // Also match the route itself without trailing content
    if (route !== '/' && pathname.startsWith(route)) return true

    return false
  })
}

/**
 * Check if route is protected
 * @param pathname - Current request pathname
 * @returns True if route requires authentication
 */
function isProtectedRoute(pathname: string): boolean {
  return matchesRoute(pathname, protectedRoutes)
}

/**
 * Check if route is public
 * @param pathname - Current request pathname
 * @returns True if route is explicitly public
 */
function isPublicRoute(pathname: string): boolean {
  return matchesRoute(pathname, publicRoutes) || matchesRoute(pathname, publicApiRoutes)
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip middleware for static files and Next.js internals
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/static') ||
    pathname.includes('.') // File extensions (images, etc.)
  ) {
    return NextResponse.next()
  }

  // Check if route is protected
  if (isProtectedRoute(pathname)) {
    const sessionUser = await getSessionUser(request)

    // If no valid session, redirect to login
    if (!sessionUser) {
      const loginUrl = new URL('/login', request.url)
      // Store the intended destination for post-login redirect
      loginUrl.searchParams.set('returnUrl', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  // Allow request to continue
  return NextResponse.next()
}

// Configure which routes the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
}
