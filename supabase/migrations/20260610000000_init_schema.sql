-- 1. TẠO CÁC PHÂN QUYỀN VÀ BẢNG DỮ LIỆU

-- Bảng Hồ sơ người dùng (Profiles) - đồng bộ với auth.users của Supabase
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('admin', 'customer')),
    full_name TEXT,
    phone TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Bảng Cài đặt hệ thống (Settings)
CREATE TABLE IF NOT EXISTS public.settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    description TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Bảng Quản lý Giá (Pricing)
CREATE TABLE IF NOT EXISTS public.pricing (
    key TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    price_value NUMERIC NOT NULL DEFAULT 0,
    unit TEXT NOT NULL DEFAULT 'VNĐ',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Bảng Khung giờ chạy xe (Schedules)
CREATE TABLE IF NOT EXISTS public.schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    departure_time TEXT NOT NULL UNIQUE, -- Định dạng: "04:00 - 05:00", ...
    available_seats INTEGER NOT NULL DEFAULT 4,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Bảng Đặt xe (Bookings)
CREATE TABLE IF NOT EXISTS public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    pickup_location TEXT NOT NULL,
    dropoff_location TEXT NOT NULL,
    departure_date DATE NOT NULL,
    departure_time TEXT NOT NULL,
    guests_count INTEGER NOT NULL DEFAULT 1,
    service_type TEXT NOT NULL CHECK (service_type IN ('xe_ghep_bien', 'xe_ghep_cao_toc', 'bao_xe_4', 'bao_xe_7', 'gui_hang')),
    total_price NUMERIC NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'called', 'confirmed', 'running', 'completed', 'cancelled')),
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Bảng Bài viết Blog (Blog Posts)
CREATE TABLE IF NOT EXISTS public.blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    content TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    thumbnail_url TEXT,
    seo_title TEXT,
    seo_description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Bảng Đánh giá của khách hàng (Reviews)
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    is_visible BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Bảng Câu hỏi thường gặp (FAQs)
CREATE TABLE IF NOT EXISTS public.faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('general', 'xe_ghep', 'bao_xe', 'san_bay', 'gui_hang')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. KÍCH HOẠT ROW LEVEL SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;

-- 3. ĐỊNH NGHĨA CÁC CHÍNH SÁCH BẢO MẬT (POLICIES)

-- Hàm kiểm tra người dùng hiện tại có phải Admin không
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Profiles Policies
CREATE POLICY "Cho phép Admin quản lý toàn bộ profiles"
ON public.profiles FOR ALL TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY "Cho phép người dùng xem profile của mình"
ON public.profiles FOR SELECT TO authenticated
USING (auth.uid() = id);

-- Settings Policies
CREATE POLICY "Mọi người được phép đọc settings"
ON public.settings FOR SELECT TO public
USING (true);

CREATE POLICY "Chỉ Admin được sửa settings"
ON public.settings FOR ALL TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Pricing Policies
CREATE POLICY "Mọi người được phép đọc pricing"
ON public.pricing FOR SELECT TO public
USING (true);

CREATE POLICY "Chỉ Admin được sửa pricing"
ON public.pricing FOR ALL TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Schedules Policies
CREATE POLICY "Mọi người được phép đọc schedules"
ON public.schedules FOR SELECT TO public
USING (true);

CREATE POLICY "Chỉ Admin được sửa schedules"
ON public.schedules FOR ALL TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Bookings Policies
CREATE POLICY "Mọi người được phép tạo bookings"
ON public.bookings FOR INSERT TO public
WITH CHECK (true);

CREATE POLICY "Chỉ Admin được xem và cập nhật bookings"
ON public.bookings FOR ALL TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Blog Posts Policies
CREATE POLICY "Mọi người được xem blog posts"
ON public.blog_posts FOR SELECT TO public
USING (true);

CREATE POLICY "Chỉ Admin được quản lý blog posts"
ON public.blog_posts FOR ALL TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Reviews Policies
CREATE POLICY "Mọi người được xem reviews được duyệt"
ON public.reviews FOR SELECT TO public
USING (is_visible = true OR public.is_admin());

CREATE POLICY "Khách hàng được phép gửi reviews"
ON public.reviews FOR INSERT TO public
WITH CHECK (true);

CREATE POLICY "Chỉ Admin được quản lý reviews"
ON public.reviews FOR ALL TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- FAQs Policies
CREATE POLICY "Mọi người được xem faqs"
ON public.faqs FOR SELECT TO public
USING (true);

CREATE POLICY "Chỉ Admin được quản lý faqs"
ON public.faqs FOR ALL TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- 4. TRIGER TỰ ĐỘNG ĐỒNG BỘ AUTH.USERS SANG PUBLIC.PROFILES
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  assigned_role TEXT := 'customer';
BEGIN
  -- Gán quyền admin nếu email khớp với email hệ thống quản trị
  IF NEW.email = 'admin@xeghepquangngaidanang.com' OR NEW.email LIKE '%@xeghepquangngaidanang.com' THEN
    assigned_role := 'admin';
  END IF;

  INSERT INTO public.profiles (id, email, role, full_name, created_at, updated_at)
  VALUES (
    NEW.id,
    NEW.email,
    assigned_role,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'Quản trị viên'),
    NOW(),
    NOW()
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 5. SEED DATA MẪU

-- Thêm cấu hình giá mặc định
INSERT INTO public.pricing (key, name, price_value, unit) VALUES
('ghep_bien', 'Xe ghép chạy tuyến biển', 250000, 'VNĐ'),
('ghep_cao_toc', 'Xe ghép chạy tuyến cao tốc', 300000, 'VNĐ'),
('bao_xe_4', 'Bao xe riêng 4 chỗ', 900000, 'VNĐ'),
('bao_xe_7', 'Bao xe riêng 7 chỗ', 1200000, 'VNĐ')
ON CONFLICT (key) DO UPDATE SET price_value = EXCLUDED.price_value;

-- Thêm khung giờ chạy xe cố định
INSERT INTO public.schedules (departure_time, available_seats, status) VALUES
('04:00 - 05:00', 4, 'active'),
('08:00 - 09:00', 4, 'active'),
('10:00 - 11:00', 4, 'active'),
('13:00 - 14:00', 4, 'active'),
('16:00 - 17:00', 4, 'active'),
('20:00 - 21:00', 4, 'active')
ON CONFLICT (departure_time) DO NOTHING;

-- Thêm cấu hình hệ thống cài đặt
INSERT INTO public.settings (key, value, description) VALUES
('hotline', '0971242139', 'Hotline liên hệ chính'),
('zalo', 'https://zalo.me/0971242139', 'Đường dẫn liên kết Zalo'),
('facebook', 'https://facebook.com/xeghepquangngaidanang', 'Fanpage Facebook'),
('address_quang_ngai', '124 Phan Đình Phùng, TP. Quảng Ngãi', 'Địa chỉ tại Quảng Ngãi'),
('address_da_nang', '325 Nguyễn Hữu Thọ, Cẩm Lệ, Đà Nẵng', 'Địa chỉ tại Đà Nẵng'),
('email', 'contact@xeghepquangngaidanang.com', 'Email liên hệ')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

-- Thêm câu hỏi thường gặp (FAQs)
INSERT INTO public.faqs (question, answer, category) VALUES
('Giá vé xe ghép Quảng Ngãi Đà Nẵng là bao nhiêu?', 'Hiện tại chúng tôi cung cấp 2 gói xe ghép: Ghép đi đường biển (250.000đ/ghế) và Ghép đi đường cao tốc (300.000đ/ghế). Giá đã bao gồm phí cầu đường, đưa đón tận nơi trong nội thành.', 'xe_ghep'),
('Xe ghép có đưa đón tận nhà không?', 'Dạ có. Xe ghép Quảng Ngãi - Đà Nẵng của chúng tôi hỗ trợ đón và trả khách tận nơi tại nhà riêng, bệnh viện, trường học hoặc khách sạn trong nội thành TP. Quảng Ngãi và TP. Đà Nẵng hoàn toàn miễn phí.', 'xe_ghep'),
('Giá bao xe 4 chỗ và 7 chỗ là bao nhiêu?', 'Giá bao xe riêng tuyến Quảng Ngãi - Đà Nẵng (hoặc ngược lại) là 900.000 VNĐ đối với xe 4 chỗ và 1.200.000 VNĐ đối với xe 7 chỗ. Giá này đi riêng hoàn toàn, không ghép thêm khách.', 'bao_xe'),
('Tôi muốn gửi hàng hóa từ Quảng Ngãi ra Đà Nẵng mất bao lâu?', 'Hàng hóa ký gửi sẽ được vận chuyển trực tiếp theo các chuyến xe chạy liên tục trong ngày. Thời gian nhận hàng chỉ từ 2.5 - 3 tiếng kể từ khi xe xuất phát. Hỗ trợ giao nhận tận tay.', 'gui_hang'),
('Làm thế nào để đặt xe gấp?', 'Đối với các chuyến đi gấp hoặc ngoài khung giờ cố định, quý khách vui lòng liên hệ trực tiếp Hotline 0971242139 để được sắp xếp xe nhanh nhất.', 'general')
ON CONFLICT DO NOTHING;

-- Thêm đánh giá khách hàng
INSERT INTO public.reviews (customer_name, rating, comment, is_visible) VALUES
('Nguyễn Văn Hùng', 5, 'Xe đi rất êm, tài xế lịch sự, đón đúng giờ. Tôi đặt bao xe 4 chỗ đi từ Quảng Ngãi ra sân bay Đà Nẵng rất thoải mái.', true),
('Trần Thị Mỹ Linh', 5, 'Dịch vụ xe ghép cao tốc đi nhanh, chỉ tầm hơn 2 tiếng là tới nơi. Giá 300k rất hợp lý so với chất lượng xe đời mới sạch sẽ.', true),
('Phạm Minh Hải', 5, 'Đã gửi hàng ở đây nhiều lần, giao hàng nhanh, đồ đạc nguyên vẹn không móp méo. Hotline hỗ trợ nhiệt tình.', true),
('Lê Thanh Tùng', 4, 'Xe sạch sẽ đón trả tận nơi. Có hỗ trợ wifi và nước uống miễn phí. Sẽ tiếp tục ủng hộ dịch vụ xe ghép bên mình.', true)
ON CONFLICT DO NOTHING;

-- Thêm bài viết Blog mẫu
INSERT INTO public.blog_posts (title, slug, content, excerpt, thumbnail_url, seo_title, seo_description) VALUES
(
  'Kinh nghiệm đặt xe ghép Quảng Ngãi Đà Nẵng nhanh chóng giá tốt nhất',
  'kinh-nghiem-dat-xe-ghep-quang-ngai-da-nang',
  'Xe ghép đang là dịch vụ di chuyển phổ biến hàng đầu kết nối hai tỉnh thành Quảng Ngãi và Đà Nẵng. Với ưu điểm đưa đón tận nhà, thời gian di chuyển nhanh tương đương xe cá nhân và giá thành vô cùng tiết kiệm. Bài viết này sẽ chia sẻ kinh nghiệm lựa chọn khung giờ đi, cách thức đặt xe nhanh và những điều cần lưu ý để có một chuyến đi an toàn, thoải mái.',
  'Chia sẻ kinh nghiệm đi xe ghép Quảng Ngãi Đà Nẵng đón trả tận nhà cực kỳ tiện lợi, an toàn và tiết kiệm chi phí.',
  'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800',
  'Kinh nghiệm đặt xe ghép Quảng Ngãi Đà Nẵng giá rẻ, đón tận nhà',
  'Cẩm nang kinh nghiệm đặt xe ghép Quảng Ngãi đi Đà Nẵng và ngược lại. Đưa đón tận nhà, an toàn, tiết kiệm chi phí cầu đường.'
),
(
  'Dịch vụ gửi hàng hóa siêu tốc Quảng Ngãi Đà Nẵng trong ngày',
  'gui-hang-hoa-sieu-toc-quang-ngai-da-nang-trong-ngay',
  'Nhu cầu gửi hàng hóa giữa Quảng Ngãi và Đà Nẵng ngày càng tăng cao. Dịch vụ ký gửi hàng hóa theo xe ghép giúp quý khách chuyển phát tài liệu, thực phẩm, hàng tiêu dùng chỉ trong vòng 3 tiếng. Với quy trình giao nhận rõ ràng, hỗ trợ giao hàng tận tay và giá cước vô cùng ưu đãi, chúng tôi cam kết hàng hóa của quý khách sẽ được bảo quản an toàn tuyệt đối.',
  'Dịch vụ gửi hàng xe ghép Quảng Ngãi Đà Nẵng siêu tốc chỉ từ 3 tiếng, an toàn, giao nhận tận tay người nhận.',
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
  'Gửi hàng hóa Quảng Ngãi Đà Nẵng siêu tốc trong ngày',
  'Nhận ký gửi hàng hóa, bưu phẩm, đồ ăn tuyến Quảng Ngãi ↔ Đà Nẵng vận chuyển trong ngày siêu tốc chỉ từ 2.5 - 3 tiếng.'
)
ON CONFLICT (slug) DO NOTHING;
