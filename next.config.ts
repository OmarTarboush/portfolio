import type { NextConfig } from "next";

// Served from the root of a custom domain; set NEXT_PUBLIC_BASE_PATH only for a sub-path host.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  ...(basePath ? { assetPrefix: `${basePath}/`, basePath } : {}),
};

export default nextConfig;
