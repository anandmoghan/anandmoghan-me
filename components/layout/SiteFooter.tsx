import Link from 'next/link';

// A left-aligned colophon: what it is set in and made with, then the links.
export function SiteFooter() {
  return (
    <footer className="site-footer print:hidden">
      <div className="site-container">
        <div className="colophon">
          <p>Set in Newsreader, Hanken Grotesk and IBM Plex Mono. Hand-written HTML, built with Next.js.</p>
          <p className="colophon__links">
            <span suppressHydrationWarning>© {new Date().getFullYear()} Anand Mohan</span>
            <a href="https://linkedin.com/in/anandmoghan" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a
              href="https://scholar.google.com/citations?user=D1KIt3cAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Scholar
            </a>
            <Link href="/privacy">Privacy</Link>
            <Link href="/privacy#analytics">Cookie settings</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
