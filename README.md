# 🏠 Israeli Homes

> A community-driven accommodation exchange platform for Israeli expats in London

[![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-7.3-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

## 📖 Overview

**Israeli Homes** is a modern web platform designed to help Israeli expats in London connect, share accommodation experiences, and facilitate temporary housing arrangements within their community. Built with security, user experience, and community trust at its core.

### ✨ Key Features

- 🔐 **Dual Authentication System**
  - Email/password registration with verification
  - Google OAuth integration via NextAuth v5
  - Secure JWT-based session management
  - "Remember me" functionality with extended sessions

- 👤 **User Profiles**
  - Public profile pages with verification badges
  - Email verification system with Resend integration
  - Profile management and customization
  - Role-based access control (USER/ADMIN)

- 🔒 **Enterprise-Grade Security**
  - Bcrypt password hashing (12 rounds)
  - HttpOnly, Secure, SameSite cookies
  - Email enumeration protection
  - Token expiry validation
  - Edge-compatible middleware protection

- 🎨 **Modern UI/UX**
  - Responsive design with Tailwind CSS
  - Clean, intuitive interface
  - Server and Client components optimization
  - Fast page loads with Next.js 16 App Router

### 🚀 Coming Soon

- 📝 Accommodation listings creation and browsing
- 💬 Direct messaging between users
- 📊 User dashboard with activity overview
- 🔔 Notification preferences
- 🌐 Multi-language support (Hebrew)
- 🔑 Password reset functionality

## 🛠️ Tech Stack

### Core Framework
- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript

### Database & ORM
- **[Prisma](https://www.prisma.io/)** - Next-generation ORM
- **[SQLite](https://www.sqlite.org/)** - Lightweight database (with LibSQL adapter)

### Authentication
- **[NextAuth v5](https://authjs.dev/)** - OAuth authentication
- **[JOSE](https://github.com/panva/jose)** - JWT signing/verification
- **[bcrypt](https://github.com/kelektiv/node.bcrypt.js)** - Password hashing

### Styling
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[PostCSS](https://postcss.org/)** - CSS transformations

### Services
- **[Resend](https://resend.com/)** - Email delivery service

## 📦 Installation

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd israelihomes
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   # Database
   DATABASE_URL="file:./prisma/dev.db"

   # JWT Secrets
   JWT_SECRET="your-super-secret-jwt-key-here"
   JWT_REFRESH_SECRET="your-refresh-token-secret-here"

   # NextAuth
   NEXTAUTH_SECRET="your-nextauth-secret-here"
   NEXTAUTH_URL="http://localhost:3000"

   # Google OAuth (optional)
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"

   # Resend Email Service
   RESEND_API_KEY="your-resend-api-key"
   FROM_EMAIL="noreply@yourdomain.com"
   ```

4. **Initialize the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
israelihomes/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   │   ├── auth/         # Authentication endpoints
│   │   │   └── user/         # User-related endpoints
│   │   ├── auth/             # Auth callback handlers
│   │   ├── login/            # Login page
│   │   ├── register/         # Registration page
│   │   ├── profile/          # User profile page
│   │   ├── verify-email/     # Email verification page
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   │
│   ├── components/            # React components
│   │   ├── auth/             # Authentication forms
│   │   └── profile/          # Profile components
│   │
│   ├── lib/                   # Utility libraries
│   │   ├── auth.ts           # JWT & session management
│   │   ├── auth.config.ts    # NextAuth configuration
│   │   ├── edge-auth.ts      # Edge-compatible auth
│   │   ├── db.ts             # Prisma client
│   │   ├── email.ts          # Email service
│   │   └── tokens.ts         # Token utilities
│   │
│   ├── types/                 # TypeScript definitions
│   │   └── user.ts
│   │
│   └── middleware.ts          # Route protection
│
├── prisma/
│   └── schema.prisma          # Database schema
│
├── .env.local                 # Environment variables (create this)
├── next.config.js             # Next.js configuration
├── tailwind.config.js         # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies
```

## 🔑 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | ❌ |
| POST | `/api/auth/login` | Email/password login | ❌ |
| POST | `/api/auth/logout` | Clear session cookies | ✅ |
| GET | `/api/auth/me` | Get current user | ✅ |
| GET | `/api/auth/verify-email?token=X` | Verify email address | ❌ |
| POST | `/api/auth/resend-verification` | Resend verification email | ❌ |
| POST | `/api/auth/oauth/session` | Bridge OAuth to JWT | ✅ |
| * | `/api/auth/[...nextauth]` | NextAuth routes | Varies |

### User

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/user/profile` | Fetch user profile | ✅ |

## 🔐 Security Features

- **Password Requirements**: Minimum 8 characters with uppercase letter and number
- **Token Management**: Short-lived access tokens (15 min) with refresh tokens
- **Email Verification**: Required before account access
- **Secure Cookies**: HttpOnly, Secure (production), SameSite=Lax
- **Route Protection**: Middleware-based authentication checks
- **OAuth Integration**: Google authentication with auto-verification
- **Rate Limiting**: Built-in protection against brute force attacks

## 🎯 User Roles

- **USER**: Standard user with access to profile and listings
- **ADMIN**: Administrative access (future feature)

## 📝 Database Schema

### User Model

```prisma
model User {
  id            String    @id @default(uuid())
  email         String    @unique
  passwordHash  String?   // Optional for OAuth users
  fullName      String
  phone         String?
  emailVerified DateTime?
  verifyToken   String    @unique
  verifyExpiry  DateTime
  image         String?
  provider      Provider  @default(EMAIL)
  providerId    String?
  role          Role      @default(USER)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

enum Provider {
  EMAIL
  GOOGLE
}

enum Role {
  USER
  ADMIN
}
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Environment Considerations

- Set `NODE_ENV=production`
- Use strong, unique secrets for JWT and NextAuth
- Configure secure HTTPS URLs
- Set up production database (PostgreSQL, MySQL, etc.)
- Configure email service with production credentials

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary. All rights reserved.

## 🐛 Bug Reports

Found a bug? Please open an issue with:
- Detailed description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)

## 📬 Contact

For questions or support, please contact the development team.

---

Built with ❤️ for the Israeli community in London
