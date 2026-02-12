# CLAUDE.md - Israeli Homes

## Project Overview

Israeli Homes is a community-based accommodation exchange platform for Israelis in London. Users find authentic housing by leveraging their homes and pets as exchange assets. The platform creates trusted connections within the Israeli expat community through a bilingual (Hebrew/English) interface.

**Current status:** Phase 1 (User Authentication & Profiles) is complete. Phase 2 (Listing Creation System) is next. See `.planning/ROADMAP.md` for the full 5-phase plan and `.planning/STATE.md` for velocity metrics.

## Tech Stack

- **Framework:** Next.js 16 (App Router) with TypeScript (strict mode)
- **Frontend:** React 19, Tailwind CSS 4
- **Database:** SQLite via Prisma 7 with LibSQL adapter (`@prisma/adapter-libsql`)
- **Auth:** Custom JWT (jose) + NextAuth.js 5 beta for Google OAuth
- **Password hashing:** bcrypt (12 salt rounds)
- **Email:** Resend
- **Linting:** ESLint 9 with next/eslint-config-next

## Quick Reference Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm start        # Start production server
npm run lint     # Run ESLint
```

**No test framework is configured yet.** There are no test files or testing dependencies.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages & API routes
│   ├── api/auth/           # Auth API endpoints (register, login, logout, verify, OAuth)
│   ├── api/user/           # User API endpoints (profile)
│   ├── auth/callback/      # OAuth callback handler
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── profile/            # Protected profile page
│   ├── verify-email/       # Email verification page
│   ├── layout.tsx          # Root layout (Inter font, metadata)
│   ├── page.tsx            # Landing page
│   └── globals.css         # Global Tailwind styles
├── components/
│   ├── auth/               # LoginForm, RegisterForm
│   └── profile/            # ProfileHeader, VerificationBadge
├── lib/
│   ├── auth.ts             # JWT token creation/verification, cookie management
│   ├── auth.config.ts      # NextAuth.js configuration (Google OAuth)
│   ├── edge-auth.ts        # Edge-compatible auth for middleware
│   ├── db.ts               # Prisma client singleton
│   ├── email.ts            # Resend email service
│   └── tokens.ts           # Verification token generation
├── types/
│   └── user.ts             # User type definitions
└── middleware.ts            # Route protection middleware
prisma/
└── schema.prisma           # Database schema (User model, Role enum)
.planning/                  # Project planning docs (requirements, roadmap, state)
```

## Architecture & Key Patterns

### Authentication

Dual auth system: email/password and Google OAuth, unified via custom JWT tokens.

- **JWT tokens:** HS256 algorithm via `jose`. Access token (15 min), refresh token (7 days, 30 days with remember-me). Stored as httpOnly, sameSite=lax cookies.
- **Email/password flow:** Register -> bcrypt hash -> verification token (32-byte hex, 24hr expiry) -> Resend email -> verify -> login -> JWT cookies.
- **Google OAuth flow:** NextAuth.js handles OAuth -> redirects to `/auth/callback` -> calls `/api/auth/oauth/session` to bridge to custom JWT cookies -> auto-verified.
- **Route protection:** Edge middleware (`src/middleware.ts`) checks access token cookie. Redirects to `/login?returnUrl=...` if missing.

### Protected vs Public Routes

**Protected:** `/dashboard`, `/profile`, `/listings/new`, `/messages`
**Public:** `/`, `/register`, `/login`, `/verify-email`, `/listings`, `/auth/callback`
**Public API:** All `/api/auth/*` routes

### Database

Single `User` model with Prisma. Supports both email and OAuth users (`provider` field: EMAIL or GOOGLE). Generated client output in `../generated/prisma`. Global singleton pattern in `db.ts` to prevent connection leaks in development.

### Component Conventions

- **Client components:** Explicit `'use client'` directive
- **Server components:** Default (no directive needed)
- **Suspense boundaries** used for async content

## Code Conventions

### Naming

- **Components:** PascalCase files (`LoginForm.tsx`, `ProfileHeader.tsx`)
- **Utilities/libs:** camelCase files (`auth.ts`, `email.ts`)
- **Routes:** kebab-case directory names following Next.js App Router conventions
- **Types:** PascalCase interfaces (`UserProfile`, `Role`)

### TypeScript

- Strict mode enabled
- Path alias: `@/*` maps to `./src/*`
- No `any` types — use proper interfaces
- Type definitions in `src/types/`

### API Routes

- All API routes use Next.js Route Handlers (`route.ts`)
- Try-catch error handling with console error logging
- Return `NextResponse.json()` with appropriate status codes
- Use generic error messages for security-sensitive endpoints (prevent email enumeration)

### Security Practices

- httpOnly + sameSite=lax + secure (production) cookies
- bcrypt for password hashing (12 salt rounds)
- Token expiry enforcement (24hr verification, 15min access, 7-30 day refresh)
- Select specific database fields to avoid leaking sensitive data
- Non-blocking email sending with error logging

### Styling

- Tailwind CSS utility classes throughout
- No custom theme extensions currently
- Content scanning covers `src/{pages,components,app}/**/*.{js,ts,jsx,tsx,mdx}`

## Environment Variables

Required in `.env.local`:

| Variable | Description |
|---|---|
| `JWT_SECRET` | 64-char hex string for JWT signing |
| `RESEND_API_KEY` | Resend email service API key |
| `NEXT_PUBLIC_APP_URL` | Base URL (e.g., `http://localhost:3000`) |
| `DATABASE_URL` | SQLite path (e.g., `file:./dev.db`) |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |

## Key Files for Common Tasks

- **Add a new API route:** Create `src/app/api/<path>/route.ts`
- **Add a new page:** Create `src/app/<path>/page.tsx`
- **Modify auth logic:** `src/lib/auth.ts` (JWT), `src/lib/auth.config.ts` (OAuth)
- **Update database schema:** Edit `prisma/schema.prisma`, then run Prisma migration
- **Protect a new route:** Add path to `protectedRoutes` array in `src/middleware.ts`
- **Add a component:** Create in `src/components/<category>/ComponentName.tsx`

## Development Phases

1. **Phase 1 (COMPLETE):** User Authentication & Profiles
2. **Phase 2 (NEXT):** Listing Creation System — home listings, availability picker, exchange types, pet care details
3. **Phase 3:** Map-Based Discovery — interactive maps, location/date filtering
4. **Phase 4:** Bilingual Interface & Messaging — Hebrew/English toggle, real-time translation, messaging
5. **Phase 5:** Photo Gallery & Data Integrity — image upload/compression, server-side validation, backups

Detailed plans are in `.planning/phases/`.

## Important Notes

- No test suite exists yet. When adding tests, choose a framework and configure it.
- The project targets Israeli expats in London specifically — not international users broadly.
- No payment processing — the platform is trust-based exchange only.
- Hebrew/English bilingual support is planned for Phase 4 (not yet implemented).
- Prisma generates types to `generated/prisma` (outside `src/`). This path is in `.gitignore`.
