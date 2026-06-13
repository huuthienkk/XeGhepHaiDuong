'use client'

import { useState, useEffect, useTransition } from 'react'
import { Settings, Save, Loader2, Phone, MessageSquare, MapPin, Mail } from 'lucide-react'
import { toast } from 'sonner'

const Facebook = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)


import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { getSystemSettings, updateSystemSetting } from '@/app/actions/admin'

const settingIcons: Record<string, any> = {
  hotline: Phone,
  zalo: MessageSquare,
  facebook: Facebook,
  address_quang_ngai: MapPin,
  address_da_nang: MapPin,
  email: Mail,
}

const settingLabels: Record<string, string> = {
  hotline: 'Số điện thoại Hotline',
  zalo: 'Đường dẫn liên kết Zalo',
  facebook: 'Trang cá nhân / Fanpage Facebook',
  address_quang_ngai: 'Văn phòng đại diện tại Quảng Ngãi',
  address_da_nang: 'Văn phòng đại diện tại Đà Nẵng',
  email: 'Địa chỉ Email liên hệ',
}

const settingDescriptions: Record<string, string> = {
  hotline: 'SĐT hiển thị chính trên toàn bộ website và các nút gọi khẩn cấp (Ví dụ: 0971242139).',
  zalo: 'Đường dẫn liên kết mở Zalo (Ví dụ: https://zalo.me/0971242139).',
  facebook: 'Link page facebook hiển thị ở chân trang (Ví dụ: https://facebook.com/xeghepquangngaidanang).',
  address_quang_ngai: 'Địa chỉ hiển thị tại chân trang và trang liên hệ.',
  address_da_nang: 'Địa chỉ hiển thị tại chân trang và trang liên hệ.',
  email: 'Địa chỉ mail hiển thị cho khách hàng gửi phản hồi.',
}

export default function AdminSettingsPage() {
  const [isPending, startTransition] = useTransition()
  const [settings, setSettings] = useState<Record<string, string>>({})
  const [editedSettings, setEditedSettings] = useState<Record<string, string>>({})

  const loadSettings = async () => {
    try {
      const data = await getSystemSettings()
      setSettings(data)
      setEditedSettings(data)
    } catch (err: any) {
      toast.error('Lỗi khi tải cấu hình hệ thống: ' + err.message)
    }
  }

  useEffect(() => {
    loadSettings()
  }, [])

  // Thay đổi giá trị tạm thời
  const handleInputChange = (key: string, value: string) => {
    setEditedSettings({
      ...editedSettings,
      [key]: value,
    })
  }

  // Cập nhật giá trị xuống Database
  const handleSaveSetting = async (key: string) => {
    const value = editedSettings[key]?.trim()
    if (value === undefined || value === '') {
      toast.error('Giá trị cấu hình không được để trống.')
      return
    }

    startTransition(async () => {
      try {
        await updateSystemSetting(key, value)
        toast.success(`Đã cập nhật cấu hình: ${settingLabels[key] || key}`)
        loadSettings()
      } catch (err: any) {
        toast.error('Lỗi cập nhật cấu hình: ' + err.message)
      }
    })
  }

  const keys = Object.keys(settings)

  return (
    <div className="space-y-6 max-w-4xl">
      {/* TIÊU ĐỀ */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
          Cài Đặt Hệ Thống
        </h1>
        <p className="text-slate-500 text-sm">
          Thay đổi hotline, fanpage, zalo chat và địa chỉ văn phòng của nhà xe. Mọi cập nhật sẽ tự động đồng bộ lên giao diện khách hàng.
        </p>
      </div>

      {/* DANH SÁCH SETTINGS CARD */}
      <Card className="border-slate-100 bg-white rounded-2xl shadow-sm">
        <CardHeader className="border-b pb-4">
          <CardTitle className="text-base font-bold text-slate-900">
            Thông tin cấu hình liên hệ và địa chỉ
          </CardTitle>
          <CardDescription className="text-xs">
            Admin có thể tùy chỉnh các thông số này mà không cần can thiệp mã nguồn.
          </CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-slate-100 p-0">
          {keys.length > 0 ? (
            keys.map((key) => {
              const Icon = settingIcons[key] || Settings
              const label = settingLabels[key] || key
              const desc = settingDescriptions[key] || ''
              const draftVal = editedSettings[key] || ''
              const isChanged = draftVal !== settings[key]

              return (
                <div key={key} className="p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start hover:bg-slate-50/20 transition-colors">
                  {/* Left Label */}
                  <div className="md:col-span-4 space-y-1">
                    <span className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Icon className="h-4.5 w-4.5 text-blue-600 shrink-0" />
                      {label}
                    </span>
                    <p className="text-[11px] text-slate-400 leading-normal pr-4">{desc}</p>
                  </div>

                  {/* Right Input and CTA */}
                  <div className="md:col-span-8 flex items-center gap-3">
                    <Input
                      type="text"
                      value={draftVal}
                      onChange={(e) => handleInputChange(key, e.target.value)}
                      className="font-medium text-slate-900 flex-1 text-sm h-11"
                    />
                    <Button
                      disabled={isPending || !isChanged}
                      onClick={() => handleSaveSetting(key)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold h-11 px-4.5 rounded-xl text-xs shrink-0 flex items-center gap-1.5 shadow-sm"
                    >
                      {isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Save className="h-4 w-4" />
                      )}
                      <span>Lưu</span>
                    </Button>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">
              Đang tải danh sách cài đặt...
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
