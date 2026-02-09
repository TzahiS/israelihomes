'use client'

import React, { useState } from 'react'
import VerificationBadge from './VerificationBadge'

/**
 * ProfileHeader Component
 *
 * Displays user profile information with verification badge prominently featured.
 * For own profile (isOwnProfile=true), shows resend verification option for unverified users.
 *
 * RTL-ready layout for Hebrew support.
 */

interface User {
  id: string
  email: string
  fullName: string
  phone?: string | null
  emailVerified?: string | null
  role: string
  createdAt: string
}

export interface ProfileHeaderProps {
  user: User
  isOwnProfile: boolean
  onResendVerification?: () => Promise<void>
}

export default function ProfileHeader({
  user,
  isOwnProfile,
  onResendVerification,
}: ProfileHeaderProps) {
  const [isResending, setIsResending] = useState(false)
  const [resendMessage, setResendMessage] = useState<string | null>(null)
  const [resendError, setResendError] = useState<string | null>(null)

  const isVerified = !!user.emailVerified

  // Get user initials for avatar
  const initials = user.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  // Format member since date
  const memberSince = new Date(user.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
  })

  // Handle resend verification
  const handleResendVerification = async () => {
    if (!onResendVerification) return

    setIsResending(true)
    setResendError(null)
    setResendMessage(null)

    try {
      await onResendVerification()
      setResendMessage('Verification email sent! Check your inbox.')
      // Hebrew: אימייל האימות נשלח! בדוק את תיבת הדואר שלך.
    } catch (error) {
      setResendError('Failed to send verification email. Please try again.')
      // Hebrew: שליחת אימייל האימות נכשלה. אנא נסה שוב.
    } finally {
      setIsResending(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 w-full">
      {/* Main layout: responsive flex container */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Avatar section */}
        <div className="flex-shrink-0 flex justify-center md:justify-start">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl md:text-4xl font-bold">
            {initials}
          </div>
        </div>

        {/* Profile information */}
        <div className="flex-grow space-y-4">
          {/* Name and verification badge */}
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                {user.fullName}
              </h1>
              <VerificationBadge verified={isVerified} size="md" />
            </div>
            <p className="text-gray-600">{user.email}</p>
            {user.phone && (
              <p className="text-gray-600 mt-1">{user.phone}</p>
            )}
          </div>

          {/* Verification status section (for own profile) */}
          {isOwnProfile && (
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">
                Email Verification Status
                {/* Hebrew: סטטוס אימות אימייל */}
              </h3>
              {isVerified ? (
                <p className="text-sm text-green-700">
                  Your email has been verified.
                  {/* Hebrew: האימייל שלך אומת. */}
                </p>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-amber-800">
                    Your email is not verified. Check your inbox or resend the verification email.
                    {/* Hebrew: האימייל שלך לא אומת. בדוק את תיבת הדואר שלך או שלח שוב את אימייל האימות. */}
                  </p>
                  <button
                    onClick={handleResendVerification}
                    disabled={isResending}
                    className={`
                      px-4 py-2 rounded-md text-sm font-medium
                      transition-colors duration-200
                      ${isResending
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                      }
                    `}
                  >
                    {isResending ? 'Sending...' : 'Resend verification email'}
                    {/* Hebrew: שולח... / שלח שוב אימייל אימות */}
                  </button>
                  {resendMessage && (
                    <p className="text-sm text-green-700">{resendMessage}</p>
                  )}
                  {resendError && (
                    <p className="text-sm text-red-700">{resendError}</p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Member since */}
          <p className="text-sm text-gray-500">
            Member since {memberSince}
            {/* Hebrew: חבר מאז {memberSince} */}
          </p>

          {/* Edit profile button (placeholder for future) */}
          {isOwnProfile && (
            <button
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md font-medium hover:bg-gray-300 transition-colors duration-200"
              disabled
            >
              Edit Profile (Coming Soon)
              {/* Hebrew: ערוך פרופיל (בקרוב) */}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
