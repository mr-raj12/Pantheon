import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/auth/',
          '/admin/',
          '/private/',
        ],
      },
      {
        userAgent: '*',
        allow: [
          '/_next/static/',
          '/_next/image/',
        ],
      },
    ],
    sitemap: 'https://pantheon25.com/sitemap.xml',
    host: 'https://pantheon25.com',
  }
}
