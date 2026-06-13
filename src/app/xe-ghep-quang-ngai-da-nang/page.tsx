import { Phone, ShieldCheck, MapPin, Clock, Star, Car, ArrowRight, Award } from 'lucide-react'
import BookingForm from '@/components/shared/booking-form'
import FAQAccordion from '@/components/shared/faq-accordion'
import { getFaqs, getPricingList } from '@/app/actions/admin'
import { formatCurrency } from '@/lib/utils'

export const metadata = {
  title: 'Xe Ghép Quảng Ngãi đi Đà Nẵng | Đón Tận Nhà Chỉ 250k',
  description: 'Dịch vụ xe ghép từ Quảng Ngãi đi Đà Nẵng đưa đón tận nhà, chạy cao tốc chỉ 2.5 tiếng. Đội xe 4-7 chỗ đời mới sạch sẽ, tài xế lịch sự chuyên nghiệp.',
}

export default async function XeGhepQuangNgaiDaNangPage() {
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
    console.error('Lỗi khi tải dữ liệu xe ghép:', err)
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
            Tuyến chạy chính mỗi ngày
          </span>
          <h1 className="text-3xl md:text-5xl font-black">
            Xe Ghép Quảng Ngãi ➔ Đà Nẵng
          </h1>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Dịch vụ xe ghép đưa đón tận nhà, trả khách tại các bệnh viện lớn, trường đại học, sân bay hoặc địa chỉ yêu cầu nội thành Đà Nẵng. Xe chạy cao tốc an toàn, nhanh chóng.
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
                Thông tin dịch vụ xe ghép Quảng Ngãi Đà Nẵng
              </h2>
              <p>
                Nhu cầu đi lại, làm việc, học tập và khám chữa bệnh từ Quảng Ngãi ra Đà Nẵng là rất lớn. Thấu hiểu nhu cầu đó, chúng tôi phát triển dịch vụ <strong>xe ghép Quảng Ngãi Đà Nẵng</strong> đưa đón tận nhà vô cùng tiện lợi, thay thế hoàn toàn cho xe khách truyền thống và tiết kiệm chi phí gấp nhiều lần so với thuê xe riêng.
              </p>
              
              <h3 className="text-lg font-bold text-slate-900 pt-4 flex items-center gap-2">
                <ShieldCheck className="text-emerald-500 h-5 w-5" /> Những ưu điểm vượt trội của xe ghép chúng tôi
              </h3>
              <ul className="list-disc pl-5 space-y-2.5">
                <li><strong>Đưa đón tận nhà:</strong> Bạn không cần phải bắt taxi ra bến xe. Lái xe sẽ đón bạn tận cửa nhà tại Quảng Ngãi và đưa bạn đến đúng địa chỉ tại Đà Nẵng.</li>
                <li><strong>Thời gian di chuyển nhanh:</strong> Chạy hoàn toàn trên tuyến đường cao tốc giúp thời gian di chuyển rút ngắn tối đa chỉ từ 2 giờ đến 2 giờ 30 phút.</li>
                <li><strong>Xe đời mới êm ái:</strong> Sử dụng các dòng xe 4 chỗ, 7 chỗ hiện đại đời mới, sạch sẽ, bảo dưỡng định kỳ, điều hòa mát mẻ suốt chuyến đi.</li>
                <li><strong>Giá cả minh bạch:</strong> Giá vé công khai trọn gói đã gồm phí cao tốc, không phụ thu ẩn. Quý khách đi ghép chỉ từ 250k - 300k tùy theo tuyến đường.</li>
              </ul>

              <h3 className="text-lg font-bold text-slate-900 pt-4">Bảng giá xe ghép chi tiết</h3>
              <div className="border border-slate-100 rounded-xl overflow-hidden mt-2">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-slate-800 font-bold border-b border-slate-100">
                      <th className="p-3">Loại dịch vụ xe ghép</th>
                      <th className="p-3 text-right">Giá vé trọn gói</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-50">
                      <td className="p-3">Xe ghép tuyến biển (QL 1A)</td>
                      <td className="p-3 text-right font-bold text-blue-600">
                        {formatCurrency(pricingMap.get('ghep_bien') || 250000)} / Ghế
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3">Xe ghép chạy tuyến đường cao tốc</td>
                      <td className="p-3 text-right font-bold text-blue-600">
                        {formatCurrency(pricingMap.get('ghep_cao_toc') || 300000)} / Ghế
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-lg font-bold text-slate-900 pt-4">Lộ trình và khung giờ xe chạy</h3>
              <p>
                Xe chạy liên tục các khung giờ từ sáng sớm đến tối muộn. Hỗ trợ đón khách sớm từ <strong>04:00 sáng</strong> cho hành khách đi khám bệnh tại Bệnh viện Trung ương Huế phân viện Đà Nẵng, Bệnh viện Đa khoa Đà Nẵng, Bệnh viện Hoàn Mỹ... Đảm bảo kịp giờ khám bệnh đầu sáng.
              </p>
            </article>

            {/* FAQ ACCORDION XE GHÉP */}
            <div className="pt-6 border-t border-slate-50 space-y-6">
              <h3 className="text-lg font-black text-slate-900">
                Câu Hỏi Thường Gặp Khi Đặt Xe Ghép
              </h3>
              <FAQAccordion items={faqs} />
            </div>
          </div>

          {/* CỘT PHẢI: FORM ĐẶT XE */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-slate-100 sticky top-24">
              <h3 className="text-lg font-black text-slate-900 mb-2">
                Đăng Ký Xe Đi Đà Nẵng
              </h3>
              <p className="text-slate-500 text-xs mb-6">
                Chọn dịch vụ ghép xe, điền địa điểm đón/trả và ngày giờ xuất phát. Chúng tôi sẽ giữ chỗ cho bạn ngay lập tức.
              </p>
              <BookingForm defaultServiceType="xe_ghep_cao_toc" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
