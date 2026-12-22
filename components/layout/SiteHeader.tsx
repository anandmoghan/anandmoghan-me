'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/components/providers/AuthProvider';
import { ThemeToggle } from '@anandmoghan/global-design/react';
import { ProfileMenu } from '@/components/account/ProfileMenu';

const SECTION_LABEL: Record<string, string> = {
  posts: 'Posts',
  profile: 'Profile',
  privacy: 'Privacy',
  media: 'Media',
  login: 'Sign in',
  account: 'Account',
};

const NAV_LINKS = [
  { href: '/posts', label: 'Posts' },
  { href: '/profile', label: 'Profile' },
];

// The top-level section, shown after the AM brand.
function sectionFor(pathname: string): { href: string; label: string } | null {
  const [section] = pathname.split('/').filter(Boolean);
  return section && SECTION_LABEL[section] ? { href: `/${section}`, label: SECTION_LABEL[section] } : null;
}

function AccountAction({ pathname }: { pathname: string }) {
  const { user, isAnonymous, loading } = useAuth();

  // Until the session is known neither "Sign in" nor the avatar is drawn; the slot keeps the width of
  // the Sign in button so the controls beside it do not move when the answer arrives.
  if (loading) return <span className="account-slot" aria-hidden />;
  if (user && !isAnonymous) {
    return (
      <span className="account-slot account-slot--end">
        <ProfileMenu />
      </span>
    );
  }
  if (pathname === '/login') return null;
  return (
    <Link href={`/login?return=${encodeURIComponent(pathname)}`} className="btn btn--sm">
      Sign in
    </Link>
  );
}

// The one header for the whole site: "AM › Posts" on the left, section links, theme
// and account on the right. The links hide on phones once a section label is showing.
export function SiteHeader() {
  const pathname = usePathname();
  const section = sectionFor(pathname);

  return (
    <header className="app-header site-header print:hidden">
      <div className="app-header__inner">
        <nav className="app-header__start" aria-label="Breadcrumb">
          <Link href="/" className="app-header__title tap">
            AM
          </Link>
          {section && (
            <>
              <span className="app-header__sep" aria-hidden>
                ›
              </span>
              <Link href={section.href} className="app-header__title tap" aria-current="page">
                <span className="truncate">{section.label}</span>
              </Link>
            </>
          )}
        </nav>
        <div className="app-header__actions">
          <nav
            className={`${section ? 'hidden md:flex' : 'flex'} items-center gap-1`}
            aria-label="Main"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="site-nav__link"
                aria-current={pathname.startsWith(link.href) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <AccountAction pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
