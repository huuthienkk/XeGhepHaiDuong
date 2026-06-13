'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Car, Menu, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Trang chủ' },
  { href: '/xe-ghep-quang-ngai-da-nang', label: 'Xe Quảng Ngãi - Đà Nẵng' },
  { href: '/xe-da-nang-quang-ngai', label: 'Xe Đà Nẵng - Quảng Ngãi' },
  { href: '/xe-san-bay-da-nang', label: 'Xe sân bay' },
  { href: '/bao-xe-rieng', label: 'Bao xe riêng' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  if (pathname.startsWith('/admin')) return null

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white">
            <Car className="h-6 w-6" />
          </span>
          <span className="min-w-0 max-w-[235px] sm:max-w-none">
            <span className="block truncate text-sm font-black text-slate-950 sm:text-lg">
              Xe ghép Đà Nẵng - Quảng Ngãi
            </span>
            <span className="hidden text-xs font-bold uppercase text-blue-700 sm:block">
              Đưa đón tận nơi - giá rõ ràng
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-blue-700',
                pathname === link.href && 'bg-blue-50 text-blue-700'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="https://zalo.me/0971242139"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-bold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            Zalo
          </a>
          <a
            href="tel:0971242139"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-bold text-white hover:bg-red-700"
          >
            <Phone className="h-4 w-4 fill-current" />
            0971.242.139
          </a>
        </div>

        <div className="shrink-0 flex items-center gap-2 lg:hidden">
          <a
            href="tel:0971242139"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 text-white md:hidden"
            aria-label="Gọi đặt xe"
          >
            <Phone className="h-5 w-5 fill-current" />
          </a>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-800">
              <Menu className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px]">
              <SheetTitle className="mb-5 flex items-center gap-2 border-b pb-4 text-left text-lg font-black">
                <Car className="h-5 w-5 text-blue-700" />
                Đặt xe nhanh
              </SheetTitle>
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'rounded-lg px-4 py-3 text-base font-semibold text-slate-700 hover:bg-slate-100',
                      pathname === link.href && 'bg-blue-50 text-blue-700'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="mt-6 grid gap-3 border-t pt-5">
                <a
                  href="https://zalo.me/0971242139"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 font-bold text-white"
                >
                  <MessageCircle className="h-5 w-5" />
                  Nhắn Zalo đặt xe
                </a>
                <a
                  href="tel:0971242139"
                  className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 font-bold text-white"
                >
                  <Phone className="h-5 w-5 fill-current" />
                  Gọi 0971.242.139
                </a>
                <p className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Xe đời mới, tài xế quen tuyến
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
