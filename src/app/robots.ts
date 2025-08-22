import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',                
          '/_next/static/',   
          '/_next/image/',   
          '/hackquest',       
          '/gallery',         
          '/events',          
        ],
        disallow: [
          '/api/',            
          '/auth/',           
          '/admin/',          
          '/private/',        
        ],
      },
    ],
    sitemap: 'https://pantheon25.com/sitemap.xml',
    host: 'https://pantheon25.com',
  }
}
