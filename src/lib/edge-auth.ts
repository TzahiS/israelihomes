import { JWTPayload, jwtVerify } from 'jose'
import { NextRequest } from 'next/server'

// JWT Configuration
const JWT_SECRET = process.env.JWT_SECRET
if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is not set')
}

const SECRET_KEY = new TextEncoder().encode(JWT_SECRET)

// Token payload types
export interface UserPayload {
  userId: string
  email: string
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
 * Extract and verify session user from request cookies (Edge-compatible)
 * This is suitable for Edge runtime / middleware use
 * @param request - NextRequest object containing cookies
 * @returns Promise resolving to UserPayload if valid session, null otherwise
 */
export async function getSessionUser(request: NextRequest): Promise<UserPayload | null> {
  try {
    // Only check access token in edge middleware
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

    return null
  } catch (error) {
    // Any error in session retrieval means no valid session
    return null
  }
}
