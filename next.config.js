/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  output: "standalone",
  images: {
    // domains: [process.env.NEXT_PUBLIC_S3_BUCKET],
    domains: ["https://cnlp-public-dev.s3.amazonaws.com"],
    unoptimized: true,
  },
  publicRuntimeConfig: {
    NEXT_PUBLIC_BLOG_HOST: process.env.NEXT_PUBLIC_BLOG_HOST,
    NEXT_PUBLIC_BLOG_DOMEN: process.env.NEXT_PUBLIC_BLOG_DOMEN,
    NEXT_PUBLIC_S3_BUCKET: process.env.NEXT_PUBLIC_S3_BUCKET,
  },
  env: {
    NEXT_PUBLIC_BLOG_HOST: process.env.NEXT_PUBLIC_BLOG_HOST,
    NEXT_PUBLIC_BLOG_DOMEN: process.env.NEXT_PUBLIC_BLOG_DOMEN,
    NEXT_PUBLIC_S3_BUCKET: process.env.NEXT_PUBLIC_S3_BUCKET,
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
