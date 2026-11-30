import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Keep Turbopack's watch root on this app folder, not the whole user home.
  turbopack: { root: process.cwd() },
};

export default nextConfig;
