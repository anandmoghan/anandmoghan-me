import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Shared React components ship as TypeScript source.
  transpilePackages: ["@anandmoghan/global-design"],
};

export default nextConfig;
