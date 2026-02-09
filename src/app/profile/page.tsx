'use client'

import React, { useEffect, useState } from 'react'
import ProfileHeader from '@/components/profile/ProfileHeader'

/**
 * Profile Page
 *
 * Protected route displaying user's profile information.
 * Middleware handles authentication - redirects to login if not authenticated.
 */

interface UserProfile {
  id: string
  email: string
  fullName: string
  phone?: string | null
  emailVerified?: string | null
  role: string
  createdAt: string
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch user profile on mount
  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/user/profile')

      if (!response.ok) {
        if (response.status === 401) {
          // Middleware should handle this, but just in case
          setError('Authentication required. Please log in.')
          return
        }
        throw new Error('Failed to fetch profile')
      }

      const data = await response.json()
      setProfile(data.profile)
    } catch (err) {
      console.error('Profile fetch error:', err)
      setError('Failed to load profile. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Handle resend verification email
  const handleResendVerification = async () => {
    const response = await fetch('/api/auth/resend-verification', {
      method: 'POST',
    })

    if (!response.ok) {
      const data = await response.json()
      throw new Error(data.error || 'Failed to resend verification email')
    }

    return
  }

  // Loading state with skeleton loader
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Skeleton loader */}
          <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Avatar skeleton */}
              <div className="flex-shrink-0 flex justify-center md:justify-start">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gray-300"></div>
              </div>

              {/* Content skeleton */}
              <div className="flex-grow space-y-4">
                <div className="h-8 bg-gray-300 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                <div className="h-16 bg-gray-300 rounded w-full mt-4"></div>
                <div className="h-4 bg-gray-300 rounded w-1/4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-red-600 mb-4">
              <svg
                className="w-16 h-16 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Error Loading Profile
            </h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={fetchProfile}
              className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors duration-200"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  // No profile data
  if (!profile) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Page title */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          {/* Hebrew: הפרופיל שלי */}
          <p className="text-gray-600 mt-1">Manage your account information</p>
          {/* Hebrew: נהל את פרטי החשבון שלך */}
        </div>

        {/* Profile header with verification badge */}
        <ProfileHeader
          user={profile}
          isOwnProfile={true}
          onResendVerification={handleResendVerification}
        />

        {/* Personal information section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Personal Information
            {/* Hebrew: מידע אישי */}
          </h2>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-500">Full Name</label>
              {/* Hebrew: שם מלא */}
              <p className="text-gray-900">{profile.fullName}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Email</label>
              {/* Hebrew: אימייל */}
              <p className="text-gray-900">{profile.email}</p>
            </div>
            {profile.phone && (
              <div>
                <label className="text-sm font-medium text-gray-500">Phone</label>
                {/* Hebrew: טלפון */}
                <p className="text-gray-900">{profile.phone}</p>
              </div>
            )}
            <div>
              <label className="text-sm font-medium text-gray-500">Member Since</label>
              {/* Hebrew: חבר מאז */}
              <p className="text-gray-900">
                {new Date(profile.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Account settings section (placeholder) */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Account Settings
            {/* Hebrew: הגדרות חשבון */}
          </h2>
          <div className="space-y-3">
            <button
              className="w-full px-4 py-3 text-left bg-gray-50 rounded-md hover:bg-gray-100 transition-colors duration-200 flex items-center justify-between"
              disabled
            >
              <span className="text-gray-700">Change Password</span>
              {/* Hebrew: שנה סיסמה */}
              <span className="text-sm text-gray-400">Coming Soon</span>
              {/* Hebrew: בקרוב */}
            </button>
            <button
              className="w-full px-4 py-3 text-left bg-gray-50 rounded-md hover:bg-gray-100 transition-colors duration-200 flex items-center justify-between"
              disabled
            >
              <span className="text-gray-700">Notification Preferences</span>
              {/* Hebrew: העדפות התראות */}
              <span className="text-sm text-gray-400">Coming Soon</span>
              {/* Hebrew: בקרוב */}
            </button>
            <button
              className="w-full px-4 py-3 text-left bg-gray-50 rounded-md hover:bg-gray-100 transition-colors duration-200 flex items-center justify-between"
              disabled
            >
              <span className="text-gray-700">Privacy Settings</span>
              {/* Hebrew: הגדרות פרטיות */}
              <span className="text-sm text-gray-400">Coming Soon</span>
              {/* Hebrew: בקרוב */}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
