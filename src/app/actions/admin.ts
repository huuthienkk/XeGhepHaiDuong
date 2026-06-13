'use server'

import { createClient } from '@/lib/supabase/server'
import { createPublicClient } from '@/lib/supabase/public'
import { revalidatePath } from 'next/cache'
import { blogSchema, type BlogInput } from '@/lib/validation'

// Helper kiểm tra quyền Admin
async function verifyAdmin() {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    throw new Error('Bạn chưa đăng nhập hoặc phiên đăng nhập đã hết hạn.')
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profileError || !profile || profile.role !== 'admin') {
    throw new Error('Bạn không có quyền truy cập chức năng này.')
  }

  return supabase
}

// 1. DASHBOARD STATS ACTIONS
export async function getAdminStats() {
  const supabase = await verifyAdmin()

  const todayStr = new Date().toISOString().split('T')[0]
  
  // Tổng số booking hôm nay
  const { count: bookingsToday, error: errToday } = await supabase
    .from('bookings')
    .select('*', { count: 'exact', head: true })
    .eq('departure_date', todayStr)

  // Tổng số booking trong tháng
  const startOfMonth = new Date()
  startOfMonth.setDate(1)
  const startOfMonthStr = startOfMonth.toISOString().split('T')[0]

  const { count: bookingsMonth, error: errMonth } = await supabase
    .from('bookings')
    .select('*', { count: 'exact', head: true })
    .gte('departure_date', startOfMonthStr)

  // Booking mới chờ xử lý
  const { count: bookingsNew, error: errNew } = await supabase
    .from('bookings')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'new')

  // Doanh thu ước tính tháng này (trạng thái: confirmed, running, completed)
  const { data: revenueData, error: errRevenue } = await supabase
    .from('bookings')
    .select('total_price')
    .gte('departure_date', startOfMonthStr)
    .in('status', ['confirmed', 'running', 'completed'])

  const totalRevenueMonth = (revenueData || []).reduce(
    (sum, item) => sum + Number(item.total_price),
    0
  )

  // Lấy 5 booking mới nhất
  const { data: recentBookings, error: errRecent } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  // Thống kê biểu đồ 7 ngày qua
  const chartData: { date: string; bookings: number; revenue: number }[] = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = d.toISOString().split('T')[0]

    const { data: dayBookings } = await supabase
      .from('bookings')
      .select('total_price, status')
      .eq('departure_date', dateStr)

    const count = dayBookings?.length || 0
    const rev = (dayBookings || [])
      .filter((b) => ['confirmed', 'running', 'completed'].includes(b.status))
      .reduce((sum, item) => sum + Number(item.total_price), 0)

    // Format ngày hiển thị DD/MM
    const label = `${d.getDate()}/${d.getMonth() + 1}`
    chartData.push({
      date: label,
      bookings: count,
      revenue: rev,
    })
  }

  return {
    bookingsToday: bookingsToday || 0,
    bookingsMonth: bookingsMonth || 0,
    bookingsNew: bookingsNew || 0,
    totalRevenueMonth,
    recentBookings: recentBookings || [],
    chartData,
  }
}

// 2. BOOKING ACTIONS
export async function getBookings(filters?: {
  status?: string
  search?: string
  page?: number
  limit?: number
}) {
  const supabase = await verifyAdmin()
  const page = filters?.page || 1
  const limit = filters?.limit || 10
  const from = (page - 1) * limit
  const to = from + limit - 1

  let query = supabase
    .from('bookings')
    .select('*', { count: 'exact' })

  if (filters?.status && filters.status !== 'all') {
    query = query.eq('status', filters.status)
  }

  if (filters?.search) {
    const searchVal = filters.search.trim()
    query = query.or(`customer_name.ilike.%${searchVal}%,phone.ilike.%${searchVal}%`)
  }

  const { data, count, error } = await query
    .order('created_at', { ascending: false })
    .range(from, to)

  if (error) throw new Error(error.message)

  return {
    bookings: data || [],
    totalCount: count || 0,
    totalPages: Math.ceil((count || 0) / limit),
    currentPage: page,
  }
}

export async function updateBookingStatus(id: string, status: string) {
  const supabase = await verifyAdmin()

  const { error } = await supabase
    .from('bookings')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/admin/bookings')
  revalidatePath('/admin/dashboard')
  return { success: true }
}

export async function deleteBooking(id: string) {
  const supabase = await verifyAdmin()

  const { error } = await supabase
    .from('bookings')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/admin/bookings')
  revalidatePath('/admin/dashboard')
  return { success: true }
}

// 3. PRICING ACTIONS
export async function getPricingList() {
  // Bảng giá hiển thị công khai nên ai cũng xem được, không dùng verifyAdmin
  const supabase = createPublicClient()
  if (!supabase) return []
  const { data, error } = await supabase
    .from('pricing')
    .select('*')
    .order('price_value', { ascending: true })

  if (error) throw new Error(error.message)
  return data
}

export async function updatePricing(key: string, value: number) {
  const supabase = await verifyAdmin()

  const { error } = await supabase
    .from('pricing')
    .update({ price_value: value, updated_at: new Date().toISOString() })
    .eq('key', key)

  if (error) throw new Error(error.message)
  revalidatePath('/admin/pricing')
  revalidatePath('/')
  revalidatePath('/dat-xe')
  return { success: true }
}

// 4. SCHEDULE ACTIONS
export async function getSchedules() {
  const supabase = createPublicClient()
  if (!supabase) return []
  const { data, error } = await supabase
    .from('schedules')
    .select('*')
    .order('departure_time', { ascending: true })

  if (error) throw new Error(error.message)
  return data
}

export async function createSchedule(departureTime: string, availableSeats: number) {
  const supabase = await verifyAdmin()

  const { error } = await supabase
    .from('schedules')
    .insert({ departure_time: departureTime, available_seats: availableSeats })

  if (error) throw new Error(error.message)
  revalidatePath('/admin/schedules')
  revalidatePath('/dat-xe')
  revalidatePath('/')
  return { success: true }
}

export async function updateSchedule(id: string, data: { departure_time?: string; available_seats?: number; status?: 'active' | 'inactive' }) {
  const supabase = await verifyAdmin()

  const { error } = await supabase
    .from('schedules')
    .update(data)
    .eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/admin/schedules')
  revalidatePath('/dat-xe')
  revalidatePath('/')
  return { success: true }
}

export async function deleteSchedule(id: string) {
  const supabase = await verifyAdmin()

  const { error } = await supabase
    .from('schedules')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/admin/schedules')
  revalidatePath('/dat-xe')
  revalidatePath('/')
  return { success: true }
}

// 5. BLOG CMS ACTIONS
export async function getBlogPosts() {
  const supabase = createPublicClient()
  if (!supabase) return []
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data
}

export async function getBlogPostBySlug(slug: string) {
  const supabase = createPublicClient()
  if (!supabase) return null
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error) return null
  return data
}

export async function createBlogPost(rawInput: BlogInput) {
  const supabase = await verifyAdmin()

  // Validate bằng Zod
  const validation = blogSchema.safeParse(rawInput)
  if (!validation.success) {
    throw new Error('Dữ liệu bài viết không hợp lệ: ' + JSON.stringify(validation.error.flatten().fieldErrors))
  }

  const data = validation.data
  const { error } = await supabase
    .from('blog_posts')
    .insert({
      title: data.title,
      slug: data.slug,
      content: data.content,
      excerpt: data.excerpt,
      thumbnail_url: data.thumbnail_url || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800',
      seo_title: data.seo_title || data.title,
      seo_description: data.seo_description || data.excerpt,
    })

  if (error) throw new Error(error.message)
  revalidatePath('/admin/blog')
  revalidatePath('/blog')
  return { success: true }
}

export async function updateBlogPost(id: string, rawInput: BlogInput) {
  const supabase = await verifyAdmin()

  const validation = blogSchema.safeParse(rawInput)
  if (!validation.success) {
    throw new Error('Dữ liệu bài viết không hợp lệ: ' + JSON.stringify(validation.error.flatten().fieldErrors))
  }

  const data = validation.data
  const { error } = await supabase
    .from('blog_posts')
    .update({
      title: data.title,
      slug: data.slug,
      content: data.content,
      excerpt: data.excerpt,
      thumbnail_url: data.thumbnail_url,
      seo_title: data.seo_title,
      seo_description: data.seo_description,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/admin/blog')
  revalidatePath('/blog')
  revalidatePath(`/blog/${data.slug}`)
  return { success: true }
}

export async function deleteBlogPost(id: string) {
  const supabase = await verifyAdmin()

  // Tìm slug để revalidate trang blog chi tiết
  const { data: post } = await supabase
    .from('blog_posts')
    .select('slug')
    .eq('id', id)
    .single()

  const { error } = await supabase
    .from('blog_posts')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
  
  revalidatePath('/admin/blog')
  revalidatePath('/blog')
  if (post?.slug) {
    revalidatePath(`/blog/${post.slug}`)
  }
  return { success: true }
}

// 6. SYSTEM SETTINGS ACTIONS
export async function getSystemSettings() {
  const supabase = createPublicClient()
  if (!supabase) return {}
  const { data, error } = await supabase
    .from('settings')
    .select('*')

  if (error) throw new Error(error.message)

  const settingsMap: Record<string, string> = {}
  data.forEach((item) => {
    settingsMap[item.key] = item.value
  })

  return settingsMap
}

export async function updateSystemSetting(key: string, value: string) {
  const supabase = await verifyAdmin()

  const { error } = await supabase
    .from('settings')
    .update({ value, updated_at: new Date().toISOString() })
    .eq('key', key)

  if (error) throw new Error(error.message)
  
  revalidatePath('/')
  revalidatePath('/lien-he')
  revalidatePath('/admin/settings')
  return { success: true }
}

// 7. FAQS & REVIEWS (HỖ TRỢ TRANG CHỦ)
export async function getFaqs(category?: string) {
  const supabase = createPublicClient()
  if (!supabase) return []
  let query = supabase.from('faqs').select('*')
  if (category && category !== 'all') {
    query = query.eq('category', category)
  }
  const { data, error } = await query.order('created_at', { ascending: true })
  if (error) throw new Error(error.message)
  return data
}

export async function getReviews() {
  const supabase = createPublicClient()
  if (!supabase) return []
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('is_visible', true)
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data
}
