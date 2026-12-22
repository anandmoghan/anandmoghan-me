'use client';

import Link from 'next/link';
import { useConsent } from '@/components/providers/ConsentProvider';
import { useReadingHistory } from './useReadingHistory';

const MAX_ITEMS = 3;

/** Static-build metadata of a published post, passed from the server component. */
export interface ReadNextPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  tags: { id: string; name: string }[];
}

interface ReadNextProps {
  currentTagIds: string[];
  /** Every other published post. */
  posts: ReadNextPost[];
}

function byRecency(a: ReadNextPost, b: ReadNextPost): number {
  return b.publishedAt.localeCompare(a.publishedAt);
}

/**
 * Up to three suggestions at the end of a post. With consent: posts the visitor has not opened,
 * ranked by tags shared with this post, then recency. Without: the most recent posts, and the
 * history is never read.
 */
export function ReadNext({ currentTagIds, posts }: ReadNextProps) {
  const { consent, loaded } = useConsent();
  const { reads, loading } = useReadingHistory();
  if (!loaded || loading) return null;

  let picks: ReadNextPost[];
  if (consent === 'granted') {
    const seen = new Set(reads.map((entry) => entry.slug));
    const shared = (post: ReadNextPost) => post.tags.filter((tag) => currentTagIds.includes(tag.id)).length;
    picks = posts
      .filter((post) => !seen.has(post.slug))
      .sort((a, b) => shared(b) - shared(a) || byRecency(a, b));
  } else {
    picks = [...posts].sort(byRecency);
  }
  picks = picks.slice(0, MAX_ITEMS);
  if (picks.length === 0) return null;

  return (
    <section className="read-next" aria-label="Read next">
      <h2 className="lbl">Read next</h2>
      <ol className="idx">
        {picks.map((post) => (
          <li key={post.slug} className="idx-row">
            <time dateTime={post.publishedAt.slice(0, 10)}>{post.publishedAt.slice(0, 10).replace(/-/g, '\u00b7')}</time>
            <div>
              <h3>
                <Link href={`/posts/${post.slug}`} className="idx-link">
                  {post.title}
                </Link>
              </h3>
              <p className="ex">{post.excerpt}</p>
              <div className="tags">
                {post.tags.map((tag) => (
                  <span key={tag.id} className="tag">
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
