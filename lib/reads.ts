// Reading history: users/{uid}/reads/{slug}. Written only while consent is 'granted'.

export const FINISHED = 0.9;

export interface ReadEntry {
  slug: string;
  title: string;
  progress: number;
  lastHeadingId: string;
  lastReadAt: Date;
}

/** Entries with a `prefix:` were written by another site on the same account and have no page here. */
export function isPostRead(slug: string): boolean {
  return !slug.includes(':');
}

/** Where a read resumes: the post, plus the heading it stopped at. */
export function readHref(entry: Pick<ReadEntry, 'slug' | 'lastHeadingId'>): string {
  const hash = entry.lastHeadingId ? `#${entry.lastHeadingId}` : '';
  return `/posts/${entry.slug}${hash}`;
}
