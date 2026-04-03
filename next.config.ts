import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/portfolio-08-next" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
