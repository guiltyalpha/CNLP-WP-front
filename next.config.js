/** @type {import('next').NextConfig} */
const { createSecureHeaders } = require("next-secure-headers");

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
        headers: createSecureHeaders({
          contentSecurityPolicy: {
            directives: {
              defaultSrc: "'self'",
              connectSrc: ["'self'", "https://jsonip.com", process.env.NEXT_PUBLIC_BLOG_HOST, process.env.NEXT_PUBLIC_APP_API_HOST],
              styleSrc: ["'self'", "https://fonts.googleapis.com", "'unsafe-inline'"],
              scriptSrc: ["'self'", process.env.NODE_ENV == "production" ? "" : "'unsafe-eval'", "https://www.google.com/recaptcha/", "https://www.gstatic.com/recaptcha/"],
              imgSrc: ["'self'", "data:", "0.gravatar.com", "encrypted-tbn0.gstatic.com", process.env.NEXT_PUBLIC_BLOG_HOST],
              fontSrc: ["'self'", "https://fonts.gstatic.com"],
              frameSrc: ["https://www.google.com/recaptcha/", "https://www.gstatic.com/recaptcha/"],
            },
          },
          forceHTTPSRedirect: [true, { maxAge: 60 * 60 * 24 * 4, includeSubDomains: true }],
          referrerPolicy: "same-origin",
        })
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
