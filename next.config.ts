import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.RENDER && {
    output: "export",
    images: { unoptimized: true },
  }),
};

export default nextConfig;
