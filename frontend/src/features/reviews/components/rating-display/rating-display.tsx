import { Star } from 'lucide-react'
import { pluralize } from '@/shared/lib'

export type RatingDisplayProps = {
  rating: number | null | undefined
  reviewCount: number
  size?: 'sm' | 'md'
  showReviewCount?: boolean
}

const sizeClasses = {
  sm: {
    container: 'gap-1.5 mt-1',
    star: 'w-3.5 h-3.5',
    rating: 'text-sm font-semibold text-gray-900',
    count: 'text-xs text-muted-foreground'
  },
  md: {
    container: 'gap-1',
    star: 'w-4 h-4',
    rating: 'font-semibold text-gray-900',
    count: 'text-gray-500 text-sm'
  }
} as const

export function RatingDisplay({
  rating,
  reviewCount,
  size = 'md',
  showReviewCount = true
}: RatingDisplayProps) {
  const classes = sizeClasses[size]
  const displayRating = rating != null ? Number(rating).toFixed(1) : '–'

  return (
    <div className={`flex items-center ${classes.container}`}>
      <Star
        className={`${classes.star} fill-[#f7be16] text-[#f7be16]`}
        aria-hidden
      />
      <span className={classes.rating}>{displayRating}</span>
      {showReviewCount && (
        <span className={classes.count}>
          ({reviewCount}{' '}
          {pluralize({
            count: reviewCount,
            singular: 'avaliação',
            plural: 'avaliações'
          })}
          )
        </span>
      )}
    </div>
  )
}
