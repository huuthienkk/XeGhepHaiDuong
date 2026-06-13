'use client'

import { useState, useEffect, useTransition } from 'react'
import { Plus, Trash2, Edit3, FileText, Calendar, Save, ArrowLeft, Loader2, Image as ImageIcon } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { getBlogPosts, createBlogPost, updateBlogPost, deleteBlogPost } from '@/app/actions/admin'
import { blogSchema, type BlogInput } from '@/lib/validation'
import { formatDate } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

export default function AdminBlogPage() {
  const [isPending, startTransition] = useTransition()
  const [posts, setPosts] = useState<any[]>([])
  const [view, setView] = useState<'list' | 'create' | 'edit'>('list')
  const [editingPostId, setEditingPostId] = useState<string | null>(null)
  
  // State upload ảnh
  const [uploading, setUploading] = useState(false)
  const [previewImage, setPreviewImage] = useState('')

  const supabase = createClient()

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm<BlogInput>({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: '',
      slug: '',
      content: '',
      excerpt: '',
      thumbnail_url: '',
      seo_title: '',
      seo_description: '',
    },
  })

  const watchedTitle = watch('title')
  const watchedThumbnail = watch('thumbnail_url')

  // Tải danh sách bài viết
  const loadPosts = async () => {
    try {
      const data = await getBlogPosts()
      setPosts(data)
    } catch (err: any) {
      toast.error('Lỗi khi tải danh sách bài viết: ' + err.message)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  // Tự động tạo slug từ title
  useEffect(() => {
    if (view === 'create' && watchedTitle) {
      const slug = watchedTitle
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[đĐ]/g, 'd')
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
      setValue('slug', slug, { shouldValidate: true })
    }
  }, [watchedTitle, view])

  // Xử lý upload ảnh lên Supabase Storage
  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    const file = files[0]
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
    const filePath = `thumbnails/${fileName}`

    if (!supabase) {
      toast.error('Chưa cấu hình Supabase. Vui lòng thêm NEXT_PUBLIC_SUPABASE_URL và NEXT_PUBLIC_SUPABASE_ANON_KEY trước khi upload ảnh.')
      return
    }

    setUploading(true)
    try {
      // 1. Upload file vào bucket 'blog-thumbnails' (cần tạo bucket này trên Supabase dashboard và đặt public read)
      const { data, error: uploadError } = await supabase.storage
        .from('blog-thumbnails')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        })

      if (uploadError) throw uploadError

      // 2. Lấy public URL
      const { data: { publicUrl } } = supabase.storage
        .from('blog-thumbnails')
        .getPublicUrl(filePath)

      setValue('thumbnail_url', publicUrl, { shouldValidate: true })
      setPreviewImage(publicUrl)
      toast.success('Tải lên ảnh đại diện thành công!')
    } catch (err: any) {
      console.error(err)
      toast.error('Lỗi tải ảnh lên: ' + err.message + '. Vui lòng kiểm tra cấu hình Storage bucket "blog-thumbnails" trên Supabase.')
    } finally {
      setUploading(false)
    }
  }

  // Chuyển sang màn hình Edit bài viết
  const handleEditClick = (post: any) => {
    setEditingPostId(post.id)
    reset({
      title: post.title,
      slug: post.slug,
      content: post.content,
      excerpt: post.excerpt,
      thumbnail_url: post.thumbnail_url || '',
      seo_title: post.seo_title || '',
      seo_description: post.seo_description || '',
    })
    setPreviewImage(post.thumbnail_url || '')
    setView('edit')
  }

  // Chuyển sang màn hình thêm mới
  const handleCreateClick = () => {
    reset({
      title: '',
      slug: '',
      content: '',
      excerpt: '',
      thumbnail_url: '',
      seo_title: '',
      seo_description: '',
    })
    setPreviewImage('')
    setView('create')
  }

  // Submit form thêm mới hoặc cập nhật
  const onSubmit = async (data: BlogInput) => {
    startTransition(async () => {
      try {
        if (view === 'create') {
          await createBlogPost(data)
          toast.success('Đăng bài viết mới thành công!')
        } else if (view === 'edit' && editingPostId) {
          await updateBlogPost(editingPostId, data)
          toast.success('Cập nhật bài viết thành công!')
        }
        setView('list')
        loadPosts()
      } catch (err: any) {
        toast.error('Gửi bài viết thất bại: ' + err.message)
      }
    })
  }

  // Xóa bài viết
  const handleDeletePost = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa bài viết này không? Link SEO của bài viết sẽ bị mất.')) return

    try {
      await deleteBlogPost(id)
      toast.success('Xóa bài viết thành công!')
      loadPosts()
    } catch (err: any) {
      toast.error('Xóa bài viết thất bại: ' + err.message)
    }
  }

  return (
    <div className="space-y-6">
      {/* TIÊU ĐỀ & CTA */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            Quản Lý Bài Viết (CMS Blog)
          </h1>
          <p className="text-slate-500 text-sm">
            Viết và biên tập bài viết chia sẻ cẩm nang, củng cố SEO local Quảng Ngãi - Đà Nẵng.
          </p>
        </div>
        {view === 'list' && (
          <Button
            onClick={handleCreateClick}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md"
          >
            <Plus className="h-4.5 w-4.5 mr-1.5" /> Thêm bài viết mới
          </Button>
        )}
      </div>

      {/* DANH SÁCH BÀI VIẾT (VIEW LIST) */}
      {view === 'list' && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 font-semibold border-b border-slate-100 text-xs">
                  <th className="p-4 pl-6">Ảnh đại diện</th>
                  <th className="p-4">Tiêu đề bài viết</th>
                  <th className="p-4">Đường dẫn (Slug)</th>
                  <th className="p-4">Ngày đăng</th>
                  <th className="p-4 pr-6 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {posts.length > 0 ? (
                  posts.map((post) => (
                    <tr key={post.id} className="hover:bg-slate-50/30 transition-colors">
                      <td className="p-4 pl-6">
                        <div className="relative w-20 aspect-video rounded-lg overflow-hidden bg-slate-100 border">
                          <img
                            src={post.thumbnail_url}
                            alt={post.title}
                            className="object-cover w-full h-full"
                          />
                        </div>
                      </td>
                      <td className="p-4 font-bold text-slate-900 max-w-xs truncate">{post.title}</td>
                      <td className="p-4 text-xs font-mono text-slate-400">/{post.slug}</td>
                      <td className="p-4 text-xs flex items-center gap-1.5 pt-7">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        <span>{formatDate(post.created_at)}</span>
                      </td>
                      <td className="p-4 pr-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEditClick(post)}
                            className="h-8 w-8 text-slate-500 hover:text-blue-600 rounded-lg hover:bg-slate-100"
                            title="Sửa bài viết"
                          >
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeletePost(post.id)}
                            className="h-8 w-8 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50"
                            title="Xóa bài viết"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-400 text-xs">
                      Chưa có bài viết nào được đăng tải. Nhấp vào &quot;Thêm bài viết mới&quot; để tạo bài viết đầu tiên.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* FORM THÊM MỚI / SỬA BÀI VIẾT (VIEW CREATE / EDIT) */}
      {(view === 'create' || view === 'edit') && (
        <Card className="border-slate-100 bg-white rounded-2xl shadow-sm">
          <CardHeader className="border-b pb-4 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-bold text-slate-900">
                {view === 'create' ? 'Tạo Bài Viết Chuẩn SEO Mới' : 'Cập Nhật Nội Dung Bài Viết'}
              </CardTitle>
              <CardDescription className="text-xs">
                Soạn thảo nội dung, đăng tải ảnh đại diện và tùy biến thẻ SEO của bài viết.
              </CardDescription>
            </div>
            <Button
              variant="outline"
              onClick={() => setView('list')}
              className="border-slate-200 text-slate-600 rounded-xl"
            >
              <ArrowLeft className="h-4 w-4 mr-1.5" /> Quay lại
            </Button>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* BÊN TRÁI: THÔNG TIN BÀI VIẾT */}
                <div className="lg:col-span-8 space-y-4">
                  {/* Tiêu đề */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Tiêu đề bài viết <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="text"
                      placeholder="Kinh nghiệm đặt xe ghép Quảng Ngãi Đà Nẵng..."
                      {...register('title')}
                    />
                    {errors.title && (
                      <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
                    )}
                  </div>

                  {/* Slug */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Đường dẫn tĩnh (Slug) <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="text"
                      placeholder="kinh-nghiem-dat-xe-ghep-quang-ngai-da-nang"
                      {...register('slug')}
                    />
                    {errors.slug && (
                      <p className="text-red-500 text-xs mt-1">{errors.slug.message}</p>
                    )}
                  </div>

                  {/* Excerpt */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Tóm tắt bài viết (Excerpt) <span className="text-red-500">*</span>
                    </label>
                    <Textarea
                      placeholder="Mô tả ngắn gọn nội dung bài viết hiển thị trên danh sách blog..."
                      rows={2}
                      {...register('excerpt')}
                    />
                    {errors.excerpt && (
                      <p className="text-red-500 text-xs mt-1">{errors.excerpt.message}</p>
                    )}
                  </div>

                  {/* Content */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Nội dung chi tiết <span className="text-red-500">*</span>
                    </label>
                    <Textarea
                      placeholder="Soạn thảo nội dung chi tiết bài viết ở đây..."
                      rows={12}
                      {...register('content')}
                      className="font-sans whitespace-pre-line"
                    />
                    {errors.content && (
                      <p className="text-red-500 text-xs mt-1">{errors.content.message}</p>
                    )}
                  </div>
                </div>

                {/* BÊN PHẢI: THUMBNAIL VÀ CẤU HÌNH SEO */}
                <div className="lg:col-span-4 space-y-6">
                  {/* Thumbnail Upload */}
                  <div className="space-y-2.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Ảnh đại diện bài viết
                    </label>
                    
                    {/* Preview Image */}
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 border flex items-center justify-center">
                      {previewImage ? (
                        <img
                          src={previewImage}
                          alt="Thumbnail preview"
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <div className="text-center text-slate-400 text-xs flex flex-col items-center gap-1">
                          <ImageIcon className="h-8 w-8 text-slate-300" />
                          <span>Chưa có ảnh đại diện</span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Input
                        type="text"
                        placeholder="Nhập link ảnh hoặc upload bên cạnh"
                        {...register('thumbnail_url')}
                        className="text-xs flex-1"
                        onChange={(e) => {
                          setValue('thumbnail_url', e.target.value)
                          setPreviewImage(e.target.value)
                        }}
                      />
                      <div className="relative">
                        <Button
                          type="button"
                          disabled={uploading}
                          className="bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs h-10"
                        >
                          {uploading ? '...' : 'Upload'}
                        </Button>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleUploadImage}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </div>
                    </div>
                    {errors.thumbnail_url && (
                      <p className="text-red-500 text-xs mt-1">{errors.thumbnail_url.message}</p>
                    )}
                  </div>

                  {/* SEO CONFIG */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
                    <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider border-b pb-2 flex items-center gap-1.5">
                      <FileText className="h-4 w-4 text-blue-600" /> Tối ưu hóa SEO (Không bắt buộc)
                    </h4>

                    {/* SEO Title */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Thẻ tiêu đề SEO (SEO Title)
                      </label>
                      <Input
                        type="text"
                        placeholder="Nếu trống sẽ lấy tiêu đề bài viết"
                        {...register('seo_title')}
                        className="bg-white text-xs"
                      />
                    </div>

                    {/* SEO Description */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Thẻ mô tả SEO (SEO Description)
                      </label>
                      <Textarea
                        placeholder="Nếu trống sẽ lấy mô tả tóm tắt"
                        rows={3}
                        {...register('seo_description')}
                        className="bg-white text-xs"
                      />
                    </div>
                  </div>

                  {/* NÚT SUBMIT LƯU BÀI VIẾT */}
                  <Button
                    type="submit"
                    disabled={isPending || uploading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-1.5"
                  >
                    {isPending ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Save className="h-5 w-5" />
                    )}
                    <span>{view === 'create' ? 'Đăng bài viết mới' : 'Lưu cập nhật'}</span>
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
