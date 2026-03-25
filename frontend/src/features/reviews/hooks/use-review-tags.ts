'use client'

import { useEffect, useState } from 'react'
import { getReviewTags } from '../api'
import type { ReviewRole } from '../api'

export function useReviewTags(role?: ReviewRole) {
  const [tags, setTags] = useState<Awaited<ReturnType<typeof getReviewTags>>>(
    []
  )
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await getReviewTags(role)
        if (isMounted) setTags(data)
      } catch (err) {
        if (isMounted)
          setError(err instanceof Error ? err : new Error(String(err)))
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    void load()
    return () => {
      isMounted = false
    }
  }, [role])

  return { tags, loading, error }
}
