import Link from 'next/link'
import { Calendar, User, ArrowRight, BookOpen, Car } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getBlogPosts } from '@/app/actions/admin'
import { formatDate } from '@/lib/utils'

export const metadata = {
  title: 'Tin Tức & Cẩm Nang Đi Lại | Xe Ghép Quảng Ngãi - Đà Nẵng',
  description: 'Chuyên mục tin tức chia sẻ kinh nghiệm đi xe ghép, bao xe riêng, các địa điểm du lịch nổi tiếng tại Quảng Ngãi, Đà Nẵng và cẩm nang đi lại hữu ích.',
}

export const revalidate = 60 // ISR 1 minute

export default async function BlogListPage() {
  let posts: any[] = []
  try {
    posts = await getBlogPosts()
  } catch (err) {
    console.error('Lỗi khi tải danh sách blog:', err)
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        {/* TIÊU ĐỀ TRANG */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block mb-2">
            Chia sẻ hữu ích
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 flex items-center justify-center gap-2">
            <BookOpen className="text-blue-600" /> Tin Tức & Cẩm Nang Du Lịch
          </h1>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            Nơi tổng hợp các bài viết hướng dẫn, chia sẻ kinh nghiệm di chuyển và cẩm nang hữu ích tuyến Quảng Ngãi - Đà Nẵng.
          </p>
        </div>

        {/* DANH SÁCH BÀI VIẾT */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Card
                key={post.id}
                className="flex flex-col h-full hover:shadow-lg transition-shadow border-slate-100 overflow-hidden group"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                  <img
                    src={post.thumbnail_url}
                    alt={post.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>

                <CardHeader className="p-5 flex-grow space-y-2.5">
                  {/* Meta date */}
                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(post.created_at)}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5" />
                      Nhà xe
                    </span>
                  </div>

                  <CardTitle className="text-base md:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </CardTitle>

                  <p className="text-slate-500 text-xs md:text-sm line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </CardHeader>

                <CardFooter className="p-5 pt-0">
                  <Link href={`/blog/${post.slug}`} className="w-full">
                    <Button
                      variant="ghost"
                      className="w-full text-blue-600 group-hover:bg-blue-50/50 justify-between text-xs font-bold rounded-xl px-4"
                    >
                      <span>Đọc bài viết</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center bg-white rounded-3xl p-12 shadow-sm border border-slate-100 max-w-md mx-auto space-y-4">
            <BookOpen className="h-12 w-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">Chưa có bài viết nào</h3>
            <p className="text-slate-500 text-xs">
              Các bài viết chia sẻ cẩm nang đi lại đang được chuẩn bị và sẽ sớm đăng tải.
            </p>
            <Link href="/">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl">
                Quay về trang chủ
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
