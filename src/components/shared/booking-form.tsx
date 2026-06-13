import { CalendarClock, CheckCircle2, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BookingFormProps {
  defaultServiceType?: 'xe_ghep_bien' | 'xe_ghep_cao_toc' | 'bao_xe_4' | 'bao_xe_7' | 'gui_hang'
  className?: string
}

const serviceLabels: Record<NonNullable<BookingFormProps['defaultServiceType']>, string> = {
  xe_ghep_bien: 'Xe ghép tuyến biển',
  xe_ghep_cao_toc: 'Xe ghép cao tốc',
  bao_xe_4: 'Bao xe riêng 4 chỗ',
  bao_xe_7: 'Bao xe riêng 7 chỗ',
  gui_hang: 'Gửi hàng nhanh',
}

export default function BookingForm({
  defaultServiceType = 'xe_ghep_bien',
  className,
}: BookingFormProps) {
  return (
    <div className={cn('rounded-lg border border-slate-200 bg-white p-5 shadow-sm', className)}>
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
          <CalendarClock className="h-6 w-6" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase text-blue-700">Đặt xe nhanh qua Zalo/Hotline</p>
          <h2 className="mt-1 text-xl font-black text-slate-950">{serviceLabels[defaultServiceType]}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Gửi điểm đón, điểm trả, số khách và giờ mong muốn. Nhà xe sẽ xác nhận chuyến phù hợp
            trước khi chạy.
          </p>
        </div>
      </div>

      <div className="grid gap-3">
        <a
          href="https://zalo.me/0971242139"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-black text-white transition hover:bg-emerald-700"
        >
          <MessageCircle className="h-5 w-5" />
          Nhắn Zalo đặt xe
        </a>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href="tel:0971242139"
            className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-black text-white transition hover:bg-red-700"
          >
            <Phone className="h-5 w-5 fill-current" />
            0971.242.139
          </a>
          <a
            href="tel:0901255444"
            className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-black text-white transition hover:bg-slate-800"
          >
            <Phone className="h-5 w-5 fill-current" />
            0901.255.444
          </a>
        </div>
      </div>

      <div className="mt-5 grid gap-2 text-sm font-semibold text-slate-700">
        <span className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          Báo giá rõ trước khi đi
        </span>
        <span className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-emerald-600" />
          Đón trả tận nơi theo khu vực hỗ trợ
        </span>
        <span className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          Tài xế quen tuyến Đà Nẵng - Quảng Ngãi
        </span>
      </div>
    </div>
  )
}
