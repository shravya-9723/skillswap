import { useCallback, useEffect, useState, type ReactNode } from 'react'
import type { User } from 'firebase/auth'
import { isFirebaseConfigured } from '../lib/firebase'
import {
  registerStudent,
  sendStudentPasswordReset,
  signInStudent,
  signInWithGoogleStudent,
  signOutStudent,
  subscribeToAuthState,
} from '../services/authService'
import { createOrSaveUserProfile, getUserProfile } from '../services/profileService'
import type { ProfileFormInput, UserProfile } from '../types/platform'
import { AuthContext } from './useAuth'

function getSafePhotoUrl(raw: string | null): string {
  if (!raw) return ''
  return raw.startsWith('https://') && raw.length <= 500 ? raw : ''
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured)

  useEffect(() => {
    if (!isFirebaseConfigured) return

    const unsubscribe = subscribeToAuthState(async (nextUser) => {
      setUser(nextUser)
      if (!nextUser) {
        setProfile(null)
        setLoading(false)
        return
      }

      try {
        const fetched = await getUserProfile(nextUser.uid)
        setProfile(fetched)
      } catch {
        setProfile(null)
      } finally {
        setLoading(false)
      }
    })

    return unsubscribe
  }, [])

  const refreshProfile = useCallback(async () => {
    if (!user || !isFirebaseConfigured) return
    const fetched = await getUserProfile(user.uid)
    setProfile(fetched)
  }, [user])

  const signIn = useCallback(async (email: string, password: string) => {
    await signInStudent(email, password)
  }, [])

  const signUp = useCallback(async (displayName: string, email: string, password: string) => {
    const newUser = await registerStudent(displayName, email, password)
    const starterProfile = await createOrSaveUserProfile(newUser.uid, {
      displayName: displayName.trim(),
      bio: '',
      teachSkills: [],
      learnSkills: [],
      experienceLevel: 'Beginner',
      learningFormat: 'Online',
      availability: '',
      photoUrl: '',
    })
    setProfile(starterProfile)
  }, [])

  const signInWithGoogle = useCallback(async () => {
    const googleUser = await signInWithGoogleStudent()
    const existing = await getUserProfile(googleUser.uid)
    if (existing) {
      setProfile(existing)
      return
    }

    const fallbackName = (googleUser.displayName ?? 'Student').trim()
    const safeName = fallbackName.length >= 2 ? fallbackName.slice(0, 80) : 'Student'

    const starterProfile = await createOrSaveUserProfile(googleUser.uid, {
      displayName: safeName,
      bio: '',
      teachSkills: [],
      learnSkills: [],
      experienceLevel: 'Beginner',
      learningFormat: 'Online',
      availability: '',
      photoUrl: getSafePhotoUrl(googleUser.photoURL),
    })
    setProfile(starterProfile)
  }, [])

  const sendPasswordReset = useCallback(async (email: string) => {
    await sendStudentPasswordReset(email)
  }, [])

  const signOut = useCallback(async () => {
    await signOutStudent()
    setProfile(null)
  }, [])

  const saveProfile = useCallback(
    async (input: ProfileFormInput) => {
      if (!user) throw new Error('Please sign in to save your profile.')
      const updated = await createOrSaveUserProfile(user.uid, input)
      setProfile(updated)
      return updated
    },
    [user],
  )

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        isConfigured: isFirebaseConfigured,
        refreshProfile,
        signIn,
        signUp,
        signInWithGoogle,
        sendPasswordReset,
        signOut,
        saveProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
