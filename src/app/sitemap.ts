import { MetadataRoute } from 'next'
import { createPublicClient } from '@/lib/supabase/public'

export const revalidate = 3600 // Cache sitemap 1 tiếng

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://xeghepquangngaidanang.com'

  // Các trang tĩnh chính của hệ thống
  const staticPages = [
    '',
    '/dat-xe',
    '/xe-ghep-quang-ngai-da-nang',
    '/xe-da-nang-quang-ngai',
    '/xe-san-bay-da-nang',
    '/bao-xe-rieng',
    '/gui-hang',
    '/blog',
    '/lien-he',
  ]

  const staticUrls = staticPages.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }))

  // Lấy các bài viết blog từ Supabase để xuất URL động
  let blogUrls: MetadataRoute.Sitemap = []
  try {
    const supabase = createPublicClient()
    const { data: posts } = supabase
      ? await supabase
          .from('blog_posts')
          .select('slug, updated_at')
          .order('created_at', { ascending: false })
      : { data: null }

    if (posts) {
      blogUrls = posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updated_at || Date.now()),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      }))
    }
  } catch (err) {
    console.error('Lỗi sinh sitemap bài viết blog:', err)
  }

  return [...staticUrls, ...blogUrls]
}
