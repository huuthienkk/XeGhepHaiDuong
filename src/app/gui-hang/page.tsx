import { Phone, ShieldCheck, MapPin, Clock, Star, Car, ArrowRight, Award } from 'lucide-react'
import BookingForm from '@/components/shared/booking-form'
import FAQAccordion from '@/components/shared/faq-accordion'
import { getFaqs } from '@/app/actions/admin'

export const metadata = {
  title: 'Gửi Hàng Hóa Quảng Ngãi ↔ Đà Nẵng | Siêu Tốc Nhận Trong Ngày',
  description: 'Dịch vụ ký gửi hàng hóa xe ghép Quảng Ngãi Đà Nẵng siêu tốc chỉ từ 2.5 - 3 tiếng. Nhận gửi bưu phẩm, đồ ăn, tài liệu, thực phẩm, giao nhận tận tay.',
}

export default async function GuiHangPage() {
  let faqs: any[] = []
  try {
    faqs = await getFaqs('gui_hang')
  } catch (err) {
    console.error('Lỗi khi tải dữ liệu gửi hàng:', err)
  }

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
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl space-y-4">
          <span className="text-blue-400 font-bold text-xs uppercase tracking-widest block">
            Giao nhận siêu tốc trong 3 giờ
          </span>
          <h1 className="text-3xl md:text-5xl font-black">
            Ký Gửi Hàng Hóa Siêu Tốc
          </h1>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Nhận ký gửi hàng hóa, bưu phẩm, tài liệu quan trọng hoặc đồ ăn tươi sống tuyến Quảng Ngãi ↔ Đà Nẵng. Xe vận chuyển trực tiếp liên tục trong ngày, hỗ trợ giao nhận tận nơi hai đầu cầu.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <a
              href="tel:0971242139"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-full text-sm flex items-center gap-1.5 shadow-md shadow-blue-500/20"
            >
              <Phone className="h-4 w-4 fill-current" />
              <span>Gọi gửi hàng: 0971.242.139</span>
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
                Dịch vụ chuyển phát hàng hóa siêu tốc bằng xe ghép
              </h2>
              <p>
                Gửi hàng hóa qua xe khách hoặc bưu điện truyền thống thường tốn nhiều thời gian chờ đợi (từ 1 - 2 ngày) và quy trình giao nhận phức tạp. Dịch vụ <strong>gửi hàng Quảng Ngãi Đà Nẵng siêu tốc</strong> bằng xe ghép chạy cao tốc của chúng tôi giúp chuyển phát nhanh hàng hóa của bạn chỉ trong vòng <strong>2.5 - 3 tiếng</strong>.
              </p>
              
              <h3 className="text-lg font-bold text-slate-900 pt-4 flex items-center gap-2">
                <ShieldCheck className="text-emerald-500 h-5 w-5" /> Ưu điểm khi ký gửi hàng hóa theo xe ghép của chúng tôi
              </h3>
              <ul className="list-disc pl-5 space-y-2.5">
                <li><strong>Thời gian nhận hàng cực nhanh:</strong> Hàng hóa được xếp trực tiếp lên chuyến xe ghép khởi hành gần nhất. Người nhận tại Đà Nẵng hoặc Quảng Ngãi sẽ nhận được hàng chỉ sau 3 giờ kể từ lúc gửi.</li>
                <li><strong>Nhận ký gửi thực phẩm tươi sống:</strong> Chúng tôi nhận vận chuyển thực phẩm, đồ ăn tươi sống, hải sản đông lạnh, rau củ quả... Hàng được bảo quản mát trong suốt quá trình chạy xe, cam kết không hư hỏng.</li>
                <li><strong>Giao nhận tận nơi tiện lợi:</strong> Hỗ trợ tài xế giao hoặc nhận hàng tận tay người nhận/người gửi tại nhà riêng trong nội thành. Tiết kiệm thời gian di chuyển của quý khách.</li>
                <li><strong>Cam kết an toàn, bảo mật:</strong> Đảm bảo bưu phẩm, tài liệu quan trọng được bảo quản an toàn tuyệt đối, không móp méo, rách hỏng hay thất lạc. Bồi thường 100% giá trị hàng hóa nếu xảy ra sự cố hư hỏng lỗi do nhà xe.</li>
              </ul>

              <h3 className="text-lg font-bold text-slate-900 pt-4">Phân loại hàng hóa nhận ký gửi</h3>
              <ul className="list-disc pl-5 space-y-2.5">
                <li>Bưu phẩm, thư từ, hồ sơ học bạ, hợp đồng kinh tế quan trọng.</li>
                <li>Thực phẩm khô, bánh kẹo, đồ ăn chế biến sẵn, thực phẩm tươi sống, hải sản.</li>
                <li>Hàng điện tử, điện thoại, máy tính, linh kiện thiết bị.</li>
                <li>Quần áo, đồ dùng cá nhân, đồ gia dụng nhỏ gọn.</li>
                <li>Hàng hóa kinh doanh online, quà tặng, mỹ phẩm.</li>
              </ul>

              <p className="text-xs text-slate-500 leading-normal italic mt-2">
                * Lưu ý: Chúng tôi từ chối vận chuyển các loại hàng cấm theo quy định của pháp luật Việt Nam, chất dễ cháy nổ, vũ khí, động vật quý hiếm hoặc chất gây nghiện. Lái xe có quyền kiểm tra hàng hóa trước khi nhận lên xe.
              </p>
            </article>

            {/* FAQ ACCORDION */}
            <div className="pt-6 border-t border-slate-50 space-y-6">
              <h3 className="text-lg font-black text-slate-900">
                Giải Đáp Thắc Mắc Ký Gửi Hàng Hóa
              </h3>
              <FAQAccordion items={faqs} />
            </div>
          </div>

          {/* CỘT PHẢI: FORM ĐẶT XE */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-slate-100 sticky top-24">
              <h3 className="text-lg font-black text-slate-900 mb-2">
                Đăng Ký Gửi Hàng
              </h3>
              <p className="text-slate-500 text-xs mb-6">
                Nhập thông tin người gửi, số điện thoại, điểm nhận hàng và điểm trả hàng. Tài xế sẽ chủ động gọi điện để nhận hàng tận nơi.
              </p>
              <BookingForm defaultServiceType="gui_hang" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
