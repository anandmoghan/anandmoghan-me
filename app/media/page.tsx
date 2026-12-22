import { getPublicMedia } from '@/lib/media';
import MediaGallery from '@/components/media/MediaGallery';
import { SITE_URL } from '@/lib/site';

export const metadata = {
  title: 'Media Gallery',
  description: 'Browse photos and documents from Anand Mohan\'s work and research.',
  openGraph: {
    title: 'Media Gallery - Anand Mohan',
    description: 'Browse photos and documents from Anand Mohan\'s work and research.',
    url: `${SITE_URL}/media`,
    siteName: 'Anand Mohan',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Media Gallery - Anand Mohan',
    description: 'Browse photos and documents from Anand Mohan\'s work and research.',
  },
  alternates: {
    canonical: `${SITE_URL}/media`
  }
};

export default async function MediaPage() {
  const { images, documents } = await getPublicMedia();

  return (
    <div className="app-page">
      <div className="site-container">
        <h1 className="app-title mb-6">Media gallery</h1>

        <section className="mb-10">
          <h2 className="lbl mb-3">Images</h2>
          {images.length > 0 ? (
            <MediaGallery images={images} />
          ) : (
            <p className="text-sm text-muted">
              No images available yet. Upload images to Firebase Storage using: npm run upload-media
            </p>
          )}
        </section>

        <section>
          <h2 className="lbl mb-3">Documents</h2>
          {documents.length > 0 ? (
            <ul className="list-ruled max-w-2xl">
              {documents.map((doc) => (
                <li key={doc.path} className="flex items-center justify-between gap-4">
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{doc.filename}</span>
                    <span className="block font-mono text-xs text-muted">{(doc.size / 1024).toFixed(2)} KB</span>
                  </span>
                  <a href={doc.publicUrl} target="_blank" rel="noopener noreferrer" className="text-link shrink-0">
                    Download
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">
              No documents available yet. Upload documents to Firebase Storage using: npm run upload-media
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
