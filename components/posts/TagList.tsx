import type { Tag } from '@/lib/types';

interface InlineTagListProps {
  tags: Tag[];
  /** Extra small-caps labels after the tags (reading time, Draft). */
  extra?: string[];
  className?: string;
}

// Tags as plain small caps separated by a middle dot. No pills, no per-tag colour.
export function InlineTagList({ tags, extra = [], className = '' }: InlineTagListProps) {
  if (tags.length === 0 && extra.length === 0) {
    return null;
  }

  return (
    <div className={`tags ${className}`.trim()}>
      {tags.map(tag => (
        <span key={tag.id} className="tag" title={tag.description}>
          {tag.name}
        </span>
      ))}
      {extra.map(label => (
        <span key={label} className="tag">
          {label}
        </span>
      ))}
    </div>
  );
}
