import type { Metadata } from 'next';
import Link from 'next/link';
import { Section } from '@anandmoghan/global-design/react';
import { AnalyticsSwitch } from '@/components/privacy/AnalyticsSwitch';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What anandmoghan.me stores about visitors and how to delete it.',
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
};

const ALWAYS = [
  'An anonymous session: a random id with no name or email. It keeps your comments and settings working and needs no consent.',
  'Comments you post, with the nickname or name shown next to them.',
  'If you create an account, your email and profile name.',
];

const WITH_ANALYTICS = [
  'A page you visit and the page you came from, at most once an hour, with a per-tab session id.',
  'Your country, worked out from your IP address. The IP address itself is not stored.',
  'When you first and last visited, and how many pages you have viewed.',
  'Google Analytics page views, which set Google Analytics cookies.',
  'Your reading history: for each post you open, the title, when you last read it, how far you scrolled and the heading you were at.',
];

const NEVER = [
  'Your IP address.',
  'Anything at all from analytics while it is off, and Google Analytics is not loaded.',
];

function GlanceGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="settings-row">
      <div className="min-w-0">
        <h3 className="mb-2 font-semibold">{title}</h3>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <section className="app-page">
        <div className="site-container max-w-3xl">
          <h1 className="app-title">Privacy</h1>
          <p className="mb-8 mt-2 max-w-prose text-muted">
            This site keeps an anonymous session, and records more only if you turn analytics on.
          </p>

          <div className="space-y-10">
            <Section id="glance" title="At a glance">
              <div className="settings-rows border-t-0!">
                <GlanceGroup title="Always stored" items={ALWAYS} />
                <GlanceGroup title="Stored only with analytics on" items={WITH_ANALYTICS} />
                <GlanceGroup title="Never stored" items={NEVER} />
              </div>
            </Section>

            <div className="grid gap-10 md:grid-cols-2">
              <Section title="Where it lives">
                <p className="text-sm">
                  Data is kept in Google Firebase (Firestore and Authentication) and is only read by
                  me, the site owner.
                  It stays until you delete it.
                </p>
              </Section>
              <Section title="How to delete it">
                <p className="text-sm">
                  Open your <Link href="/account">Account</Link> page and choose{' '}
                  <strong>Delete my data</strong>.
                  That deletes your recorded visits, your comments, your reading history, your
                  profile and the session or account itself.
                </p>
              </Section>
            </div>

            <Section id="analytics" title="Your analytics choice">
              <p className="mb-4 max-w-prose text-sm">
                The same choice lets the site show a Continue reading card with up to three
                unfinished reads, and suggest posts you have not read at the end of each post.
                Only you can read your reading history.
                With analytics off, Read next suggestions use only tags and recency.
              </p>
              <div className="settings-rows">
                <AnalyticsSwitch />
              </div>
            </Section>
          </div>
        </div>
      </section>
    </div>
  );
}
