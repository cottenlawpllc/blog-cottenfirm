import type { NextConfig } from "next";
import legacyRedirects from "./redirects.json";

// blog.cottenfirm.com is retired. Every old article URL forwards (301) to its
// rewrite or closest page on www.cottenfirm.com. Map: crm/docs/blog-301-redirect-map-2026-11-09.md
const nextConfig: NextConfig = {
  async redirects() {
    return legacyRedirects as { source: string; destination: string; statusCode: 301 }[];
  },
};

export default nextConfig;
