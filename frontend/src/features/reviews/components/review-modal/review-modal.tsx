'use client'

import { useMemo, useRef, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/shared/components/ui/dialog'
import { Button } from '@/shared/components/ui/button'
import { Star, Loader2 } from 'lucide-react'
import { ServiceRole } from '@/features/services/enums'
import { useReviewTags } from '@/features/reviews/hooks'
import {
  ReviewRole,
  ReviewSentiment
} from '@/features/reviews/api/review-tags.types'
import { createReview } from '@/features/reviews/api/reviews.client'
import { toast } from 'sonner'

const MODAL_TITLE: Record<ServiceRole, string> = {
  [ServiceRole.JOBBER]: 'Avaliar contratante',
  [ServiceRole.CREATOR]: 'Avaliar profissional'
}

const EVALUATION_QUESTION: Record<ServiceRole, string> = {
  [ServiceRole.JOBBER]: 'O que melhor descreve o contratante?',
  [ServiceRole.CREATOR]: 'O que melhor descreve o profissional?'
}

const REVIEW_ROLE_BY_SERVICE_ROLE: Record<ServiceRole, ReviewRole> = {
  [ServiceRole.JOBBER]: ReviewRole.JOBBER,
  [ServiceRole.CREATOR]: ReviewRole.CONTRACTOR
}

function getSentimentFilter(stars: number): ReviewSentiment | null {
  if (stars >= 4) return ReviewSentiment.POSITIVE
  if (stars <= 2) return ReviewSentiment.NEGATIVE
  return null
}

type ReviewModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  role: ServiceRole
  serviceId: string
  onSuccess?: () => void
}

export function ReviewModal({
  open,
  onOpenChange,
  role,
  serviceId,
  onSuccess
}: ReviewModalProps) {
  const [ratingStars, setRatingStars] = useState(0)
  const [hoveredStar, setHoveredStar] = useState(0)
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const prevSentimentRef = useRef<ReviewSentiment | null>(null)

  const reviewRole = REVIEW_ROLE_BY_SERVICE_ROLE[role]
  const { tags: allTags, loading: tagsLoading } = useReviewTags(reviewRole)

  const sentimentFilter = getSentimentFilter(ratingStars)

  const visibleTags = useMemo(() => {
    if (ratingStars === 0) return []
    if (sentimentFilter === null) return allTags
    return allTags.filter((t) => t.sentiment === sentimentFilter)
  }, [allTags, ratingStars, sentimentFilter])

  const evaluationTitle = MODAL_TITLE[role]
  const evaluationQuestion = EVALUATION_QUESTION[role]

  const handleStarClick = (star: number) => {
    setRatingStars(star)
    const newSentiment = getSentimentFilter(star)
    if (newSentiment !== prevSentimentRef.current) {
      setSelectedTagIds([])
    }
    prevSentimentRef.current = newSentiment
  }

  const handleTagToggle = (tagId: string) => {
    setSelectedTagIds((prev) =>
      prev.includes(tagId) ? prev.filter((t) => t !== tagId) : [...prev, tagId]
    )
  }

  const handleSubmit = async () => {
    if (ratingStars === 0) {
      toast.error('Selecione uma nota antes de enviar.')
      return
    }

    setSubmitting(true)
    try {
      await createReview({
        serviceId,
        stars: ratingStars,
        tagIds: selectedTagIds
      })
      toast.success('Avaliação enviada com sucesso!')
      onOpenChange(false)
      onSuccess?.()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Erro ao enviar avaliação.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl text-[#0d4a5f]">
            {evaluationTitle}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-4">
              Como foi sua experiência?
            </p>
            <div className="flex gap-3 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleStarClick(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  className="transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#f7be16] focus:ring-offset-2 rounded"
                >
                  <Star
                    className={`w-10 h-10 transition-colors ${
                      star <= (hoveredStar || ratingStars)
                        ? 'fill-[#f7be16] text-[#f7be16]'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {ratingStars > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">
                {evaluationQuestion}
              </p>
              <div className="flex flex-wrap gap-2">
                {tagsLoading ? (
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Carregando tags...
                  </div>
                ) : (
                  visibleTags.map((tag) => (
                    <button
                      key={tag.id}
                      type="button"
                      onClick={() => handleTagToggle(tag.id)}
                      className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        selectedTagIds.includes(tag.id)
                          ? 'bg-[#0d4a5f] text-white border-2 border-[#0d4a5f]'
                          : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-[#0d4a5f]/30'
                      }`}
                    >
                      {tag.label}
                    </button>
                  ))
                )}
              </div>
            </div>
          )}

          <Button
            onClick={handleSubmit}
            disabled={submitting || ratingStars === 0}
            className="w-full bg-[#f7be16] hover:bg-[#d9a613] text-[#0d4a5f] font-semibold py-6 text-base"
          >
            {submitting ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                Enviando...
              </span>
            ) : (
              'Enviar avaliação'
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
