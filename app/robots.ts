import { MetadataRoute } from 'next';

const ALLOW_PATHS = ['/', '/_next/static/css/', '/_next/static/chunks/'];
const DISALLOW_PATHS = [
  '/api/',
  '/_next/static/media/',
  '/scratch/',
  '/manifest.json',
  '/site.webmanifest',
  '/opengraph-image',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: 'Googlebot', allow: ALLOW_PATHS, disallow: DISALLOW_PATHS },
      { userAgent: 'Bingbot', allow: ALLOW_PATHS, disallow: DISALLOW_PATHS },
      { userAgent: 'OAI-SearchBot', allow: ALLOW_PATHS, disallow: DISALLOW_PATHS },
      { userAgent: 'PerplexityBot', allow: ALLOW_PATHS, disallow: DISALLOW_PATHS },
      { userAgent: 'ClaudeBot', allow: ALLOW_PATHS, disallow: DISALLOW_PATHS },
      { userAgent: '*', allow: ALLOW_PATHS, disallow: DISALLOW_PATHS },
    ],
    sitemap: 'https://www.pakistaninfohub.com/sitemap.xml',
  };
}
