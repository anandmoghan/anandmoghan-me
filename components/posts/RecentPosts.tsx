'use client';

import Link from 'next/link';
import PostRow from './PostRow';
import { useShowDrafts } from './useShowDrafts';
import type { Post } from '@/lib/types';

interface RecentPostsProps {
  /** Every post, drafts included; drafts show only with ?drafts=1. */
  posts: Post[];
  count: number;
}

/** The home page's Writing section: the latest posts as the dated index. */
export default function RecentPosts({ posts, count }: RecentPostsProps) {
  const showDrafts = useShowDrafts();
  const visible = showDrafts ? posts : posts.filter(post => post.published);
  const recent = visible.slice(0, count);

  return (
    <section className="site-container writing" aria-labelledby="writing-heading">
      <div className="writing__head">
        <h2 id="writing-heading" className="lbl">
          Writing
        </h2>
        {visible.length > count && (
          <Link href={showDrafts ? '/posts?drafts=1' : '/posts'} className="text-link">
            All posts
          </Link>
        )}
      </div>
      {recent.length === 0 ? (
        <p className="empty">Posts are on the way.</p>
      ) : (
        <ol className="idx">
          {recent.map(post => (
            <PostRow key={post.slug} post={post} />
          ))}
        </ol>
      )}
    </section>
  );
}
