/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  output: "standalone",
  images: {
    domains: ["cnlp-public-dev.s3.amazonaws.com"],
    unoptimized: true,
  },
  serverRuntimeConfig: {
    serverSecret1: process.env.SECOND_SECRET,
    serverSecret2: process.env.NEXT_PUBLIC_SECRET,
  },
  publicRuntimeConfig: {
    publicSecret1: process.env.SECOND_SECRET,
    publicSecret2: process.env.NEXT_PUBLIC_SECRET,
  },
  env: {
    NEXT_PUBLIC_SECRET1: process.env.SECOND_SECRET,
    NEXT_PUBLIC_SECRET2: process.env.NEXT_PUBLIC_SECRET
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
        ]
      }
    ];
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/blog",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
