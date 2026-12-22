'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useConsent } from '@/components/providers/ConsentProvider';

// First-visit cookie choice as a thin bar along the bottom edge: one short line and two equal
// buttons. No overlay, no focus trap, no scroll lock. While it shows, its height is published as
// --consent-h so the page leaves that much room at the end and floating controls sit above it,
// which keeps the reading column clear. Shown until the visitor chooses; the footer's "Cookie
// settings" link (privacy page) changes the choice later.
export function ConsentBanner() {
  const { consent, loaded, choose } = useConsent();
  const barRef = useRef<HTMLElement>(null);
  const visible = loaded && !consent;

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const root = document.documentElement;
    const publish = () => root.style.setProperty('--consent-h', `${bar.offsetHeight}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--consent-h');
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <aside ref={barRef} aria-label="Cookies" className="consent-bar print:hidden">
      <div className="site-container consent-bar__inner">
        <p>
          I use cookies to personalise your reading and see what is useful.{' '}
          <Link href="/privacy#analytics">Learn more</Link>
        </p>
        <div className="consent-bar__actions">
          <button type="button" className="btn btn--secondary btn--sm" onClick={() => choose('denied')}>
            Reject
          </button>
          <button type="button" className="btn btn--secondary btn--sm" onClick={() => choose('granted')}>
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
