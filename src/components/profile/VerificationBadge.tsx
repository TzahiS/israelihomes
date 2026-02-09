'use client'

import React from 'react'

/**
 * VerificationBadge Component
 *
 * Displays email verification status with clear visual distinction:
 * - VERIFIED: Green badge with checkmark icon
 * - UNVERIFIED: Yellow/amber badge with clock icon
 *
 * Hebrew translations provided in comments for Phase 4 i18n implementation
 */

export interface VerificationBadgeProps {
  verified: boolean
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  className?: string
}

export default function VerificationBadge({
  verified,
  size = 'md',
  showLabel = true,
  className = '',
}: VerificationBadgeProps) {
  // Size configurations
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  }

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  }

  // Verified state: Green/success styling
  if (verified) {
    return (
      <div
        className={`
          inline-flex items-center gap-1.5 rounded-full font-medium
          bg-green-100 text-green-800
          ${sizeClasses[size]}
          ${className}
        `}
        role="status"
        aria-label="Email verified"
      >
        {/* Checkmark icon */}
        <svg
          className={iconSizes[size]}
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
        {showLabel && (
          <span>
            Email Verified
            {/* Hebrew: אימייל מאומת */}
          </span>
        )}
      </div>
    )
  }

  // Unverified state: Yellow/amber warning styling
  return (
    <div
      className={`
        inline-flex items-center gap-1.5 rounded-full font-medium
        bg-amber-100 text-amber-900
        ${sizeClasses[size]}
        ${className}
      `}
      role="status"
      aria-label="Email not verified"
    >
      {/* Clock icon */}
      <svg
        className={iconSizes[size]}
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
          clipRule="evenodd"
        />
      </svg>
      {showLabel && (
        <span>
          Email Not Verified
          {/* Hebrew: האימייל לא אומת */}
        </span>
      )}
    </div>
  )
}
