'use client'

import { useState, useEffect, useTransition } from 'react'
import {
  Search,
  Filter,
  Trash2,
  PhoneCall,
  CheckCircle,
  Eye,
  XCircle,
  Loader2,
  Calendar,
  User,
  Phone,
  MapPin,
  FileText
} from 'lucide-react'
import { toast } from 'sonner'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { getBookings, updateBookingStatus, deleteBooking } from '@/app/actions/admin'
import { formatCurrency, formatDate } from '@/lib/utils'

const statusFilters = [
  { value: 'all', label: 'Tất cả trạng thái' },
  { value: 'new', label: 'Mới đặt' },
  { value: 'called', label: 'Đã gọi' },
  { value: 'confirmed', label: 'Đã xác nhận' },
  { value: 'running', label: 'Đang chạy' },
  { value: 'completed', label: 'Hoàn thành' },
  { value: 'cancelled', label: 'Đã hủy' },
]

const statusBadges: Record<string, { label: string; className: string }> = {
  new: { label: 'Mới đặt', className: 'bg-blue-100 text-blue-800 border-blue-200' },
  called: { label: 'Đã gọi', className: 'bg-amber-100 text-amber-800 border-amber-200' },
  confirmed: { label: 'Xác nhận', className: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  running: { label: 'Đang chạy', className: 'bg-purple-100 text-purple-800 border-purple-200' },
  completed: { label: 'Hoàn thành', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  cancelled: { label: 'Đã hủy', className: 'bg-rose-100 text-rose-800 border-rose-200' },
}

const serviceNames: Record<string, string> = {
  xe_ghep_bien: 'Ghép đường biển',
  xe_ghep_cao_toc: 'Ghép đường cao tốc',
  bao_xe_4: 'Bao xe 4 chỗ',
  bao_xe_7: 'Bao xe 7 chỗ',
  gui_hang: 'Gửi hàng hóa',
}

export default function AdminBookingsPage() {
  const [isPending, startTransition] = useTransition()
  const [bookings, setBookings] = useState<any[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [selectedBooking, setSelectedBooking] = useState<any>(null)

  // Debounce tìm kiếm
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery)
      setCurrentPage(1)
    }, 400)
    return () => clearTimeout(timer)
  }, [searchQuery])

  // Fetch dữ liệu từ Server Actions
  const loadData = async () => {
    try {
      const data = await getBookings({
        status: statusFilter,
        search: debouncedSearch,
        page: currentPage,
        limit: 10,
      })
      setBookings(data.bookings)
      setTotalCount(data.totalCount)
      setTotalPages(data.totalPages)
    } catch (err: any) {
      toast.error('Lỗi khi tải danh sách: ' + err.message)
    }
  }

  useEffect(() => {
    loadData()
  }, [statusFilter, debouncedSearch, currentPage])

  // Xử lý đổi trạng thái booking
  const handleStatusChange = async (id: string, newStatus: string) => {
    startTransition(async () => {
      try {
        await updateBookingStatus(id, newStatus)
        toast.success('Cập nhật trạng thái đặt xe thành công!')
        loadData()
        if (selectedBooking && selectedBooking.id === id) {
          setSelectedBooking({ ...selectedBooking, status: newStatus })
        }
      } catch (err: any) {
        toast.error('Cập nhật thất bại: ' + err.message)
      }
    })
  }

  // Xử lý xóa booking
  const handleDeleteBooking = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa vĩnh viễn đặt xe này không?')) return

    try {
      await deleteBooking(id)
      toast.success('Xóa đặt xe thành công!')
      loadData()
    } catch (err: any) {
      toast.error('Xóa thất bại: ' + err.message)
    }
  }

  return (
    <div className="space-y-6">
      {/* TIÊU ĐỀ */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
          Quản Lý Đặt Chuyến (Bookings)
        </h1>
        <p className="text-slate-500 text-sm">
          Danh sách khách hàng đăng ký đi xe ghép, bao xe, gửi hàng.
        </p>
      </div>

      {/* SEARCH VÀ FILTER */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-white p-4.5 rounded-2xl shadow-sm border border-slate-100">
        {/* Thanh tìm kiếm */}
        <div className="sm:col-span-6 relative">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <Input
            type="text"
            placeholder="Tìm kiếm theo tên khách hàng hoặc số điện thoại..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Bộ lọc trạng thái */}
        <div className="sm:col-span-4">
          <Select value={statusFilter} onValueChange={(val) => { setStatusFilter(val || 'all'); setCurrentPage(1) }}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Lọc trạng thái" />
            </SelectTrigger>
            <SelectContent>
              {statusFilters.map((sf) => (
                <SelectItem key={sf.value} value={sf.value}>
                  {sf.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="sm:col-span-2 flex items-center justify-end text-xs text-slate-500 font-bold">
          Tổng số: {totalCount} bản ghi
        </div>
      </div>

      {/* BẢNG DỮ LIỆU CHÍNH */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 font-semibold border-b border-slate-100 text-xs">
                <th className="p-4 pl-6">Khách hàng</th>
                <th className="p-4">Số điện thoại</th>
                <th className="p-4">Điểm Đón / Trả</th>
                <th className="p-4">Ngày / Khung Giờ</th>
                <th className="p-4">Dịch vụ</th>
                <th className="p-4">Trạng thái</th>
                <th className="p-4 text-right">Tổng tiền</th>
                <th className="p-4 pr-6 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {bookings.length > 0 ? (
                bookings.map((booking) => {
                  const badge = statusBadges[booking.status] || { label: booking.status, className: '' }
                  return (
                    <tr key={booking.id} className="hover:bg-slate-50/30 transition-colors">
                      <td className="p-4 pl-6 font-bold text-slate-900">{booking.customer_name}</td>
                      <td className="p-4">
                        <a href={`tel:${booking.phone}`} className="text-blue-600 hover:underline font-semibold">
                          {booking.phone}
                        </a>
                      </td>
                      <td className="p-4 text-xs max-w-[200px] truncate">
                        <span className="font-medium text-slate-800 block">Đón: {booking.pickup_location}</span>
                        <span className="text-slate-400 block mt-0.5">Trả: {booking.dropoff_location}</span>
                      </td>
                      <td className="p-4 text-xs">
                        <span className="font-medium text-slate-800 block">{formatDate(booking.departure_date)}</span>
                        <span className="text-slate-400 block mt-0.5">{booking.departure_time}</span>
                      </td>
                      <td className="p-4 text-xs font-semibold text-slate-600">
                        {serviceNames[booking.service_type] || booking.service_type}
                        <span className="text-[10px] text-slate-400 block mt-0.5">({booking.guests_count} khách)</span>
                      </td>
                      <td className="p-4">
                        {/* Dropdown thay đổi trạng thái nhanh */}
                        <Select
                          disabled={isPending}
                          value={booking.status}
                          onValueChange={(val) => handleStatusChange(booking.id, val)}
                        >
                          <SelectTrigger className={`h-8 w-[120px] rounded-full border shadow-none px-2 text-[11px] font-bold ${badge.className}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new">Mới đặt</SelectItem>
                            <SelectItem value="called">Đã gọi</SelectItem>
                            <SelectItem value="confirmed">Xác nhận</SelectItem>
                            <SelectItem value="running">Đang chạy</SelectItem>
                            <SelectItem value="completed">Hoàn thành</SelectItem>
                            <SelectItem value="cancelled">Đã hủy</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="p-4 text-right font-black text-slate-900">
                        {formatCurrency(booking.total_price)}
                      </td>
                      <td className="p-4 pr-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Nút Xem Chi Tiết */}
                          <Dialog>
                            <DialogTrigger
                              onClick={() => setSelectedBooking(booking)}
                              className="h-8 w-8 text-slate-500 hover:text-blue-600 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                              title="Xem chi tiết"
                            >
                              <Eye className="h-4 w-4" />
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                              <DialogHeader>
                                <DialogTitle className="text-lg font-black text-slate-900 border-b pb-3 flex items-center gap-2">
                                  Chi Tiết Khách Hàng Đặt Xe
                                </DialogTitle>
                                <DialogDescription>
                                  ID đặt chuyến: <span className="text-slate-400 font-mono text-[10px]">{selectedBooking?.id}</span>
                                </DialogDescription>
                              </DialogHeader>
                              
                              {selectedBooking && (
                                <div className="space-y-4 text-sm text-slate-700 py-2">
                                  {/* Khách hàng */}
                                  <div className="flex items-start gap-3">
                                    <User className="h-4.5 w-4.5 text-blue-600 mt-0.5" />
                                    <div>
                                      <span className="text-slate-400 text-xs block">Họ và tên khách hàng</span>
                                      <span className="font-bold text-slate-900">{selectedBooking.customer_name}</span>
                                    </div>
                                  </div>

                                  {/* SĐT */}
                                  <div className="flex items-start gap-3">
                                    <Phone className="h-4.5 w-4.5 text-blue-600 mt-0.5" />
                                    <div>
                                      <span className="text-slate-400 text-xs block">Số điện thoại liên hệ</span>
                                      <a href={`tel:${selectedBooking.phone}`} className="font-bold text-blue-600 hover:underline">
                                        {selectedBooking.phone}
                                      </a>
                                    </div>
                                  </div>

                                  {/* Tuyến đi đón trả */}
                                  <div className="flex items-start gap-3">
                                    <MapPin className="h-4.5 w-4.5 text-blue-600 mt-0.5" />
                                    <div>
                                      <span className="text-slate-400 text-xs block">Chi tiết tuyến đi</span>
                                      <p className="font-medium text-slate-900"><strong className="text-xs text-slate-500 block">ĐÓN:</strong> {selectedBooking.pickup_location}</p>
                                      <p className="font-medium text-slate-900 mt-1"><strong className="text-xs text-slate-500 block">TRẢ:</strong> {selectedBooking.dropoff_location}</p>
                                    </div>
                                  </div>

                                  {/* Ngày giờ khởi hành */}
                                  <div className="flex items-start gap-3">
                                    <Calendar className="h-4.5 w-4.5 text-blue-600 mt-0.5" />
                                    <div>
                                      <span className="text-slate-400 text-xs block">Thời gian xuất phát</span>
                                      <span className="font-bold text-slate-900">
                                        {formatDate(selectedBooking.departure_date)} ({selectedBooking.departure_time})
                                      </span>
                                    </div>
                                  </div>

                                  {/* Giá vé và số khách */}
                                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
                                    <div>
                                      <span className="text-slate-400 text-xs block">Tổng cước phí</span>
                                      <span className="font-black text-lg text-blue-600">
                                        {formatCurrency(selectedBooking.total_price)}
                                      </span>
                                    </div>
                                    <div className="text-right">
                                      <span className="text-slate-400 text-xs block">Dịch vụ</span>
                                      <span className="font-bold text-slate-900 text-xs">
                                        {serviceNames[selectedBooking.service_type]} ({selectedBooking.guests_count} khách)
                                      </span>
                                    </div>
                                  </div>

                                  {/* Ghi chú */}
                                  {selectedBooking.notes && (
                                    <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl border border-dashed">
                                      <FileText className="h-4.5 w-4.5 text-slate-400 mt-0.5" />
                                      <div>
                                        <span className="text-slate-400 text-xs block">Ghi chú của khách hàng</span>
                                        <span className="text-slate-600 text-xs">{selectedBooking.notes}</span>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>

                          {/* Nút Xóa Booking */}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteBooking(booking.id)}
                            className="h-8 w-8 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50"
                            title="Xóa đặt xe"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400 text-xs">
                    Không tìm thấy đặt xe nào phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PHÂN TRANG */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-white text-xs">
            <span className="text-slate-500 font-medium">
              Trang {currentPage} trên {totalPages}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((c) => Math.max(1, c - 1))}
                className="h-8 font-semibold rounded-xl"
              >
                Trước
              </Button>
              <Button
                variant="outline"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((c) => Math.min(totalPages, c + 1))}
                className="h-8 font-semibold rounded-xl"
              >
                Sau
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
