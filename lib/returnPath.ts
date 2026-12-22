const BASE = 'https://site.invalid';

/** The page to open after sign-in: a path on this site, or '/' for anything that would leave it. */
export function safeReturnPath(raw: string | null): string {
  if (!raw?.startsWith('/') || !URL.canParse(raw, BASE)) return '/';
  const url = new URL(raw, BASE);
  if (url.origin !== BASE || url.pathname.startsWith('//')) return '/';
  return `${url.pathname}${url.search}${url.hash}`;
}
