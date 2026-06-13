'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  CalendarDays,
  FileText,
  DollarSign,
  Settings,
  LogOut,
  Car,
  ChevronRight,
  ClipboardList
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

const menuItems = [
  { href: '/admin/dashboard', label: 'Tổng quan', icon: LayoutDashboard },
  { href: '/admin/bookings', label: 'Quản lý Đặt xe', icon: ClipboardList },
  { href: '/admin/schedules', label: 'Quản lý Lịch', icon: CalendarDays },
  { href: '/admin/pricing', label: 'Quản lý Giá', icon: DollarSign },
  { href: '/admin/blog', label: 'Quản lý Blog', icon: FileText },
  { href: '/admin/settings', label: 'Cài đặt hệ thống', icon: Settings },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    try {
      if (!supabase) {
        toast.error('Chưa cấu hình Supabase nên không thể đăng xuất phiên quản trị.')
        router.push('/admin/login')
        return
      }

      const { error } = await supabase.auth.signOut()
      if (error) throw error
      toast.success('Đã đăng xuất tài khoản quản trị.')
      router.push('/admin/login')
      router.refresh()
    } catch (err: any) {
      toast.error('Lỗi khi đăng xuất: ' + err.message)
    }
  }

  return (
    <aside className="w-64 bg-slate-900 text-slate-400 flex flex-col h-screen sticky top-0 border-r border-slate-800">
      {/* Brand logo */}
      <div className="h-16 flex items-center gap-2 px-6 border-b border-slate-800">
        <div className="bg-blue-600 text-white p-1.5 rounded-lg">
          <Car className="h-5 w-5" />
        </div>
        <div>
          <span className="font-bold text-white text-sm block leading-tight">
            Admin Portal
          </span>
          <span className="text-[10px] text-blue-400 font-semibold tracking-wider uppercase block">
            Xe Ghép QN - ĐN
          </span>
        </div>
      </div>

      {/* Menu links */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all group',
                isActive
                  ? 'text-white bg-blue-600'
                  : 'hover:text-white hover:bg-slate-800'
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className="h-4.5 w-4.5" />
                <span>{item.label}</span>
              </div>
              <ChevronRight
                className={cn(
                  'h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity',
                  isActive && 'opacity-100 text-blue-200'
                )}
              />
            </Link>
          )
        })}
      </nav>

      {/* Bottom Profile / Logout */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl hover:text-white hover:bg-red-500/10 hover:text-red-400 transition-all"
        >
          <LogOut className="h-4.5 w-4.5" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </aside>
  )
}
