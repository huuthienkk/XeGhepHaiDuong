import { z } from 'zod'

// Biểu thức chính quy kiểm tra số điện thoại Việt Nam hợp lệ
const phoneRegex = /^(03|05|07|08|09)\d{8}$/

export const bookingSchema = z.object({
  customerName: z
    .string()
    .min(2, 'Họ tên phải có ít nhất 2 ký tự')
    .max(50, 'Họ tên không được vượt quá 50 ký tự')
    .transform((val) => val.trim()),
  phone: z
    .string()
    .regex(phoneRegex, 'Số điện thoại không hợp lệ (Ví dụ: 0971242139)'),
  pickupLocation: z
    .string()
    .min(5, 'Vui lòng cung cấp chi tiết điểm đón (Ít nhất 5 ký tự)')
    .transform((val) => val.trim()),
  dropoffLocation: z
    .string()
    .min(5, 'Vui lòng cung cấp chi tiết điểm trả (Ít nhất 5 ký tự)')
    .transform((val) => val.trim()),
  departureDate: z.date({
    message: 'Vui lòng chọn ngày đi',
  }),
  departureTime: z
    .string()
    .min(1, 'Vui lòng chọn khung giờ khởi hành'),
  guestsCount: z
    .number()
    .int()
    .min(1, 'Số lượng hành khách tối thiểu là 1 người')
    .max(16, 'Số lượng hành khách tối đa là 16 người'),
  serviceType: z.enum([
    'xe_ghep_bien',
    'xe_ghep_cao_toc',
    'bao_xe_4',
    'bao_xe_7',
    'gui_hang',
  ], {
    message: 'Vui lòng chọn loại dịch vụ',
  }),
  notes: z
    .string()
    .max(500, 'Ghi chú không được dài quá 500 ký tự')
    .optional(),
})

export type BookingInput = z.infer<typeof bookingSchema>

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Vui lòng nhập Email')
    .email('Địa chỉ Email không hợp lệ'),
  password: z
    .string()
    .min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
})

export type LoginInput = z.infer<typeof loginSchema>

export const blogSchema = z.object({
  title: z
    .string()
    .min(5, 'Tiêu đề bài viết phải có ít nhất 5 ký tự')
    .max(150, 'Tiêu đề bài viết không dài quá 150 ký tự'),
  slug: z
    .string()
    .min(5, 'Slug bài viết phải có ít nhất 5 ký tự')
    .regex(/^[a-z0-9-]+$/, 'Slug chỉ chứa chữ thường, số và dấu gạch ngang'),
  content: z
    .string()
    .min(20, 'Nội dung bài viết phải chứa ít nhất 20 ký tự'),
  excerpt: z
    .string()
    .min(10, 'Tóm tắt bài viết phải chứa ít nhất 10 ký tự')
    .max(300, 'Tóm tắt bài viết không được quá 300 ký tự'),
  thumbnail_url: z
    .string()
    .url('Đường dẫn hình ảnh không hợp lệ')
    .or(z.literal(''))
    .optional(),
  seo_title: z
    .string()
    .max(100, 'SEO Title không dài quá 100 ký tự')
    .optional(),
  seo_description: z
    .string()
    .max(200, 'SEO Description không dài quá 200 ký tự')
    .optional(),
})


export type BlogInput = z.infer<typeof blogSchema>
