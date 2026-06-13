'use client'

import { useState, useEffect, useTransition } from 'react'
import { Plus, Trash2, Clock, Users, Save, Loader2, Power } from 'lucide-react'
import { toast } from 'sonner'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { getSchedules, createSchedule, updateSchedule, deleteSchedule } from '@/app/actions/admin'

export default function AdminSchedulesPage() {
  const [isPending, startTransition] = useTransition()
  const [schedules, setSchedules] = useState<any[]>([])
  
  // State form thêm mới
  const [newTime, setNewTime] = useState('')
  const [newSeats, setNewSeats] = useState('4')

  const loadSchedules = async () => {
    try {
      const data = await getSchedules()
      setSchedules(data)
    } catch (err: any) {
      toast.error('Lỗi khi tải danh sách lịch chạy: ' + err.message)
    }
  }

  useEffect(() => {
    loadSchedules()
  }, [])

  // Xử lý tạo mới lịch chạy
  const handleCreateSchedule = async (e: React.FormEvent) => {
    e.preventDefault()
    const time = newTime.trim()
    if (!time) {
      toast.error('Vui lòng nhập khung giờ chạy (Ví dụ: 04:00 - 05:00).')
      return
    }

    const seats = parseInt(newSeats)
    if (isNaN(seats) || seats <= 0) {
      toast.error('Số lượng ghế trống phải lớn hơn 0.')
      return
    }

    startTransition(async () => {
      try {
        await createSchedule(time, seats)
        toast.success('Thêm khung giờ chạy xe thành công!')
        setNewTime('')
        setNewSeats('4')
        loadSchedules()
      } catch (err: any) {
        toast.error('Thêm thất bại: ' + err.message)
      }
    })
  }

  // Cập nhật trạng thái của lịch chạy (Active/Inactive)
  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'active' ? 'inactive' : 'active'
    startTransition(async () => {
      try {
        await updateSchedule(id, { status: nextStatus })
        toast.success('Đã cập nhật trạng thái hoạt động khung giờ.')
        loadSchedules()
      } catch (err: any) {
        toast.error('Lỗi cập nhật: ' + err.message)
      }
    })
  }

  // Cập nhật số ghế trống nhanh
  const handleSeatsUpdate = async (id: string, seatsVal: string) => {
    const seats = parseInt(seatsVal)
    if (isNaN(seats) || seats < 1) return

    startTransition(async () => {
      try {
        await updateSchedule(id, { available_seats: seats })
        toast.success('Đã cập nhật số ghế chạy mặc định.')
        loadSchedules()
      } catch (err: any) {
        toast.error('Lỗi cập nhật ghế: ' + err.message)
      }
    })
  }

  // Xóa lịch chạy
  const handleDeleteSchedule = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa khung giờ chạy này không? Đặt xe của khách hàng đã chọn khung giờ này có thể bị ảnh hưởng.')) return

    try {
      await deleteSchedule(id)
      toast.success('Xóa khung giờ chạy thành công!')
      loadSchedules()
    } catch (err: any) {
      toast.error('Xóa thất bại: ' + err.message)
    }
  }

  return (
    <div className="space-y-8 max-w-5xl">
      {/* TIÊU ĐỀ */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
          Quản Lý Lịch Chạy Cố Định
        </h1>
        <p className="text-slate-500 text-sm">
          Thiết lập các khung giờ chạy xe cố định trong ngày, số lượng ghế mặc định cho xe ghép và trạng thái hoạt động.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* CỘT TRÁI: FORM THÊM MỚI */}
        <div className="lg:col-span-4">
          <Card className="border-slate-100 bg-white rounded-2xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-bold text-slate-900">
                Thêm Khung Giờ Mới
              </CardTitle>
              <CardDescription className="text-xs">
                Tạo khung giờ chạy xe xuất phát từ Quảng Ngãi hoặc Đà Nẵng
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateSchedule} className="space-y-4">
                {/* Khung giờ */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    Khung giờ (Ví dụ: 04:00 - 05:00)
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-400" />
                    <Input
                      type="text"
                      placeholder="04:00 - 05:00"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>

                {/* Số ghế mặc định */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    Số ghế chạy xe ghép mặc định
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-400" />
                    <Input
                      type="number"
                      min={1}
                      max={16}
                      value={newSeats}
                      onChange={(e) => setNewSeats(e.target.value)}
                      className="pl-9 font-semibold"
                    />
                  </div>
                </div>

                {/* Nút submit */}
                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5"
                >
                  {isPending ? (
                    <Loader2 className="h-4.5 w-4.5 animate-spin" />
                  ) : (
                    <Plus className="h-4.5 w-4.5" />
                  )}
                  <span>Thêm lịch chạy</span>
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* CỘT PHẢI: BẢNG DANH SÁCH LỊCH CHẠY */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-sm">Danh Sách Khung Giờ Chạy Xe</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 font-semibold border-b border-slate-100 text-xs">
                  <th className="p-4 pl-6">Khung giờ chạy xe</th>
                  <th className="p-4">Số ghế chạy mặc định</th>
                  <th className="p-4">Trạng thái</th>
                  <th className="p-4 pr-6 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {schedules.length > 0 ? (
                  schedules.map((sch) => {
                    const isActive = sch.status === 'active'
                    return (
                      <tr key={sch.id} className="hover:bg-slate-50/30 transition-colors">
                        <td className="p-4 pl-6 font-bold text-slate-900 flex items-center gap-2">
                          <Clock className="h-4 w-4 text-slate-400" />
                          <span>{sch.departure_time}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2 max-w-[80px]">
                            <Input
                              type="number"
                              min={1}
                              defaultValue={sch.available_seats}
                              onBlur={(e) => handleSeatsUpdate(sch.id, e.target.value)}
                              className="h-8 font-semibold text-center"
                            />
                            <span className="text-xs text-slate-400 shrink-0">ghế</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            disabled={isPending}
                            onClick={() => handleToggleStatus(sch.id, sch.status)}
                            className={`rounded-full px-3 h-8 text-[11px] font-bold border ${
                              isActive
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 hover:text-emerald-800'
                                : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                            }`}
                          >
                            <Power className="h-3 w-3 mr-1" />
                            <span>{isActive ? 'Hoạt động' : 'Tạm dừng'}</span>
                          </Button>
                        </td>
                        <td className="p-4 pr-6 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            disabled={isPending}
                            onClick={() => handleDeleteSchedule(sch.id)}
                            className="h-8 w-8 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50"
                            title="Xóa khung giờ"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-slate-400 text-xs">
                      Chưa có khung giờ chạy xe nào được tạo.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
