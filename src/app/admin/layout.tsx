import AdminSidebar from '@/components/admin/sidebar'
import { headers } from 'next/headers'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Đọc pathname từ headers để biết có đang ở trang login không
  const headersList = await headers()
  const activePathname = headersList.get('x-pathname') || ''
  
  const isLoginPage = activePathname.endsWith('/admin/login')

  if (isLoginPage) {
    return <div className="min-h-screen bg-slate-900 flex items-center justify-center">{children}</div>
  }

  return (
    <div className="flex bg-slate-50 min-h-screen">
      {/* Sidebar quản trị */}
      <AdminSidebar />
      
      {/* Khung làm việc chính */}
      <main className="flex-1 h-screen overflow-y-auto p-8 lg:p-10">
        {children}
      </main>
    </div>
  )
}
