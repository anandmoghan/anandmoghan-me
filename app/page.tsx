import { getAllPosts } from '@/lib/posts';
import RecentPosts from '@/components/posts/RecentPosts';
import TerminalAnimation from '@/components/home/TerminalAnimation';
import { ContinueReading } from '@/components/reading/ContinueReading';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  // The layout's title template does not apply to a page in its own segment.
  title: { absolute: 'Home | Anand Mohan' },
  description: 'Anand Mohan is an Applied Scientist at Amazon AGI specializing in Speech-to-Speech LLMs, post-training speech LLMs, incremental learning, and multilingual speech recognition. M.Tech from IISc Bangalore, B.Tech from NIT Calicut. Based in United Kingdom with expertise in AI research and machine learning.',
  keywords: 'Anand Mohan, Anand Mohan Amazon, Anand Mohan AI, Anand Mohan IISc, Anand Mohan NITC, Anand Mohan UK, Amazon AGI, Applied Scientist, AI Scientist, Speech Recognition, Machine Learning, Speech-to-Speech LLM, ASR Systems, Federated Learning, AI Research, Indian Institute of Science, NIT Calicut',
  openGraph: {
    title: 'Anand Mohan - Applied Scientist at Amazon AGI',
    description: 'Applied Scientist specializing in Speech-to-Speech LLMs and AI research at Amazon AGI. IISc & NIT Calicut alumnus based in UK.',
    type: 'website',
    url: SITE_URL,
    siteName: 'Anand Mohan',
  },
  alternates: {
    canonical: SITE_URL
  }
};

const RECENT_COUNT = 3;

export default function Home() {
  const allPosts = getAllPosts();

  return (
    <div className="blog">
      <section className="site-container hero">
        <h1 className="hero__line">
          <span className="sr-only">Anand Mohan, Applied Scientist at Amazon AGI. </span>
          I work on speech-to-speech language models, and write long notes on <em>how they actually work</em>.
        </h1>
        <TerminalAnimation />
        <noscript>
          <p className="hero__static">
            Applied Scientist at Amazon AGI, working on speech-to-speech LLMs, post-training speech LLMs and
            incremental learning. M.Tech in AI from the Indian Institute of Science, with papers at ICASSP and
            INTERSPEECH. Based in the United Kingdom.
          </p>
        </noscript>
      </section>

      <div className="site-container">
        <ContinueReading />
      </div>

      <RecentPosts posts={allPosts} count={RECENT_COUNT} />
    </div>
  );
}
