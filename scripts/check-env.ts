// prebuild: without the Firebase config every page fails in the browser, so the build stops here instead.
const REQUIRED = [
  'NEXT_PUBLIC_FIREBASE_API_KEY',
  'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
  'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
  'NEXT_PUBLIC_FIREBASE_APP_ID',
];

if (process.env.NEXT_PUBLIC_USE_EMULATORS !== 'true') {
  const missing = REQUIRED.filter((name) => !process.env[name]);
  if (missing.length > 0) {
    console.error(`Missing in .env.local (see .env.example): ${missing.join(', ')}`);
    process.exit(1);
  }
}
