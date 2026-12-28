import { createContext, useContext } from 'react'
import type { User } from 'firebase/auth'
import type { ProfileFormInput, UserProfile } from '../types/platform'

export interface AuthContextValue {
  user: User | null
  profile: UserProfile | null
  loading: boolean
  isConfigured: boolean
  refreshProfile: () => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signUp: (displayName: string, email: string, password: string) => Promise<void>
  signInWithGoogle: () => Promise<void>
  sendPasswordReset: (email: string) => Promise<void>
  signOut: () => Promise<void>
  saveProfile: (input: ProfileFormInput) => Promise<UserProfile>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider')
  }
  return ctx
}
