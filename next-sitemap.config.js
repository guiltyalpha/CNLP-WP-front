const siteUrl = process.env.NEXT_PUBLIC_BLOG_DOMEN;

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  sitemapSize: 7000,
  exclude: ["/server-sitemap-index.xml"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    additionalSitemaps: [
      `${ process.env.NEXT_PUBLIC_BLOG_DOMEN }/server-sitemap-index.xml`
    ]
  },
  additionalPaths: async (config) => [
    await config.transform(config, "/authors"),
  ],
};
