
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/Services",
        destination: "/#services",
        permanent: true,
      },
      {
        source: "/Contact",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
