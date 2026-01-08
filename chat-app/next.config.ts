import type { NextConfig } from "next";
import million from "million/compiler";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  experimental: {
    optimizePackageImports: ["@chakra-ui/react"],
  },
};

// Explicitly tell TypeScript this overload can accept NextConfig
export default (million.next as (config: NextConfig) => NextConfig)(nextConfig);
