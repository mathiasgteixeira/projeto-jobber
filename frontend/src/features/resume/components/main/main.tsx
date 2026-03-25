import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { PersonalInfoCard } from './personal-info-card'
import { JobberServicesCard } from './jobber-services-card'
import { ReviewsSection } from './reviews-section'
import { ProfessionalExperience } from './professional-experience'
import { useAuthContext, usersService } from '@/features/auth'
import type { ReviewDisplay } from './reviews-section/reviews-section'
import { formatISOToBrazilianDate } from '@/shared/lib'

type MainContainerProps = {
  isPublic: boolean
  onExperienceCountChange?: (count: number) => void
}

function mapReviews(
  data: {
    id: string
    reviewerName: string
    createdAt: string
    stars: number
    tagLabels: string[]
  }[]
): ReviewDisplay[] {
  return data.map((r) => ({
    id: r.id,
    author: r.reviewerName,
    date: formatISOToBrazilianDate(r.createdAt),
    rating: r.stars,
    tagLabels: r.tagLabels
  }))
}

export function MainContainer(props: MainContainerProps) {
  const { isPublic, onExperienceCountChange } = props
  const params = useParams<{ id?: string }>()
  const { user } = useAuthContext()
  const [reviews, setReviews] = useState<ReviewDisplay[]>([])

  useEffect(() => {
    const targetId = isPublic ? params.id : user?.id
    if (!targetId) return

    let isMounted = true
    usersService
      .getReviewsReceived(targetId)
      .then((data) => {
        if (!isMounted) return
        setReviews(mapReviews(data))
      })
      .catch(() => isMounted && setReviews([]))
    return () => {
      isMounted = false
      setReviews([])
    }
  }, [isPublic, params.id, user?.id])

  return (
    <div className="container mx-auto max-w-4xl px-4 -mt-10">
      <div className="space-y-6">
        <PersonalInfoCard isPublic={isPublic} />
        <JobberServicesCard isPublic={isPublic} />
        <ReviewsSection reviews={reviews} isPublic={isPublic} />
        <ProfessionalExperience
          isPublic={isPublic}
          onExperienceCountChange={onExperienceCountChange}
        />
      </div>
    </div>
  )
}
