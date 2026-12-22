import { getAllPosts } from '@/lib/posts';
import PostsBrowser from '@/components/posts/PostsBrowser';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Posts",
  description: "Technical blog posts on AI, machine learning, speech recognition, and deep learning by Anand Mohan. Topics include attention mechanisms, transformers, ASR systems, and production ML.",
  openGraph: {
    title: "Posts - Anand Mohan",
    description: "Technical blog posts on AI, machine learning, speech recognition, and deep learning.",
    url: "https://anandmoghan.me/posts",
    siteName: "Anand Mohan",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Posts - Anand Mohan",
    description: "Technical blog posts on AI, machine learning, speech recognition, and deep learning.",
  },
  alternates: {
    canonical: "https://anandmoghan.me/posts"
  }
};

export default function PostsPage() {
  // Drafts are passed through and listed only with ?drafts=1 (see useShowDrafts)
  const allPosts = getAllPosts();

  return (
    <PostsBrowser posts={allPosts} />
  );
}
