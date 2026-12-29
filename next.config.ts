import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  turbopack: { root: process.cwd() },
  images: { qualities: [75, 88, 95] },
};

export default config;
