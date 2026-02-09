import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    // Extract token from query params
    const { searchParams } = new URL(request.url)
    const token = searchParams.get('token')

    if (!token) {
      return NextResponse.redirect(
        new URL('/login?verified=false&error=missing_token', request.url)
      )
    }

    // Find user with matching verification token
    const user = await prisma.user.findFirst({
      where: {
        verifyToken: token,
      },
    })

    // Check if token exists
    if (!user) {
      return NextResponse.redirect(
        new URL('/login?verified=false&error=invalid_token', request.url)
      )
    }

    // Check if token has expired
    if (!user.verifyExpiry || user.verifyExpiry < new Date()) {
      return NextResponse.redirect(
        new URL('/login?verified=false&error=token_expired', request.url)
      )
    }

    // Mark email as verified and clear token fields
    await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerified: new Date(),
        verifyToken: null,
        verifyExpiry: null,
      },
    })

    // Redirect to login with success message
    return NextResponse.redirect(
      new URL('/login?verified=true', request.url)
    )
  } catch (error) {
    console.error('Email verification error:', error)
    return NextResponse.redirect(
      new URL('/login?verified=false&error=server_error', request.url)
    )
  }
}
