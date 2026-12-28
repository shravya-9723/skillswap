import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from 'firebase/auth'
import { auth, requireAuth } from '../lib/firebase'

const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({ prompt: 'select_account' })

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function mapAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : ''

  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.'
    case 'auth/invalid-email':
    case 'auth/missing-email':
      return 'Please enter a valid email address.'
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.'
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password. Please try again.'
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.'
    case 'auth/network-request-failed':
      return 'Network error. Please check your connection and try again.'
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before finishing. Try again in Chrome or Edge (not an embedded preview tab), and make sure popups/privacy shields are not closing it.'
    case 'auth/cancelled-popup-request':
      return 'A sign-in popup is already open or was interrupted. Close extra popups and try again.'
    case 'auth/popup-blocked':
      return 'Your browser blocked the Google sign-in popup. Please allow popups for localhost and try again.'
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized in Firebase Authentication settings yet.'
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using a different sign-in method.'
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled in your Firebase project.'
    default:
      return error instanceof Error ? error.message : 'Authentication failed. Please try again.'
  }
}

export function subscribeToAuthState(
  callback: (user: User | null) => void,
): () => void {
  if (!auth) {
    callback(null)
    return () => {}
  }

  return onAuthStateChanged(auth, callback)
}

export async function registerStudent(
  displayName: string,
  email: string,
  password: string,
): Promise<User> {
  const instance = requireAuth()
  const trimmedName = displayName.trim()
  const credential = await createUserWithEmailAndPassword(instance, email.trim(), password)
  if (trimmedName) {
    await updateProfile(credential.user, { displayName: trimmedName })
  }
  return credential.user
}

export async function signInStudent(email: string, password: string): Promise<User> {
  const instance = requireAuth()
  const credential = await signInWithEmailAndPassword(instance, email.trim(), password)
  return credential.user
}

export async function signInWithGoogleStudent(): Promise<User> {
  const instance = requireAuth()
  const credential = await signInWithPopup(instance, googleProvider)
  return credential.user
}

export async function sendStudentPasswordReset(email: string): Promise<void> {
  const instance = requireAuth()
  await sendPasswordResetEmail(instance, email.trim())
}

export async function signOutStudent(): Promise<void> {
  const instance = requireAuth()
  await firebaseSignOut(instance)
}
