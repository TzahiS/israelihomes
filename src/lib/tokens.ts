import crypto from 'crypto'

/**
 * Generate a secure random verification token
 * @returns A 64-character hex string (32 bytes)
 */
export function generateVerificationToken(): string {
  return crypto.randomBytes(32).toString('hex')
}

/**
 * Calculate token expiry date
 * @param hours - Number of hours until expiry
 * @returns Date object representing expiry time
 */
export function getTokenExpiry(hours: number): Date {
  const expiry = new Date()
  expiry.setHours(expiry.getHours() + hours)
  return expiry
}
