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
    serverSecret1: process.env.NEXT_PUBLIC_BLOG_HOST,
    serverSecret2: process.env.NEXT_PUBLIC_BLOG_DOMEN,
  },
  publicRuntimeConfig: {
    publicSecret1: process.env.NEXT_PUBLIC_BLOG_HOST,
    publicSecret2: process.env.NEXT_PUBLIC_BLOG_DOMEN,
  },
  env: {
    NEXT_PUBLIC_SECRET1: process.env.NEXT_PUBLIC_BLOG_HOST,
    NEXT_PUBLIC_SECRET2: process.env.NEXT_PUBLIC_BLOG_DOMEN,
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
