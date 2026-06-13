import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { bookingSchema } from '@/lib/validation'

function calculateFallbackPrice(serviceType: string, guestsCount: number) {
  switch (serviceType) {
    case 'xe_ghep_bien':
      return 250000 * guestsCount
    case 'xe_ghep_cao_toc':
      return 300000 * guestsCount
    case 'bao_xe_4':
      return 900000
    case 'bao_xe_7':
      return 1200000
    case 'gui_hang':
      return 150000
    default:
      return 0
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Parse departureDate sang Date object nếu là string để khớp với Zod schema
    if (body.departureDate && typeof body.departureDate === 'string') {
      body.departureDate = new Date(body.departureDate)
    }
    
    // 1. Validate dữ liệu đầu vào bằng Zod
    const validationResult = bookingSchema.safeParse(body)
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          success: false, 
          errors: validationResult.error.flatten().fieldErrors 
        },
        { status: 400 }
      )
    }

    const {
      customerName,
      phone,
      pickupLocation,
      dropoffLocation,
      departureDate,
      departureTime,
      guestsCount,
      serviceType,
      notes,
    } = validationResult.data

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const totalPrice = calculateFallbackPrice(serviceType, guestsCount)

      return NextResponse.json({
        success: true,
        message: 'Đặt xe thành công! Website đang ở chế độ chưa kết nối backend, vui lòng gọi Hotline 0971242139 để xác nhận nhanh.',
        mock: true,
        booking: {
          id: `local-${Date.now()}`,
          customer_name: customerName,
          phone,
          pickup_location: pickupLocation,
          dropoff_location: dropoffLocation,
          departure_date: departureDate.toISOString().split('T')[0],
          departure_time: departureTime,
          guests_count: guestsCount,
          service_type: serviceType,
          total_price: totalPrice,
          status: 'new',
          notes: notes || '',
        },
      })
    }

    const supabase = await createClient()

    // 2. Chống spam (Rate Limiting dựa trên database)
    // Kiểm tra xem số điện thoại này có đặt chuyến nào trong vòng 2 phút qua chưa
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000).toISOString()
    const { data: recentBookings, error: checkError } = await supabase
      .from('bookings')
      .select('id')
      .eq('phone', phone)
      .gt('created_at', twoMinutesAgo)
      .limit(1)

    if (checkError) {
      console.error('Lỗi kiểm tra rate limit:', checkError)
    }

    if (recentBookings && recentBookings.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Bạn đã gửi yêu cầu đặt xe gần đây. Vui lòng đợi 2 phút hoặc gọi Hotline 0971242139 để được hỗ trợ nhanh nhất!',
        },
        { status: 429 }
      )
    }

    // 3. Lấy cấu hình giá hiện tại từ database
    const { data: pricingList, error: pricingError } = await supabase
      .from('pricing')
      .select('key, price_value')

    if (pricingError) {
      console.error('Lỗi lấy bảng giá:', pricingError)
      return NextResponse.json(
        { success: false, message: 'Lỗi hệ thống khi tính toán giá vé.' },
        { status: 500 }
      )
    }

    // Chuyển đổi list pricing thành map để tra cứu nhanh
    const pricingMap = new Map<string, number>()
    pricingList.forEach((item) => {
      pricingMap.set(item.key, Number(item.price_value))
    })

    // 4. Tính toán giá tiền tự động dựa trên dịch vụ và số lượng khách
    let totalPrice = 0
    const priceGhepBien = pricingMap.get('ghep_bien') || 250000
    const priceGhepCaoToc = pricingMap.get('ghep_cao_toc') || 300000
    const priceBaoXe4 = pricingMap.get('bao_xe_4') || 900000
    const priceBaoXe7 = pricingMap.get('bao_xe_7') || 1200000

    switch (serviceType) {
      case 'xe_ghep_bien':
        totalPrice = priceGhepBien * guestsCount
        break
      case 'xe_ghep_cao_toc':
        totalPrice = priceGhepCaoToc * guestsCount
        break
      case 'bao_xe_4':
        totalPrice = priceBaoXe4
        break
      case 'bao_xe_7':
        totalPrice = priceBaoXe7
        break
      case 'gui_hang':
        totalPrice = 150000 // Giá gửi hàng mặc định, admin sẽ thương lượng thêm qua điện thoại
        break
      default:
        totalPrice = 0
    }

    // 5. Lưu booking vào database (bảng public.bookings không yêu cầu auth khi INSERT)
    const { data: newBooking, error: insertError } = await supabase
      .from('bookings')
      .insert({
        customer_name: customerName,
        phone,
        pickup_location: pickupLocation,
        dropoff_location: dropoffLocation,
        departure_date: departureDate.toISOString().split('T')[0], // format: YYYY-MM-DD
        departure_time: departureTime,
        guests_count: guestsCount,
        service_type: serviceType,
        total_price: totalPrice,
        status: 'new',
        notes: notes || '',
      })
      .select()
      .single()

    if (insertError) {
      console.error('Lỗi lưu đặt xe:', insertError)
      return NextResponse.json(
        { success: false, message: 'Đã xảy ra lỗi khi tạo đặt xe.' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Đặt xe thành công! Nhân viên sẽ gọi điện xác nhận trong vòng 5-10 phút.',
      booking: newBooking,
    })
  } catch (error) {
    console.error('Internal Server Error:', error)
    return NextResponse.json(
      { success: false, message: 'Lỗi hệ thống máy chủ.' },
      { status: 500 }
    )
  }
}
