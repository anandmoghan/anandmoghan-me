const DEFAULT_STORAGE_BUCKET = 'anandmoghan-me.appspot.com';

/** Name of the Firebase Storage bucket that holds the media. */
export function getStorageBucket(): string {
  return process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || DEFAULT_STORAGE_BUCKET;
}

/**
 * Public download URL of a file under public/ in the media bucket.
 * docs/a b.pdf -> https://firebasestorage.googleapis.com/v0/b/<bucket>/o/public%2Fdocs%2Fa%20b.pdf?alt=media
 */
export function getPublicMediaUrl(path: string): string {
  return `https://firebasestorage.googleapis.com/v0/b/${getStorageBucket()}/o/${encodeURIComponent(`public/${path}`)}?alt=media`;
}
