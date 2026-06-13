import Link from 'next/link'
import { LucideIcon, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'

interface ServiceCardProps {
  title: string
  description: string
  priceLabel: string
  priceValue?: number
  href: string
  icon: LucideIcon
  features: string[]
}

export default function ServiceCard({
  title,
  description,
  priceLabel,
  priceValue,
  href,
  icon: Icon,
  features,
}: ServiceCardProps) {
  return (
    <Card className="flex flex-col h-full hover:shadow-xl transition-all duration-300 border-slate-100 hover:border-blue-100 group relative overflow-hidden">
      {/* Hiệu ứng gradient nền nhẹ khi hover */}
      <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-blue-600 transition-all duration-300" />
      
      <CardHeader className="pt-6">
        <div className="bg-blue-50 text-blue-600 p-3 rounded-xl w-fit mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
          <Icon className="h-6 w-6" />
        </div>
        <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
          {title}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-grow space-y-4">
        <p className="text-slate-600 text-sm leading-relaxed">
          {description}
        </p>
        
        {/* Tính năng nổi bật */}
        <ul className="space-y-2.5 text-xs text-slate-500">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Giá tiền */}
        <div className="pt-4 border-t border-slate-50">
          <span className="text-xs text-slate-400 block">{priceLabel}</span>
          <span className="text-lg md:text-xl font-black text-slate-900">
            {priceValue ? formatCurrency(priceValue) : 'Liên hệ báo giá'}
          </span>
        </div>
      </CardContent>
      
      <CardFooter className="pb-6 pt-2">
        <Link href={href} className="w-full">
          <Button
            variant="outline"
            className="w-full border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white group-hover:border-blue-600 transition-all font-semibold rounded-xl flex items-center justify-center gap-1.5"
          >
            <span>Tìm hiểu chi tiết</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
