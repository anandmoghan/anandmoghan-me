'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/components/providers/AuthProvider';
import { useConsent } from '@/components/providers/ConsentProvider';
import { logVisit } from '@/lib/visitorApi';
import { browserEnvironment, shouldLogVisit } from '@/lib/automation';

const SESSION_KEY = 'visitSessionId';
// When this browser last logged a visit. The function also drops visits under an hour apart, so
// this only saves the request.
const LOGGED_KEY = 'visitLoggedAt';
const INTERVAL_MS = 60 * 60_000;

// One id per browser tab session, to tell returning visitors apart.
function sessionId(): string {
  const existing = sessionStorage.getItem(SESSION_KEY);
  if (existing) return existing;
  const id = crypto.randomUUID();
  sessionStorage.setItem(SESSION_KEY, id);
  return id;
}

function dueForLog(): boolean {
  try {
    const at = Number(localStorage.getItem(LOGGED_KEY));
    if (at && Date.now() - at < INTERVAL_MS) return false;
    localStorage.setItem(LOGGED_KEY, String(Date.now()));
  } catch {
    // Storage blocked: the function's own hourly check still applies.
  }
  return true;
}

// Logs a page view at most once an hour (the first page, then the first route change after the
// hour) once analytics consent is recorded. The first view sends document.referrer; later ones
// send the previous in-site path.
export function VisitLogger() {
  const pathname = usePathname();
  const { user, isAdmin } = useAuth();
  const { analyticsReady } = useConsent();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!analyticsReady || !user || !pathname || pathname === lastPath.current) return;
    // Our own testing and the admin's browsing are not visits.
    if (!shouldLogVisit(browserEnvironment(), isAdmin)) return;
    const referrer = lastPath.current ?? (document.referrer || null);
    lastPath.current = pathname;
    if (!dueForLog()) return;
    logVisit(user, { path: pathname, referrer, sessionId: sessionId() }).catch((err) =>
      console.warn('Visit not logged', err),
    );
  }, [analyticsReady, user, isAdmin, pathname]);

  return null;
}
