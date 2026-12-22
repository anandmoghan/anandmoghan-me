'use client';

import { useState, useMemo, useEffect } from 'react';
import type { Tag, Post } from '@/lib/types';

interface TagFilterProps {
  posts: Post[];
  onFilteredPostsChange: (posts: Post[]) => void;
  className?: string;
}

export default function TagFilter({ posts, onFilteredPostsChange, className = '' }: TagFilterProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Filter posts based on selected tags
  const filteredPosts = useMemo(() => {
    if (selectedTags.length === 0) {
      return posts;
    }

    return posts.filter(post =>
      selectedTags.every(tagId =>
        post.tags.some(tag => tag.id === tagId)
      )
    );
  }, [posts, selectedTags]);

  // Get available tags and their counts based on current filter
  const { availableTags, availableTagCounts } = useMemo(() => {
    const tagMap = new Map<string, Tag>();
    const counts: Record<string, number> = {};

    // For each tag, calculate how many posts would remain if we added this tag to the filter
    posts.forEach(post => {
      post.tags.forEach(tag => {
        if (!tagMap.has(tag.id)) {
          tagMap.set(tag.id, tag);
        }
      });
    });

    // Calculate counts for each tag based on what would be available
    Array.from(tagMap.values()).forEach(tag => {
      if (selectedTags.includes(tag.id)) {
        // If tag is already selected, count current filtered posts
        counts[tag.id] = filteredPosts.filter(post => 
          post.tags.some(postTag => postTag.id === tag.id)
        ).length;
      } else {
        // If tag is not selected, count posts that would remain if we added this tag
        const wouldRemain = posts.filter(post =>
          // Post must have all currently selected tags AND this new tag
          selectedTags.every(selectedTagId =>
            post.tags.some(postTag => postTag.id === selectedTagId)
          ) && post.tags.some(postTag => postTag.id === tag.id)
        ).length;
        counts[tag.id] = wouldRemain;
      }
    });

    // Only include tags that have posts available (count > 0)
    const availableTagsArray = Array.from(tagMap.values()).filter(tag => counts[tag.id] > 0);

    // Sort tags: selected tags first, then by count (most used first), then by name
    const sortedTags = availableTagsArray.sort((a, b) => {
      const aSelected = selectedTags.includes(a.id);
      const bSelected = selectedTags.includes(b.id);
      
      // Selected tags come first
      if (aSelected && !bSelected) return -1;
      if (!aSelected && bSelected) return 1;
      
      // Then sort by count (descending) and name (ascending)
      const countDiff = counts[b.id] - counts[a.id];
      return countDiff !== 0 ? countDiff : a.name.localeCompare(b.name);
    });

    return {
      availableTags: sortedTags,
      availableTagCounts: counts
    };
  }, [posts, selectedTags, filteredPosts]);

  // Update parent component when filtered posts change
  useEffect(() => {
    onFilteredPostsChange(filteredPosts);
  }, [filteredPosts, onFilteredPostsChange]);

  const handleTagClick = (tagId: string) => {
    setSelectedTags(prev => {
      if (prev.includes(tagId)) {
        // Remove tag if already selected
        return prev.filter(id => id !== tagId);
      } else {
        // Add tag if not selected
        return [...prev, tagId];
      }
    });
  };

  const clearAllTags = () => {
    setSelectedTags([]);
  };

  const hasSelectedTags = selectedTags.length > 0;

  if (availableTags.length === 0) {
    return null;
  }

  return (
    <div className={`tag-filter ${className}`.trim()} role="group" aria-label="Filter posts by tag">
      <div className="tag-filter__head">
        <span className="lbl">Filter</span>
        {hasSelectedTags && (
          <button type="button" onClick={clearAllTags} className="text-link">
            Clear
          </button>
        )}
      </div>

      <div className="tag-filter__list">
        {availableTags.map(tag => {
          const isSelected = selectedTags.includes(tag.id);
          const count = availableTagCounts[tag.id] || 0;

          return (
            <button
              key={tag.id}
              type="button"
              onClick={() => handleTagClick(tag.id)}
              className="chip"
              aria-pressed={isSelected}
              title={tag.description}
            >
              {tag.name}
              <span className="chip__count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Reserved line so choosing a tag never moves the list below it. */}
      <p className="tag-filter__status" aria-live="polite">
        {hasSelectedTags ? `Showing ${filteredPosts.length} of ${posts.length} posts` : '\u00a0'}
      </p>
    </div>
  );
}
