import Link from 'next/link';
import type { Post } from '@/lib/types';
import { InlineTagList } from './TagList';

/** 2026·10·13: the dated mono index format. UTC, because publishedAt is a plain date. */
export function formatPostDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}·${m}·${d}`;
}

interface PostRowProps {
  post: Post;
}

/** One row of the dated index: date column, serif title, one-line excerpt, small-caps tags. The whole row is the link. */
export default function PostRow({ post }: PostRowProps) {
  return (
    <li className="idx-row">
      <time dateTime={post.publishedAt.toISOString().slice(0, 10)}>{formatPostDate(post.publishedAt)}</time>
      <div>
        <h3>
          <Link href={`/posts/${post.slug}`} className="idx-link">
            {post.title}
          </Link>
        </h3>
        <p className="ex">{post.excerpt}</p>
        <InlineTagList tags={post.tags} extra={[...(post.published ? [] : ['Draft']), `${post.readingTime} min`]} />
      </div>
    </li>
  );
}
