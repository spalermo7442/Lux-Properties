import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve original files. The browser scales them with CSS; Vercel does not resize them.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "luxpropertiesinc.ca",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
