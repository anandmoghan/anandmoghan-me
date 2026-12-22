'use client'

import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useRouter, useSearchParams } from 'next/navigation'
import { ButtonSpinner, Field, Spinner } from '@anandmoghan/global-design/react'
import { useAuth } from '@/components/providers/AuthProvider'
import { RESET_NEUTRAL_NOTICE, requestPasswordReset } from '@/lib/firebase/passwordReset'
import { safeReturnPath } from '@/lib/returnPath'
import { GoogleSignInButton } from './GoogleSignInButton'

// Reads ?return=, so the page must render this inside <Suspense>.
export function LoginForm() {
  const { user, isAnonymous, loading, signInExisting, upgradeWithEmail } = useAuth()
  const router = useRouter()
  const returnTo = safeReturnPath(useSearchParams().get('return'))

  const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  // The one way out of this page: any sign-in below, or arriving already signed in.
  const signedIn = !!user && !isAnonymous
  useEffect(() => {
    if (signedIn) router.replace(returnTo)
  }, [signedIn, router, returnTo])

  if (loading || signedIn) return <Spinner text="Loading" />

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      if (mode === 'signin') {
        await signInExisting(email, password)
      } else {
        if (!displayName.trim()) {
          setError('Display name is required.')
          return
        }
        await upgradeWithEmail(email, password, displayName.trim())
      }
    } catch (err: unknown) {
      const code = (err as { code?: string }).code
      if (code === 'auth/user-not-found' || code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
        setError('Invalid email or password.')
      } else if (code === 'auth/email-already-in-use') {
        setError('An account with this email already exists.')
      } else if (code === 'auth/weak-password') {
        setError('Password must be at least 6 characters.')
      } else {
        setError('Something went wrong. Please try again.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setNotice(null)
    setSubmitting(true)
    const problem = await requestPasswordReset(email.trim(), returnTo)
    setSubmitting(false)
    if (problem) setError(problem)
    else setNotice(RESET_NEUTRAL_NOTICE)
  }

  // The clicked button goes away with its mode, so focus moves to the new heading.
  const switchMode = (next: 'signin' | 'signup' | 'reset') => {
    flushSync(() => {
      setMode(next)
      setError(null)
      setNotice(null)
    })
    heading.current?.focus()
  }

  const submitLabel = mode === 'signin' ? 'Sign in' : mode === 'signup' ? 'Create account' : 'Reset password'
  const busyLabel = mode === 'signin' ? 'Signing in...' : mode === 'signup' ? 'Creating account...' : 'Sending...'

  return (
    <div className="site-container app-page flex-1">
      <div className="w-full max-w-sm">
        <div className="mb-5">
          <h1 ref={heading} tabIndex={-1} className="app-title">{submitLabel}</h1>
          <p className="app-sub">
            Sign in or create an account.
          </p>
        </div>

        <div className="border-t border-[var(--rule-strong)] pt-5">
          {mode === 'reset' ? (
            <div className="space-y-4">
              <p className="text-sm text-muted">Enter your email and we will send you a link to choose a new password.</p>
              <form onSubmit={handleReset} className="space-y-3">
                <Field
                  type="email"
                  placeholder="Email"
                  aria-label="Email"
                  autoComplete="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                {notice && <p className="text-sm" role="status">{notice}</p>}
                {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="btn btn--primary w-full"
                >
                  {submitting ? <><ButtonSpinner />{busyLabel}</> : 'Send reset link'}
                </button>
              </form>
              <p className="text-center text-sm text-muted">
                <button type="button" onClick={() => switchMode('signin')} className="font-semibold text-accent-ink underline underline-offset-2">
                  Back to sign in
                </button>
              </p>
            </div>
          ) : (
          <div className="space-y-4">
            <GoogleSignInButton />

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-[var(--rule)]" />
              <span className="text-xs text-muted">or</span>
              <div className="h-px flex-1 bg-[var(--rule)]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {mode === 'signup' && (
                <Field
                  type="text"
                  placeholder="Display name"
                  aria-label="Display name"
                  autoComplete="name"
                  value={displayName}
                  onChange={e => setDisplayName(e.target.value)}
                  required
                />
              )}
              <Field
                type="email"
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <Field
                type="password"
                placeholder="Password"
                aria-label="Password"
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                minLength={6}
              />
              {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="btn btn--primary w-full"
              >
                {submitting ? <><ButtonSpinner />{busyLabel}</> : submitLabel}
              </button>
              {mode === 'signin' ? (
                <div className="flex items-center justify-between text-sm">
                  <button type="button" onClick={() => switchMode('reset')} className="font-semibold text-accent-ink underline underline-offset-2">
                    Forgot password?
                  </button>
                  <button type="button" onClick={() => switchMode('signup')} className="font-semibold text-accent-ink underline underline-offset-2">
                    Sign up
                  </button>
                </div>
              ) : (
                <p className="text-center text-sm text-muted">
                  Already have an account?{' '}
                  <button type="button" onClick={() => switchMode('signin')} className="font-semibold text-accent-ink underline underline-offset-2">
                    Sign in
                  </button>
                </p>
              )}
            </form>
          </div>
          )}
        </div>

      </div>
    </div>
  )
}
