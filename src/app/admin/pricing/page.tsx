'use client'

import { useState, useEffect, useTransition } from 'react'
import { DollarSign, Save, Loader2, Info } from 'lucide-react'
import { toast } from 'sonner'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { getPricingList, updatePricing } from '@/app/actions/admin'
import { formatCurrency } from '@/lib/utils'

export default function AdminPricingPage() {
  const [isPending, startTransition] = useTransition()
  const [pricingList, setPricingList] = useState<any[]>([])
  const [editedPrices, setEditedPrices] = useState<Record<string, string>>({})

  // Load danh sách giá
  const loadPricing = async () => {
    try {
      const data = await getPricingList()
      setPricingList(data)
      // Tạo state nháp để chỉnh sửa
      const drafts: Record<string, string> = {}
      data.forEach((p) => {
        drafts[p.key] = p.price_value.toString()
      })
      setEditedPrices(drafts)
    } catch (err: any) {
      toast.error('Lỗi khi tải bảng giá: ' + err.message)
    }
  }

  useEffect(() => {
    loadPricing()
  }, [])

  // Cập nhật nháp giá trị
  const handlePriceChange = (key: string, value: string) => {
    // Chỉ cho phép nhập số
    if (value !== '' && !/^\d+$/.test(value)) return
    setEditedPrices({
      ...editedPrices,
      [key]: value,
    })
  }

  // Lưu thay đổi giá trị của 1 key
  const handleSavePrice = async (key: string) => {
    const rawVal = editedPrices[key]
    if (!rawVal) {
      toast.error('Giá trị tiền không được để trống.')
      return
    }

    const value = parseInt(rawVal)
    if (isNaN(value) || value < 0) {
      toast.error('Giá trị tiền phải là số nguyên dương.')
      return
    }

    startTransition(async () => {
      try {
        await updatePricing(key, value)
        toast.success('Cập nhật bảng giá thành công!')
        loadPricing()
      } catch (err: any) {
        toast.error('Lỗi cập nhật: ' + err.message)
      }
    })
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* TIÊU ĐỀ */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
          Cấu Hình Bảng Giá Dịch Vụ
        </h1>
        <p className="text-slate-500 text-sm">
          Điều chỉnh cước phí cho các dịch vụ xe ghép, bao xe. Thay đổi này lập tức áp dụng ra ngoài trang chủ và trang đặt vé của khách hàng.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4.5 text-blue-800 text-xs flex items-start gap-2.5">
        <Info className="h-4.5 w-4.5 text-blue-600 mt-0.5 shrink-0" />
        <div className="leading-relaxed">
          <span className="font-bold block mb-0.5">Lưu ý quan trọng:</span>
          Nhập giá trị tiền dạng số nguyên viết liền (Ví dụ: Nhập <strong className="font-extrabold text-blue-700">250000</strong> thay vì 250.000đ). Giá trị sẽ tự động hiển thị dạng tiền tệ việt nam (VNĐ) khi render lên giao diện người dùng.
        </div>
      </div>

      {/* DANH SÁCH GIÁ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pricingList.map((pricing) => {
          const draftVal = editedPrices[pricing.key] || ''
          const isChanged = draftVal !== pricing.price_value.toString()

          return (
            <Card key={pricing.key} className="border-slate-100 bg-white rounded-2xl shadow-sm overflow-hidden">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-bold text-slate-900">
                  {pricing.name}
                </CardTitle>
                <CardDescription className="text-xs">
                  Mã cấu hình: <span className="font-mono text-slate-400">{pricing.key}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Trường nhập tiền */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    Đơn giá hiện tại (VNĐ)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-400" />
                    <Input
                      type="text"
                      value={draftVal}
                      onChange={(e) => handlePriceChange(pricing.key, e.target.value)}
                      className="pl-9 font-bold text-base text-slate-900"
                    />
                  </div>
                </div>

                {/* Preview tiền tệ */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-400">Hiển thị thực tế:</span>
                  <span className="font-black text-blue-600 text-sm">
                    {formatCurrency(draftVal || 0)}
                  </span>
                </div>

                {/* Nút lưu */}
                <Button
                  disabled={isPending || !isChanged}
                  onClick={() => handleSavePrice(pricing.key)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5"
                >
                  {isPending ? (
                    <Loader2 className="h-4.5 w-4.5 animate-spin" />
                  ) : (
                    <Save className="h-4.5 w-4.5" />
                  )}
                  <span>Lưu thay đổi</span>
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
