import { Phone, ShieldCheck, MapPin, Clock, Star, Car, ArrowRight, Award } from 'lucide-react'
import BookingForm from '@/components/shared/booking-form'
import FAQAccordion from '@/components/shared/faq-accordion'
import { getFaqs, getPricingList } from '@/app/actions/admin'
import { formatCurrency } from '@/lib/utils'

export const metadata = {
  title: 'Xe Đưa Đón Sân Bay Đà Nẵng ↔ Quảng Ngãi | Đón Tận Nơi 24/7',
  description: 'Dịch vụ xe đón tiễn sân bay Đà Nẵng đi Quảng Ngãi và ngược lại. Đón trả tận nhà, cam kết không trễ giờ bay, miễn phí thời gian chờ đợi tại sân bay.',
}

export default async function XeSanBayDaNangPage() {
  let pricing: any[] = []
  let faqs: any[] = []
  try {
    const [priceData, faqData] = await Promise.all([
      getPricingList(),
      getFaqs('san_bay')
    ])
    pricing = priceData
    faqs = faqData
  } catch (err) {
    console.error('Lỗi khi tải dữ liệu xe sân bay:', err)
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
            Đón tiễn sân bay chuyên nghiệp
          </span>
          <h1 className="text-3xl md:text-5xl font-black">
            Xe Đón Tiễn Sân Bay Đà Nẵng
          </h1>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Dịch vụ đưa đón từ Quảng Ngãi ra Sân bay Đà Nẵng và ngược lại. Cam kết đúng giờ chuyến bay, tài xế theo dõi lịch bay của bạn để đón đúng giờ hạ cánh, đi cao tốc nhanh chóng.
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
                Dịch vụ đưa đón Sân Bay Đà Nẵng chuyên nghiệp, đúng giờ
              </h2>
              <p>
                Đi sân bay luôn yêu cầu sự chuẩn xác tuyệt đối về mặt thời gian. Việc trễ chuyến bay sẽ ảnh hưởng cực kỳ nghiêm trọng đến công việc, chuyến du lịch của bạn. Thấu hiểu điều đó, chúng tôi cung cấp dịch vụ <strong>xe đưa đón sân bay Đà Nẵng ↔ Quảng Ngãi</strong> với cam kết không bao giờ trễ giờ bay của quý khách.
              </p>
              
              <h3 className="text-lg font-bold text-slate-900 pt-4 flex items-center gap-2">
                <ShieldCheck className="text-emerald-500 h-5 w-5" /> Lợi ích vượt trội khi sử dụng xe đưa đón sân bay của chúng tôi
              </h3>
              <ul className="list-disc pl-5 space-y-2.5">
                <li><strong>Theo dõi lịch bay sát sao:</strong> Khi đặt xe chiều đón tại sân bay Đà Nẵng, quý khách chỉ cần cung cấp mã hiệu chuyến bay. Lái xe sẽ chủ động theo dõi bảng tin chuyến bay hạ cánh để đón bạn ngay lập tức khi ra khỏi ga sân bay.</li>
                <li><strong>Không lo delays:</strong> Dù chuyến bay của bạn bị hoãn, trễ giờ bay so với dự kiến, chúng tôi vẫn đảm bảo có xe chờ đón bạn mà không phát sinh thêm bất kỳ chi phí đợi chờ nào.</li>
                <li><strong>Hỗ trợ mang hành lý:</strong> Tài xế nhiệt tình, hỗ trợ quý khách bê xếp hành lý, vali cồng kềnh lên xe cẩn thận.</li>
                <li><strong>Không phát sinh chi phí cầu đường sân bay:</strong> Mức giá chúng tôi báo đã bao gồm trọn gói vé vào cổng sân bay Đà Nẵng và chi phí cầu đường cao tốc.</li>
              </ul>

              <h3 className="text-lg font-bold text-slate-900 pt-4">Bảng giá xe đưa đón sân bay trọn gói (Bao xe riêng)</h3>
              <div className="border border-slate-100 rounded-xl overflow-hidden mt-2">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-slate-800 font-bold border-b border-slate-100">
                      <th className="p-3">Loại xe bao chuyến đón tiễn sân bay</th>
                      <th className="p-3 text-right">Giá trọn gói (Một chiều)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-50">
                      <td className="p-3 font-bold text-slate-950">Bao xe 4 chỗ riêng tư (Vios, Accent, City...)</td>
                      <td className="p-3 text-right font-bold text-blue-600">
                        {formatCurrency(pricingMap.get('bao_xe_4') || 900000)}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-slate-950">Bao xe 7 chỗ rộng rãi (Innova, Xpander, Fortuner...)</td>
                      <td className="p-3 text-right font-bold text-blue-600">
                        {formatCurrency(pricingMap.get('bao_xe_7') || 1200000)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-slate-500 italic mt-2">
                * Lưu ý: Đối với khách hàng đi ghép xe ra sân bay Đà Nẵng, mức giá vẫn áp dụng tương tự xe ghép thông thường: {formatCurrency(pricingMap.get('ghep_cao_toc') || 300000)}/ghế chạy cao tốc. Lái xe sẽ sắp xếp đón quý khách sớm hơn giờ bay ít nhất 4.5 tiếng để đảm bảo an toàn thời gian làm thủ tục tại sân bay.
              </p>
            </article>

            {/* FAQ ACCORDION */}
            <div className="pt-6 border-t border-slate-50 space-y-6">
              <h3 className="text-lg font-black text-slate-900">
                Giải Đáp Thắc Mắc Đón Tiễn Sân Bay
              </h3>
              <FAQAccordion items={faqs} />
            </div>
          </div>

          {/* CỘT PHẢI: FORM ĐẶT XE */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-slate-100 sticky top-24">
              <h3 className="text-lg font-black text-slate-900 mb-2">
                Đặt Xe Sân Bay
              </h3>
              <p className="text-slate-500 text-xs mb-6">
                Đặt xe riêng đi sân bay Đà Nẵng để đảm bảo riêng tư, rộng rãi chứa hành lý và tuyệt đối đúng giờ bay.
              </p>
              <BookingForm defaultServiceType="bao_xe_4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
