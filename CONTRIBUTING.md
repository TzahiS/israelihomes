# Contributing to Israeli Homes

Thank you for your interest in contributing to Israeli Homes! This document provides guidelines and instructions for contributing to the project.

## 🌟 Ways to Contribute

- 🐛 Report bugs and issues
- 💡 Suggest new features or enhancements
- 📝 Improve documentation
- 🔧 Submit bug fixes
- ✨ Develop new features
- 🎨 Enhance UI/UX design
- 🧪 Write or improve tests

## 🚀 Getting Started

### 1. Fork and Clone

```bash
# Fork the repository on GitHub, then clone your fork
git clone https://github.com/YOUR-USERNAME/israelihomes.git
cd israelihomes

# Add the upstream repository
git remote add upstream https://github.com/ORIGINAL-OWNER/israelihomes.git
```

### 2. Set Up Development Environment

```bash
# Install dependencies
npm install

# Set up environment variables (see README.md)
cp .env.example .env.local

# Initialize database
npx prisma generate
npx prisma db push

# Run development server
npm run dev
```

### 3. Create a Branch

```bash
# Always create a new branch for your work
git checkout -b feature/your-feature-name
```

Use descriptive branch names:
- `feature/user-dashboard` - for new features
- `fix/login-validation` - for bug fixes
- `docs/api-documentation` - for documentation
- `refactor/auth-service` - for code refactoring
- `test/user-registration` - for adding tests

## 📋 Development Guidelines

### Code Style

- **TypeScript**: Use TypeScript for all new code
- **Formatting**: Code is auto-formatted (configure your editor)
- **Naming Conventions**:
  - Components: PascalCase (`UserProfile.tsx`)
  - Functions/Variables: camelCase (`getUserById`)
  - Constants: UPPER_SNAKE_CASE (`MAX_LOGIN_ATTEMPTS`)
  - Files: kebab-case or PascalCase for components

### Component Guidelines

```typescript
// Use functional components with TypeScript
interface UserCardProps {
  user: User;
  onEdit: (id: string) => void;
}

export function UserCard({ user, onEdit }: UserCardProps) {
  // Component logic
  return <div>...</div>;
}
```

### API Routes

```typescript
// Always validate input and handle errors
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate input
    if (!body.email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Process request
    // ...

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

### Database Changes

When modifying the database schema:

```bash
# 1. Update prisma/schema.prisma
# 2. Generate Prisma client
npx prisma generate

# 3. Push changes to database
npx prisma db push

# 4. (Optional) Create migration for production
npx prisma migrate dev --name your-migration-name
```

### Commit Messages

Follow conventional commits format:

```
type(scope): subject

body (optional)

footer (optional)
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```bash
feat(auth): add Google OAuth integration
fix(profile): resolve email verification redirect issue
docs(readme): update installation instructions
refactor(api): simplify user authentication logic
```

## 🧪 Testing

```bash
# Run linter
npm run lint

# Build the project
npm run build
```

Before submitting:
- ✅ Ensure all existing functionality still works
- ✅ Test your changes thoroughly
- ✅ Check for console errors or warnings
- ✅ Verify responsive design on mobile/tablet/desktop
- ✅ Test with different browsers (Chrome, Firefox, Safari)

## 📥 Submitting Changes

### 1. Commit Your Changes

```bash
git add .
git commit -m "feat(scope): description of changes"
```

### 2. Keep Your Branch Updated

```bash
# Fetch latest changes from upstream
git fetch upstream

# Rebase your branch on upstream/main
git rebase upstream/main

# If there are conflicts, resolve them and continue
git rebase --continue
```

### 3. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 4. Create Pull Request

1. Go to the original repository on GitHub
2. Click "Pull Requests" → "New Pull Request"
3. Select your fork and branch
4. Fill in the PR template:

**Pull Request Template:**
```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Changes Made
- Bullet point list of changes

## Testing
How has this been tested?

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] My code follows the project's style guidelines
- [ ] I have tested my changes
- [ ] I have updated documentation if needed
- [ ] My changes generate no new warnings
- [ ] I have checked my code for security issues
```

## 🔍 Code Review Process

1. **Automated Checks**: Linting and build checks must pass
2. **Peer Review**: At least one maintainer will review your code
3. **Feedback**: Address any requested changes
4. **Approval**: Once approved, a maintainer will merge your PR

### Review Expectations

- Be respectful and constructive in discussions
- Respond to feedback in a timely manner
- Be open to suggestions and alternative approaches
- Update your PR based on review comments

## 🔒 Security

**Never commit:**
- API keys or secrets
- Passwords or tokens
- `.env` files
- Private user data

If you discover a security vulnerability:
1. **DO NOT** open a public issue
2. Email the security team directly
3. Wait for response before disclosing

## 📝 Documentation

When adding new features:
- Update README.md with new functionality
- Add JSDoc comments to functions
- Document API endpoints
- Update environment variable examples if needed

```typescript
/**
 * Sends a verification email to the user
 * @param email - User's email address
 * @param token - Verification token
 * @returns Promise<boolean> - Success status
 */
async function sendVerificationEmail(
  email: string,
  token: string
): Promise<boolean> {
  // Implementation
}
```

## 🎨 UI/UX Guidelines

- Follow existing design patterns
- Ensure accessibility (ARIA labels, keyboard navigation)
- Use Tailwind CSS utility classes
- Maintain responsive design (mobile-first approach)
- Test with screen readers if modifying interactive elements

## ❓ Questions?

- Check existing issues and pull requests
- Review the README.md and documentation
- Ask in the discussions section
- Contact the maintainers

## 🙏 Thank You!

Your contributions help make Israeli Homes better for the entire community. We appreciate your time and effort!

---

**Happy Coding!** 🚀
