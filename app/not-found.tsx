import Link from 'next/link';

// The 404 page of the whole site (static export writes it to 404.html): left-aligned, set in the
// site type on the paper background, with two ways back.
export default function NotFound() {
  return (
    <div className="site-container app-page">
      <p className="lbl">404</p>
      <h1 className="app-title mt-2">This page could not be found.</h1>
      <p className="app-sub max-w-prose">The link may be old, or the page has moved.</p>
      <p className="mt-5 flex flex-wrap gap-4">
        <Link href="/posts" className="text-link">
          Read the posts
        </Link>
        <Link href="/" className="text-link">
          Go home
        </Link>
      </p>
    </div>
  );
}
