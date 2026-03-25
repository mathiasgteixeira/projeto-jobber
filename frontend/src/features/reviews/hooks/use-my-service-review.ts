'use client'

import { useCallback, useEffect, useState } from 'react'
import { useAuthContext } from '@/features/auth'
import { getReviews } from '../api'
import type { ReviewFromApi } from '../api'

export function useMyServiceReview(serviceId: string) {
  const { user } = useAuthContext()
  const [review, setReview] = useState<ReviewFromApi | null>(null)
  const [loading, setLoading] = useState(true)

  const fetch = useCallback(async () => {
    if (!user?.id) {
      setLoading(false)
      return
    }

    setLoading(true)
    try {
      const reviews = await getReviews({
        serviceId,
        reviewerId: user.id
      })
      setReview(reviews.length > 0 ? reviews[0] : null)
    } catch {
      setReview(null)
    } finally {
      setLoading(false)
    }
  }, [serviceId, user?.id])

  useEffect(() => {
    void fetch()
  }, [fetch])

  return { review, loading, refetch: fetch }
}
