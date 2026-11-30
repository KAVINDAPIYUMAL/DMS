import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/my-requests",
        destination: "/requests/mine",
        permanent: false,
      },
      {
        source: "/request-management/submit-request",
        destination: "/requests/new",
        permanent: false,
      },
      {
        source: "/request-management/my-assignments",
        destination: "/requests/assignments",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
