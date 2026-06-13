'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Car, Lock, Mail, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { loginSchema, type LoginInput } from '@/lib/validation'
import { createClient } from '@/lib/supabase/client'

export default function AdminLoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (data: LoginInput) => {
    setLoading(true)
    try {
      if (!supabase) {
        throw new Error('Chưa cấu hình Supabase. Vui lòng thêm NEXT_PUBLIC_SUPABASE_URL và NEXT_PUBLIC_SUPABASE_ANON_KEY vào .env.local.')
      }

      // Đăng nhập qua Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      })

      if (authError) throw authError

      // Kiểm tra xem user có quyền admin không từ profiles
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', authData.user.id)
        .single()

      if (profileError || !profile || profile.role !== 'admin') {
        // Đăng xuất ngay lập tức nếu không phải admin
        await supabase.auth.signOut()
        throw new Error('Tài khoản của bạn không có quyền truy cập trang quản trị.')
      }

      toast.success('Đăng nhập thành công! Đang chuyển hướng...')
      router.push('/admin/dashboard')
      router.refresh()
    } catch (err: any) {
      console.error(err)
      toast.error(err.message || 'Email hoặc mật khẩu không chính xác.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md p-4">
      <Card className="border-slate-800 bg-slate-950 text-white shadow-2xl rounded-2xl overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600" />
        
        <CardHeader className="space-y-3 text-center pt-8">
          <div className="bg-blue-600 text-white p-3 rounded-2xl w-fit mx-auto shadow-lg shadow-blue-500/20">
            <Car className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="text-xl md:text-2xl font-black tracking-tight">
              Quản Trị Nhà Xe
            </CardTitle>
            <CardDescription className="text-slate-400 text-xs">
              Đăng nhập hệ thống điều hành xe ghép Quảng Ngãi - Đà Nẵng
            </CardDescription>
          </div>
        </CardHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            {/* EMAIL */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-blue-500" />
                Email quản trị
              </label>
              <Input
                type="email"
                placeholder="admin@xeghepquangngaidanang.com"
                {...register('email')}
                className="bg-slate-900 border-slate-800 text-white focus-visible:ring-blue-500 placeholder:text-slate-600"
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* PASSWORD */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-blue-500" />
                Mật khẩu
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                {...register('password')}
                className="bg-slate-900 border-slate-800 text-white focus-visible:ring-blue-500 placeholder:text-slate-600"
              />
              {errors.password && (
                <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>
              )}
            </div>
          </CardContent>

          <CardFooter className="pb-8 pt-4">
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4.5 w-4.5 animate-spin" />
                  <span>Đang xác thực...</span>
                </>
              ) : (
                <span>Đăng nhập hệ thống</span>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>
      
      {/* Ghi chú tài khoản mặc định dưới card đăng nhập để thuận tiện kiểm tra */}
      <div className="text-center mt-6 text-xs text-slate-500 space-y-1">
        <p>Tài khoản mẫu: <span className="text-slate-400 font-semibold">admin@xeghepquangngaidanang.com</span></p>
        <p>Mật khẩu: <span className="text-slate-400 font-semibold">Admin@123456</span></p>
      </div>
    </div>
  )
}
