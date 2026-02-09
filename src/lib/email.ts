import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

/**
 * Send verification email to user
 * @param email - User's email address
 * @param token - Verification token
 * @param userName - User's full name
 */
export async function sendVerificationEmail(
  email: string,
  token: string,
  userName: string
): Promise<void> {
  const verificationUrl = `${APP_URL}/verify-email?token=${token}`

  try {
    await resend.emails.send({
      from: 'Israeli Homes <noreply@israelihomes.com>',
      to: email,
      subject: 'Verify Your Email Address',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Verify Your Email</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #f9f9f9; border-radius: 10px; padding: 30px; margin-top: 20px;">
            <h1 style="color: #2563eb; margin-bottom: 20px;">Welcome to Israeli Homes, ${userName}!</h1>

            <p style="font-size: 16px; margin-bottom: 20px;">
              Thank you for registering. To complete your account setup and access our community, please verify your email address.
            </p>

            <div style="text-align: center; margin: 30px 0;">
              <a href="${verificationUrl}"
                 style="background-color: #2563eb;
                        color: white;
                        padding: 12px 30px;
                        text-decoration: none;
                        border-radius: 5px;
                        font-weight: bold;
                        display: inline-block;">
                Verify Email Address
              </a>
            </div>

            <p style="font-size: 14px; color: #666; margin-bottom: 10px;">
              Or copy and paste this link into your browser:
            </p>
            <p style="font-size: 14px; color: #2563eb; word-break: break-all; background-color: #fff; padding: 10px; border-radius: 5px;">
              ${verificationUrl}
            </p>

            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
              <p style="font-size: 14px; color: #666; margin-bottom: 10px;">
                <strong>This verification link will expire in 24 hours.</strong>
              </p>
              <p style="font-size: 14px; color: #666; margin-bottom: 0;">
                If you didn't create an account with Israeli Homes, you can safely ignore this email.
              </p>
            </div>
          </div>

          <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
            <p>© 2026 Israeli Homes. All rights reserved.</p>
          </div>
        </body>
        </html>
      `,
    })
  } catch (error) {
    // Log error but don't throw - registration should succeed even if email fails
    console.error('Failed to send verification email:', error)
    // In production, you might want to queue this for retry
  }
}
