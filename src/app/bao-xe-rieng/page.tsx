import { Phone, ShieldCheck, MapPin, Clock, Star, Car, ArrowRight, Award } from 'lucide-react'
import BookingForm from '@/components/shared/booking-form'
import FAQAccordion from '@/components/shared/faq-accordion'
import { getFaqs, getPricingList } from '@/app/actions/admin'
import { formatCurrency } from '@/lib/utils'

export const metadata = {
  title: 'Bao Xe Riêng Quảng Ngãi ↔ Đà Nẵng | Xe 4 - 7 Chỗ Đời Mới Giá Tốt',
  description: 'Dịch vụ bao xe riêng trọn gói Quảng Ngãi đi Đà Nẵng và ngược lại. Đi riêng tư hoàn toàn, khởi hành theo giờ yêu cầu, giá rẻ trọn gói cầu đường cao tốc.',
}

export default async function BaoXeRiengPage() {
  let pricing: any[] = []
  let faqs: any[] = []
  try {
    const [priceData, faqData] = await Promise.all([
      getPricingList(),
      getFaqs('bao_xe')
    ])
    pricing = priceData
    faqs = faqData
  } catch (err) {
    console.error('Lỗi khi tải dữ liệu bao xe:', err)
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
            Riêng tư - Tiện nghi - Nhanh chóng
          </span>
          <h1 className="text-3xl md:text-5xl font-black">
            Bao Xe Riêng 4 Chỗ & 7 Chỗ
          </h1>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Thuê trọn gói xe du lịch đời mới tuyến Quảng Ngãi ↔ Đà Nẵng. Đi riêng tư hoàn toàn cùng gia đình, nhóm bạn, phục vụ công tác, đi hội thảo, hiếu hỷ hoặc khám bệnh chu đáo.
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
                Dịch vụ bao xe riêng trọn gói tuyến Quảng Ngãi ↔ Đà Nẵng
              </h2>
              <p>
                Nếu quý khách không muốn đi ghép chung xe với người lạ để đảm bảo tính riêng tư, thoải mái trò chuyện cùng người thân, bạn bè hoặc gia đình đi cùng trẻ nhỏ, người lớn tuổi có sức khỏe yếu; dịch vụ <strong>bao xe riêng Quảng Ngãi Đà Nẵng</strong> chính là lựa chọn tối ưu nhất.
              </p>
              
              <h3 className="text-lg font-bold text-slate-900 pt-4 flex items-center gap-2">
                <ShieldCheck className="text-emerald-500 h-5 w-5" /> Ưu điểm khi đặt dịch vụ bao xe riêng của chúng tôi
              </h3>
              <ul className="list-disc pl-5 space-y-2.5">
                <li><strong>Không gian riêng tư, thoải mái:</strong> Quý khách sở hữu trọn vẹn không gian xe sạch sẽ, có thể tự do trò chuyện, nghỉ ngơi mà không lo ảnh hưởng đến người xung quanh.</li>
                <li><strong>Thời gian khởi hành linh hoạt:</strong> Quý khách chủ động quyết định giờ xuất phát. Xe và tài xế sẽ có mặt trước giờ hẹn tại điểm đón 10-15 phút. Hỗ trợ đón trả nhiều điểm trong nội thành nếu được yêu cầu trước.</li>
                <li><strong>Dòng xe hiện đại, sang trọng:</strong> Đội ngũ xe 4 chỗ (Vios, Accent, City) và xe 7 chỗ (Xpander, Innova, Fortuner) đời mới sang trọng phù hợp đi gặp đối tác, công tác hay du lịch nghỉ dưỡng.</li>
                <li><strong>Tài xế phục vụ tận tâm:</strong> Lái xe luôn sẵn lòng hỗ trợ mang xách đồ đạc, dừng xe tại các điểm dừng nghỉ dọc đường cao tốc theo yêu cầu của quý khách để đi vệ sinh hoặc nghỉ ngơi.</li>
              </ul>

              <h3 className="text-lg font-bold text-slate-900 pt-4">Bảng giá thuê bao xe riêng trọn gói</h3>
              <div className="border border-slate-100 rounded-xl overflow-hidden mt-2">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-slate-800 font-bold border-b border-slate-100">
                      <th className="p-3">Loại hình bao xe</th>
                      <th className="p-3">Số ghế tối đa</th>
                      <th className="p-3 text-right">Giá trọn gói (Một chiều)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-50">
                      <td className="p-3 font-bold text-slate-950">Bao xe riêng 4 chỗ</td>
                      <td className="p-3">4 hành khách + hành lý gọn nhẹ</td>
                      <td className="p-3 text-right font-bold text-blue-600">
                        {formatCurrency(pricingMap.get('bao_xe_4') || 900000)}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-slate-950">Bao xe riêng 7 chỗ</td>
                      <td className="p-3">7 hành khách + hành lý rộng rãi</td>
                      <td className="p-3 text-right font-bold text-blue-600">
                        {formatCurrency(pricingMap.get('bao_xe_7') || 1200000)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-slate-500 leading-normal italic mt-2">
                * Lưu ý: Mức giá trên đã bao gồm toàn bộ phí cầu đường cao tốc, xăng xe, lương lái xe. Cam kết không phát sinh bất kỳ khoản phí ngoài nào khác trong suốt lộ trình di chuyển.
              </p>
            </article>

            {/* FAQ ACCORDION */}
            <div className="pt-6 border-t border-slate-50 space-y-6">
              <h3 className="text-lg font-black text-slate-900">
                Giải Đáp Thắc Mắc Về Dịch Vụ Bao Xe Riêng
              </h3>
              <FAQAccordion items={faqs} />
            </div>
          </div>

          {/* CỘT PHẢI: FORM ĐẶT XE */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-slate-100 sticky top-24">
              <h3 className="text-lg font-black text-slate-900 mb-2">
                Đặt Bao Xe Riêng
              </h3>
              <p className="text-slate-500 text-xs mb-6">
                Đặt thuê xe riêng 4-7 chỗ đưa đón gia đình, người thân đi du lịch, công tác hoặc khám bệnh nhanh chóng.
              </p>
              <BookingForm defaultServiceType="bao_xe_4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
