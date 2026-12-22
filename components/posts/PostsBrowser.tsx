'use client';

import { useState, useMemo } from 'react';
import PostRow from './PostRow';
import TagFilter from './TagFilter';
import Pagination from './Pagination';
import { ContinueReading } from '@/components/reading/ContinueReading';
import { useShowDrafts } from './useShowDrafts';
import type { Post } from '@/lib/types';

interface PostsBrowserProps {
  /** Every post, drafts included; drafts show only with ?drafts=1. */
  posts: Post[];
}

const POSTS_PER_PAGE = 20;

export default function PostsBrowser({ posts }: PostsBrowserProps) {
  const showDrafts = useShowDrafts();
  const visible = useMemo(() => (showDrafts ? posts : posts.filter(post => post.published)), [posts, showDrafts]);
  return <PostsList key={showDrafts ? 'drafts' : 'published'} posts={visible} />;
}

function PostsList({ posts }: PostsBrowserProps) {
  const [filteredPosts, setFilteredPosts] = useState<Post[]>(posts);
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 when filtered posts change
  const handleFilteredPostsChange = (newFilteredPosts: Post[]) => {
    setFilteredPosts(newFilteredPosts);
    setCurrentPage(1);
  };

  const { paginatedPosts, totalPages } = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return {
      paginatedPosts: filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE),
      totalPages: Math.ceil(filteredPosts.length / POSTS_PER_PAGE),
    };
  }, [filteredPosts, currentPage]);

  return (
    <div className="blog">
      <header className="site-container page-head">
        <h1 className="page-head__title">Posts</h1>
        <p className="page-head__dek">Long notes on speech, language models and the machinery under them.</p>
      </header>

      <div className="site-container">
        <ContinueReading />
      </div>

      <div className="site-container">
        {posts.length > 0 && (
          <TagFilter posts={posts} onFilteredPostsChange={handleFilteredPostsChange} />
        )}

        {posts.length === 0 ? (
          <p className="empty">Posts are on the way.</p>
        ) : filteredPosts.length === 0 ? (
          <p className="empty">No posts carry all the selected tags. Clear a tag to see more.</p>
        ) : (
          <>
            <ol className="idx">
              {paginatedPosts.map(post => (
                <PostRow key={post.slug} post={post} />
              ))}
            </ol>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </>
        )}
      </div>
    </div>
  );
}
