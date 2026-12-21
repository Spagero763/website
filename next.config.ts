import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
  },
  async rewrites() {
    return [
      { source: "/countersign/privacy", destination: "/countersign/privacy.html" },
      { source: "/countersign/support", destination: "/countersign/support.html" },
      { source: "/countersign/install", destination: "/countersign/install.html" },
      { source: "/writing/pre-ipo-token-price", destination: "/writing/pre-ipo-token-price/index.html" },
    ];
  },
};

export default nextConfig;
