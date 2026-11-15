import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { cpus: 2 },
  devIndicators: false,
};

export default nextConfig;
