'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SignOutIcon, UserIcon } from '@anandmoghan/global-design/react';
import { useAuth } from '@/components/providers/AuthProvider';

const itemClass =
  'tap flex min-h-11 w-full items-center gap-2 rounded px-3 text-left text-[0.95rem] font-semibold hover:bg-subtle';

// The avatar in the header, with Account and Sign out behind it.
export function ProfileMenu() {
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!user) return null;

  return (
    <div className="popover" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex h-11 w-11 items-center justify-center rounded-full"
        aria-label="Profile menu"
        aria-expanded={open}
      >
        {user.photoURL ? (
          <img src={user.photoURL} alt="" referrerPolicy="no-referrer" className="h-9 w-9 rounded-full" />
        ) : (
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
            {(user.displayName || user.email || 'U')[0].toUpperCase()}
          </span>
        )}
      </button>

      {open && (
        <div className="popover__panel popover__panel--end w-64">
          <div className="px-3 py-2.5">
            <p className="truncate font-semibold">{user.displayName || 'Signed in'}</p>
            <p className="truncate text-sm text-muted">{user.email}</p>
          </div>
          <Link href="/account" className={itemClass} onClick={() => setOpen(false)}>
            <UserIcon size={18} />
            Account
          </Link>
          <button
            type="button"
            onClick={() => {
              signOut();
              setOpen(false);
            }}
            className={`${itemClass} text-destructive`}
          >
            <SignOutIcon />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
