import { getAllPosts, getPostBySlug, getPublishedPosts } from '@/lib/posts';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import 'katex/dist/katex.min.css';
import 'highlight.js/styles/github.css';
import CodeCopyButtons from '@/components/posts/CodeCopyButtons';
import TableOfContents from '@/components/posts/TableOfContents';
import { PostViews } from '@/components/posts/PostViews';
import PrintButton from '@/components/posts/PrintButton';
import { formatPostDate } from '@/components/posts/PostRow';
import { InlineTagList } from '@/components/posts/TagList';
import { PostComments } from '@/components/comments/PostComments';
import { ReadingTracker } from '@/components/reading/ReadingTracker';
import { ReadNext, type ReadNextPost } from '@/components/reading/ReadNext';
import type { Metadata } from 'next';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  // Drafts get a page too (noindex), so they can be reviewed by URL.
  const posts = getAllPosts();
  return posts.map(post => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found"
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://anandmoghan.me';
  const postUrl = `${baseUrl}/posts/${slug}`;

  // Add noindex for unpublished posts
  const robotsConfig = post.published 
    ? undefined 
    : { index: false, follow: false };

  return {
    title: post.title,
    description: post.excerpt,
    robots: robotsConfig,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: postUrl,
      siteName: "Anand Mohan",
      locale: "en_US",
      type: "article",
      publishedTime: post.publishedAt.toISOString(),
      authors: ["Anand Mohan"],
      tags: post.tags.map(tag => tag.name),
      images: [
        {
          url: `${baseUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: "Anand Mohan - Applied Scientist at Amazon AGI",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      creator: "@anandmoghan",
      images: [`${baseUrl}/og-image.png`],
    },
    alternates: {
      canonical: postUrl
    }
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Small static list for Read next; the client ranks it against the visitor's history.
  const readNextPosts: ReadNextPost[] = getPublishedPosts()
    .filter(other => other.slug !== post.slug)
    .map(other => ({
      slug: other.slug,
      title: other.title,
      excerpt: other.excerpt,
      publishedAt: other.publishedAt.toISOString(),
      tags: other.tags.map(tag => ({ id: tag.id, name: tag.name })),
    }));

  return (
    <div className="blog">
      <article className="site-container">
        <nav className="post-top print:hidden" aria-label="Post">
          <Link href="/posts" className="text-link">
            ← All posts
          </Link>
          <PrintButton />
        </nav>

        <header className="post-head">
          <p className="post-head__meta">
            <time dateTime={post.publishedAt.toISOString().slice(0, 10)}>{formatPostDate(post.publishedAt)}</time>
            <span>{post.readingTime} min</span>
            <span>{post.wordCount.toLocaleString('en-GB')} words</span>
            {post.published && <PostViews slug={post.slug} />}
          </p>
          <h1 className="post-head__title">{post.title}</h1>
          <p className="post-head__dek">{post.excerpt}</p>
          <InlineTagList tags={post.tags} extra={post.published ? [] : ['Draft']} />
        </header>

        <div className="post-layout">
          <TableOfContents headings={post.headings} />

          <div className="post-main">
            <div id="post-body" className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
            <CodeCopyButtons containerId="post-body" />
            {post.published && (
              <>
                <ReadingTracker slug={post.slug} title={post.title} container="#post-body" />
                <ReadNext currentTagIds={post.tags.map(tag => tag.id)} posts={readNextPosts} />
                <PostComments slug={post.slug} />
              </>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
