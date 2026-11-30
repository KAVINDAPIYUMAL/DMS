import type { MetadataRoute } from 'next';

/**
 * robots.txt — Controls search engine crawling.
 * This is a government internal portal, so all crawling is disallowed.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        disallow: '/',
      },
    ],
  };
}
