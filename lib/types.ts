export interface Tag {
  id: string;
  name: string;
  description: string;
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: Date;
  updatedAt: Date;
  tags: Tag[];
  readingTime: number;
  wordCount: number;
  published: boolean;
}

export interface PostHeading {
  id: string;
  level: 2 | 3;
  text: string;
}

// A post with its rendered body, used by the post page only (lists get plain Post).
export interface PostWithContent extends Post {
  html: string;
  headings: PostHeading[];
}

// Shape of content/posts/<slug>/post.json.
export interface PostMeta {
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  tags?: string[];
  author?: string;
  published?: boolean; // Default true if not specified
}

export interface MediaAsset {
  filename: string;
  /** Object key below public/, e.g. images/attention/diagram.png. */
  path: string;
  publicUrl: string;
  size: number;
}
