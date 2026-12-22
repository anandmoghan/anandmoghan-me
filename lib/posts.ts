import 'server-only';
import fs from 'fs';
import path from 'path';
import { listSections, renderSections } from './html';
import type { Post, PostMeta, PostWithContent, Tag } from './types';

const POST_CONTENT_DIR = path.join(process.cwd(), 'content/posts');
const WORDS_PER_MINUTE = 200;

// Every tag a post may use. Add a tag here before naming it in a post.json.
const TAGS: Tag[] = [
  { id: 'machine-learning', name: 'Machine Learning', description: 'Machine learning algorithms and techniques' },
  { id: 'deep-learning', name: 'Deep Learning', description: 'Neural networks and deep learning architectures' },
  { id: 'reinforcement-learning', name: 'Reinforcement Learning', description: 'Reinforcement learning and alignment techniques' },
  { id: 'speech', name: 'Speech', description: 'Speech recognition, synthesis and spoken language models' },
  { id: 'nlp', name: 'NLP', description: 'Natural language processing and text models' },
  { id: 'system-design', name: 'System Design', description: 'ML system architecture and design' },
  { id: 'autonomous-driving', name: 'Autonomous Driving', description: 'Self-driving cars and autonomous vehicle technology' },
  { id: 'python', name: 'Python', description: 'Python programming, libraries, and tools' },
  { id: 'technology', name: 'Technology', description: 'Technology trends and practical setups' },
  { id: 'personal', name: 'Personal', description: 'Personal thoughts and experiences' },
];

function readMeta(slug: string): PostMeta {
  const file = path.join(POST_CONTENT_DIR, slug, 'post.json');
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8')) as PostMeta;
  } catch (error) {
    throw new Error(`invalid ${path.relative(process.cwd(), file)}: ${(error as Error).message}`);
  }
}

function resolveTag(id: string, slug: string): Tag {
  const tag = TAGS.find((t) => t.id === id);
  if (!tag) throw new Error(`content/posts/${slug}/post.json: unknown tag "${id}"; add it to TAGS in lib/posts.ts`);
  return tag;
}

// A post is a folder content/posts/<slug>/ with post.json and NN-name.html section fragments.
function listSlugs(): string[] {
  return fs
    .readdirSync(POST_CONTENT_DIR)
    .filter((name) => fs.existsSync(path.join(POST_CONTENT_DIR, name, 'post.json')));
}

function loadPost(slug: string): PostWithContent {
  const meta = readMeta(slug);
  const { html, headings, text } = renderSections(listSections(path.join(POST_CONTENT_DIR, slug)));
  const publishedAt = new Date(meta.publishedAt);
  const wordCount = text.trim().split(/\s+/).length;

  return {
    slug,
    title: meta.title,
    excerpt: meta.excerpt,
    publishedAt,
    updatedAt: meta.updatedAt ? new Date(meta.updatedAt) : publishedAt,
    tags: (meta.tags ?? []).map((id) => resolveTag(id, slug)),
    readingTime: Math.ceil(wordCount / WORDS_PER_MINUTE),
    wordCount,
    published: meta.published !== false,
    html,
    headings,
  };
}

/** Every post, newest first, drafts included. Lists hide drafts unless the URL has ?drafts=1 (useShowDrafts). */
export function getAllPosts(): Post[] {
  return listSlugs()
    .map((slug) => {
      const { html: _html, headings: _headings, ...post } = loadPost(slug);
      return post;
    })
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
}

export function getPublishedPosts(): Post[] {
  return getAllPosts().filter((post) => post.published);
}

export function getPostBySlug(slug: string): PostWithContent | null {
  return listSlugs().includes(slug) ? loadPost(slug) : null;
}
