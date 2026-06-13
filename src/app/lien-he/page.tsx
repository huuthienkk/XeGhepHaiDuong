import { Phone, Mail, MapPin, MessageSquare, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { getSystemSettings } from '@/app/actions/admin'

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


export const metadata = {
  title: 'Liên Hệ Nhà Xe | Xe Ghép Quảng Ngãi - Đà Nẵng',
  description: 'Trang thông tin liên hệ nhà xe ghép tuyến Quảng Ngãi ↔ Đà Nẵng. Hotline đặt xe, địa chỉ văn phòng, link chat Zalo và Fanpage Facebook hỗ trợ 24/7.',
}

interface LienHePageProps {
  searchParams: Promise<{ status?: string }>
}

export default async function LienHePage({ searchParams }: LienHePageProps) {
  const { status } = await searchParams
  const isSuccess = status === 'success'

  let settings: Record<string, string> = {}
  try {
    settings = await getSystemSettings()
  } catch (err) {
    console.error('Lỗi khi tải cài đặt hệ thống:', err)
  }

  const hotline = settings.hotline || '0971242139'
  const email = settings.email || 'contact@xeghepquangngaidanang.com'
  const addressQuangNgai = settings.address_quang_ngai || '124 Phan Đình Phùng, TP. Quảng Ngãi'
  const addressDaNang = settings.address_da_nang || '325 Nguyễn Hữu Thọ, Cẩm Lệ, Đà Nẵng'
  const zaloUrl = settings.zalo || 'https://zalo.me/0971242139'
  const facebookUrl = settings.facebook || 'https://facebook.com/xeghepquangngaidanang'

  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        {/* NẾU ĐẶT XE THÀNH CÔNG -> HIỂN THỊ THÔNG BÁO XÁC NHẬN */}
        {isSuccess && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-6 md:p-8 text-center max-w-2xl mx-auto mb-10 shadow-lg animate-pulse-slow">
            <CheckCircle2 className="h-14 w-14 text-emerald-500 mx-auto mb-4" />
            <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-2">
              Đăng Ký Đặt Xe Thành Công!
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Hệ thống đã nhận được thông tin chuyến đi của quý khách. Nhân viên trực tổng đài sẽ gọi điện xác nhận điểm đón, điểm trả và thời gian khởi hành cụ thể trong vòng 5-10 phút.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`tel:${hotline}`}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl text-sm flex items-center justify-center gap-1.5 shadow-md shadow-blue-200"
              >
                <Phone className="h-4 w-4 fill-current" />
                <span>Gọi xác nhận ngay</span>
              </a>
              <Link href="/" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto border-slate-200 text-slate-600 rounded-xl">
                  Quay lại trang chủ
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* TIÊU ĐỀ LIÊN HỆ */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block mb-2">
            Kết nối với chúng tôi
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Thông Tin Liên Hệ Nhà Xe
          </h1>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            Chúng tôi luôn sẵn sàng hỗ trợ quý khách giải đáp mọi thắc mắc về giá vé, lịch trình chạy xe, dịch vụ bao xe riêng và ký gửi hàng hóa nhanh chóng.
          </p>
        </div>

        {/* THÔNG TIN LIÊN HỆ GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* CỘT TRÁI: CÁC PHƯƠNG THỨC LIÊN HỆ */}
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 flex flex-col justify-between space-y-6">
            <h2 className="text-xl font-bold text-slate-900 border-b pb-4">
              Phương thức hỗ trợ trực tiếp
            </h2>

            <div className="space-y-6 flex-grow py-2">
              {/* Hotline */}
              <a
                href={`tel:${hotline}`}
                className="flex items-start gap-4 hover:bg-slate-50 p-3 rounded-2xl transition-colors group"
              >
                <div className="bg-blue-50 text-blue-600 p-3 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors mt-0.5 shadow-sm">
                  <Phone className="h-5 w-5 fill-current" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Hotline đặt xe 24/7</span>
                  <span className="font-extrabold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">
                    {hotline.replace(/(\d{4})(\d{3})(\d{3})/, '$1.$2.$3')}
                  </span>
                </div>
              </a>

              {/* Zalo */}
              <a
                href={zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 hover:bg-slate-50 p-3 rounded-2xl transition-colors group"
              >
                <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors mt-0.5 shadow-sm">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Chat Zalo hỗ trợ nhanh</span>
                  <span className="font-extrabold text-base text-slate-900 group-hover:text-emerald-600 transition-colors">
                    Nhấp vào đây để nhắn tin
                  </span>
                </div>
              </a>

              {/* Facebook */}
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 hover:bg-slate-50 p-3 rounded-2xl transition-colors group"
              >
                <div className="bg-blue-50 text-blue-600 p-3 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors mt-0.5 shadow-sm">
                  <Facebook className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Facebook Fanpage</span>
                  <span className="font-extrabold text-base text-slate-900 group-hover:text-blue-600 transition-colors">
                    facebook.com/xeghepquangngaidanang
                  </span>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${email}`}
                className="flex items-start gap-4 hover:bg-slate-50 p-3 rounded-2xl transition-colors group"
              >
                <div className="bg-slate-50 text-slate-600 p-3 rounded-xl group-hover:bg-slate-600 group-hover:text-white transition-colors mt-0.5 shadow-sm">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Email liên hệ hợp tác</span>
                  <span className="font-bold text-sm md:text-base text-slate-900 truncate block">
                    {email}
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* CỘT PHẢI: VĂN PHÒNG ĐẠI DIỆN */}
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 flex flex-col justify-between space-y-6">
            <h2 className="text-xl font-bold text-slate-900 border-b pb-4">
              Văn phòng giao nhận & Đón trả khách
            </h2>

            <div className="space-y-6 flex-grow py-2">
              {/* Văn phòng Quảng Ngãi */}
              <div className="flex items-start gap-4 p-3">
                <div className="bg-slate-50 text-slate-600 p-3 rounded-xl mt-0.5 shadow-sm">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Văn phòng tại Quảng Ngãi</span>
                  <p className="font-bold text-slate-900 mt-0.5">{addressQuangNgai}</p>
                  <span className="text-xs text-slate-500 block leading-normal mt-1">
                    Nhận ký gửi hàng hóa trực tiếp, làm việc từ 04:00 - 21:00 hàng ngày.
                  </span>
                </div>
              </div>

              {/* Văn phòng Đà Nẵng */}
              <div className="flex items-start gap-4 p-3">
                <div className="bg-slate-50 text-slate-600 p-3 rounded-xl mt-0.5 shadow-sm">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Văn phòng tại Đà Nẵng</span>
                  <p className="font-bold text-slate-900 mt-0.5">{addressDaNang}</p>
                  <span className="text-xs text-slate-500 block leading-normal mt-1">
                    Điểm trả khách, nhận ký gửi và giao nhận hàng siêu tốc 3 tiếng.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BẢN ĐỒ GOOGLE MAPS (MÔ PHỎNG HOẶC IFRAME THẬT) */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 p-4 mt-8">
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-100">
            {/* Nhúng Iframe Google Map thật để tăng độ uy tín, ở đây nhúng bản đồ Đà Nẵng / Quảng Ngãi */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.0298150493867!2d108.2037987!3d16.0382343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1d3826.5432!2d108.7984!3d15.1218!5m2!1vi!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Văn Phòng"
              className="absolute inset-0"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
