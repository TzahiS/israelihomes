import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import { PrismaAdapter } from '@auth/prisma-adapter'
import { prisma } from './db'
import { signAccessToken, signRefreshToken } from './auth'
import type { UserPayload } from './auth'

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async signIn({ user, account }) {
      // For Google OAuth, auto-verify email since Google has already verified it
      if (account?.provider === 'google' && user.email) {
        // Check if user exists
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email },
        })

        if (existingUser) {
          // Update existing user with Google provider info if not already set
          if (existingUser.provider !== 'GOOGLE') {
            await prisma.user.update({
              where: { id: existingUser.id },
              data: {
                provider: 'GOOGLE',
                providerId: account.providerAccountId,
                image: user.image || existingUser.image,
                emailVerified: existingUser.emailVerified || new Date(),
              },
            })
          }
        } else {
          // Create new user with Google info
          await prisma.user.create({
            data: {
              email: user.email,
              fullName: user.name || 'Google User',
              image: user.image,
              provider: 'GOOGLE',
              providerId: account.providerAccountId,
              emailVerified: new Date(), // Auto-verify Google users
            },
          })
        }
        return true
      }

      return true
    },
    async jwt({ token, user }) {
      // On initial sign in, add user info to token
      if (user?.email) {
        // Find or create user in our database
        const dbUser = await prisma.user.findUnique({
          where: { email: user.email },
        })

        if (dbUser) {
          token.userId = dbUser.id
          token.email = dbUser.email
        }
      }
      return token
    },
    async session({ session, token }) {
      // Add user info to session
      if (token.userId) {
        session.user.id = token.userId as string
        session.user.email = token.email as string
      }
      return session
    },
    async redirect({ url, baseUrl }) {
      // Redirect to our callback page which will bridge the session
      if (url.startsWith('/')) return `${baseUrl}/auth/callback`
      if (new URL(url).origin === baseUrl) return `${baseUrl}/auth/callback`
      return `${baseUrl}/auth/callback`
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
})

/**
 * Generate our custom JWT tokens for OAuth users
 * This bridges NextAuth session to our existing auth system
 */
export async function generateOAuthTokens(user: UserPayload): Promise<{
  accessToken: string
  refreshToken: string
}> {
  const accessToken = await signAccessToken(user)
  const refreshToken = await signRefreshToken(user.userId, false)
  return { accessToken, refreshToken }
}
