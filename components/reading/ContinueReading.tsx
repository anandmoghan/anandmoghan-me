'use client';

import Link from 'next/link';
import { FINISHED, isPostRead, readHref } from '@/lib/reads';
import { useReadingHistory } from './useReadingHistory';

const MAX_ITEMS = 3;

/**
 * Up to three unfinished reads, each linking to the heading the visitor stopped at. Renders
 * nothing without consent, while loading, or when there is nothing to continue.
 */
export function ContinueReading() {
  const { reads, loading } = useReadingHistory();
  const unfinished = reads
    .filter((entry) => entry.progress < FINISHED)
    .filter((entry) => isPostRead(entry.slug))
    .slice(0, MAX_ITEMS);
  if (loading || unfinished.length === 0) return null;

  return (
    <section className="continue" aria-label="Continue reading">
      <h2 className="lbl">Continue reading</h2>
      <ul className="continue__list">
        {unfinished.map((entry) => (
          <li key={entry.slug}>
            <Link href={readHref(entry)}>{entry.title}</Link>
            <span className="continue__pct">{Math.round(entry.progress * 100)}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
