'use client';

import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { getDb } from '@/lib/firebase/client';
import { useAuth } from '@/components/providers/AuthProvider';

// Analytics consent (UK PECR). The anonymous session itself is functional and needs no consent;
// Google Analytics and visit logging run only after Accept. The choice lives in localStorage and
// in users/{uid}.consent, which the server checks before logging a visit.

export type Consent = 'granted' | 'denied';

interface ConsentContextType {
  /** null until the visitor chooses (or before localStorage has been read). */
  consent: Consent | null;
  /** False until localStorage has been read, so the banner does not flash. */
  loaded: boolean;
  /** Consent is granted and recorded on the current user's doc: visits may be logged. */
  analyticsReady: boolean;
  choose: (consent: Consent) => void;
  /** Forgets the choice (after the visitor deleted their data); the banner shows again. */
  reset: () => void;
}

const ConsentContext = createContext<ConsentContextType | undefined>(undefined);

const CONSENT_KEY = 'analyticsConsent';
// Fired in this tab after a change; the browser's own storage event only reaches other tabs.
const CONSENT_EVENT = 'consent-change';

function readStored(): Consent | null {
  const value = localStorage.getItem(CONSENT_KEY);
  return value === 'granted' || value === 'denied' ? value : null;
}

function store(consent: Consent | null): void {
  if (consent) localStorage.setItem(CONSENT_KEY, consent);
  else localStorage.removeItem(CONSENT_KEY);
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  // undefined in the static HTML and the first client render, before localStorage is read.
  const stored = useSyncExternalStore(subscribe, readStored, () => undefined);
  const consent = stored ?? null;
  // `${uid}:${consent}` once that choice is on users/{uid}.
  const [recorded, setRecorded] = useState<string | null>(null);

  const uid = user?.uid ?? null;

  // Mirror the choice onto the current user's doc (a new anonymous session after sign-out, or a
  // switch to another account, gets it too). Writes only when the stored value differs.
  useEffect(() => {
    if (!uid || !consent) return;
    let cancelled = false;
    const ref = doc(getDb(), 'users', uid);
    getDoc(ref)
      .then(async (snap) => {
        if (snap.get('consent') !== consent) {
          await setDoc(ref, { consent, consentAt: serverTimestamp() }, { merge: true });
        }
        if (!cancelled) setRecorded(`${uid}:${consent}`);
      })
      .catch((err) => console.error('Saving the consent choice failed', err));
    return () => {
      cancelled = true;
    };
  }, [uid, consent]);

  const reset = useCallback(() => {
    store(null);
    setRecorded(null);
  }, []);

  return (
    <ConsentContext.Provider
      value={{
        consent,
        loaded: stored !== undefined,
        analyticsReady: consent === 'granted' && !!uid && recorded === `${uid}:granted`,
        choose: store,
        reset,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const context = useContext(ConsentContext);
  if (context === undefined) {
    throw new Error('useConsent must be used within a ConsentProvider');
  }
  return context;
}
