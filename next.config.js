/** @type {import('next').NextConfig} */
// const { createSecureHeaders } = require("next-secure-headers");

const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  output: "standalone",
  // generateEtags: false,
  images: {
    domains: [process.env.NEXT_PUBLIC_S3_BUCKET],
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "noshift",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      }
    ];
  }
};

module.exports = nextConfig;
