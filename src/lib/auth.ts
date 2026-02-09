import { JWTPayload, SignJWT, jwtVerify } from 'jose'
import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcrypt'

// JWT Configuration
const JWT_SECRET = process.env.JWT_SECRET
if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is not set')
}

const SECRET_KEY = new TextEncoder().encode(JWT_SECRET)
export const ACCESS_TOKEN_EXPIRY = '15m'
export const REFRESH_TOKEN_EXPIRY = '7d'
export const EXTENDED_REFRESH_TOKEN_EXPIRY = '30d'

// Token payload types
export interface UserPayload {
  userId: string
  email: string
}

export interface AccessTokenPayload extends JWTPayload, UserPayload {}

/**
 * Sign an access token with user payload
 * @param payload - User identification payload
 * @returns Promise resolving to JWT access token string
 */
export async function signAccessToken(payload: UserPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(ACCESS_TOKEN_EXPIRY)
    .sign(SECRET_KEY)
}

/**
 * Sign a refresh token for session persistence
 * @param userId - User ID to associate with refresh token
 * @param rememberMe - If true, extends expiry to 30 days instead of 7 days
 * @returns Promise resolving to JWT refresh token string
 */
export async function signRefreshToken(userId: string, rememberMe: boolean = false): Promise<string> {
  const expiry = rememberMe ? EXTENDED_REFRESH_TOKEN_EXPIRY : REFRESH_TOKEN_EXPIRY
  return new SignJWT({ userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expiry)
    .sign(SECRET_KEY)
}

/**
 * Verify and decode a JWT token
 * @param token - JWT token string to verify
 * @returns Promise resolving to JWT payload or null if invalid
 */
export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY)
    return payload
  } catch (error) {
    // Token is invalid, expired, or malformed
    return null
  }
}

/**
 * Hash a plain text password using bcrypt
 * @param password - Plain text password to hash
 * @returns Promise resolving to hashed password string
 */
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12
  return bcrypt.hash(password, saltRounds)
}

/**
 * Compare a plain text password against a stored hash
 * @param password - Plain text password to verify
 * @param hash - Stored password hash to compare against
 * @returns Promise resolving to boolean indicating match
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

/**
 * Cookie configuration options
 */
interface CookieOptions {
  httpOnly: boolean
  secure: boolean
  sameSite: 'strict' | 'lax' | 'none'
  path: string
  maxAge?: number
}

/**
 * Get cookie options based on environment
 * @param maxAge - Optional max age in seconds
 * @returns Cookie options object
 */
function getCookieOptions(maxAge?: number): CookieOptions {
  const isProduction = process.env.NODE_ENV === 'production'
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    ...(maxAge && { maxAge }),
  }
}

/**
 * Set authentication cookies on response object
 * @param response - NextResponse object to set cookies on
 * @param accessToken - JWT access token
 * @param refreshToken - JWT refresh token
 * @param rememberMe - If true, sets longer expiry for refresh token cookie
 */
export function setAuthCookies(
  response: NextResponse,
  accessToken: string,
  refreshToken: string,
  rememberMe: boolean = false
): void {
  // Access token: 15 minutes (900 seconds)
  const accessMaxAge = 15 * 60
  // Refresh token: 7 days (604800 seconds) or 30 days (2592000 seconds) if remember me
  const refreshMaxAge = rememberMe ? 30 * 24 * 60 * 60 : 7 * 24 * 60 * 60

  response.cookies.set('accessToken', accessToken, getCookieOptions(accessMaxAge))
  response.cookies.set('refreshToken', refreshToken, getCookieOptions(refreshMaxAge))
}

/**
 * Clear authentication cookies from response object
 * @param response - NextResponse object to clear cookies from
 */
export function clearAuthCookies(response: NextResponse): void {
  const expiredOptions = {
    ...getCookieOptions(),
    maxAge: 0,
  }

  response.cookies.set('accessToken', '', expiredOptions)
  response.cookies.set('refreshToken', '', expiredOptions)
}

/**
 * Extract and verify session user from request cookies (without database lookup)
 * This is suitable for Edge runtime / middleware use
 * @param request - NextRequest object containing cookies
 * @returns Promise resolving to UserPayload if valid session, null otherwise
 */
export async function getSessionUser(request: NextRequest): Promise<UserPayload | null> {
  try {
    // Try access token first
    const accessToken = request.cookies.get('accessToken')?.value
    if (accessToken) {
      const payload = await verifyToken(accessToken)
      if (payload && typeof payload.userId === 'string' && typeof payload.email === 'string') {
        return {
          userId: payload.userId,
          email: payload.email,
        }
      }
    }

    // For middleware, we only check access token
    // If access token is invalid but refresh token exists, the user will be redirected to login
    // The login flow or API routes will handle refresh token verification with database access
    return null
  } catch (error) {
    // Any error in session retrieval means no valid session
    return null
  }
}

/**
 * Extract and verify session user from request cookies (with database lookup for refresh token)
 * Use this in API routes where Prisma is available
 * @param request - NextRequest object containing cookies
 * @returns Promise resolving to UserPayload if valid session, null otherwise
 */
export async function getSessionUserWithRefresh(request: NextRequest): Promise<UserPayload | null> {
  try {
    // Try access token first
    const accessToken = request.cookies.get('accessToken')?.value
    if (accessToken) {
      const payload = await verifyToken(accessToken)
      if (payload && typeof payload.userId === 'string' && typeof payload.email === 'string') {
        return {
          userId: payload.userId,
          email: payload.email,
        }
      }
    }

    // If access token invalid, try refresh token
    const refreshToken = request.cookies.get('refreshToken')?.value
    if (refreshToken) {
      const payload = await verifyToken(refreshToken)
      if (payload && typeof payload.userId === 'string') {
        // Dynamic import for Prisma (not Edge-compatible)
        const { prisma } = await import('./db')
        // Fetch user from database to get current email
        const user = await prisma.user.findUnique({
          where: { id: payload.userId },
          select: { id: true, email: true },
        })

        if (user) {
          return {
            userId: user.id,
            email: user.email,
          }
        }
      }
    }

    return null
  } catch (error) {
    // Any error in session retrieval means no valid session
    return null
  }
}
