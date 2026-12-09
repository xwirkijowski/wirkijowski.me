import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: ["10.0.1.*"],
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ['mdx', 'ts', 'tsx'],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
      "*.mp3": {
        type: "asset",
      },
      "*.wav": {
        type: "asset",
      },
    },
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
