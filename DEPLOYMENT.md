# Deploy Vercel

Trang public hiện có thể deploy lên Vercel mà chưa cần Supabase.

## Chưa dùng backend

Không cần cấu hình biến môi trường. Website sẽ:

- Render các trang public bằng dữ liệu fallback trong code.
- Cho phép gửi form đặt xe ở chế độ tạm thời. API trả `mock: true` và nhắc khách gọi hotline để xác nhận.
- Redirect các trang `/admin/*` về `/admin/login`; đăng nhập admin sẽ báo cần cấu hình Supabase.

## Khi bật backend Supabase

Thêm các biến môi trường sau trên Vercel:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Sau đó chạy migration trong thư mục `supabase/migrations` trên Supabase project.

## Lệnh kiểm tra trước deploy

```bash
npm run lint -- --quiet
npm run build
```
