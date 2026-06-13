import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'], // Chặn bots thu thập dữ liệu admin và api endpoints
      },
    ],
    sitemap: 'https://xeghepquangngaidanang.com/sitemap.xml',
  }
}
