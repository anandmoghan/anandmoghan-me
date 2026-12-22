'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { PostHeading } from '@/lib/types';

interface TocItem {
  id: string;
  text: string;
  level: number;
  children: TocItem[];
}

interface TableOfContentsProps {
  headings: PostHeading[];
}

function buildHierarchy(headings: PostHeading[]): TocItem[] {
  const result: TocItem[] = [];
  const stack: TocItem[] = [];

  headings.forEach(heading => {
    const item: TocItem = { id: heading.id, text: heading.text, level: heading.level, children: [] };
    while (stack.length > 0 && stack[stack.length - 1].level >= item.level) {
      stack.pop();
    }
    if (stack.length === 0) {
      result.push(item);
    } else {
      stack[stack.length - 1].children.push(item);
    }
    stack.push(item);
  });

  return result;
}

// Section list for a post: numbered h2 rows with their h3s beneath. A sticky column beside the
// text on wide screens (the numbers match the ones on the headings); a "Contents" button and a
// bottom sheet below that.
export default function TableOfContents({ headings }: TableOfContentsProps) {
  const toc = useMemo(() => buildHierarchy(headings), [headings]);
  const [activeId, setActiveId] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Highlight the heading that crossed the top of the viewport last.
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-80px 0px -80% 0px', threshold: 0 }
    );

    // An h2 shares its id with the enclosing <section>.
    const targets = headings
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, [headings]);

  // Keep the active row visible inside the scrolling list.
  useEffect(() => {
    const nav = navRef.current;
    if (!activeId || !nav) return;
    const row = nav.querySelector<HTMLElement>(`[data-heading-id="${activeId}"]`);
    if (!row) return;
    const rowRect = row.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();
    if (rowRect.top < navRect.top || rowRect.bottom > navRect.bottom) {
      nav.scrollTo({ top: Math.max(0, row.offsetTop - nav.clientHeight / 2), behavior: 'smooth' });
    }
  }, [activeId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top, behavior: 'smooth' });
    setIsOpen(false);
  };

  const isInActiveChain = (item: TocItem): boolean =>
    item.id === activeId || item.children.some(isInActiveChain);

  const renderItems = (items: TocItem[]) => (
    <ul>
      {items.map(item => (
        <li key={item.id} className={`post-toc__item post-toc__item--h${item.level}`}>
          <button
            type="button"
            data-heading-id={item.id}
            onClick={() => scrollToHeading(item.id)}
            className="post-toc__link"
            aria-current={activeId === item.id ? 'location' : undefined}
            data-chain={isInActiveChain(item) ? 'true' : undefined}
          >
            {item.text}
          </button>
          {item.children.length > 0 && renderItems(item.children)}
        </li>
      ))}
    </ul>
  );

  if (toc.length === 0) return null;

  return (
    <>
      <aside className="post-toc" aria-label="Contents">
        <p className="lbl">Contents</p>
        <nav ref={navRef} className="post-toc__nav">
          {renderItems(toc)}
        </nav>
      </aside>

      <div className="post-toc-mobile">
        <button
          type="button"
          onClick={() => setIsOpen(open => !open)}
          className="post-toc-mobile__toggle"
          aria-expanded={isOpen}
          aria-controls="post-toc-sheet"
        >
          Contents
        </button>
        {isOpen && <div className="post-toc-mobile__scrim" onClick={() => setIsOpen(false)} aria-hidden="true" />}
        <div id="post-toc-sheet" className="post-toc-mobile__sheet" data-open={isOpen} hidden={!isOpen}>
          <div className="post-toc-mobile__head">
            <p className="lbl">Contents</p>
            <button type="button" onClick={() => setIsOpen(false)} className="text-link">
              Close
            </button>
          </div>
          <nav className="post-toc__nav post-toc__nav--sheet">{renderItems(toc)}</nav>
        </div>
      </div>
    </>
  );
}
