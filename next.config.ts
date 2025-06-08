import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "onearticle.xyz",
          },
        ],
        destination: "https://www.onearticle.xyz/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
