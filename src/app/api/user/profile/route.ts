import { NextRequest, NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { prisma } from '@/lib/db'

/**
 * GET /api/user/profile
 *
 * Fetches the current authenticated user's profile information.
 * Returns 401 if not authenticated.
 *
 * Returns:
 * - id: User ID
 * - email: User email
 * - fullName: User's full name
 * - phone: User's phone number (optional)
 * - emailVerified: Date when email was verified (null if not verified)
 * - role: User role (USER or ADMIN)
 * - createdAt: Account creation date
 */
export async function GET(request: NextRequest) {
  try {
    // Get current user from session
    const sessionUser = await getSessionUser(request)

    if (!sessionUser) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    // Fetch user profile from database
    const user = await prisma.user.findUnique({
      where: { id: sessionUser.userId },
      select: {
        id: true,
        email: true,
        fullName: true,
        phone: true,
        emailVerified: true,
        role: true,
        createdAt: true,
      },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Transform dates to ISO strings for JSON serialization
    const profile = {
      ...user,
      emailVerified: user.emailVerified ? user.emailVerified.toISOString() : null,
      createdAt: user.createdAt.toISOString(),
    }

    return NextResponse.json({ profile }, { status: 200 })
  } catch (error) {
    console.error('Profile fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch profile' },
      { status: 500 }
    )
  }
}
