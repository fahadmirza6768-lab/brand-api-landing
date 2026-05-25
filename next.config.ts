import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,

  // Image optimization config
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
