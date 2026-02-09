import { NextRequest, NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { generateVerificationToken, getTokenExpiry } from '@/lib/tokens'
import { sendVerificationEmail } from '@/lib/email'

/**
 * POST /api/auth/resend-verification
 *
 * Resends verification email to the current authenticated user.
 * Returns 401 if not authenticated.
 * Returns 400 if user is already verified.
 *
 * Generates new verification token with 24-hour expiry and sends email.
 */
export async function POST(request: NextRequest) {
  try {
    // Get current user from session
    const sessionUser = await getSessionUser(request)

    if (!sessionUser) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    // Fetch user to check verification status
    const user = await prisma.user.findUnique({
      where: { id: sessionUser.userId },
      select: {
        id: true,
        email: true,
        fullName: true,
        emailVerified: true,
      },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Check if already verified
    if (user.emailVerified) {
      return NextResponse.json(
        { error: 'Email is already verified' },
        { status: 400 }
      )
    }

    // Generate new verification token and expiry (24 hours)
    const verifyToken = generateVerificationToken()
    const verifyExpiry = getTokenExpiry(24)

    // Update user with new token
    await prisma.user.update({
      where: { id: user.id },
      data: {
        verifyToken,
        verifyExpiry,
      },
    })

    // Send verification email
    await sendVerificationEmail(user.email, verifyToken, user.fullName)

    return NextResponse.json(
      { message: 'Verification email sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Resend verification error:', error)
    return NextResponse.json(
      { error: 'Failed to resend verification email' },
      { status: 500 }
    )
  }
}
