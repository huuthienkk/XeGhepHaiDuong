import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Calendar, User, ArrowLeft, BookOpen, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getBlogPostBySlug, getBlogPosts } from '@/app/actions/admin'
import { formatDate } from '@/lib/utils'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

// Hàm sinh động metadata cho từng bài viết để tối ưu SEO
export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    return {
      title: 'Không tìm thấy bài viết',
    }
  }

  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seo_title || post.title,
      description: post.seo_description || post.excerpt,
      images: [{ url: post.thumbnail_url }],
      type: 'article',
    },
  }
}

export const revalidate = 60 // ISR 1 minute

export default async function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  // Schema Article JSON-LD
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': post.title,
    'description': post.excerpt,
    'image': post.thumbnail_url,
    'datePublished': post.created_at,
    'dateModified': post.updated_at || post.created_at,
    'author': {
      '@type': 'Organization',
      'name': 'Xe Ghép Quảng Ngãi - Đà Nẵng',
      'url': 'https://xeghepquangngaidanang.com',
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Xe Ghép Quảng Ngãi - Đà Nẵng',
    },
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        {/* NÚT QUAY LẠI */}
        <div className="mb-6">
          <Link href="/blog">
            <Button
              variant="ghost"
              className="text-slate-600 hover:text-blue-600 gap-1.5 pl-0"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Quay lại danh sách tin</span>
            </Button>
          </Link>
        </div>

        {/* NỘI DUNG CHÍNH BÀI VIẾT */}
        <article className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100 overflow-hidden space-y-6">
          {/* Header */}
          <div className="space-y-4">
            <h1 className="text-2xl md:text-4xl font-black text-slate-900 leading-tight">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-slate-400 border-b pb-5">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {formatDate(post.created_at)}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                Đăng bởi: Nhà xe
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                Chuyên mục: Cẩm nang
              </span>
            </div>
          </div>

          {/* Large Thumbnail */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
            <img
              src={post.thumbnail_url}
              alt={post.title}
              className="object-cover w-full h-full"
            />
          </div>

          {/* Tóm tắt bài viết */}
          <div className="bg-slate-50 border-l-4 border-blue-600 p-4 rounded-r-xl italic text-slate-600 text-sm md:text-base leading-relaxed">
            &quot;{post.excerpt}&quot;
          </div>

          {/* Nội dung chi tiết */}
          <div className="prose prose-blue max-w-none text-slate-700 leading-relaxed text-sm md:text-base whitespace-pre-line space-y-4 pt-2">
            {post.content}
          </div>
        </article>

        {/* PHẦN ĐĂNG KÝ XE ĐI DỰ PHÒNG */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 mt-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-bold">Đặt Xe Ghép Quảng Ngãi Đà Nẵng</h3>
            <p className="text-slate-400 text-xs md:text-sm max-w-md">
              Bạn đang chuẩn bị cho chuyến đi của mình? Hãy để chúng tôi đưa đón bạn tận nơi chu đáo.
            </p>
          </div>
          <Link href="/dat-xe" className="w-full md:w-auto">
            <Button className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 px-8 rounded-xl shadow-lg shadow-blue-500/20">
              Đặt xe ngay bây giờ
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
