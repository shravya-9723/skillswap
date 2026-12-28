import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAnalytics, isSupported as isAnalyticsSupported, type Analytics } from 'firebase/analytics'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() ?? '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() ?? '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() ?? '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() ?? '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() ?? '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() ?? '',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID?.trim() || undefined,
}

const REQUIRED_KEYS = [
  firebaseConfig.apiKey,
  firebaseConfig.authDomain,
  firebaseConfig.projectId,
  firebaseConfig.appId,
]

export const isFirebaseConfigured: boolean = REQUIRED_KEYS.every(
  (value) => value.length > 0 && !value.startsWith('your_'),
)

let firebaseApp: FirebaseApp | null = null
let auth: Auth | null = null
let db: Firestore | null = null
let analyticsPromise: Promise<Analytics | null> | null = null

if (isFirebaseConfigured) {
  firebaseApp = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig)
  auth = getAuth(firebaseApp)
  db = getFirestore(firebaseApp)

  // Safely initialize Firebase Analytics only in supported browser contexts
  if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
    analyticsPromise = isAnalyticsSupported()
      .then((supported) => (supported && firebaseApp ? getAnalytics(firebaseApp) : null))
      .catch(() => null)
  }
}

export { firebaseApp, auth, db, analyticsPromise }

export function requireAuth(): Auth {
  if (!auth) {
    throw new Error(
      'Firebase Authentication is not configured yet. Add your VITE_FIREBASE_* values to .env and restart the dev server.',
    )
  }
  return auth
}

export function requireDb(): Firestore {
  if (!db) {
    throw new Error(
      'Cloud Firestore is not configured yet. Add your VITE_FIREBASE_* values to .env and restart the dev server.',
    )
  }
  return db
}
