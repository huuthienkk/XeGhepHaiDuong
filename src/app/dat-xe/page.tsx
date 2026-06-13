import { Phone, ShieldCheck, MapPin, Clock, Star, Car } from 'lucide-react'
import BookingForm from '@/components/shared/booking-form'
import { getPricingList } from '@/app/actions/admin'
import { formatCurrency } from '@/lib/utils'

export const metadata = {
  title: 'Đặt Xe Ghép Quảng Ngãi - Đà Nẵng | Giữ Chỗ Nhanh Chóng',
  description: 'Trang đặt xe ghép, bao xe riêng tuyến Quảng Ngãi đi Đà Nẵng và ngược lại. Đón trả tận nhà nhanh chóng, an toàn, không phát sinh chi phí.',
}

export default async function DatXePage() {
  let pricing: any[] = []
  try {
    pricing = await getPricingList()
  } catch (err) {
    console.error('Lỗi khi tải bảng giá:', err)
  }

  const pricingMap = new Map<string, number>()
  pricing.forEach((item) => pricingMap.set(item.key, Number(item.price_value)))

  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block mb-2">
            Đặt vé giữ chỗ
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Đăng Ký Đặt Xe Trực Tuyến
          </h1>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            Hệ thống tự động tính giá vé và gửi yêu cầu giữ chỗ. Nhân viên sẽ liên hệ lại qua điện thoại để xác nhận thông tin chi tiết và giờ đón chính xác.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* CỘT TRÁI: FORM ĐẶT XE CHÍNH */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2 pb-4 border-b border-slate-50">
              <Car className="text-blue-600 h-5.5 w-5.5" /> Thông tin đăng ký chuyến đi
            </h2>
            <BookingForm defaultServiceType="xe_ghep_bien" />
          </div>

          {/* CỘT PHẢI: BẢNG GIÁ VÀ ƯU ĐIỂM */}
          <div className="lg:col-span-5 space-y-6">
            {/* Bảng giá nhanh */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
                Bảng giá niêm yết trọn gói
              </h3>
              <ul className="space-y-4.5 text-sm">
                <li className="flex items-center justify-between">
                  <span className="text-slate-400">Ghép biển (QL1A):</span>
                  <span className="font-extrabold text-blue-400 text-base">
                    {formatCurrency(pricingMap.get('ghep_bien') || 250000)} / ghế
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-slate-400">Ghép đường cao tốc:</span>
                  <span className="font-extrabold text-blue-400 text-base">
                    {formatCurrency(pricingMap.get('ghep_cao_toc') || 300000)} / ghế
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-slate-400">Bao xe 4 chỗ riêng tư:</span>
                  <span className="font-extrabold text-blue-400 text-base">
                    {formatCurrency(pricingMap.get('bao_xe_4') || 900000)} / chuyến
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-slate-400">Bao xe 7 chỗ riêng tư:</span>
                  <span className="font-extrabold text-blue-400 text-base">
                    {formatCurrency(pricingMap.get('bao_xe_7') || 1200000)} / chuyến
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-slate-400">Ký gửi hàng hóa:</span>
                  <span className="font-extrabold text-blue-400 text-base">
                    Chỉ từ 150.000 VNĐ
                  </span>
                </li>
              </ul>
              <div className="bg-slate-800/50 rounded-xl p-3.5 mt-6 border border-slate-800 flex items-center gap-3">
                <div className="bg-blue-600/10 text-blue-400 p-2 rounded-lg">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <p className="text-slate-400 text-[11px] md:text-xs leading-relaxed">
                  Giá đã bao gồm phí cầu đường, lái xe, xăng xe và đón trả tận nơi nội thành. Không phụ thu ẩn.
                </p>
              </div>
            </div>

            {/* Thông tin hỗ trợ */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-slate-100 space-y-4">
              <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider">
                Hỗ trợ đặt xe nhanh 24/7
              </h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Nếu bạn cần đi gấp trong ngày hoặc ngoài khung giờ cố định, hãy gọi trực tiếp tới Hotline hoặc kết bạn Zalo để được xử lý đặt chuyến ngay lập tức.
              </p>
              <div className="pt-2">
                <a
                  href="tel:0971242139"
                  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-bold transition-all duration-200 shadow-md shadow-blue-200"
                >
                  <Phone className="h-5 w-5 fill-current" />
                  <span>Tổng đài: 0971.242.139</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
