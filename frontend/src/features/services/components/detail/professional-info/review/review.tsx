'use client'

import { useMyServiceReview } from '@/features/reviews'
import { ServiceRole } from '@/features/services/enums'
import {
  ReviewBanner,
  ReviewModal,
  ReviewCard
} from '@/features/reviews/components'
import { useState } from 'react'

type ReviewSectionProps = {
  serviceId: string
  role: ServiceRole
}

export function ReviewSection({ serviceId, role }: ReviewSectionProps) {
  const { review, loading, refetch } = useMyServiceReview(serviceId)

  const [showReviewModal, setShowReviewModal] = useState(false)

  if (loading) return null

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-[#0d4a5f]">
        Avaliação do serviço
      </h2>

      {!review ? (
        <>
          <ReviewModal
            open={showReviewModal}
            onOpenChange={setShowReviewModal}
            role={role}
            serviceId={serviceId}
            onSuccess={refetch}
          />
          <ReviewBanner role={role} onReview={() => setShowReviewModal(true)} />
        </>
      ) : (
        <ReviewCard
          stars={review.stars}
          date={review.createdAt}
          tags={review.tags}
          reviewerName={review.reviewer.name}
        />
      )}
    </div>
  )
}
