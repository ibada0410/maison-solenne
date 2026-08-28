import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve real photography as AVIF/WebP once files land in /public/img.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
