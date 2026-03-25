import { Star } from 'lucide-react'
import { Card, CardContent } from '@/shared/components/ui/card'
import { Badge } from '@/shared/components/ui/badge'
import { formatISOToBrazilianDate } from '@/shared/lib'
import { MAX_STARS } from '@/features/reviews/constants'

type ReviewCardTag = {
  id: string
  label: string
}

type ReviewCardProps = {
  stars: number
  date: string
  tags: ReviewCardTag[]
  title?: string
  reviewerName?: string
}

export function ReviewCard({
  stars,
  date,
  tags,
  title,
  reviewerName
}: ReviewCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          {title ? (
            <h3 className="text-lg font-semibold text-[#0d4a5f]">{title}</h3>
          ) : (
            <div className="flex items-center gap-1.5">
              {[...Array(MAX_STARS)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < stars
                      ? 'fill-[#f7be16] text-[#f7be16]'
                      : 'fill-gray-200 text-gray-200'
                  }`}
                />
              ))}
            </div>
          )}
          <span className="text-xs text-gray-400">
            {formatISOToBrazilianDate(date)}
          </span>
        </div>

        {title && (
          <div className="flex items-center gap-1.5">
            {[...Array(MAX_STARS)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < stars
                    ? 'fill-[#f7be16] text-[#f7be16]'
                    : 'fill-gray-200 text-gray-200'
                }`}
              />
            ))}
          </div>
        )}

        {reviewerName && (
          <p className="text-sm text-gray-600">
            Avaliado por{' '}
            <span className="font-medium text-[#0d4a5f]">{reviewerName}</span>
          </p>
        )}

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge
                key={tag.id}
                variant="outline"
                className="rounded-full border-[#0d4a5f]/20 bg-[#0d4a5f]/5 px-3 py-1 text-xs font-medium text-[#0d4a5f]"
              >
                {tag.label}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
