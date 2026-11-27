import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// cacheComponents stays off: OpenNext warns it is not fully supported on Cloudflare yet (opennextjs-cloudflare#1318).
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;

initOpenNextCloudflareForDev();
