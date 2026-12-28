import { useEffect, useId, useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, KeyRound, Loader2, LogIn, UserPlus, X } from 'lucide-react'
import { useAuth } from '../../context/useAuth'
import { isValidEmail, mapAuthError } from '../../services/authService'

type AuthMode = 'login' | 'register' | 'reset'

interface AuthDialogProps {
  open: boolean
  initialMode?: 'login' | 'register'
  onClose: () => void
  onAuthenticated?: () => void
}

export function AuthDialog({
  open,
  initialMode = 'login',
  onClose,
  onAuthenticated,
}: AuthDialogProps) {
  const { isConfigured, signIn, signUp, signInWithGoogle, sendPasswordReset } = useAuth()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  const [mode, setMode] = useState<AuthMode>(initialMode)
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [googleSubmitting, setGoogleSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const busy = submitting || googleSubmitting

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      setError(null)
      setNotice(null)
      onClose()
    }
    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [onClose])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) dialog.close()
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode)
    setError(null)
    setNotice(null)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isConfigured) {
      setError('Firebase is not configured yet. Add your VITE_FIREBASE_* keys to .env first.')
      return
    }

    setError(null)
    setNotice(null)

    if (mode === 'register' && displayName.trim().length < 2) {
      setError('Please enter a display name with at least 2 characters.')
      return
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (mode !== 'reset' && password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }

    setSubmitting(true)
    try {
      if (mode === 'reset') {
        await sendPasswordReset(email)
        setNotice(
          `Password reset email sent to ${email.trim()}. Check your inbox (and spam folder).`,
        )
        return
      }

      if (mode === 'register') {
        await signUp(displayName, email, password)
      } else {
        await signIn(email, password)
      }

      setDisplayName('')
      setEmail('')
      setPassword('')
      dialogRef.current?.close()
      onAuthenticated?.()
    } catch (err) {
      setError(mapAuthError(err))
    } finally {
      setSubmitting(false)
    }
  }

  const handleGoogleSignIn = async () => {
    if (!isConfigured) {
      setError('Firebase is not configured yet. Add your VITE_FIREBASE_* keys to .env first.')
      return
    }

    setError(null)
    setNotice(null)
    setGoogleSubmitting(true)
    try {
      await signInWithGoogle()
      dialogRef.current?.close()
      onAuthenticated?.()
    } catch (err) {
      setError(mapAuthError(err))
    } finally {
      setGoogleSubmitting(false)
    }
  }

  const heading =
    mode === 'login'
      ? 'Sign in to SkillSwap'
      : mode === 'register'
        ? 'Create a student account'
        : 'Reset your password'

  const subtitle =
    mode === 'login'
      ? 'Manage your profile, listings, matches, and learning goals.'
      : mode === 'register'
        ? 'Build a skill profile and exchange knowledge with peers.'
        : 'Enter your account email and we will send a reset link.'

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      className="skill-dialog rounded-3xl"
    >
      <div className="glass-panel-strong relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 id={titleId} className="font-display text-2xl font-bold text-white">
              {heading}
            </h1>
            <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close authentication dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-slate-300 transition-colors hover:bg-white/12 hover:text-white"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* Mode toggle */}
        {mode !== 'reset' ? (
          <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-full border border-white/[0.08] bg-[#07090f]/75 p-1">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`rounded-full py-2 text-xs font-semibold transition-colors ${
                mode === 'login'
                  ? 'bg-violet-600/85 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`rounded-full py-2 text-xs font-semibold transition-colors ${
                mode === 'register'
                  ? 'bg-violet-600/85 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Register
            </button>
          </div>
        ) : null}

        {!isConfigured ? (
          <div className="mt-5 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
            Firebase Authentication is not configured in this build. Copy{' '}
            <code className="rounded bg-white/10 px-1 py-0.5 text-white">.env.example</code> to{' '}
            <code className="rounded bg-white/10 px-1 py-0.5 text-white">.env</code> and add your
            Firebase project credentials to enable sign-in, Google auth, and registration.
          </div>
        ) : null}

        {/* Google Sign-In button */}
        {mode !== 'reset' ? (
          <div className="mt-5 space-y-4">
            <button
              type="button"
              onClick={() => void handleGoogleSignIn()}
              disabled={!isConfigured || busy}
              className="flex w-full items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.1] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {googleSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.9-5.4 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12S6.8 21.5 12 21.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"
                  />
                </svg>
              )}
              <span>{googleSubmitting ? 'Connecting with Google...' : 'Continue with Google'}</span>
            </button>

            <div className="flex items-center gap-3 text-[11px] uppercase tracking-wider text-slate-500">
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
              <span>or use email</span>
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            </div>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
          {mode === 'register' ? (
            <div>
              <label
                htmlFor="auth-display-name"
                className="mb-1.5 block text-xs font-medium text-slate-200"
              >
                Display name
              </label>
              <input
                id="auth-display-name"
                type="text"
                autoComplete="name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                disabled={!isConfigured || busy}
                placeholder="e.g., Priya Menon"
                className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 disabled:opacity-50"
              />
            </div>
          ) : null}

          <div>
            <label
              htmlFor="auth-email"
              className="mb-1.5 block text-xs font-medium text-slate-200"
            >
              Email address
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!isConfigured || busy}
              placeholder="student@example.com"
              className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 disabled:opacity-50"
            />
          </div>

          {mode !== 'reset' ? (
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-medium text-slate-200"
                >
                  Password
                </label>
                {mode === 'login' ? (
                  <button
                    type="button"
                    disabled={!isConfigured || busy}
                    onClick={() => switchMode('reset')}
                    className="text-xs font-medium text-violet-300 transition-colors hover:text-white disabled:opacity-50"
                  >
                    Forgot password?
                  </button>
                ) : null}
              </div>
              <input
                id="auth-password"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={!isConfigured || busy}
                placeholder="Minimum 6 characters"
                className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 disabled:opacity-50"
              />
            </div>
          ) : null}

          {error ? (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-rose-400/25 bg-rose-500/10 px-3 py-2 text-xs text-rose-200"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </p>
          ) : null}

          {notice ? (
            <p
              role="status"
              className="flex items-start gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{notice}</span>
            </p>
          ) : null}

          <button
            type="submit"
            disabled={!isConfigured || busy}
            className="btn-primary w-full py-3 text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : mode === 'login' ? (
              <LogIn className="h-4 w-4" aria-hidden="true" />
            ) : mode === 'register' ? (
              <UserPlus className="h-4 w-4" aria-hidden="true" />
            ) : (
              <KeyRound className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {mode === 'login'
                ? submitting
                  ? 'Signing in...'
                  : 'Sign In'
                : mode === 'register'
                  ? submitting
                    ? 'Creating account...'
                    : 'Create Account'
                  : submitting
                    ? 'Sending reset link...'
                    : 'Send Reset Email'}
            </span>
          </button>

          {mode === 'reset' ? (
            <button
              type="button"
              onClick={() => switchMode('login')}
              className="w-full py-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white"
            >
              Back to Sign In
            </button>
          ) : null}
        </form>
      </div>
    </dialog>
  )
}
