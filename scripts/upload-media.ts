// Uploads images and documents to public/ in the Firebase Storage bucket, where posts link to them.
//
//   npm run upload-media -- [--source <file or folder>] [--dest <path below public/>] [--overwrite] [--dry-run]
//
// The default source is content/media (not committed); its folders become the path, so
// content/media/images/post/a.png is served from public/images/post/a.png. Existing files are
// kept unless --overwrite is given. Needs `gcloud auth application-default login`, or
// GOOGLE_APPLICATION_CREDENTIALS set to a service account file.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { getMediaBucket, hasStorageCredentials } from "../lib/mediaBucket";
import { getPublicMediaUrl } from "../lib/mediaUrl";

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".txt": "text/plain",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

const { values } = parseArgs({
  options: {
    source: { type: "string", default: "content/media" },
    dest: { type: "string", default: "" },
    overwrite: { type: "boolean", default: false },
    "dry-run": { type: "boolean", default: false },
  },
});

if (!hasStorageCredentials()) {
  throw new Error("No Google credentials: run `gcloud auth application-default login` or set GOOGLE_APPLICATION_CREDENTIALS");
}

const bucket = getMediaBucket();
const isFolder = statSync(values.source).isDirectory();
const names = isFolder
  ? readdirSync(values.source, { recursive: true, encoding: "utf8" })
  : [path.basename(values.source)];

for (const name of names) {
  const contentType = CONTENT_TYPES[path.extname(name).toLowerCase()];
  if (!contentType) continue;

  const data = readFileSync(isFolder ? path.join(values.source, name) : values.source);
  const target = path.posix.join(values.dest, name.split(path.sep).join("/"));
  const file = bucket.file(`public/${target}`);

  const [exists] = await file.exists();
  if (exists) {
    const [metadata] = await file.getMetadata();
    const unchanged = metadata.md5Hash === createHash("md5").update(data).digest("base64");
    if (unchanged || !values.overwrite) {
      console.log(`${unchanged ? "unchanged" : "exists, skipped"}  ${target}`);
      continue;
    }
  }

  if (!values["dry-run"]) {
    const cacheControl = contentType.startsWith("image/") ? "public, max-age=31536000, immutable" : "public, max-age=3600";
    await file.save(data, { resumable: false, metadata: { contentType, cacheControl } });
  }
  console.log(`${values["dry-run"] ? "would upload" : "uploaded"}  ${getPublicMediaUrl(target)}`);
}
