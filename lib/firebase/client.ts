import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore, type Firestore } from 'firebase/firestore';

// NEXT_PUBLIC_USE_EMULATORS=true points both SDKs and the /api routes at local Firebase emulators on
// these ports, never at the live project.
const USE_EMULATORS = process.env.NEXT_PUBLIC_USE_EMULATORS === 'true';
const EMULATOR_PROJECT_ID = 'demo-anandmoghan-me';
const EMULATOR_HOST = '127.0.0.1';
const PORTS = { auth: 9098, firestore: 8181, functions: 5001 };

/**
 * Base URL of the `api` Cloud Function. Production and preview use the same-origin Hosting rewrite
 * (`/api`). `next dev` does not apply rewrites, so development calls the function directly: the
 * emulator, or the live one from http://localhost:3000. The doubled segment is the function name
 * followed by its route prefix.
 */
export const FUNCTIONS_BASE = USE_EMULATORS
  ? `http://${EMULATOR_HOST}:${PORTS.functions}/${EMULATOR_PROJECT_ID}/us-central1/api/api`
  : process.env.NODE_ENV === 'development'
    ? 'https://us-central1-anandmoghan-me.cloudfunctions.net/api/api'
    : '/api';

// Static prerender runs with the same env, but must never talk to Firebase.
// Nothing here runs at import time: call these getters inside effects, event
// handlers or hooks (client-side only). Firebase's own getApp()/getAuth()/
// getFirestore() are idempotent, so no module-level cache is needed.
function readConfig() {
  if (USE_EMULATORS) {
    return {
      apiKey: 'demo-api-key',
      authDomain: `${EMULATOR_PROJECT_ID}.firebaseapp.com`,
      projectId: EMULATOR_PROJECT_ID,
      appId: 'demo-app-id',
    };
  }
  const config = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
  if (!config.apiKey || !config.projectId) {
    throw new Error('Missing NEXT_PUBLIC_FIREBASE_* environment variables.');
  }
  return config;
}

// The emulators are connected once, when the app is created: Firestore throws if it happens after
// the first request.
function getFirebaseApp(): FirebaseApp {
  if (getApps().length > 0) return getApp();
  const app = initializeApp(readConfig());
  if (USE_EMULATORS) {
    connectAuthEmulator(getAuth(app), `http://${EMULATOR_HOST}:${PORTS.auth}`, { disableWarnings: true });
    connectFirestoreEmulator(getFirestore(app), EMULATOR_HOST, PORTS.firestore);
  }
  return app;
}

export function getFirebaseAuth(): Auth {
  // In emulator mode the Auth emulator also serves the fake Google popup (signInWithPopup).
  return getAuth(getFirebaseApp());
}

export function getDb(): Firestore {
  return getFirestore(getFirebaseApp());
}
