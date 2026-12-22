import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  globalIgnores([".next/**", "out/**", "public/global/**", "next-env.d.ts"]),
  {
    rules: {
      // The static export has no image optimiser, so next/image adds nothing over <img>.
      "@next/next/no-img-element": "off",
    },
  },
  {
    files: ["app/layout.tsx"],
    rules: {
      // The shared stylesheets are static files under public/global/, linked in a fixed order.
      "@next/next/no-css-tags": "off",
      // site-init.js sets the theme before first paint, so it has to block; the CSP forbids inline scripts.
      "@next/next/no-sync-scripts": "off",
    },
  },
]);
