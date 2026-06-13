'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface ReviewItem {
  id: string
  customer_name: string
  rating: number
  comment: string
  created_at?: string
}

interface ReviewSliderProps {
  reviews: ReviewItem[]
}

export default function ReviewSlider({ reviews }: ReviewSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  if (!reviews || reviews.length === 0) {
    return (
      <div className="text-center text-slate-500 py-8 text-sm">
        Chưa có đánh giá nào từ khách hàng.
      </div>
    )
  }

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length)
  }

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + reviews.length) % reviews.length)
  }

  const currentReview = reviews[currentIndex]

  return (
    <div className="relative max-w-4xl mx-auto px-4">
      {/* Khung chứa Slide */}
      <div className="relative overflow-hidden min-h-[250px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentReview.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            <Card className="border-none shadow-xl bg-gradient-to-br from-white to-slate-50/50 rounded-2xl overflow-hidden relative">
              <CardContent className="p-8 md:p-10 flex flex-col items-center text-center">
                {/* Icon dấu ngoặc kép trang trí */}
                <Quote className="h-10 w-10 text-blue-500/15 absolute top-6 left-6" />
                
                {/* Số sao đánh giá */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < currentReview.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>

                {/* Nội dung đánh giá */}
                <blockquote className="text-slate-700 text-base md:text-lg italic font-medium leading-relaxed max-w-2xl mb-6">
                  &quot;{currentReview.comment}&quot;
                </blockquote>

                {/* Tên khách hàng */}
                <div>
                  <cite className="not-italic font-bold text-slate-900 block text-base">
                    {currentReview.customer_name}
                  </cite>
                  <span className="text-xs text-blue-600 font-semibold uppercase tracking-wider block mt-1">
                    Khách hàng thân thiết
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* NÚT ĐIỀU HƯỚNG */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <Button
          variant="outline"
          size="icon"
          onClick={handlePrev}
          className="rounded-full border-slate-200 hover:border-blue-600 hover:text-blue-600 shadow-sm"
          aria-label="Previous Review"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        
        {/* Chỉ số slide */}
        <span className="text-xs text-slate-500 font-medium">
          {currentIndex + 1} / {reviews.length}
        </span>

        <Button
          variant="outline"
          size="icon"
          onClick={handleNext}
          className="rounded-full border-slate-200 hover:border-blue-600 hover:text-blue-600 shadow-sm"
          aria-label="Next Review"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
