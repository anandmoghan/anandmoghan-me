import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const REQUIRED_ENV = [
  "NEXT_PUBLIC_FIREBASE_API_KEY",
  "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
  "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  "NEXT_PUBLIC_FIREBASE_APP_ID",
];

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Shared React components ship as TypeScript source.
  transpilePackages: ["@anandmoghan/global-design"],
};

// Without the Firebase config every page fails in the browser, so the build stops here instead.
export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD && process.env.NEXT_PUBLIC_USE_EMULATORS !== "true") {
    const missing = REQUIRED_ENV.filter((name) => !process.env[name]);
    if (missing.length > 0) throw new Error(`Missing in .env.local (see .env.example): ${missing.join(", ")}`);
  }
  return nextConfig;
}
