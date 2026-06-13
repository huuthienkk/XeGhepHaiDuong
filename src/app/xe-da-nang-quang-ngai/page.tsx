import { Phone, ShieldCheck, MapPin, Clock, Star, Car, ArrowRight, Award } from 'lucide-react'
import BookingForm from '@/components/shared/booking-form'
import FAQAccordion from '@/components/shared/faq-accordion'
import { getFaqs, getPricingList } from '@/app/actions/admin'
import { formatCurrency } from '@/lib/utils'

export const metadata = {
  title: 'Xe Ghép Đà Nẵng về Quảng Ngãi | Đón Tận Nhà Giá Rẻ',
  description: 'Dịch vụ xe ghép từ Đà Nẵng về Quảng Ngãi đưa đón tận nơi nhanh chóng, chạy cao tốc chỉ hơn 2 tiếng. Xe đời mới sạch sẽ, tài xế bản địa giàu kinh nghiệm.',
}

export default async function XeDaNangQuangNgaiPage() {
  let pricing: any[] = []
  let faqs: any[] = []
  try {
    const [priceData, faqData] = await Promise.all([
      getPricingList(),
      getFaqs('xe_ghep')
    ])
    pricing = priceData
    faqs = faqData
  } catch (err) {
    console.error('Lỗi khi tải dữ liệu xe ghép Đà Nẵng Quảng Ngãi:', err)
  }

  const pricingMap = new Map<string, number>()
  pricing.forEach((item) => pricingMap.set(item.key, Number(item.price_value)))

  // FAQ Schema JSON-LD
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer,
      },
    })),
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* SECTION BANNER */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl space-y-4">
          <span className="text-blue-400 font-bold text-xs uppercase tracking-widest block">
            Chiều về tiện lợi mỗi ngày
          </span>
          <h1 className="text-3xl md:text-5xl font-black">
            Xe Ghép Đà Nẵng ➔ Quảng Ngãi
          </h1>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Dịch vụ đón khách tận nơi tại nhà riêng, bệnh viện, sân bay Đà Nẵng đưa về tận nhà Quảng Ngãi. Cam kết an toàn, đúng giờ, không bắt khách dọc đường, chạy cao tốc siêu tốc.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <a
              href="tel:0971242139"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-full text-sm flex items-center gap-1.5 shadow-md shadow-blue-500/20"
            >
              <Phone className="h-4 w-4 fill-current" />
              <span>Gọi ngay: 0971.242.139</span>
            </a>
          </div>
        </div>
      </section>

      {/* CONTENT & FORM CONTAINER */}
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* CỘT TRÁI: THÔNG TIN CHI TIẾT BÀI VIẾT CHUẨN SEO */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 space-y-8">
            <article className="prose prose-slate max-w-none text-slate-700 space-y-5 text-sm md:text-base leading-relaxed">
              <h2 className="text-xl md:text-2xl font-black text-slate-900 border-b pb-3">
                Dịch vụ xe ghép đón tận nơi tại Đà Nẵng về Quảng Ngãi
              </h2>
              <p>
                Sau khi kết thúc đợt khám chữa bệnh, học tập hoặc công tác tại Đà Nẵng, quý khách cần tìm phương tiện di chuyển an toàn, sạch sẽ, đón tận nơi để trở về nhà tại Quảng Ngãi. Dịch vụ <strong>xe ghép Đà Nẵng Quảng Ngãi</strong> của chúng tôi là giải pháp hoàn hảo nhất, mang lại sự thoải mái tối đa cho quý khách.
              </p>
              
              <h3 className="text-lg font-bold text-slate-900 pt-4 flex items-center gap-2">
                <ShieldCheck className="text-emerald-500 h-5 w-5" /> Lý do khách hàng lựa chọn xe ghép chiều về của chúng tôi
              </h3>
              <ul className="list-disc pl-5 space-y-2.5">
                <li><strong>Đón tận nơi tại Đà Nẵng:</strong> Nhận đón khách tại mọi quận huyện thuộc Đà Nẵng (Hải Châu, Thanh Khê, Liên Chiểu, Ngũ Hành Sơn, Sơn Trà, Cẩm Lệ), đón tận cổng bệnh viện lớn, sân bay Đà Nẵng.</li>
                <li><strong>Trả tận nhà tại Quảng Ngãi:</strong> Đưa quý khách về tận cửa nhà tại TP. Quảng Ngãi và tất cả các huyện lân cận (Sơn Tịnh, Tư Nghĩa, Nghĩa Hành, Mộ Đức, Bình Sơn, Đức Phổ...).</li>
                <li><strong>Không phụ thu chờ đợi:</strong> Nhận đón khách xuống máy bay tại sân bay Đà Nẵng, cam kết đợi khách đúng giờ chuyến bay hạ cánh mà không phụ thu bất kỳ khoản phí chờ nào.</li>
                <li><strong>Không khí xe sạch sẽ:</strong> Xe không hút thuốc, lái xe lịch sự, không chạy ẩu lạng lách trên cao tốc, mang lại cảm giác an tâm như xe gia đình.</li>
              </ul>

              <h3 className="text-lg font-bold text-slate-900 pt-4">Bảng giá chiều Đà Nẵng về Quảng Ngãi</h3>
              <div className="border border-slate-100 rounded-xl overflow-hidden mt-2">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-slate-800 font-bold border-b border-slate-100">
                      <th className="p-3">Dịch vụ xe ghép về</th>
                      <th className="p-3 text-right">Giá vé trọn gói</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-50">
                      <td className="p-3">Ghép xe đi quốc lộ biển</td>
                      <td className="p-3 text-right font-bold text-blue-600">
                        {formatCurrency(pricingMap.get('ghep_bien') || 250000)} / Ghế
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3">Ghép xe đi cao tốc nhanh</td>
                      <td className="p-3 text-right font-bold text-blue-600">
                        {formatCurrency(pricingMap.get('ghep_cao_toc') || 300000)} / Ghế
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-lg font-bold text-slate-900 pt-4">Quy trình đặt xe ghép về Quảng Ngãi</h3>
              <p>
                Quý khách chỉ cần đặt trước lịch trình thông qua form trên website hoặc gọi Hotline <strong>0971.242.139</strong> trước giờ bay hoặc giờ xuất viện. Chúng tôi sẽ điều xe đón quý khách đúng hẹn và chuẩn xác.
              </p>
            </article>

            {/* FAQ ACCORDION */}
            <div className="pt-6 border-t border-slate-50 space-y-6">
              <h3 className="text-lg font-black text-slate-900">
                Giải Đáp Thắc Mắc Đặt Xe Chiều Về
              </h3>
              <FAQAccordion items={faqs} />
            </div>
          </div>

          {/* CỘT PHẢI: FORM ĐẶT XE */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-slate-100 sticky top-24">
              <h3 className="text-lg font-black text-slate-900 mb-2">
                Đăng Ký Về Quảng Ngãi
              </h3>
              <p className="text-slate-500 text-xs mb-6">
                Giữ chỗ đón về Quảng Ngãi nhanh chóng. Đón tại bệnh viện, sân bay, ga tàu Đà Nẵng tận nơi.
              </p>
              <BookingForm defaultServiceType="xe_ghep_cao_toc" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
