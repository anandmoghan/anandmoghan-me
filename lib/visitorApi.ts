import type { User } from 'firebase/auth';

import { FUNCTIONS_BASE } from '@/lib/firebase/client';

// Signed calls to the same-origin /api routes (firebase.json rewrites them to a Cloud Function).

async function post(user: User, path: string, body: unknown): Promise<Response> {
  const res = await fetch(`${FUNCTIONS_BASE}${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await user.getIdToken()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    keepalive: true,
  });
  if (!res.ok) throw new Error(`${path} failed: ${res.status} ${await res.text()}`);
  return res;
}

/** Asks the server to refresh the account's role claims. True when they changed. */
export async function refreshClaims(user: User): Promise<boolean> {
  const res = await post(user, '/account/refresh-claims', {});
  return ((await res.json()) as { changed: boolean }).changed;
}

/** Moves an anonymous session's data to `user` and deletes the anonymous user. */
export async function mergeAnonymous(user: User, anonIdToken: string): Promise<void> {
  await post(user, '/account/merge', { anonIdToken });
}

export interface VisitBody {
  path: string;
  referrer: string | null;
  sessionId: string;
}

/** Logs one page view. The server ignores it unless users/{uid}.consent is 'granted'. */
export async function logVisit(user: User, visit: VisitBody): Promise<void> {
  await post(user, '/visit', visit);
}

/** Deletes the caller's visits, comments, reading history, users doc and auth account. */
export async function deleteMyData(user: User): Promise<{ visits: number; comments: number; reads: number }> {
  const res = await post(user, '/account/delete', {});
  return (await res.json()) as { visits: number; comments: number; reads: number };
}
