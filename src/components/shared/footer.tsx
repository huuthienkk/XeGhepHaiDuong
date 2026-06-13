'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Car, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react'

export default function Footer() {
  const pathname = usePathname()

  if (pathname.startsWith('/admin')) return null

  return (
    <footer className="bg-slate-950 pb-24 pt-12 text-slate-300 md:pb-10">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-700 text-white">
              <Car className="h-6 w-6" />
            </span>
            <span className="font-black text-white">Xe ghép Đà Nẵng - Quảng Ngãi</span>
          </Link>
          <p className="text-sm leading-6 text-slate-400">
            Nhận xe ghép, bao xe riêng, đưa đón sân bay và đưa đón tận nơi tuyến Đà Nẵng - Quảng Ngãi.
          </p>
          <p className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            Báo giá rõ ràng, hỗ trợ khách trước chuyến đi.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-black text-white">Liên hệ đặt xe</h2>
          <a href="tel:0971242139" className="flex items-center gap-3 text-lg font-black text-white">
            <Phone className="h-5 w-5 text-red-400" />
            0971.242.139
          </a>
          <a href="tel:0901255444" className="flex items-center gap-3 text-lg font-black text-white">
            <Phone className="h-5 w-5 text-red-400" />
            0901.255.444
          </a>
          <a
            href="https://zalo.me/0971242139"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-bold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-5 w-5" />
            Nhắn Zalo
          </a>
        </div>

        <div className="space-y-3">
          <h2 className="font-black text-white">Khu vực phục vụ</h2>
          <p className="flex gap-3 text-sm leading-6 text-slate-400">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-blue-300" />
            Đà Nẵng, sân bay Đà Nẵng, Quảng Ngãi và các điểm đón trả theo trao đổi trước.
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-400">
            <span className="rounded-lg bg-white/5 px-3 py-2">Xe ghép</span>
            <span className="rounded-lg bg-white/5 px-3 py-2">Bao xe</span>
            <span className="rounded-lg bg-white/5 px-3 py-2">Sân bay</span>
            <span className="rounded-lg bg-white/5 px-3 py-2">Gửi hàng</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
