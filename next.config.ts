import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Without this, a lockfile in a parent folder makes Next treat that folder as the project.
  turbopack: { root: __dirname },
};

export default nextConfig;
