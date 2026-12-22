'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

// Draft posts are built into the site but listed only when the URL carries ?drafts=1.
// Nothing on the site links to it. The static HTML and the first client render have no drafts.
export function useShowDrafts(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get('drafts') === '1',
    () => false,
  );
}
