import 'server-only';
import { getMediaBucket, hasStorageCredentials } from './mediaBucket';
import { getPublicMediaUrl } from './mediaUrl';
import type { MediaAsset } from './types';

const IMAGE = /\.(jpe?g|png|gif|webp|svg|bmp|ico)$/i;
const DOCUMENT = /\.(pdf|docx?|txt|md|json)$/i;

/**
 * Public images and documents in the media bucket. Without credentials, or when the bucket cannot be
 * read, the lists are empty so the build still works.
 */
export async function getPublicMedia(): Promise<{ images: MediaAsset[]; documents: MediaAsset[] }> {
  if (!hasStorageCredentials()) {
    console.warn('Firebase credentials not configured. Media list will be empty.');
    return { images: [], documents: [] };
  }

  try {
    const [files] = await getMediaBucket().getFiles({ prefix: 'public/' });
    const assets = files.map((file) => {
      const path = file.name.slice('public/'.length);
      return {
        filename: path.split('/').pop() ?? '',
        path,
        publicUrl: getPublicMediaUrl(path),
        size: Number(file.metadata.size ?? 0),
      };
    });
    return {
      images: assets.filter(({ path }) => path.startsWith('images') && IMAGE.test(path)),
      documents: assets.filter(({ path }) => path.startsWith('docs') && DOCUMENT.test(path)),
    };
  } catch (error) {
    console.error('Error fetching media from Firebase Storage:', error);
    return { images: [], documents: [] };
  }
}
