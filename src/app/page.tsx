import Image from 'next/image'
import {
  BadgeCheck,
  CalendarClock,
  Car,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react'

const PHONE_PRIMARY = '0971242139'
const PHONE_SECONDARY = '0901255444'
const ZALO_URL = 'https://zalo.me/0971242139'

const schedules = [
  '04:00 - 04:30',
  '05:00 - 06:00',
  '07:00 - 08:00',
  '09:00 - 10:00',
  '13:00 - 14:00',
  '15:00 - 16:00',
  '17:00 - 18:00',
  '19:00 - 22:00',
]

const trustPoints = [
  {
    icon: MapPin,
    title: 'Đưa đón tận nơi',
    text: 'Đón tại nhà, bệnh viện, sân bay, khách sạn trong khu vực hỗ trợ.',
  },
  {
    icon: Car,
    title: 'Xe đời mới, rộng rãi',
    text: 'Dòng xe sạch sẽ, ghế ngồi thoải mái, phù hợp đi công việc và gia đình.',
  },
  {
    icon: Clock,
    title: 'Nhiều khung giờ',
    text: 'Chạy trong ngày, dễ chọn giờ phù hợp và có hỗ trợ đặt trước.',
  },
  {
    icon: ShieldCheck,
    title: 'Tài xế quen tuyến',
    text: 'Rành đường Đà Nẵng - Quảng Ngãi, lái xe đúng giờ và an toàn.',
  },
]

const reviews = [
  {
    name: 'Chị Linh',
    route: 'Quảng Ngãi đi Đà Nẵng',
    text: 'Mình đặt xe đi khám bệnh ở Đà Nẵng, xe đón tận nhà đúng giờ. Tài xế chạy êm, có gọi xác nhận trước nên rất yên tâm.',
  },
  {
    name: 'Anh Hải',
    route: 'Đà Nẵng về Quảng Ngãi',
    text: 'Giá rõ ràng, xe sạch, không phải ra bến chờ. Mình nhắn Zalo là được tư vấn giờ đi phù hợp ngay.',
  },
  {
    name: 'Cô Hương',
    route: 'Bao xe sân bay',
    text: 'Gia đình đặt xe ra sân bay Đà Nẵng. Xe rộng, tài xế nhiệt tình, hỗ trợ hành lý và đến đúng giờ hẹn.',
  },
]

const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1564419434668-c499673638ed?auto=format&fit=crop&q=80&w=1200',
    alt: 'Cầu Rồng Đà Nẵng về đêm',
    title: 'Đón trả tại Đà Nẵng',
  },
  {
    src: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=1200',
    alt: 'Bờ biển miền Trung',
    title: 'Tuyến ven biển miền Trung',
  },
  {
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=1200',
    alt: 'Đường xe chạy qua miền Trung',
    title: 'Di chuyển an toàn mỗi ngày',
  },
]

function ContactButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <a
        href={ZALO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-emerald-700"
      >
        <MessageCircle className="h-5 w-5" />
        <span>{compact ? 'Nhắn Zalo' : 'Nhắn Zalo đặt xe'}</span>
      </a>
      <a
        href={`tel:${PHONE_PRIMARY}`}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/20 transition hover:bg-red-700"
      >
        <Phone className="h-5 w-5 fill-current" />
        <span>{compact ? 'Gọi ngay' : 'Gọi ngay 0971.242.139'}</span>
      </a>
    </div>
  )
}

export const revalidate = 3600

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Xe ghép Đà Nẵng Quảng Ngãi',
    telephone: PHONE_PRIMARY,
    url: 'https://xeghepquangngaidanang.com',
    priceRange: '250000VND - 1200000VND',
    areaServed: ['Đà Nẵng', 'Quảng Ngãi'],
    description:
      'Dịch vụ xe ghép, bao xe riêng, đưa đón tận nơi tuyến Đà Nẵng - Quảng Ngãi và Quảng Ngãi - Đà Nẵng.',
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(15,23,42,0.96),rgba(15,23,42,0.82),rgba(30,64,175,0.66))]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl grid-cols-1 items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:py-12">
          <div className="order-2 min-w-0 space-y-6 lg:order-1 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold uppercase text-blue-100">
              <BadgeCheck className="h-4 w-4 text-emerald-300" />
              Xe ghép uy tín - đón tận nơi
            </div>

            <div className="space-y-4">
              <h1 className="max-w-2xl text-4xl font-black leading-[1.05] text-white sm:text-5xl lg:text-6xl">
                Xe ghép Đà Nẵng - Quảng Ngãi
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
                Không cần ra bến. Chỉ cần nhắn Zalo hoặc gọi điện, nhà xe sẽ tư vấn giờ chạy,
                báo giá rõ ràng và sắp xe đưa đón tận nơi.
              </p>
            </div>

            <ContactButtons />

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-white/10 p-3">
                <div className="text-2xl font-black text-yellow-300">250K</div>
                <div className="mt-1 text-xs text-slate-300">từ mỗi ghế</div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/10 p-3">
                <div className="text-2xl font-black text-yellow-300">8+</div>
                <div className="mt-1 text-xs text-slate-300">khung giờ/ngày</div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/10 p-3">
                <div className="text-2xl font-black text-yellow-300">24/7</div>
                <div className="mt-1 text-xs text-slate-300">hỗ trợ đặt xe</div>
              </div>
            </div>
          </div>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
            <div className="relative mx-auto w-full max-w-[720px] overflow-hidden">
              <div className="absolute -inset-3 rounded-lg bg-blue-500/20 blur-2xl" />
              <Image
                src="/lich-xe-da-nang-quang-ngai.png"
                alt="Lịch xe ghép Đà Nẵng Quảng Ngãi, giá vé và số điện thoại đặt xe"
                width={1208}
                height={1303}
                priority
                sizes="(max-width: 768px) 100vw, 720px"
                className="relative h-auto w-full max-w-full rounded-lg border border-white/15 bg-white shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-base font-black text-slate-950">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-5">
              <span className="text-sm font-bold uppercase text-blue-700">Lịch chạy trong ngày</span>
              <h2 className="text-3xl font-black leading-tight text-slate-950 sm:text-4xl">
                Dễ chọn giờ, dễ đặt xe qua Zalo hoặc điện thoại
              </h2>
              <p className="text-base leading-7 text-slate-600">
                Bạn chỉ cần gửi điểm đón, điểm trả và số khách. Nhà xe xác nhận lại chuyến phù hợp
                trước khi chạy.
              </p>
              <ContactButtons compact />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {schedules.map((time) => (
                  <div
                    key={time}
                    className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <CalendarClock className="h-5 w-5 text-blue-700" />
                    <span className="text-lg font-black text-slate-950">{time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-lg bg-red-50 p-4 text-sm font-bold text-red-700">
                Khung 19:00 - 22:00 vui lòng đặt trước để nhà xe sắp xếp chuyến.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 max-w-3xl">
            <span className="text-sm font-bold uppercase text-blue-700">Feedback khách hàng</span>
            <h2 className="mt-2 text-3xl font-black text-slate-950 sm:text-4xl">
              Khách đi thật, trải nghiệm thật
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Sự uy tín đến từ việc đón đúng hẹn, báo giá rõ và tài xế hỗ trợ khách trong suốt chuyến đi.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.name} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-3 flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="text-sm leading-7 text-slate-700">&quot;{review.text}&quot;</p>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="font-black text-slate-950">{review.name}</div>
                  <div className="mt-1 text-xs font-semibold uppercase text-blue-700">{review.route}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-sm font-bold uppercase text-blue-300">Hình ảnh tuyến đường</span>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                Đà Nẵng - Quảng Ngãi mỗi ngày
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-300">
                Phục vụ khách đi làm, đi khám bệnh, đi sân bay, du lịch và gia đình cần di chuyển riêng tư.
              </p>
            </div>
            <ContactButtons compact />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {gallery.map((item) => (
              <div key={item.title} className="overflow-hidden rounded-lg border border-white/10 bg-white/5">
                <img src={item.src} alt={item.alt} className="h-64 w-full object-cover" />
                <div className="p-4">
                  <div className="font-bold">{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-yellow-50 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-yellow-300 text-slate-950">
            <Users className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-black text-slate-950 sm:text-5xl">
            Cần xe đi Đà Nẵng hoặc Quảng Ngãi hôm nay?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-700">
            Nhắn Zalo để gửi vị trí đón/trả, hoặc gọi trực tiếp để được báo chuyến nhanh nhất.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${PHONE_PRIMARY}`}
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-4 text-lg font-black text-white shadow-lg shadow-red-900/20 sm:w-auto"
            >
              <Phone className="h-6 w-6 fill-current" />
              0971.242.139
            </a>
            <a
              href={`tel:${PHONE_SECONDARY}`}
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-6 py-4 text-lg font-black text-white shadow-lg shadow-slate-900/20 sm:w-auto"
            >
              <Phone className="h-6 w-6 fill-current" />
              0901.255.444
            </a>
            <a
              href={ZALO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-4 text-lg font-black text-white shadow-lg shadow-emerald-900/20 sm:w-auto"
            >
              <MessageCircle className="h-6 w-6" />
              Zalo
            </a>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Báo giá rõ ràng
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Không cần đặt cọc
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Hỗ trợ đón tận nơi
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
