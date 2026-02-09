export type Role = 'USER' | 'ADMIN'

export interface User {
  id: string
  email: string
  passwordHash: string
  fullName: string
  phone?: string | null
  emailVerified?: Date | null
  verifyToken?: string | null
  verifyExpiry?: Date | null
  role: Role
  createdAt: Date
  updatedAt: Date
}

export interface CreateUserInput {
  email: string
  password: string
  fullName: string
  phone?: string
}

export interface SafeUser {
  id: string
  email: string
  fullName: string
  phone?: string | null
  emailVerified?: Date | null
  role: Role
  createdAt: Date
}
