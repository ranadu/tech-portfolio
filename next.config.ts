import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pin the workspace root so Next ignores stray lockfiles higher up the tree.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
