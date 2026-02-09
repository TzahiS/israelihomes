import RegisterForm from '@/components/auth/RegisterForm'
import Link from 'next/link'

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Israeli Homes
        </h1>
        <p className="text-gray-600">
          Community-based accommodation exchange
        </p>
      </div>

      <RegisterForm />

      <p className="mt-6 text-center text-sm text-gray-500 max-w-md">
        By creating an account, you agree to receive a verification email.
        We'll send you a link to confirm your email address before you can access the platform.
      </p>

      <div className="mt-8 text-center">
        <Link
          href="/"
          className="text-sm text-gray-600 hover:text-gray-900"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  )
}
