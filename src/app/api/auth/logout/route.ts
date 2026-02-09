import { NextResponse } from 'next/server'
import { clearAuthCookies } from '@/lib/auth'

export async function POST() {
  try {
    // Create response
    const response = NextResponse.json({
      message: 'Logged out successfully',
    })

    // Clear authentication cookies
    clearAuthCookies(response)

    return response
  } catch (error) {
    console.error('Logout error:', error)

    // Even on error, attempt to clear cookies
    const response = NextResponse.json({
      message: 'Logged out successfully',
    })
    clearAuthCookies(response)

    return response
  }
}
