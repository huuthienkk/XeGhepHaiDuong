import Link from 'next/link'
import {
  ClipboardList,
  DollarSign,
  TrendingUp,
  Clock,
  ChevronRight,
  Plus,
  Car,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getAdminStats } from '@/app/actions/admin'
import { formatCurrency, formatDate } from '@/lib/utils'
import DashboardChart from '@/components/admin/dashboard-chart'

export const revalidate = 0 // Đảm bảo luôn lấy dữ liệu mới nhất (no-store / dynamic)

const statusBadges: Record<string, { label: string; className: string }> = {
  new: { label: 'Mới đặt', className: 'bg-blue-100 text-blue-800 border-blue-200' },
  called: { label: 'Đã gọi', className: 'bg-amber-100 text-amber-800 border-amber-200' },
  confirmed: { label: 'Xác nhận', className: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  running: { label: 'Đang chạy', className: 'bg-purple-100 text-purple-800 border-purple-200' },
  completed: { label: 'Hoàn thành', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  cancelled: { label: 'Đã hủy', className: 'bg-rose-100 text-rose-800 border-rose-200' },
}

const serviceNames: Record<string, string> = {
  xe_ghep_bien: 'Ghép biển',
  xe_ghep_cao_toc: 'Ghép cao tốc',
  bao_xe_4: 'Bao xe 4 chỗ',
  bao_xe_7: 'Bao xe 7 chỗ',
  gui_hang: 'Gửi hàng',
}

export default async function AdminDashboardPage() {
  let stats: any = {
    bookingsToday: 0,
    bookingsMonth: 0,
    bookingsNew: 0,
    totalRevenueMonth: 0,
    recentBookings: [],
    chartData: [],
  }

  try {
    stats = await getAdminStats()
  } catch (err) {
    console.error('Lỗi tải số liệu thống kê:', err)
  }

  return (
    <div className="space-y-8">
      {/* TIÊU ĐỀ */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            Bảng Điều Khiển
          </h1>
          <p className="text-slate-500 text-sm">
            Tổng quan hoạt động điều hành và kinh doanh nhà xe hôm nay
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/bookings">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md shadow-blue-200 font-semibold text-sm">
              <ClipboardList className="h-4 w-4 mr-2" /> Quản lý đặt chuyến
            </Button>
          </Link>
        </div>
      </div>

      {/* THỐNG KÊ NHANH CARD GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Số booking hôm nay */}
        <Card className="border-slate-100 bg-white rounded-2xl shadow-sm overflow-hidden relative">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-600" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Khách Đi Hôm Nay
            </CardTitle>
            <Clock className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-black text-slate-900">
              {stats.bookingsToday} <span className="text-sm font-normal text-slate-500">chuyến</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-emerald-500" />
              <span>Chuyến khởi hành trong ngày</span>
            </p>
          </CardContent>
        </Card>

        {/* Tổng đặt xe tháng này */}
        <Card className="border-slate-100 bg-white rounded-2xl shadow-sm overflow-hidden relative">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-600" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Tổng Đặt Xe Tháng Này
            </CardTitle>
            <ClipboardList className="h-5 w-5 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-black text-slate-900">
              {stats.bookingsMonth} <span className="text-sm font-normal text-slate-500">lượt</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
              <span>Được tính từ đầu tháng Dương lịch</span>
            </p>
          </CardContent>
        </Card>

        {/* Đặt xe mới chờ gọi */}
        <Card className="border-slate-100 bg-white rounded-2xl shadow-sm overflow-hidden relative">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Yêu Cầu Mới Chờ Gọi
            </CardTitle>
            <AlertCircle className="h-5 w-5 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-black text-slate-900 flex items-center gap-2">
              <span>{stats.bookingsNew}</span>
              {stats.bookingsNew > 0 && (
                <Badge className="bg-amber-100 text-amber-800 border-amber-200 animate-pulse text-[10px] font-bold">
                  Cần xử lý
                </Badge>
              )}
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              Khách hàng đặt trên web chưa gọi điện xác nhận
            </p>
          </CardContent>
        </Card>

        {/* Doanh thu ước tính tháng này */}
        <Card className="border-slate-100 bg-white rounded-2xl shadow-sm overflow-hidden relative">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-600" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Ước Tính Doanh Thu Tháng
            </CardTitle>
            <DollarSign className="h-5 w-5 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-black text-emerald-600">
              {formatCurrency(stats.totalRevenueMonth)}
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              Doanh thu từ các chuyến đã xác nhận/hoàn thành
            </p>
          </CardContent>
        </Card>
      </div>

      {/* BIỂU ĐỒ DOANH THU & ĐẶT XE */}
      <DashboardChart data={stats.chartData} />

      {/* BẢNG ĐẶT XE MỚI NHẤT */}
      <Card className="border-slate-100 bg-white rounded-2xl shadow-sm">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Yêu Cầu Đặt Chuyến Gần Đây</h3>
            <p className="text-slate-500 text-xs">Danh sách các khách hàng đăng ký đặt xe mới gửi lên hệ thống</p>
          </div>
          <Link href="/admin/bookings" className="text-blue-600 text-xs font-bold hover:underline flex items-center gap-0.5">
            <span>Xem tất cả</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 font-semibold border-b border-slate-100 text-xs">
                <th className="p-4 pl-6">Khách hàng</th>
                <th className="p-4">Số điện thoại</th>
                <th className="p-4">Tuyến đi</th>
                <th className="p-4">Ngày / Giờ đi</th>
                <th className="p-4">Dịch vụ</th>
                <th className="p-4">Trạng thái</th>
                <th className="p-4 pr-6 text-right">Giá tiền</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {stats.recentBookings.length > 0 ? (
                stats.recentBookings.map((booking: any) => {
                  const badge = statusBadges[booking.status] || { label: booking.status, className: '' }
                  return (
                    <tr key={booking.id} className="hover:bg-slate-50/30 transition-colors">
                      <td className="p-4 pl-6 font-bold text-slate-900">{booking.customer_name}</td>
                      <td className="p-4">{booking.phone}</td>
                      <td className="p-4 text-xs">
                        <span className="font-medium text-slate-800 block">Đón: {booking.pickup_location}</span>
                        <span className="text-slate-400 block mt-0.5">Trả: {booking.dropoff_location}</span>
                      </td>
                      <td className="p-4 text-xs">
                        <span className="font-medium text-slate-800 block">{formatDate(booking.departure_date)}</span>
                        <span className="text-slate-400 block mt-0.5">{booking.departure_time}</span>
                      </td>
                      <td className="p-4 text-xs font-semibold text-slate-600">
                        {serviceNames[booking.service_type] || booking.service_type}
                      </td>
                      <td className="p-4">
                        <Badge className={`rounded-full border shadow-none px-2.5 py-0.5 font-bold text-[10px] ${badge.className}`}>
                          {badge.label}
                        </Badge>
                      </td>
                      <td className="p-4 pr-6 text-right font-black text-slate-900">
                        {formatCurrency(booking.total_price)}
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400 text-xs">
                    Chưa có lượt đặt xe nào gần đây.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
