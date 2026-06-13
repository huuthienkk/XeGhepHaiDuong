'use client'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'

interface ChartDataPoint {
  date: string
  bookings: number
  revenue: number
}

interface DashboardChartProps {
  data: ChartDataPoint[]
}

export default function DashboardChart({ data }: DashboardChartProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* BIỂU ĐỒ SỐ LƯỢNG ĐẶT XE */}
      <Card className="border-slate-100 rounded-2xl shadow-sm bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-bold text-slate-900">
            Tần Suất Đặt Xe 7 Ngày Qua
          </CardTitle>
          <CardDescription className="text-xs">
            Thống kê số lượng lượt đặt xe ghép và bao xe hàng ngày
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[300px] pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} style={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} style={{ fontSize: 11, fill: '#64748B' }} allowDecimals={false} />
              <Tooltip
                contentStyle={{ background: '#0F172A', borderRadius: '12px', border: 'none', color: '#FFF', fontSize: 12 }}
                labelStyle={{ fontWeight: 'bold', color: '#94A3B8' }}
              />
              <Area
                type="monotone"
                dataKey="bookings"
                name="Lượt đặt xe"
                stroke="#2563EB"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorBookings)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* BIỂU ĐỒ DOANH THU ƯỚC TÍNH */}
      <Card className="border-slate-100 rounded-2xl shadow-sm bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-bold text-slate-900">
            Doanh Thu Ước Tính 7 Ngày Qua
          </CardTitle>
          <CardDescription className="text-xs">
            Tính toán dựa trên các chuyến xe đã xác nhận, đang chạy hoặc hoàn thành
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[300px] pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} style={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                style={{ fontSize: 10, fill: '#64748B' }}
                tickFormatter={(value) => `${value / 1000}k`}
              />
              <Tooltip
                contentStyle={{ background: '#0F172A', borderRadius: '12px', border: 'none', color: '#FFF', fontSize: 12 }}
                formatter={(value: any) => [formatCurrency(value), 'Doanh thu']}
                labelStyle={{ fontWeight: 'bold', color: '#94A3B8' }}
              />
              <Bar dataKey="revenue" name="Doanh thu" fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
