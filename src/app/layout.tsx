import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/shared/navbar'
import Footer from '@/components/shared/footer'
import Providers from '@/components/shared/providers'
import { MessageCircle, Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: {
    template: '%s | Xe ghép Đà Nẵng - Quảng Ngãi',
    default: 'Xe ghép Đà Nẵng - Quảng Ngãi | Đưa đón tận nơi, giá rõ ràng',
  },
  description:
    'Dịch vụ xe ghép, bao xe riêng, đưa đón sân bay tuyến Đà Nẵng - Quảng Ngãi. Nhắn Zalo hoặc gọi hotline để đặt xe nhanh.',
  keywords: [
    'xe ghép Đà Nẵng Quảng Ngãi',
    'xe ghép Quảng Ngãi Đà Nẵng',
    'xe sân bay Đà Nẵng Quảng Ngãi',
    'bao xe Đà Nẵng Quảng Ngãi',
  ],
  authors: [{ name: 'Xe ghép Đà Nẵng - Quảng Ngãi' }],
  metadataBase: new URL('https://xeghepquangngaidanang.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Xe ghép Đà Nẵng - Quảng Ngãi | Đưa đón tận nơi',
    description:
      'Xe ghép, bao xe riêng, đưa đón sân bay tuyến Đà Nẵng - Quảng Ngãi. Liên hệ Zalo hoặc hotline để đặt xe.',
    url: 'https://xeghepquangngaidanang.com',
    siteName: 'Xe ghép Đà Nẵng - Quảng Ngãi',
    locale: 'vi_VN',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white font-sans text-slate-900">
        <Providers>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />

          <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur md:hidden">
            <a
              href="https://zalo.me/0971242139"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-black text-white"
            >
              <MessageCircle className="h-5 w-5" />
              Zalo
            </a>
            <a
              href="tel:0971242139"
              className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-black text-white"
            >
              <Phone className="h-5 w-5 fill-current" />
              Gọi xe
            </a>
          </div>

          <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 md:flex">
            <a
              href="https://zalo.me/0971242139"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 w-14 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-xl transition hover:bg-emerald-700"
              title="Nhắn Zalo đặt xe"
            >
              <MessageCircle className="h-7 w-7" />
            </a>
            <a
              href="tel:0971242139"
              className="flex h-14 w-14 items-center justify-center rounded-lg bg-red-600 text-white shadow-xl transition hover:bg-red-700"
              title="Gọi hotline đặt xe"
            >
              <Phone className="h-6 w-6 fill-current" />
            </a>
          </div>
        </Providers>
      </body>
    </html>
  )
}
