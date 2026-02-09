import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth.config'
import { generateOAuthTokens } from '@/lib/auth.config'
import { setAuthCookies } from '@/lib/auth'

/**
 * Bridge endpoint that converts NextAuth session to our JWT cookies
 * This is called after a successful OAuth login to set our custom auth cookies
 */
export async function POST(request: NextRequest) {
  try {
    // Get the NextAuth session
    const session = await auth()

    if (!session?.user?.email || !session.user.id) {
      return NextResponse.json(
        { error: 'No OAuth session found' },
        { status: 401 }
      )
    }

    // Generate our custom JWT tokens
    const { accessToken, refreshToken } = await generateOAuthTokens({
      userId: session.user.id,
      email: session.user.email,
    })

    // Create response
    const response = NextResponse.json({
      success: true,
      user: {
        id: session.user.id,
        email: session.user.email,
        name: session.user.name,
      },
    })

    // Set our custom auth cookies
    setAuthCookies(response, accessToken, refreshToken, false)

    return response
  } catch (error) {
    console.error('OAuth session bridge error:', error)
    return NextResponse.json(
      { error: 'Failed to create session' },
      { status: 500 }
    )
  }
}
