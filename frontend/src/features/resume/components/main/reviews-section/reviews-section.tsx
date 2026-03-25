import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from '@/shared/components/ui/card'
import { Badge } from '@/shared/components/ui/badge'
import { MessageSquare, Star } from 'lucide-react'
import { MAX_STARS } from '@/features/reviews'
import { getEmptyStateMessage } from '@/features/resume/constants'

export type ReviewDisplay = {
  id: string
  author: string
  date: string
  rating: number
  tagLabels?: string[]
}

type ReviewsSectionProps = {
  reviews?: ReviewDisplay[]
  isPublic: boolean
}

export function ReviewsSection(props: ReviewsSectionProps) {
  const { reviews = [], isPublic } = props

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          <CardTitle className="text-xl">Avaliações Recebidas</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        {reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            {getEmptyStateMessage('reviews', isPublic)}
          </p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-semibold text-primary">
                    {review.author}
                  </div>
                  <span className="text-xs text-gray-400">{review.date}</span>
                </div>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(MAX_STARS)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${i < review.rating ? 'text-[#f7be16] fill-[#f7be16]' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                {review.tagLabels && review.tagLabels.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {review.tagLabels.map((label) => (
                      <Badge
                        key={label}
                        variant="outline"
                        className="rounded-full border-primary/20 bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-primary"
                      >
                        {label}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
