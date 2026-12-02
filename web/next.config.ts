import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // The bare domain forwards to www so there is one canonical address.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "akrucity.com" }],
        destination: "https://www.akrucity.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
